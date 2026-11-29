import mongoose from 'mongoose'; export default mongoose.model('Photo', new mongoose.Schema({ category: String, url: String, caption: String, createdAt: { type: Date, default: Date.now } }));
