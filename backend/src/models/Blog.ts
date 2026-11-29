import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: true }, content: { type: String, required: true }, author: String, image: String, status: { type: String, default: 'Published' }
}, { timestamps: true });

export default mongoose.models.Blog || mongoose.model('Blog', schema);
