import mongoose from 'mongoose';
const { Schema } = mongoose;

const teamSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String, unique: true, required: true },
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Team || mongoose.model('Team', teamSchema);
