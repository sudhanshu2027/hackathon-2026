import dbConnect from '../../../lib/dbConnect';
import QuizAttempt from '../../../models/QuizAttempt';
import User from '../../../models/User';
import enableCors from '../../../lib/cors';

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).end();

  await dbConnect();

  // ✅ Secure admin access
  const secret = req.headers['x-admin-secret'];
  if (secret !== process.env.ADMIN_SECRET) {
    return res.status(401).json({ message: 'Admin secret invalid' });
  }

  try {
    // ✅ Aggregate leaderboard results
    const rows = await QuizAttempt.aggregate([
      {
        $group: {
          _id: '$userId',
          best: { $max: '$score' },
          total: { $sum: '$score' }
        }
      },
      { $sort: { best: -1 } },
      { $limit: 50 }
    ]);

    // ✅ Get user details
    const users = await User.find(
      { _id: { $in: rows.map(r => r._id) } },
      { name: 1, email: 1 }
    );

    const map = new Map(users.map(u => [u._id.toString(), u]));

    const board = rows.map(r => ({
      userId: r._id,
      name: map.get(r._id.toString())?.name || 'Unknown',
      email: map.get(r._id.toString())?.email || '',
      best: r.best,
      total: r.total
    }));

    res.status(200).json({ leaderboard: board });
  } catch (e) {
    console.error('Leaderboard error:', e.message);
    res.status(500).json({ message: 'Leaderboard error', error: e.message });
  }
}
