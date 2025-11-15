import dbConnect from '../../../lib/dbConnect';
import Team from '../../../models/Team';
import User from '../../../models/User';
import { requireAuth } from '../../../lib/auth';
import enableCors from '../../../lib/cors';

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  await dbConnect();

  const user = requireAuth(req, res);
  if (!user) return;

  try {
    const { code } = req.body || {};
    if (!code) return res.status(400).json({ message: 'Team code required' });

    // convert to uppercase before searching (in case frontend sends lowercase)
    const team = await Team.findOne({ code: code.toUpperCase() });
    if (!team) return res.status(404).json({ message: 'Invalid team code' });

    // prevent double joining
    if (team.members.includes(user.id))
      return res.status(400).json({ message: 'Already joined this team' });

    // update both collections
    team.members.push(user.id);
    await team.save();

    await User.findByIdAndUpdate(user.id, { teamId: team._id });

    res.status(200).json({ message: 'Joined team successfully', team: team.name, code: team.code });
  } catch (err) {
    console.error('Join error:', err);
    res.status(500).json({ message: 'Join failed', error: err.message });
  }
}
