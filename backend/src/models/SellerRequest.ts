import mongoose from 'mongoose';

const sellerRequestSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  propertyType: { type: String, required: true }, // 1BHK, 2BHK, 3BHK, Villa, Plot, Commercial, Land
  location: { type: String, required: true },
  city: { type: String, default: 'Bhubaneswar' },
  askingPrice: { type: Number, required: true },
  askingPriceDisplay: { type: String },
  area: { type: Number }, // in sq.ft
  bhk: { type: String },
  amenities: [{ type: String }],
  description: { type: String },
  mediaUrls: [{ type: String }],
  brand: { type: String, enum: ['realtor', 'realtors'], default: 'realtors', index: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending', index: true },
  adminNote: { type: String }
}, { timestamps: true });

sellerRequestSchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.SellerRequest || mongoose.model('SellerRequest', sellerRequestSchema);
