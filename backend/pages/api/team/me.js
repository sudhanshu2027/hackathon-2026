import dbConnect from '../../../lib/dbConnect';
import Team from '../../../models/Team';
import User from '../../../models/User';
import { requireAuth } from '../../../lib/auth';
import enableCors from '../../../lib/cors';

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).end();

  await dbConnect();
  const user = requireAuth(req, res);
  if (!user) return;

  try {
    // Find user and populate their team details
    const currentUser = await User.findById(user.id).populate('teamId');
    if (!currentUser.teamId) {
      return res.status(404).json({ message: 'You are not part of any team yet' });
    }

    // Populate team members (name, email)
    const team = await Team.findById(currentUser.teamId)
      .populate('members', 'name email');

    res.status(200).json({
      teamName: team.name,
      code: team.code,
      members: team.members.map(m => ({
        id: m._id,
        name: m.name,
        email: m.email
      }))
    });
  } catch (err) {
    console.error('Team fetch error:', err);
    res.status(500).json({ message: 'Error fetching team data', error: err.message });
  }
}
