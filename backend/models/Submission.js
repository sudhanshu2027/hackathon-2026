import mongoose from 'mongoose';
const { Schema } = mongoose;

const submissionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  teamId: { type: Schema.Types.ObjectId, ref: 'Team' },
  problemId: { type: String, required: true },
  language: { type: String, default: 'python' },
  codeText: { type: String, required: true },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Submission || mongoose.model('Submission', submissionSchema);
