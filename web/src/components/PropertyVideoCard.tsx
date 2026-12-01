"use client";

import React, { useState, useRef, useEffect } from 'react';
import { SocialIconButton } from './ui/SocialIconButton';
import { Button } from './ui/Button';

export interface PropertyVideoCardData {
  id: string;
  _id?: string;
  title: string;
  location?: string;
  city?: string;
  price?: string;
  propertyType?: string;
  bhk?: string;
  area?: string;
  reraNumber?: string;
  thumbnailUrl?: string;
  videoUrl: string;
  instagramUrl?: string;
  facebookUrl?: string;
  whatsappNumber?: string;
  brand?: 'realtor' | 'realtors';
  status?: string;
  isFeatured?: boolean;
  description?: string;
}

export interface PropertyVideoCardProps {
  card: PropertyVideoCardData;
  onPlayClick: (card: PropertyVideoCardData) => void;
  onInterestClick: (card: PropertyVideoCardData) => void;
}

export function PropertyVideoCard({ card, onPlayClick, onInterestClick }: PropertyVideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isRealtor = card.brand !== 'realtors';
  const isSold = card.status === 'Sold' || card.status === 'Sold Out';

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <div
      onMouseEnter={() => {
        setIsHovered(true);
        if (videoRef.current) videoRef.current.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      style={{
        background: '#FFFFFF',
        borderRadius: 20,
        overflow: 'hidden',
        border: isHovered
          ? (isRealtor ? '1px solid #C9A84C' : '1px solid #266626')
          : '1px solid rgba(0,0,0,0.08)',
        boxShadow: isHovered
          ? (isRealtor ? '0 16px 36px rgba(201,168,76,0.22)' : '0 16px 36px rgba(38,102,38,0.2)')
          : '0 4px 16px rgba(0,0,0,0.06)',
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Autoplaying Video / Thumbnail Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '62%', // 16:10 aspect
          background: '#0D1F12',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
        onClick={() => onPlayClick(card)}
      >
        {card.videoUrl ? (
          <video
            ref={videoRef}
            src={card.videoUrl}
            poster={card.thumbnailUrl}
            autoPlay
            loop
            muted
            playsInline
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
            }}
          />
        ) : (
          <img
            src={card.thumbnailUrl || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'}
            alt={card.title}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
            }}
          />
        )}

        {/* Subtle Dark gradient overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(13,31,18,0.7) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.45) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Top Badges (No container background, no border - pure crisp typography) */}
        <div style={{
          position: 'absolute',
          top: 14,
          left: 14,
          right: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 2,
          pointerEvents: 'none',
        }}>
          {isSold ? (
            <span style={{
              background: '#DC2626',
              color: '#FFFFFF',
              padding: '4px 12px',
              borderRadius: 8,
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              boxShadow: '0 4px 12px rgba(220,38,38,0.5)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FFFFFF' }} />
              <span>SOLD OUT</span>
            </span>
          ) : card.isFeatured ? (
            <span style={{
              color: '#FACC15',
              fontWeight: 900,
              fontSize: 12,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textShadow: '0 2px 6px rgba(0,0,0,0.9), 0 0 12px rgba(250,204,21,0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}>
              ★ Featured
            </span>
          ) : (
            <span style={{
              color: isRealtor ? '#DFC06A' : '#4ADE80',
              fontWeight: 900,
              fontSize: 12,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textShadow: '0 2px 6px rgba(0,0,0,0.9)',
            }}>
              {isRealtor ? 'OD REALTOR' : 'OD REALTORS'}
            </span>
          )}

          {card.reraNumber && (
            <span style={{
              color: '#38BDF8',
              fontWeight: 900,
              fontSize: 12,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textShadow: '0 2px 6px rgba(0,0,0,0.9)',
            }}>
              RERA ✓
            </span>
          )}
        </div>
      </div>

      {/* Card Details Body */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, gap: 12 }}>
        {/* Title & Price Header */}
        <div>
          <h4 style={{
            fontSize: 18,
            fontWeight: 700,
            color: '#1A1C18',
            margin: '0 0 4px 0',
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {card.title}
          </h4>
          {card.location && (
            <div style={{ color: '#4A5568', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>📍 {card.location}{card.city && !card.location.toLowerCase().includes(card.city.toLowerCase()) ? `, ${card.city}` : ''}</span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${card.location}, ${card.city || 'Odisha'}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                title="View exact location on Google Maps"
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#16A34A',
                  transition: 'transform 0.2s ease, color 0.2s ease',
                  cursor: 'pointer',
                  padding: '2px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.25)';
                  e.currentTarget.style.color = '#15803D';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.color = '#16A34A';
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </a>
            </div>
          )}
        </div>

        {/* Price & Specs row */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
          <div style={{
            color: isRealtor ? '#A8831C' : '#266626',
            fontSize: 20,
            fontWeight: 800,
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}>
            {card.price || 'Price on Request'}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            {card.bhk && (
              <span
                style={{
                  color: '#16A34A',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '13px',
                  letterSpacing: '0.04em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#16A34A',
                    boxShadow: '0 0 6px rgba(22, 163, 74, 0.4)',
                  }}
                  className="animate-pulse"
                />
                {card.bhk}
              </span>
            )}
            {card.area && (
              <span
                style={{
                  color: '#16A34A',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '13px',
                  letterSpacing: '0.04em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#16A34A',
                    boxShadow: '0 0 6px rgba(22, 163, 74, 0.4)',
                  }}
                  className="animate-pulse"
                />
                {card.area}
              </span>
            )}
          </div>
        </div>

        <div style={{ height: 1, background: '#EDF2F7', margin: '2px 0' }} />

        {/* Social Sharing & Connect Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#718096', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Direct Connect:
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {card.instagramUrl ? (
              <SocialIconButton
                type="instagram"
                href={card.instagramUrl}
                size="sm"
                title="View Reel on Instagram"
              />
            ) : null}

            {card.facebookUrl ? (
              <SocialIconButton
                type="facebook"
                href={card.facebookUrl}
                size="sm"
                title="View on Facebook"
              />
            ) : null}

            <SocialIconButton
              type="whatsapp"
              phone={card.whatsappNumber}
              propertyTitle={card.title}
              size="sm"
              title="Chat on WhatsApp"
            />
          </div>
        </div>

        {/* Compact Primary Action Button */}
        <div style={{ marginTop: 4, display: 'flex', justifyContent: 'flex-start' }}>
          {isSold ? (
            <button
              disabled
              style={{
                background: '#FEE2E2',
                color: '#991B1B',
                border: '1px solid #F87171',
                borderRadius: 12,
                padding: '8px 18px',
                fontSize: 12,
                fontWeight: 900,
                cursor: 'not-allowed',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                letterSpacing: '0.05em',
                boxShadow: '0 2px 6px rgba(239,68,68,0.15)',
                opacity: 0.9,
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#DC2626' }} />
              <span>SOLD OUT</span>
            </button>
          ) : (
            <button
              onClick={() => onInterestClick(card)}
              style={{
                background: isRealtor ? '#0D331A' : '#16A34A',
                color: isRealtor ? '#DFC06A' : '#FFFFFF',
                border: isRealtor ? '1px solid rgba(201,168,76,0.35)' : '1px solid rgba(22,163,74,0.35)',
                borderRadius: 12,
                padding: '8px 18px',
                fontSize: 12,
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
              }}
            >
              <span>{isRealtor ? "I'm Interested · Callback" : "Contact Seller"}</span>
              <span style={{ fontSize: 13 }}>→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
