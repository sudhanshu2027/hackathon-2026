import dbConnect from '../../../lib/dbConnect';
import Team from '../../../models/Team';
import User from '../../../models/User';
import { requireAuth } from '../../../lib/auth';
import enableCors from '../../../lib/cors';

function randomCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  await dbConnect();
  const user = requireAuth(req, res);
  if (!user) return;

  try {
    const { teamName } = req.body || {}; // ✅ FIXED: consistent key
    if (!teamName) {
      return res.status(400).json({ message: 'teamName required' });
    }

    // Check if the user is already part of a team
    const existingUser = await User.findById(user.id);
    if (existingUser.teamId) {
      return res.status(400).json({ message: 'User already in a team' });
    }

    // Create new team with random code
    const code = randomCode();
    const team = await Team.create({
      name: teamName,
      code,
      members: [user.id],
    });

    await User.findByIdAndUpdate(user.id, { teamId: team._id });

    res.status(201).json({
      message: 'Team created successfully',
      teamId: team._id,
      name: team.name,
      code: team.code,
    });
  } catch (e) {
    console.error('Create team error:', e.message);
    res.status(500).json({ message: 'Create team error', error: e.message });
  }
}
