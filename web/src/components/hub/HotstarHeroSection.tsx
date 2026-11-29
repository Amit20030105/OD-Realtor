"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { VideoPlayerModal, VideoModalData } from '../modals/VideoPlayerModal';
import { InterestFormModal, InterestPropertyData } from '../modals/InterestFormModal';
import { SellerRequestModal } from '../modals/SellerRequestModal';

/* ── Crisp Luxury SVG Icons (replacing emoji soup) ── */
const MapPinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ShieldCheckIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const StarIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const CheckBadgeIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const ArrowRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const PlayIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const ChevronLeftIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const SparkleIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z" />
  </svg>
);

export interface HeroPortraitVideo {
  id: string;
  title: string;
  price: string;
  bhk: string;
  area: string;
  location: string;
  city: string;
  brand: 'realtor' | 'realtors';
  reraNumber?: string;
  videoUrl: string;
  thumbnailUrl: string;
  description: string;
  instagramUrl?: string;
  facebookUrl?: string;
  whatsappNumber?: string;
}

export interface HeroSlideData {
  id: string;
  badge: string;
  brand: 'realtor' | 'realtors';
  title: string;
  subtitle: string;
  highlightPrice: string;
  highlightLocation: string;
  highlightRera?: string;
  backdropImage: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  videos: [HeroPortraitVideo, HeroPortraitVideo, HeroPortraitVideo];
}

const DEFAULT_SLIDES: HeroSlideData[] = [
  {
    id: 'slide-villas',
    badge: 'OD REALTOR • THE CROWN RESIDENCES',
    brand: 'realtor',
    title: 'The Sovereign Villa & Estate Collection',
    subtitle: 'Private gated duplex villas with landscaped courtyards, imported Italian marble, and zero brokerage. RERA verified in Patia, Khandagiri and Pahala.',
    highlightPrice: '₹1.85 Cr – ₹4.50 Cr',
    highlightLocation: 'Patia & Khandagiri, Bhubaneswar',
    highlightRera: 'ORERA Reg: RP/19/2024/00452',
    backdropImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85',
    primaryCtaText: 'Explore Villa Collection',
    primaryCtaLink: '/realtor',
    videos: [
      {
        id: 'villa-1',
        title: 'Royal Palms 3BHK Grand Villa',
        price: '₹1.85 Cr',
        bhk: '3 BHK Villa',
        area: '3,200 sq.ft',
        location: 'Patia, Infocity',
        city: 'Bhubaneswar',
        brand: 'realtor',
        reraNumber: 'RP/19/2024/00452',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
        description: 'Ultra-luxury independent villa with private swimming pool, smart home control and covered parking in Patia.',
        instagramUrl: 'https://instagram.com/reel/example1',
        facebookUrl: 'https://facebook.com/odrealtor',
        whatsappNumber: '919437000000',
      },
      {
        id: 'villa-2',
        title: 'The Nirvana Zen Courtyard Villa',
        price: '₹2.45 Cr',
        bhk: '4 BHK Duplex',
        area: '4,100 sq.ft',
        location: 'Khandagiri Enclave',
        city: 'Bhubaneswar',
        brand: 'realtor',
        reraNumber: 'RP/19/2024/00453',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-with-luxury-furnishings-41443-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
        description: 'Vastu-compliant Zen villa with private open-to-sky courtyard, double-height ceiling and solar power plant.',
        instagramUrl: 'https://instagram.com/reel/example2',
        facebookUrl: 'https://facebook.com/odrealtor',
        whatsappNumber: '919437000000',
      },
      {
        id: 'villa-3',
        title: 'Emerald Bay Luxury Waterfront Villa',
        price: '₹3.20 Cr',
        bhk: '5 BHK Villa',
        area: '5,500 sq.ft',
        location: 'Trisulia / Cuttack Highway',
        city: 'Cuttack-Bhubaneswar Twin City',
        brand: 'realtor',
        reraNumber: 'RP/19/2024/00454',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-kitchen-in-an-expensive-house-41442-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        description: 'Twin City waterfront mansion with infinity pool deck, EV car charger, and personal home theater room.',
        instagramUrl: 'https://instagram.com/reel/example3',
        facebookUrl: 'https://facebook.com/odrealtor',
        whatsappNumber: '919437000000',
      }
    ]
  },
  {
    id: 'slide-penthouses',
    badge: 'OD REALTOR • HIGH-RISE LUXURY',
    brand: 'realtor',
    title: 'Sky Penthouses & Tower Residences',
    subtitle: 'Ascend to sky-level luxury with 360° panoramic views over Bhubaneswar. Private sky lounges, high-speed elevators, and multi-tier security.',
    highlightPrice: '₹1.25 Cr – ₹2.90 Cr',
    highlightLocation: 'Jaydev Vihar & Saheed Nagar',
    highlightRera: 'ORERA Reg: RP/19/2024/00789',
    backdropImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=85',
    primaryCtaText: 'View Sky Residences',
    primaryCtaLink: '/realtor',
    videos: [
      {
        id: 'penthouse-1',
        title: 'Imperial Heights 4BHK Sky Penthouse',
        price: '₹2.45 Cr',
        bhk: '4 BHK Penthouse',
        area: '3,800 sq.ft',
        location: 'Jaydev Vihar Flyover Junction',
        city: 'Bhubaneswar',
        brand: 'realtor',
        reraNumber: 'RP/19/2024/00789',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41445-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
        description: 'Corner penthouse with private terrace jacuzzi, imported German fittings, and 3 reserved basement car parks.',
        instagramUrl: 'https://instagram.com/reel/example4',
        facebookUrl: 'https://facebook.com/odrealtor',
        whatsappNumber: '919437000000',
      },
      {
        id: 'penthouse-2',
        title: 'Sapphire Heights 3BHK Elite Suite',
        price: '₹1.45 Cr',
        bhk: '3 BHK Apartment',
        area: '2,150 sq.ft',
        location: 'Saheed Nagar High Street',
        city: 'Bhubaneswar',
        brand: 'realtor',
        reraNumber: 'RP/19/2024/00790',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
        description: 'Prime central location with rooftop club, heated pool, squash court, and uninterrupted power backup.',
        instagramUrl: 'https://instagram.com/reel/example5',
        facebookUrl: 'https://facebook.com/odrealtor',
        whatsappNumber: '919437000000',
      },
      {
        id: 'penthouse-3',
        title: 'Green Meadows 3BHK Forest View',
        price: '₹1.15 Cr',
        bhk: '3 BHK Flat',
        area: '1,850 sq.ft',
        location: 'Chandrasekharpur Green Belt',
        city: 'Bhubaneswar',
        brand: 'realtor',
        reraNumber: 'RP/19/2024/00791',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-with-luxury-furnishings-41443-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80',
        description: 'Quiet residential haven adjacent to nature reserve. 100% Vastu compliant, zero east-west obstruction.',
        instagramUrl: 'https://instagram.com/reel/example6',
        facebookUrl: 'https://facebook.com/odrealtor',
        whatsappNumber: '919437000000',
      }
    ]
  },
  {
    id: 'slide-marketplace',
    badge: 'OD REALTORS • OPEN COMMUNITY MARKETPLACE',
    brand: 'realtors',
    title: 'Verified Resale & Direct Seller Marketplace',
    subtitle: 'Where verified home owners, local brokers, and genuine buyers connect directly across Odisha. Verified title, transparent negotiation, zero hidden costs.',
    highlightPrice: '₹35 Lakh – ₹1.25 Cr',
    highlightLocation: 'Bhubaneswar, Cuttack, Puri & Rourkela',
    highlightRera: 'Verified Seller Portal',
    backdropImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85',
    primaryCtaText: 'Browse Open Marketplace',
    primaryCtaLink: '/realtors',
    videos: [
      {
        id: 'market-1',
        title: 'Ready 2BHK Resale Flat — Khandagiri',
        price: '₹52 Lakh',
        bhk: '2 BHK Resale',
        area: '1,150 sq.ft',
        location: 'Khandagiri Square',
        city: 'Bhubaneswar',
        brand: 'realtors',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-kitchen-in-an-expensive-house-41442-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
        description: 'Direct owner listing on OD Realtors. East-facing, clear title, immediate possession ready with modular kitchen.',
        instagramUrl: 'https://instagram.com/reel/example7',
        whatsappNumber: '919437000000',
      },
      {
        id: 'market-2',
        title: 'Commercial Office Space — Saheed Nagar',
        price: '₹1.10 Cr',
        bhk: 'Commercial',
        area: '1,800 sq.ft',
        location: 'Saheed Nagar Commercial Strip',
        city: 'Bhubaneswar',
        brand: 'realtors',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41445-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        description: 'High visibility road-facing commercial floor ideal for banks, IT offices, or clinics. High rental yield.',
        instagramUrl: 'https://instagram.com/reel/example8',
        whatsappNumber: '919437000000',
      },
      {
        id: 'market-3',
        title: 'Approved 2,400 sq.ft Plot — Pahala NH16',
        price: '₹68 Lakh',
        bhk: 'Residential Plot',
        area: '2,400 sq.ft',
        location: 'Pahala Twin City Corridor',
        city: 'Twin City NH-16',
        brand: 'realtors',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
        description: 'Clear demarcation with wide 30ft concrete road, electricity & drainage lines. Ready for boundary wall and immediate construction.',
        instagramUrl: 'https://instagram.com/reel/example9',
        whatsappNumber: '919437000000',
      }
    ]
  },
  {
    id: 'slide-realtors-resale',
    badge: 'OD REALTORS • RESIDENTIAL COMMUNITY HUB',
    brand: 'realtors',
    title: 'Affordable & Premium Family Resale Homes',
    subtitle: 'Direct peer-to-peer home buying across Patia, Sundarpada, Hanspal, and Cuttack. Direct connection with verified property owners without intermediary markups.',
    highlightPrice: '₹28 Lakh – ₹85 Lakh',
    highlightLocation: 'Patia, Sundarpada & Hanspal',
    highlightRera: 'Verified Owner Registry',
    backdropImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920&q=85',
    primaryCtaText: 'Explore Resale Homes',
    primaryCtaLink: '/realtors',
    videos: [
      {
        id: 'market-4',
        title: '3BHK Spacious Apartment — Patia',
        price: '₹75 Lakh',
        bhk: '3 BHK Resale',
        area: '1,550 sq.ft',
        location: 'Kalarahanga, Patia',
        city: 'Bhubaneswar',
        brand: 'realtors',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
        description: 'Family home in gated society with lift, 24/7 security, club house, and power backup. Close to top schools.',
        instagramUrl: 'https://instagram.com/reel/example4',
        whatsappNumber: '919437000000',
      },
      {
        id: 'market-5',
        title: 'Independent Duplex — Sundarpada',
        price: '₹62 Lakh',
        bhk: '3 BHK Duplex',
        area: '1,800 sq.ft',
        location: 'Sundarpada Main Road',
        city: 'Bhubaneswar',
        brand: 'realtors',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-with-luxury-furnishings-41443-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        description: 'Standalone duplex on freehold land with private borewell, covered car porch, and spacious terrace.',
        instagramUrl: 'https://instagram.com/reel/example5',
        whatsappNumber: '919437000000',
      },
      {
        id: 'market-6',
        title: '2BHK Budget Flat — Hanspal NH',
        price: '₹44 Lakh',
        bhk: '2 BHK Flat',
        area: '1,050 sq.ft',
        location: 'Hanspal Toll Square',
        city: 'Bhubaneswar-Cuttack Link',
        brand: 'realtors',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-kitchen-in-an-expensive-house-41442-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
        description: 'Ready to move flat on National Highway. Excellent public transit connectivity, semi-furnished with modular woodwork.',
        instagramUrl: 'https://instagram.com/reel/example6',
        whatsappNumber: '919437000000',
      }
    ]
  },
  {
    id: 'slide-commercial',
    badge: 'OD REALTOR • COMMERCIAL & INSTITUTIONAL',
    brand: 'realtor',
    title: 'Flagship Corporate Hubs & High-Street Retail',
    subtitle: 'Institutional grade commercial spaces, retail arcades, and pre-leased corporate assets with guaranteed 8–10% gross rental returns in Odisha’s IT epicenter.',
    highlightPrice: '₹2.10 Cr – ₹15 Cr',
    highlightLocation: 'Infocity, Chandrasekharpur & Rasulgarh',
    highlightRera: 'ORERA Approved Commercial',
    backdropImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85',
    primaryCtaText: 'Invest in Commercial',
    primaryCtaLink: '/properties?type=Commercial',
    videos: [
      {
        id: 'comm-1',
        title: 'Nexus Business Tower — Office Suites',
        price: '₹2.80 Cr',
        bhk: 'Corporate Office',
        area: '3,500 sq.ft',
        location: 'Infocity IT Corridor',
        city: 'Bhubaneswar',
        brand: 'realtor',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
        description: 'Grade-A IT office with central air conditioning, fiber backbone, dedicated server room, and cafeteria access.',
        instagramUrl: 'https://instagram.com/reel/example10',
        whatsappNumber: '919437000000',
      },
      {
        id: 'comm-2',
        title: 'The Boulevard Ground Retail Showroom',
        price: '₹4.20 Cr',
        bhk: 'Retail Showroom',
        area: '2,900 sq.ft',
        location: 'Janpath Main Avenue',
        city: 'Bhubaneswar',
        brand: 'realtor',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-with-luxury-furnishings-41443-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=800&q=80',
        description: 'Unmatched frontage with 60ft double-height glass display on Bhubaneswar’s busiest luxury shopping corridor.',
        instagramUrl: 'https://instagram.com/reel/example11',
        whatsappNumber: '919437000000',
      },
      {
        id: 'comm-3',
        title: 'Pre-Leased Bank Commercial Asset',
        price: '₹5.50 Cr',
        bhk: 'Pre-Leased Commercial',
        area: '4,200 sq.ft',
        location: 'Rasulgarh Square',
        city: 'Bhubaneswar',
        brand: 'realtor',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41445-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
        description: 'Long-term 9-year lease signed with Tier-1 National Bank. Immediate rental inflow of ₹3.8 Lakh/month.',
        instagramUrl: 'https://instagram.com/reel/example12',
        whatsappNumber: '919437000000',
      }
    ]
  }
];

export interface HotstarHeroSectionProps {
  brand?: 'realtor' | 'realtors' | 'all';
}

export function HotstarHeroSection({ brand = 'all' }: HotstarHeroSectionProps = {}) {
  const slides = useMemo(() => {
    if (brand === 'realtor') {
      return DEFAULT_SLIDES.filter(s => s.brand === 'realtor');
    }
    if (brand === 'realtors') {
      return DEFAULT_SLIDES.filter(s => s.brand === 'realtors');
    }
    return DEFAULT_SLIDES;
  }, [brand]);

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);

  // Modals
  const [activeVideoModal, setActiveVideoModal] = useState<VideoModalData | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [interestProperty, setInterestProperty] = useState<InterestPropertyData | null>(null);
  const [isInterestModalOpen, setIsInterestModalOpen] = useState(false);
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);

  // Video refs for play/pause
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const currentSlide = slides[currentSlideIndex] || slides[0];
  const isRealtor = currentSlide.brand === 'realtor';

  useEffect(() => {
    setCurrentSlideIndex(0);
    setSlideProgress(0);
  }, [brand]);

  // Auto slide progression
  useEffect(() => {
    if (isSliderPaused || hoveredVideoId !== null) return;

    const intervalTime = 7500;
    const tickInterval = 50;
    const increment = (tickInterval / intervalTime) * 100;

    const timer = setInterval(() => {
      setSlideProgress(prev => {
        if (prev >= 100) {
          setCurrentSlideIndex(s => (s + 1) % slides.length);
          return 0;
        }
        return prev + increment;
      });
    }, tickInterval);

    return () => clearInterval(timer);
  }, [isSliderPaused, hoveredVideoId, slides.length]);

  // Video hover handling
  const handleCardHover = (videoId: string | null) => {
    setHoveredVideoId(videoId);

    if (videoId) {
      Object.entries(videoRefs.current).forEach(([id, videoEl]) => {
        if (!videoEl) return;
        if (id === videoId) {
          videoEl.currentTime = 0;
          const playPromise = videoEl.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {});
          }
        } else {
          videoEl.pause();
        }
      });
    } else {
      Object.values(videoRefs.current).forEach(videoEl => {
        if (videoEl) videoEl.pause();
      });
    }
  };

  const handleOpenVideo = (video: HeroPortraitVideo) => {
    setActiveVideoModal({
      id: video.id,
      title: video.title,
      price: video.price,
      bhk: video.bhk,
      area: video.area,
      location: video.location,
      city: video.city,
      brand: video.brand,
      reraNumber: video.reraNumber,
      videoUrl: video.videoUrl,
      description: video.description,
      instagramUrl: video.instagramUrl,
      facebookUrl: video.facebookUrl,
      whatsappNumber: video.whatsappNumber,
    });
    setIsVideoModalOpen(true);
  };

  const nextSlide = () => {
    setSlideProgress(0);
    setCurrentSlideIndex((currentSlideIndex + 1) % slides.length);
  };

  const prevSlide = () => {
    setSlideProgress(0);
    setCurrentSlideIndex((currentSlideIndex - 1 + slides.length) % slides.length);
  };

  return (
    <section
      className="relative min-h-[92vh] lg:min-h-screen w-full bg-[#051108] text-white overflow-hidden flex flex-col justify-between pt-20 select-none"
      onMouseEnter={() => setIsSliderPaused(true)}
      onMouseLeave={() => setIsSliderPaused(false)}
    >
      {/* ── 1. Full-Bleed Animated Cinematic Backdrop Layer ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url(${currentSlide.backdropImage})`,
            filter: 'brightness(0.28) saturate(1.15)',
          }}
        />
      </AnimatePresence>

      {/* ── 2. Atmospheric Gradients & Ambient Glow Scrims ── */}
      {/* Top Navbar Scrim */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#051108]/95 via-[#051108]/60 to-transparent z-[1] pointer-events-none" />

      {/* Left Text Scrim for absolute readability */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-[#051108] via-[#051108]/90 to-transparent z-[1] pointer-events-none" />

      {/* Bottom Dissolve Scrim */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#051108] via-[#051108]/80 to-transparent z-[2] pointer-events-none" />

      {/* Dynamic Ambient Glow Behind Cards */}
      <div
        className={`absolute right-10 top-1/3 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 z-[1] ${
          isRealtor ? 'bg-[#C9A84C]/15' : 'bg-[#4ADE80]/12'
        }`}
      />

      {/* ── 3. Main Center Stage ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

        {/* ── Left Column: Editorial Headline & Actions (7 Cols) ── */}
        <div className="lg:col-span-7 flex flex-col gap-6 max-w-2xl">

          {/* Badges Pill Row */}
          <div className="flex items-center gap-3 flex-wrap">
            <span
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-black tracking-[0.14em] uppercase backdrop-blur-md border ${
                isRealtor
                  ? 'bg-[#C9A84C]/12 border-[#C9A84C]/40 text-[#DFC06A] shadow-[0_0_16px_rgba(201,168,76,0.2)]'
                  : 'bg-[#4ADE80]/10 border-[#4ADE80]/35 text-[#86EFAC] shadow-[0_0_16px_rgba(74,222,128,0.2)]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full animate-pulse ${
                  isRealtor
                    ? 'bg-[#DFC06A] shadow-[0_0_10px_#DFC06A]'
                    : 'bg-[#4ADE80] shadow-[0_0_10px_#4ADE80]'
                }`}
              />
              {currentSlide.badge}
            </span>

            {currentSlide.highlightRera && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white/80 bg-white/6 border border-white/12 backdrop-blur-md">
                <CheckBadgeIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                {currentSlide.highlightRera}
              </span>
            )}
          </div>

          {/* Morphing H1 & Subtitle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex flex-col gap-4"
            >
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-white drop-shadow-sm"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {isRealtor ? (
                  <span className="bg-gradient-to-r from-white via-[#FFF8E6] to-[#DFC06A] bg-clip-text text-transparent">
                    {currentSlide.title}
                  </span>
                ) : (
                  <span className="bg-gradient-to-r from-white via-[#EBFDF1] to-[#86EFAC] bg-clip-text text-transparent">
                    {currentSlide.title}
                  </span>
                )}
              </h1>

              <p className="text-white/70 text-sm sm:text-base lg:text-[17px] font-normal leading-relaxed max-w-xl">
                {currentSlide.subtitle}
              </p>

              {/* Floating Luxury Specs Dock */}
              <div className="flex items-center gap-6 mt-2 p-3 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-2xl w-fit flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C9A84C]/25 to-transparent border border-[#C9A84C]/35 flex items-center justify-center shrink-0">
                    <SparkleIcon className="w-4 h-4 text-[#DFC06A]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-white/45">
                      Investment Window
                    </div>
                    <div className="text-[#DFC06A] font-extrabold text-sm sm:text-base">
                      {currentSlide.highlightPrice}
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block w-px h-8 bg-white/15" />

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/12 flex items-center justify-center shrink-0">
                    <MapPinIcon className="w-4 h-4 text-[#86EFAC]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-white/45">
                      Prime Location
                    </div>
                    <div className="text-white font-bold text-sm sm:text-base">
                      {currentSlide.highlightLocation}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Action CTAs Row */}
          <div className="flex items-center gap-4 flex-wrap mt-2">
            <Link
              href={currentSlide.primaryCtaLink}
              className={`inline-flex items-center gap-3 px-7 py-3.5 rounded-xl font-black text-sm tracking-wide transition-all duration-300 transform hover:scale-[1.03] shadow-xl ${
                isRealtor
                  ? 'bg-gradient-to-r from-[#D4AF37] via-[#DFC06A] to-[#C9A84C] text-[#07160B] shadow-[0_8px_30px_rgba(212,175,55,0.35)] hover:shadow-[0_12px_40px_rgba(212,175,55,0.5)]'
                  : 'bg-gradient-to-r from-[#22C55E] via-[#4ADE80] to-[#16A34A] text-[#05170A] shadow-[0_8px_30px_rgba(74,222,128,0.35)] hover:shadow-[0_12px_40px_rgba(74,222,128,0.5)]'
              }`}
            >
              <span>{currentSlide.primaryCtaText}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setIsSellerModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide text-white/90 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-white/30 backdrop-blur-md transition-all duration-200 hover:scale-[1.02]"
            >
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
              <span>List Property Free</span>
            </button>
          </div>

          {/* Clean Trust Micro-Pills (SVG Based) */}
          <div className="flex items-center gap-4 sm:gap-6 text-xs text-white/50 pt-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <StarIcon className="w-3.5 h-3.5 text-[#DFC06A]" />
              <span><strong className="text-white/85">₹1,200+ Cr</strong> Volume</span>
            </div>
            <span className="text-white/20">•</span>
            <div className="flex items-center gap-1.5">
              <ShieldCheckIcon className="w-3.5 h-3.5 text-[#86EFAC]" />
              <span><strong className="text-white/85">100%</strong> RERA Odisha</span>
            </div>
            <span className="text-white/20">•</span>
            <div className="flex items-center gap-1.5">
              <CheckBadgeIcon className="w-3.5 h-3.5 text-[#DFC06A]" />
              <span><strong className="text-white/85">Zero</strong> Hidden Brokerage</span>
            </div>
          </div>
        </div>

        {/* ── Right Column: 3 Portrait Video Walkthrough Cards (5 Cols) ── */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">

          {/* Micro Top Status Banner */}
          <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-white/[0.04] border border-white/8 backdrop-blur-md text-xs">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              <span className="font-bold tracking-wider uppercase text-[11px] text-white/80">
                LIVE 4K TOURS
              </span>
            </div>
            <span className="text-[11px] text-white/50 font-medium">
              Hover window to preview
            </span>
          </div>

          {/* The Trio of Portrait Windows */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 items-center">
            {currentSlide.videos.map((video) => {
              const isHovered = hoveredVideoId === video.id;
              const hasHoveredPeer = hoveredVideoId !== null && !isHovered;

              return (
                <div
                  key={video.id}
                  onMouseEnter={() => handleCardHover(video.id)}
                  onMouseLeave={() => handleCardHover(null)}
                  onClick={() => handleOpenVideo(video)}
                  className={`group relative aspect-[9/15] rounded-2xl overflow-hidden cursor-pointer bg-[#0A1A0F] border transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isHovered
                      ? isRealtor
                        ? 'scale-[1.06] -translate-y-2 z-20 border-[#C9A84C] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_25px_rgba(201,168,76,0.4)]'
                        : 'scale-[1.06] -translate-y-2 z-20 border-[#4ADE80] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_25px_rgba(74,222,128,0.4)]'
                      : hasHoveredPeer
                      ? 'scale-95 grayscale opacity-30 contrast-125 border-white/5'
                      : 'scale-100 grayscale-0 border-white/15 hover:border-white/30 shadow-lg'
                  }`}
                >
                  {/* Video Streaming Player */}
                  <video
                    ref={el => { videoRefs.current[video.id] = el; }}
                    src={video.videoUrl}
                    poster={video.thumbnailUrl}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Top Header Scrim */}
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 via-black/35 to-transparent pointer-events-none" />

                  {/* Top Price & BHK Badge Chips */}
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1 z-10">
                    <span className="bg-black/75 backdrop-blur-md text-[#DFC06A] border border-[#C9A84C]/35 font-extrabold text-[11px] sm:text-xs px-2 py-0.5 rounded-lg shadow-sm">
                      {video.price}
                    </span>
                    <span className="bg-white/12 backdrop-blur-md text-white/90 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider">
                      {video.bhk.split(' ')[0]} {video.bhk.split(' ')[1] || ''}
                    </span>
                  </div>

                  {/* Center Subtle Play Button (Visible when NOT hovered) */}
                  {!isHovered && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/25 flex items-center justify-center text-white/90 shadow-xl">
                        <PlayIcon className="w-4 h-4 ml-0.5 text-white/90" />
                      </div>
                    </div>
                  )}

                  {/* Bottom Information Scrim */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none" />

                  {/* Bottom Text Details */}
                  <div className="absolute bottom-2.5 inset-x-2.5 flex flex-col gap-1 z-10">
                    <div className="text-white font-bold text-xs sm:text-[13px] leading-tight line-clamp-1 drop-shadow-md">
                      {video.title}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-[#86EFAC] font-medium">
                      <MapPinIcon className="w-3 h-3 shrink-0" />
                      <span className="truncate">{video.location.split(',')[0]}</span>
                    </div>

                    {/* Active Hover Banner Indicator */}
                    {isHovered ? (
                      <div className="mt-1 flex items-center justify-between bg-[#C9A84C]/25 border border-[#C9A84C] text-[#DFC06A] text-[9px] font-black px-2 py-1 rounded-md backdrop-blur-md">
                        <span className="animate-pulse">▶ PLAYING</span>
                        <span>HD TOUR</span>
                      </div>
                    ) : (
                      <div className="mt-1 text-[9px] text-white/40 flex items-center gap-1">
                        <span>▶ Click to watch tour</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 4. Bottom Hotstar / OTT Timeline Bar ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-6 pt-3 flex items-center justify-between gap-6 border-t border-white/10">

        {/* Left: Previous / Next Sleek Glass Circles */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.15] border border-white/15 text-white/80 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.15] border border-white/15 text-white/80 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Center: OTT Slide Navigation Tabs with Animated Timeline Bar */}
        <div className="flex items-center gap-3 overflow-x-auto py-1 hide-scrollbar flex-1 max-w-2xl justify-center">
          {slides.map((slide, sIdx) => {
            const isActive = sIdx === currentSlideIndex;

            return (
              <button
                key={slide.id}
                onClick={() => {
                  setSlideProgress(0);
                  setCurrentSlideIndex(sIdx);
                }}
                className={`relative px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2.5 whitespace-nowrap overflow-hidden border ${
                  isActive
                    ? isRealtor
                      ? 'bg-[#C9A84C]/15 border-[#C9A84C] text-[#DFC06A] shadow-[0_0_20px_rgba(201,168,76,0.2)]'
                      : 'bg-[#4ADE80]/15 border-[#4ADE80] text-[#86EFAC] shadow-[0_0_20px_rgba(74,222,128,0.2)]'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 text-white/50 hover:text-white/80'
                }`}
              >
                {/* Active Slide Timer Line along Bottom */}
                {isActive && (
                  <div
                    className={`absolute bottom-0 left-0 h-[2.5px] transition-all duration-75 ease-linear rounded-full ${
                      isRealtor ? 'bg-[#DFC06A]' : 'bg-[#4ADE80]'
                    }`}
                    style={{ width: `${slideProgress}%` }}
                  />
                )}

                <span className="opacity-50 text-[10px] tracking-wider">0{sIdx + 1}</span>
                <span>{slide.title.split('—')[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Quick Direct Brand Links */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/realtor"
            className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-[#C9A84C]/40 text-[#DFC06A] bg-[#C9A84C]/10 hover:bg-[#C9A84C]/20 transition-all"
          >
            OD Realtor →
          </Link>
          <Link
            href="/realtors"
            className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-[#4ADE80]/40 text-[#86EFAC] bg-[#4ADE80]/10 hover:bg-[#4ADE80]/20 transition-all"
          >
            OD Realtors →
          </Link>
        </div>
      </div>

      {/* ── 5. Modals ── */}
      {activeVideoModal && (
        <VideoPlayerModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          video={activeVideoModal}
          onInterestClick={videoData => {
            setIsVideoModalOpen(false);
            setInterestProperty({
              id: videoData.id,
              reelId: videoData.id,
              title: videoData.title,
              price: videoData.price,
              location: videoData.location,
              brand: videoData.brand,
            });
            setIsInterestModalOpen(true);
          }}
        />
      )}

      {interestProperty && (
        <InterestFormModal
          isOpen={isInterestModalOpen}
          onClose={() => setIsInterestModalOpen(false)}
          property={interestProperty}
        />
      )}

      <SellerRequestModal
        isOpen={isSellerModalOpen}
        onClose={() => setIsSellerModalOpen(false)}
      />
    </section>
  );
}
