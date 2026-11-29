import mongoose from 'mongoose';

const culturalArtSchema = new mongoose.Schema({
  title: { type: String, required: true },
  festivalName: { type: String, required: true }, // e.g. "Rath Yatra Mahotsav", "Diwali Utsav", "Raja Parba", "Durga Puja"
  discountTag: { type: String, default: 'Festival Special Offer' }, // e.g. "Flat 10% Off", "Zero Stamp Duty", "Free Gold Coin"
  subtitle: { type: String },
  description: { type: String },
  bannerImageUrl: { type: String, required: true },
  brand: { type: String, enum: ['realtor', 'realtors', 'all'], default: 'all', index: true },
  ctaText: { type: String, default: 'Claim Festival Offer' },
  ctaLink: { type: String, default: '/properties' },
  validTill: { type: Date },
  isActive: { type: Boolean, default: true, index: true },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

culturalArtSchema.index({ isActive: 1, order: 1, createdAt: -1 });

export default mongoose.models.CulturalArt || mongoose.model('CulturalArt', culturalArtSchema);
