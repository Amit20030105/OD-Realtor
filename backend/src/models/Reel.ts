import mongoose from 'mongoose';

const reelSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  videoUrl: { type: String, required: true },
  thumbnailUrl: { type: String, required: true },
  location: { type: String },
  city: { type: String },
  price: { type: String }, // e.g. "₹85 Lakh", "₹1.50 Cr"
  priceValue: { type: Number },
  propertyType: { type: String, default: 'Residential' }, // 1BHK, 2BHK, 3BHK, Villa, Plot, Commercial
  bhk: { type: String },
  area: { type: String }, // "1200 sq.ft"
  reraNumber: { type: String },
  instagramUrl: { type: String },
  facebookUrl: { type: String },
  whatsappNumber: { type: String },
  brand: { type: String, enum: ['realtor', 'realtors'], default: 'realtor', index: true },
  isActive: { type: Boolean, default: true, index: true },
  order: { type: Number, default: 0, index: true },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

reelSchema.index({ brand: 1, isActive: 1, order: 1 });
reelSchema.index({ createdAt: -1 });

export default mongoose.models.Reel || mongoose.model('Reel', reelSchema);
