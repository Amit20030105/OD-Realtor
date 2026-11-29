import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String, required: true }, // Cover image
  imageUrls: [{ type: String }],          // Multiple photos for slide-through carousel
  category: { type: String, default: 'villas' },
  location: { type: String, default: 'Bhubaneswar' },
  price: { type: String },
  brand: { type: String, enum: ['realtor', 'realtors'], default: 'realtor' },
  description: { type: String }
}, { timestamps: true });

export default mongoose.models.Gallery || mongoose.model('Gallery', schema);
