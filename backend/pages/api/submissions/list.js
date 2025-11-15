import dbConnect from "../../../lib/dbConnect";
import Submission from "../../../models/Submission";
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
    const submissions = await Submission.find({ userId: user.id })
      .sort({ createdAt: -1 }) // newest first
      .limit(10); // limit to recent 10 submissions

    res.status(200).json({ submissions });
  } catch (e) {
    res.status(500).json({ message: "Error fetching submissions", error: e.message });
  }
}
