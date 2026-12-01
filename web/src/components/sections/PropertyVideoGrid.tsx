"use client";

import React, { useState, useEffect } from 'react';
import { PropertyVideoCard, PropertyVideoCardData } from '../PropertyVideoCard';
import { VideoPlayerModal, VideoModalData } from '../modals/VideoPlayerModal';
import { InterestFormModal } from '../modals/InterestFormModal';
import { BuyerContactModal } from '../modals/BuyerContactModal';
import { getApiUrl } from '@/lib/api';

// High-quality starter property reels for Odisha real estate
const FALLBACK_REELS: PropertyVideoCardData[] = [
  {
    id: 'prop-1',
    title: 'Skyline Luxury Villa — Khandagiri',
    location: 'Khandagiri, Bhubaneswar',
    city: 'Bhubaneswar',
    price: '₹2.45 Cr',
    propertyType: 'Villa',
    bhk: '4 BHK',
    area: '3400 sq.ft',
    reraNumber: 'OR-BBS-2025-0012',
    thumbnailUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-interior-living-room-41584-large.mp4',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    whatsappNumber: '919876543210',
    brand: 'realtor',
    isFeatured: true,
    description: 'Ultra-luxury 4BHK duplex villa with private landscaped terrace garden, Italian marble flooring, and smart home automation in Khandagiri prime enclave.'
  },
  {
    id: 'prop-2',
    title: 'Emerald Heights 3BHK — Patia IT Hub',
    location: 'Patia, Bhubaneswar',
    city: 'Bhubaneswar',
    price: '₹88 Lakh',
    propertyType: 'Apartment',
    bhk: '3 BHK',
    area: '1850 sq.ft',
    reraNumber: 'OR-BBS-2025-0045',
    thumbnailUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-with-a-modern-and-minimalist-design-41585-large.mp4',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    whatsappNumber: '919876543210',
    brand: 'realtor',
    isFeatured: true,
    description: 'Premium 3BHK residential apartment walking distance from Infocity Patia. Clubhouse, swimming pool, and high speed elevators.'
  },
  {
    id: 'prop-3',
    title: 'Greenfield Commercial Plaza — Cuttack Road',
    location: 'Cuttack Road, Bhubaneswar',
    city: 'Bhubaneswar',
    price: '₹3.20 Cr',
    propertyType: 'Commercial',
    bhk: 'Commercial',
    area: '4800 sq.ft',
    reraNumber: 'OR-CTC-2024-0089',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-contemporary-modern-house-41582-large.mp4',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    whatsappNumber: '919876543210',
    brand: 'realtors',
    isFeatured: false,
    description: 'High visibility road-facing commercial building suitable for bank, diagnostic center, or corporate offices.'
  },
  {
    id: 'prop-4',
    title: 'Garden View Sea Residency — VIP Road Puri',
    location: 'VIP Road, Puri',
    city: 'Puri',
    price: '₹1.15 Cr',
    propertyType: 'Apartment',
    bhk: '2 BHK',
    area: '1350 sq.ft',
    reraNumber: 'OR-PRI-2025-0033',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-and-bright-house-41581-large.mp4',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    whatsappNumber: '919876543210',
    brand: 'realtor',
    isFeatured: false,
    description: 'Holiday home and permanent luxury living in sacred Puri town. 5 minutes from Jagannath Temple and Golden Beach.'
  },
  {
    id: 'prop-5',
    title: 'Silver Oak Residential Plots — CDA Sector 9',
    location: 'CDA Sector 9, Cuttack',
    city: 'Cuttack',
    price: '₹42 Lakh',
    propertyType: 'Plot',
    bhk: 'Plot',
    area: '2400 sq.ft',
    reraNumber: 'OR-CTC-2025-0077',
    thumbnailUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-contemporary-modern-house-41582-large.mp4',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    whatsappNumber: '919876543210',
    brand: 'realtors',
    isFeatured: false,
    description: 'BDA approved ready-to-construct corner residential plot in planned CDA Cuttack layout with 40ft wide blacktop road.'
  },
  {
    id: 'prop-6',
    title: 'Royal Palms 3BHK Penthouse — Nayapalli',
    location: 'Nayapalli, Bhubaneswar',
    city: 'Bhubaneswar',
    price: '₹1.65 Cr',
    propertyType: 'Apartment',
    bhk: '3 BHK',
    area: '2200 sq.ft',
    reraNumber: 'OR-BBS-2025-0091',
    thumbnailUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-interior-living-room-41584-large.mp4',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    whatsappNumber: '919876543210',
    brand: 'realtor',
    isFeatured: true,
    description: 'Exclusive top-floor penthouse with 360-degree city view, 2 car parking bays, and premium fittings in central Bhubaneswar.'
  }
];

export interface PropertyVideoGridProps {
  brand?: 'realtor' | 'realtors' | 'all';
  title?: string;
  subtitle?: string;
  limit?: number;
  showFilters?: boolean;
}

export function PropertyVideoGrid({
  brand = 'all',
  title = 'Featured Video Property Tours',
  subtitle = 'Watch live walkthrough reels, explore verified amenities, and connect instantly with our team.',
  limit = 6,
  showFilters = true,
}: PropertyVideoGridProps) {
  const [reels, setReels] = useState<PropertyVideoCardData[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState<PropertyVideoCardData | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [interestProperty, setInterestProperty] = useState<PropertyVideoCardData | null>(null);
  const [isInterestModalOpen, setIsInterestModalOpen] = useState(false);
  const [isBuyerContactModalOpen, setIsBuyerContactModalOpen] = useState(false);

  useEffect(() => {
    async function loadReels() {
      try {
        const brandParam = brand !== 'all' ? `&brand=${brand}` : '';
        const res = await fetch(getApiUrl(`/api/reels?limit=${limit}${brandParam}`));
        if (res.ok) {
          const json = await res.json();
          if (json.data && Array.isArray(json.data) && json.data.length > 0) {
            const normalized: PropertyVideoCardData[] = json.data.map(
              (item: PropertyVideoCardData & { _id?: string }, idx: number) => ({
                ...item,
                id: String(item.id || item._id || `reel-${idx}`),
              })
            );
            setReels(normalized);
            return;
          }
        }
      } catch (err) {
        // Fallback to local high-res dataset
      }

      // Filter local fallback by brand
      let filtered = FALLBACK_REELS;
      if (brand !== 'all') {
        filtered = filtered.filter(r => r.brand === brand);
      }
      setReels(filtered);
    }
    loadReels();
  }, [brand, limit]);

  const handlePlay = (card: PropertyVideoCardData) => {
    setSelectedVideo(card);
    setIsVideoModalOpen(true);
  };

  const handleInterest = (card: PropertyVideoCardData | VideoModalData) => {
    if (card.brand === 'realtors') {
      setInterestProperty(card);
      setIsBuyerContactModalOpen(true);
    } else {
      setInterestProperty(card);
      setIsInterestModalOpen(true);
    }
  };

  const displayedReels = reels.filter(r => {
    if (activeFilter === 'All') return true;
    if (activeFilter === '2BHK') return r.bhk?.includes('2');
    if (activeFilter === '3BHK') return r.bhk?.includes('3');
    if (activeFilter === 'Villa') return r.propertyType === 'Villa';
    if (activeFilter === 'Plot') return r.propertyType === 'Plot';
    if (activeFilter === 'Commercial') return r.propertyType === 'Commercial';
    return true;
  });

  return (
    <section style={{ padding: '60px 0' }}>
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: 40, maxWidth: 800, margin: '0 auto 40px' }}>
        <h2 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 'clamp(28px, 4vw, 44px)',
          fontWeight: 800,
          color: '#0D331A',
          margin: '0 0 12px 0',
          letterSpacing: '-0.02em',
        }}>
          {title}
        </h2>
        <p style={{ color: '#2D5A43', fontSize: 16, lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
          {subtitle}
        </p>

        {/* Filter Pills */}
        {showFilters && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            flexWrap: 'wrap',
            marginTop: 24,
          }}>
            {['All', '2BHK', '3BHK', 'Villa', 'Plot', 'Commercial'].map(f => {
              const active = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 9999,
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    background: active ? '#16A34A' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#0D331A',
                    border: active ? '1.5px solid #16A34A' : '1.5px solid #D1D5DB',
                    boxShadow: active ? '0 4px 14px rgba(22,163,74,0.3)' : '0 2px 4px rgba(0,0,0,0.04)',
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Video Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
        gap: 28,
        maxWidth: 1240,
        margin: '0 auto',
        padding: '0 16px',
      }}>
        {displayedReels.map((card, idx) => (
          <PropertyVideoCard
            key={card.id || card._id || `${card.title}-${idx}`}
            card={card}
            onPlayClick={handlePlay}
            onInterestClick={handleInterest}
          />
        ))}
      </div>

      {/* Video Player Modal */}
      <VideoPlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        video={selectedVideo}
        onInterestClick={handleInterest}
      />

      {/* Buyer Interest Modal (OD Realtor) */}
      <InterestFormModal
        isOpen={isInterestModalOpen}
        onClose={() => setIsInterestModalOpen(false)}
        property={interestProperty}
      />

      {/* Buyer Contact Modal (OD Realtors Marketplace) */}
      <BuyerContactModal
        isOpen={isBuyerContactModalOpen}
        onClose={() => setIsBuyerContactModalOpen(false)}
        property={interestProperty}
      />
    </section>
  );
}
