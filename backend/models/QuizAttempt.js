import mongoose from 'mongoose';
const { Schema } = mongoose;

const quizAttemptSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  submittedAt: { type: Date, default: Date.now }
});

export default mongoose.models.QuizAttempt || mongoose.model('QuizAttempt', quizAttemptSchema);
