import mongoose from 'mongoose';

const buyerContactSchema = new mongoose.Schema({
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  propertyTitle: { type: String, required: true },
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  preferredCallTime: { type: String, enum: ['Anytime', 'Morning', 'Afternoon', 'Evening'], default: 'Anytime' },
  preferredDate: { type: Date },
  message: { type: String },
  status: { type: String, enum: ['New', 'Contacted', 'Closed'], default: 'New', index: true },
  adminNote: { type: String }
}, { timestamps: true });

buyerContactSchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.BuyerContact || mongoose.model('BuyerContact', buyerContactSchema);
