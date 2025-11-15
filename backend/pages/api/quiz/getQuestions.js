import dbConnect from '../../../lib/dbConnect';
import QuizQuestion from '../../../models/QuizQuestion';
import { requireAuth } from '../../../lib/auth';
import enableCors from '../../../lib/cors';

export default async function handler(req, res) {
  // Enable CORS (for frontend access)
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).end();

  await dbConnect();
  
  // Ensure the user is authenticated
  const user = requireAuth(req, res);
  if (!user) return;

  try {
    // ✅ Fetch all quiz questions from the database
    const questions = await QuizQuestion.find({}, { answerIndex: 0 });

    // ✅ Return them to the frontend
    res.status(200).json({ questions });
  } catch (err) {
    console.error('Error fetching quiz questions:', err.message);
    res.status(500).json({ message: 'Error fetching questions', error: err.message });
  }
}
