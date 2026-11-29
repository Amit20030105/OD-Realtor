import mongoose from 'mongoose';

const buyerInterestSchema = new mongoose.Schema({
  reelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Reel' },
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  propertyTitle: { type: String, required: true },
  propertyPrice: { type: String },
  propertyLocation: { type: String },
  brand: { type: String, enum: ['realtor', 'realtors'], default: 'realtor', index: true },
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  visitDate: { type: Date },
  message: { type: String },
  status: { type: String, enum: ['New', 'Contacted', 'Scheduled', 'Closed'], default: 'New', index: true },
  adminNote: { type: String }
}, { timestamps: true });

buyerInterestSchema.index({ brand: 1, status: 1, createdAt: -1 });

export default mongoose.models.BuyerInterest || mongoose.model('BuyerInterest', buyerInterestSchema);
