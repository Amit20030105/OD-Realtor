"use client";

import React from 'react';
import { SocialIconButton } from '../ui/SocialIconButton';

const INSTA_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=80',
    title: 'Modern living room interiors',
    likes: '1.4k'
  },
  {
    url: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=600&q=80',
    title: 'Khandagiri Villa facade',
    likes: '2.1k'
  },
  {
    url: 'https://images.unsplash.com/photo-1585128792020-803d29415281?auto=format&fit=crop&w=600&q=80',
    title: 'Master bedroom walkthrough',
    likes: '980'
  },
  {
    url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    title: 'Patia rooftop swimming pool',
    likes: '3.2k'
  },
  {
    url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=600&q=80',
    title: 'Modular Italian kitchen setup',
    likes: '1.8k'
  },
  {
    url: 'https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?auto=format&fit=crop&w=600&q=80',
    title: 'Architectural landscape overview',
    likes: '2.6k'
  }
];

export function InstagramGrid() {
  return (
    <section style={{
      padding: '80px 20px',
      background: '#FAFAF8',
      borderTop: '1px solid #E2E8F0',
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 36,
        }}>
          <div>
            <span style={{
              color: '#1B5E35',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 6,
            }}>
              Visual Journey
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(26px, 3.5vw, 38px)',
              fontWeight: 800,
              color: '#0A2E18',
              margin: 0,
            }}>
              Follow Us on Instagram & Social Media
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#2D3748' }}>@odrealtor</span>
            <SocialIconButton
              type="instagram"
              href="https://instagram.com"
              size="md"
              title="Follow @odrealtor on Instagram"
            />
            <SocialIconButton
              type="facebook"
              href="https://facebook.com"
              size="md"
              title="Follow OD Realtor on Facebook"
            />
            <SocialIconButton
              type="whatsapp"
              size="md"
              title="Chat with OD Realtor"
            />
          </div>
        </div>

        {/* 6 Grid Images */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: 16,
        }}>
          {INSTA_IMAGES.map((img, idx) => (
            <a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'relative',
                paddingTop: '100%', // 1:1 square
                borderRadius: 16,
                overflow: 'hidden',
                display: 'block',
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src={img.url}
                alt={img.title}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />

              {/* Hover overlay with IG icon and likes */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(13, 31, 18, 0.65)',
                  backdropFilter: 'blur(3px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  color: '#FFFFFF',
                  opacity: 0,
                  transition: 'opacity 0.25s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0')}
              >
                <span style={{ fontSize: 24 }}>📸</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>❤️ {img.likes}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
