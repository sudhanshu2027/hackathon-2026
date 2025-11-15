import dbConnect from '../../../lib/dbConnect';
import QuizQuestion from '../../../models/QuizQuestion';
import enableCors from '../../../lib/cors';
import { requireAuth } from '../../../lib/auth';

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'DELETE') return res.status(405).end();

  await dbConnect();
  const user = requireAuth(req, res);
  if (!user) return;

  const { id } = req.query;

  try {
    const result = await QuizQuestion.deleteOne({ _id: id });
    res.status(200).json({ message: 'Question deleted', result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting question' });
  }
}
