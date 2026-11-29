import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: true }, image: { type: String, required: true }, link: String, status: { type: String, default: 'Active' }
}, { timestamps: true });

export default mongoose.models.Ad || mongoose.model('Ad', schema);
