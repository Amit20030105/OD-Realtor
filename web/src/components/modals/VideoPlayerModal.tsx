"use client";

import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { SocialIconButton } from '../ui/SocialIconButton';
import { Badge } from '../ui/Badge';

export interface VideoModalData {
  id: string;
  title: string;
  price?: string;
  location?: string;
  city?: string;
  propertyType?: string;
  bhk?: string;
  area?: string;
  reraNumber?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  whatsappNumber?: string;
  brand?: 'realtor' | 'realtors';
  description?: string;
}

export interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  video: VideoModalData | null;
  onInterestClick: (video: VideoModalData) => void;
}

export function VideoPlayerModal({ isOpen, onClose, video, onInterestClick }: VideoPlayerModalProps) {
  if (!video) return null;

  const isYouTube = video.videoUrl.includes('youtube.com') || video.videoUrl.includes('youtu.be');
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (url.includes('watch?v=')) {
      const id = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    return url;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={video.title}
      subtitle={video.location ? `📍 ${video.location}${video.city ? `, ${video.city}` : ''}` : undefined}
      size="xl"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Video Player Box */}
        <div style={{
          position: 'relative',
          width: '100%',
          paddingTop: '56.25%', // 16:9 Aspect Ratio
          background: '#000000',
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
        }}>
          {isYouTube ? (
            <iframe
              src={getEmbedUrl(video.videoUrl)}
              title={video.title}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none',
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={video.videoUrl}
              poster={video.thumbnailUrl}
              controls
              autoPlay
              playsInline
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          )}
        </div>

        {/* Property Specs Strip */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '14px 18px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 14,
          border: '1px solid rgba(201,168,76,0.25)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {video.price && (
              <span style={{
                color: '#DFC06A',
                fontSize: 22,
                fontWeight: 800,
                fontFamily: "'Playfair Display', Georgia, serif"
              }}>
                {video.price}
              </span>
            )}
            {video.bhk && <Badge variant="realtor">{video.bhk}</Badge>}
            {video.area && <Badge variant="new">📐 {video.area}</Badge>}
            {video.reraNumber && <Badge variant="rera">✓ RERA: {video.reraNumber}</Badge>}
          </div>

          {/* Social Row inside Modal */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ color: '#A8C5A8', fontSize: 12, fontWeight: 600 }}>Share / Connect:</span>
            {video.instagramUrl && (
              <SocialIconButton type="instagram" href={video.instagramUrl} size="sm" />
            )}
            {video.facebookUrl && (
              <SocialIconButton type="facebook" href={video.facebookUrl} size="sm" />
            )}
            <SocialIconButton
              type="whatsapp"
              phone={video.whatsappNumber}
              propertyTitle={video.title}
              size="sm"
            />
          </div>
        </div>

        {video.description && (
          <p style={{ color: '#E2E8F0', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
            {video.description}
          </p>
        )}

        {/* CTA Button */}
        <Button
          variant="gold"
          size="lg"
          onClick={() => {
            onClose();
            onInterestClick(video);
          }}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {video.brand === 'realtors' ? 'Contact Seller / Schedule Visit →' : 'I\'m Interested — Schedule a Site Visit →'}
        </Button>
      </div>
    </Modal>
  );
}
