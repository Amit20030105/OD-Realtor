import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true }, role: { type: String, required: true }, image: String, email: String, phone: String, experience: String
}, { timestamps: true });

export default mongoose.models.Team || mongoose.model('Team', schema);
