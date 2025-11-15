import dbConnect from '../../../lib/dbConnect';
import QuizQuestion from '../../../models/QuizQuestion';
import { requireAdmin } from '../../../lib/auth';
import enableCors from '../../../lib/cors';

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();
  await dbConnect();
  if (!requireAdmin(req, res)) return;
  try {
    const { title, options, answerIndex, marks } = req.body || {};
    if (!title || !options || !Array.isArray(options) || typeof answerIndex !== 'number') {
      return res.status(400).json({ message: 'Invalid fields' });
    }
    const q = await QuizQuestion.create({ title, options, answerIndex, marks: marks ?? 10 });
    res.status(201).json({ id: q._id });
  } catch (e) {
    res.status(500).json({ message: 'Add question error', error: e.message });
  }
}
