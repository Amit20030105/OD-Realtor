"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';

export function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '92vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at 50% 20%, #173B25 0%, #0D1F12 55%, #050B07 100%)',
      padding: '120px 20px 80px',
      overflow: 'hidden',
      color: '#FFFFFF',
      textAlign: 'center',
    }}>
      {/* Background glow orbs */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '20%',
        width: 380,
        height: 380,
        borderRadius: '50%',
        background: 'rgba(201, 168, 76, 0.08)',
        filter: 'blur(90px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '15%',
        width: 440,
        height: 440,
        borderRadius: '50%',
        background: 'rgba(38, 102, 38, 0.15)',
        filter: 'blur(100px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1060,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 28,
      }}>
        {/* Brand Showcase Tag */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 18px',
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(201,168,76,0.3)',
          borderRadius: 9999,
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}>
          <span style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#22C55E',
            boxShadow: '0 0 10px #22C55E'
          }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#DFC06A', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Official Real Estate Group of Odisha
          </span>
        </div>

        {/* Both Logos Floating Presentation */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          flexWrap: 'wrap',
          background: 'rgba(0,0,0,0.35)',
          padding: '16px 32px',
          borderRadius: 24,
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img
              src="/realtor.png"
              alt="OD Realtor"
              style={{ height: 60, width: 'auto', objectFit: 'contain', borderRadius: 8 }}
            />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#DFC06A', letterSpacing: '0.08em' }}>
              OD REALTOR (OWN INVENTORY)
            </span>
          </div>

          <div style={{ width: 1, height: 48, background: 'rgba(201,168,76,0.3)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img
              src="/realtors.png"
              alt="OD Realtors"
              style={{ height: 60, width: 'auto', objectFit: 'contain', borderRadius: 8 }}
            />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#95D5B2', letterSpacing: '0.08em' }}>
              OD REALTORS (OPEN MARKETPLACE)
            </span>
          </div>
        </div>

        {/* Main H1 Headline */}
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 'clamp(36px, 6vw, 68px)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-0.025em',
          margin: 0,
          background: 'linear-gradient(135deg, #FFFFFF 30%, #DFC06A 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Odisha&apos;s Most Trusted Property Network
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(15px, 2.2vw, 19px)',
          color: '#A8C5A8',
          maxWidth: 820,
          lineHeight: 1.65,
          margin: 0,
        }}>
          Whether you want handpicked luxury villas from <strong style={{ color: '#DFC06A' }}>OD Realtor</strong> or want to buy and sell on the open marketplace of <strong style={{ color: '#95D5B2' }}>OD Realtors</strong> — we give you verified properties, transparent pricing, and 100% legal security.
        </p>

        {/* Dual CTA Buttons */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          flexWrap: 'wrap',
          marginTop: 8,
        }}>
          <Button
            href="/realtor"
            variant="gold"
            size="lg"
            style={{ minWidth: 240 }}
          >
            🏢 Explore OD Realtor (Verified Stock) →
          </Button>

          <Button
            href="/realtors"
            variant="green"
            size="lg"
            style={{ minWidth: 240 }}
          >
            🌐 Explore OD Realtors (Marketplace) →
          </Button>
        </div>

        {/* Trust Badges Strip */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 20,
          width: '100%',
          maxWidth: 880,
          marginTop: 28,
          paddingTop: 28,
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div>
            <div style={{ color: '#DFC06A', fontSize: 24, fontWeight: 800 }}>500+</div>
            <div style={{ color: '#A8C5A8', fontSize: 12, fontWeight: 600 }}>Properties Sold</div>
          </div>
          <div>
            <div style={{ color: '#DFC06A', fontSize: 24, fontWeight: 800 }}>100%</div>
            <div style={{ color: '#A8C5A8', fontSize: 12, fontWeight: 600 }}>RERA Verified</div>
          </div>
          <div>
            <div style={{ color: '#DFC06A', fontSize: 24, fontWeight: 800 }}>15+ Yrs</div>
            <div style={{ color: '#A8C5A8', fontSize: 12, fontWeight: 600 }}>Odisha Trust</div>
          </div>
          <div>
            <div style={{ color: '#DFC06A', fontSize: 24, fontWeight: 800 }}>₹500 Cr+</div>
            <div style={{ color: '#A8C5A8', fontSize: 12, fontWeight: 600 }}>Portfolio Managed</div>
          </div>
        </div>
      </div>
    </section>
  );
}
