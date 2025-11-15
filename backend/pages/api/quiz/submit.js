import dbConnect from '../../../lib/dbConnect';
import QuizQuestion from '../../../models/QuizQuestion';
import QuizAttempt from '../../../models/QuizAttempt';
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
    const { answers } = req.body || {};
    if (!answers || !Array.isArray(answers)) return res.status(400).json({ message: 'answers array required' });
    const ids = answers.map(a => a.qid);
    const qs = await QuizQuestion.find({ _id: { $in: ids } });
    let score = 0, total = 0;
    for (const q of qs) {
      total += q.marks;
      const given = answers.find(a => a.qid === q._id.toString());
      if (given && given.choiceIndex === q.answerIndex) score += q.marks;
    }
    const attempt = await QuizAttempt.create({ userId: user.id, score, total });
    res.status(200).json({ score, total, attemptId: attempt._id });
  } catch (e) {
    res.status(500).json({ message: 'Submit error', error: e.message });
  }
}
