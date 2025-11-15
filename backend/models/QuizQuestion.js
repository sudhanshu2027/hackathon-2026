import mongoose from 'mongoose';
const { Schema } = mongoose;

const quizQuestionSchema = new Schema({
  title: { type: String, required: true },
  options: [{ type: String, required: true }],
  answerIndex: { type: Number, required: true },
  marks: { type: Number, default: 10 },
});

export default mongoose.models.QuizQuestion || mongoose.model('QuizQuestion', quizQuestionSchema);
