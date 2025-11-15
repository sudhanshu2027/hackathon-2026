import dbConnect from "../../../lib/dbConnect";
import QuizAttempt from "../../../models/QuizAttempt";
import User from "../../../models/User";
import { requireAuth } from "../../../lib/auth";
import enableCors from "../../../lib/cors";

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).end();

  await dbConnect();
  const user = requireAuth(req, res);
  if (!user) return;

  try {
    // 1. Get all Round-1 attempts
    const attempts = await QuizAttempt.aggregate([
      { $group: { _id: "$userId", bestScore: { $max: "$score" } } },
      { $sort: { bestScore: -1 } }
    ]);

    if (attempts.length === 0)
      return res.status(200).json({ allowed: false, reason: "No attempts found" });

    // 2. Compute Top 50% cutoff
    const cutoffIndex = Math.floor(attempts.length * 0.5) - 1;
    const cutoffScore = attempts[cutoffIndex]?.bestScore || 0;

    // 3. Get user score
    const userEntry = attempts.find(a => a._id.toString() === user.id);
    if (!userEntry)
      return res.status(200).json({ allowed: false, reason: "User has no Round-1 score" });

    // 4. Check eligibility
    const allowed = userEntry.bestScore >= cutoffScore;

    return res.status(200).json({ 
      allowed, 
      cutoffScore, 
      yourScore: userEntry.bestScore 
    });

  } catch (err) {
    return res.status(500).json({ message: "Error checking eligibility", error: err.message });
  }
}
