import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/User';
import Team from '../../../models/Team';
import enableCors from '../../../lib/cors';

export default async function handler(req, res) {
  enableCors(res);

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).end();

  await dbConnect();

  try {
    // Fetch all users and populate team details
    const users = await User.find({})
      .populate('teamId', 'name code') // populate team name + code
      .select('name email teamId createdAt'); // select required fields

    res.status(200).json({ users });
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Error fetching users', error: err.message });
  }
}
