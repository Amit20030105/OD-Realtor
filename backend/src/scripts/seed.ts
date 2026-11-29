import mongoose from 'mongoose';
import config from '../config/env';
import User from '../models/User';
import Property from '../models/Property';
import Reel from '../models/Reel';
import CulturalArt from '../models/CulturalArt';

const seed = async () => {
  try {
    console.log(`Connecting to MongoDB...`);
    await mongoose.connect(config.mongoUri);
    console.log('Connected to MongoDB.');

    // 1. Seed Admin User from configured environment hash (never hardcode plaintext passwords)
    const existingAdmin = await User.findOne({ email: config.admin.email });
    if (!existingAdmin) {
      await User.create({
        email: config.admin.email,
        password: config.admin.passwordHash,
        role: 'admin'
      });
      console.log(`Admin user created: ${config.admin.email}`);
    } else {
      console.log(`Admin user already exists: ${config.admin.email}`);
    }

    // 2. Seed Initial Properties (OD Realtor - Handpicked Developer Inventory)
    const realtorCount = await Property.countDocuments({ brand: 'realtor' });
    if (realtorCount === 0) {
      await Property.create([
        {
          title: 'Royal Palms Luxury 3BHK Villa',
          slug: 'royal-palms-luxury-3bhk-villa-patia',
          description: 'Premium ultra-luxury villa by OD Realtor with landscaped private garden, Italian marble flooring, and smart home automation in Patia, Bhubaneswar.',
          type: 'Villa',
          price: 18500000,
          priceDisplay: '₹1.85 Cr',
          location: 'Patia, Bhubaneswar',
          city: 'Bhubaneswar',
          area: '3200 sq.ft',
          bhk: '3 BHK',
          reraNumber: 'RP/19/2024/00452',
          brand: 'realtor',
          status: 'Available',
          featured: true,
          imageUrls: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'],
          amenities: ['Private Garden', 'Swimming Pool', 'Clubhouse', '24/7 Security', 'Covered Car Parking'],
          instagramUrl: 'https://instagram.com/reel/sample1',
          facebookUrl: 'https://facebook.com/odrealtor',
          whatsappNumber: '919437000000'
        },
        {
          title: 'Imperial Heights 4BHK Sky Penthouse',
          slug: 'imperial-heights-4bhk-sky-penthouse-jaydev-vihar',
          description: 'Iconic skyline residence with panoramic terrace views over Bhubaneswar, infinity pool access, and designer interiors.',
          type: 'Apartment',
          price: 24500000,
          priceDisplay: '₹2.45 Cr',
          location: 'Jaydev Vihar, Bhubaneswar',
          city: 'Bhubaneswar',
          area: '4100 sq.ft',
          bhk: '4 BHK',
          reraNumber: 'RP/19/2024/00789',
          brand: 'realtor',
          status: 'Available',
          featured: true,
          imageUrls: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'],
          amenities: ['Sky Lounge', 'Gymnasium', 'Concierge Service', 'Infinity Pool', 'Valet Parking'],
          instagramUrl: 'https://instagram.com/reel/sample2',
          facebookUrl: 'https://facebook.com/odrealtor',
          whatsappNumber: '919437000000'
        }
      ]);
      console.log('✅ Seeded OD Realtor luxury developer properties.');
    }

    // 3. Seed Marketplace Properties (OD Realtors - Community & Broker Verified Listings)
    const realtorsCount = await Property.countDocuments({ brand: 'realtors' });
    if (realtorsCount === 0) {
      await Property.create([
        {
          title: 'Spacious 2BHK Resale Flat in Khandagiri',
          slug: 'spacious-2bhk-resale-flat-khandagiri',
          description: 'Ready-to-move east-facing flat directly listed by verified owner on OD Realtors marketplace. High rental yield area near Khandagiri Square.',
          type: 'Residential',
          price: 5200000,
          priceDisplay: '₹52 Lakh',
          location: 'Khandagiri, Bhubaneswar',
          city: 'Bhubaneswar',
          area: '1150 sq.ft',
          bhk: '2 BHK',
          brand: 'realtors',
          status: 'Available',
          featured: false,
          imageUrls: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'],
          amenities: ['Lift', '24/7 Power Backup', 'Gated Society', 'Bike & Car Parking'],
          sellerContact: {
            name: 'Manoj Mohapatra',
            phone: '+91 98610 11223',
            email: 'manoj.realtor@gmail.com'
          }
        },
        {
          title: 'Prime Commercial Office Space near Saheed Nagar',
          slug: 'prime-commercial-office-space-saheed-nagar',
          description: 'High visibility commercial corner property ideal for IT firms, banks, or corporate clinics in Saheed Nagar.',
          type: 'Commercial',
          price: 11000000,
          priceDisplay: '₹1.10 Cr',
          location: 'Saheed Nagar, Bhubaneswar',
          city: 'Bhubaneswar',
          area: '1800 sq.ft',
          brand: 'realtors',
          status: 'Available',
          featured: false,
          imageUrls: ['https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'],
          amenities: ['Central Air Conditioning', 'High Speed Elevators', 'Basement Parking', 'Fire Safety'],
          sellerContact: {
            name: 'Priyabrata Das',
            phone: '+91 97760 44556',
            email: 'dasproperties.bbsr@gmail.com'
          }
        }
      ]);
      console.log('✅ Seeded OD Realtors marketplace properties.');
    }

    // 4. Seed Property Video Tours / Reels
    const reelCount = await Reel.countDocuments();
    if (reelCount === 0) {
      await Reel.create([
        {
          title: 'Exclusive Walkthrough: 3BHK Royal Villa Tour',
          description: 'Take a virtual walk inside our flagship royal villa in Patia Bhubaneswar. Italian finishes, modular kitchen & serene garden.',
          videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4',
          thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
          price: '₹1.85 Cr',
          bhk: '3 BHK',
          area: '3200 sq.ft',
          reraNumber: 'RP/19/2024/00452',
          location: 'Patia, Bhubaneswar',
          city: 'Bhubaneswar',
          instagramUrl: 'https://instagram.com/odrealtor',
          facebookUrl: 'https://facebook.com/odrealtor',
          whatsappNumber: '919437000000',
          brand: 'realtor',
          order: 1,
          isActive: true
        },
        {
          title: 'Sky Penthouse Tour at Jaydev Vihar',
          description: 'Experience 4100 sq.ft of sky luxury. 360 degree panoramic balcony and smart ambient lighting.',
          videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-with-luxury-furnishings-41443-large.mp4',
          thumbnailUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
          price: '₹2.45 Cr',
          bhk: '4 BHK',
          area: '4100 sq.ft',
          reraNumber: 'RP/19/2024/00789',
          location: 'Jaydev Vihar',
          city: 'Bhubaneswar',
          instagramUrl: 'https://instagram.com/odrealtor',
          facebookUrl: 'https://facebook.com/odrealtor',
          whatsappNumber: '919437000000',
          brand: 'realtor',
          order: 2,
          isActive: true
        },
        {
          title: 'Verified Resale 2BHK Khandagiri Tour',
          description: 'Direct owner walkthrough of 2BHK flat near Khandagiri temple. 100% Vastu compliant and ready to move.',
          videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-kitchen-in-an-expensive-house-41442-large.mp4',
          thumbnailUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
          price: '₹52 Lakh',
          bhk: '2 BHK',
          area: '1150 sq.ft',
          location: 'Khandagiri',
          city: 'Bhubaneswar',
          instagramUrl: 'https://instagram.com/odrealtors',
          facebookUrl: 'https://facebook.com/odrealtors',
          whatsappNumber: '919437000000',
          brand: 'realtors',
          order: 3,
          isActive: true
        }
      ]);
      console.log('✅ Seeded video tours/reels.');
    }

    // 5. Seed Cultural Arts / Festival Cards
    const festivalCount = await CulturalArt.countDocuments();
    if (festivalCount === 0) {
      await CulturalArt.create([
        {
          title: 'Rath Yatra Mahotsav — Grand Property Utsav',
          festivalName: 'Rath Yatra Mahotsav',
          discountTag: 'Flat 10% Off + Free Gold Coin',
          subtitle: 'Divine blessings for your dream abode in Odisha. Special developer cash-back and zero brokerage.',
          description: 'Special Rath Yatra festive privilege on luxury villas and apartments in Bhubaneswar and Puri Highway. Instant developer price discounts valid during the holy festival period.',
          bannerImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85',
          brand: 'all',
          ctaText: 'Claim Rath Yatra Discount',
          ctaLink: '/properties',
          validTill: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          isActive: true,
          order: 1
        },
        {
          title: 'Raja Parba Special — Zero Brokerage Home Carnival',
          festivalName: 'Raja Parba Carnival',
          discountTag: 'Free Modular Kitchen + Zero Stamp Duty',
          subtitle: 'Celebrate Odisha’s harvest tradition with ready possession flats and duplex homes.',
          description: 'Verified resale homes and approved villa plots with complete title documentation and festival subsidies.',
          bannerImageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=85',
          brand: 'realtors',
          ctaText: 'Explore Raja Offers',
          ctaLink: '/realtors',
          validTill: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
          isActive: true,
          order: 2
        }
      ]);
      console.log('✅ Seeded Cultural Arts festival cards.');
    }

    console.log('🎉 Seeding completed successfully!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seed();
