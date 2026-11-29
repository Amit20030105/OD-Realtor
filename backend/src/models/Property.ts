import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  type: { type: String, enum: ['Land', 'Residential', 'Commercial', 'Apartment', 'Villa', 'Plot'], required: true },
  price: { type: Number, required: true },
  priceDisplay: { type: String }, // e.g. "₹85 Lakh", "₹2.5 Cr"
  location: { type: String, required: true },
  city: { type: String, required: true },
  area: { type: String },
  beds: { type: Number },
  bhk: { type: String },
  brand: { type: String, enum: ['realtor', 'realtors'], default: 'realtor', index: true },
  status: { type: String, enum: ['Available', 'Sold', 'Sold Out', 'Pending', 'Archived'], default: 'Available', index: true },
  category: { type: String },
  imageUrls: [{ type: String }],
  videoUrl: { type: String },
  reraNumber: { type: String },
  instagramUrl: { type: String },
  facebookUrl: { type: String },
  whatsappNumber: { type: String },
  features: [{ type: String }],
  amenities: [{ type: String }],
  isFeatured: { type: Boolean, default: false, index: true },
  sellerContact: {
    name: String,
    phone: String,
    email: String
  },
  createdAt: { type: Date, default: Date.now }
});

// Compound indexes for ultra-fast query execution
propertySchema.index({ brand: 1, status: 1, createdAt: -1 });
propertySchema.index({ brand: 1, city: 1, type: 1, price: 1 });
propertySchema.index({ isFeatured: 1, createdAt: -1 });

export default mongoose.models.Property || mongoose.model('Property', propertySchema);
