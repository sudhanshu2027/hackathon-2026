import dbConnect from '../../../lib/dbConnect';
import Submission from '../../../models/Submission';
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
    const { problemId, language, codeText, notes } = req.body || {};
    if (!problemId || !codeText) return res.status(400).json({ message: 'problemId and codeText required' });
    const dbUser = await User.findById(user.id);
    const sub = await Submission.create({
      userId: user.id,
      teamId: dbUser.teamId || null,
      problemId, language: language || 'plain', codeText, notes: notes || ''
    });
    res.status(201).json({ submissionId: sub._id });
  } catch (e) {
    res.status(500).json({ message: 'Submission error', error: e.message });
  }
}
