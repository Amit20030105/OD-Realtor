"use client";

import React from 'react';
import { HubNavbar } from '@/components/hub/HubNavbar';
import { HubFooter } from '@/components/hub/HubFooter';
import { PropertyVideoGrid } from '@/components/sections/PropertyVideoGrid';
import { FloatingRequirementBar } from '@/components/FloatingRequirementBar';

export default function ReelsPage() {
  return (
    <div
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F2 20%, #F1F7F3 50%, #E2EFE6 100%)',
        minHeight: '100vh',
        color: '#0D331A',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <HubNavbar />

      <main style={{ paddingTop: '100px', paddingBottom: '80px' }}>
        <section
          style={{
            maxWidth: 1300,
            margin: '0 auto',
            padding: '30px 24px 20px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 18px',
              borderRadius: 9999,
              background: 'rgba(22, 163, 74, 0.1)',
              border: '1.5px solid rgba(22, 163, 74, 0.25)',
              color: '#15803D',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            🎬 Cinematic Property Tours
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 800,
              lineHeight: 1.15,
              margin: '0 0 16px 0',
              color: '#0D331A',
            }}
          >
            Video Walkthroughs &amp; Vertical Reels
          </h1>

          <p
            style={{
              fontSize: 'clamp(14px, 1.8vw, 17px)',
              color: '#2D5A43',
              maxWidth: 720,
              margin: '0 auto 40px',
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            Experience our 10,000-crore real estate portfolio through immersive 4K video tours, floor plan breakdowns, and social reels.
          </p>
        </section>

        <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px' }}>
          <PropertyVideoGrid
            brand="all"
            title="Browse All Property Video Walkthroughs"
            subtitle="Hover to preview, click to open full-screen HD tour with property specifications and instant WhatsApp connect."
            limit={24}
          />
        </section>
      </main>

      <HubFooter />
      <FloatingRequirementBar />
    </div>
  );
}
