import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  brand: { type: String, enum: ['realtor', 'realtors', 'hub'], default: 'hub', index: true },
  role: { type: String, enum: ['buyer', 'seller', 'broker'], default: 'buyer' },
  propertyType: { type: String },
  budget: { type: String },
  message: { type: String },
  meetingDate: { type: Date },
  status: { type: String, enum: ['New', 'Contacted', 'Scheduled', 'Closed'], default: 'New', index: true },
  adminNote: { type: String }
}, { timestamps: true });

enquirySchema.index({ brand: 1, status: 1, createdAt: -1 });

export default mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
