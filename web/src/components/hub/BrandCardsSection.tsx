"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';

export function BrandCardsSection() {
  const [hoveredCard, setHoveredCard] = useState<'realtor' | 'realtors' | null>(null);

  return (
    <section style={{
      padding: '90px 20px',
      background: '#FAFAF8',
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 54 }}>
          <span style={{
            color: '#1B5E35',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 8,
          }}>
            Our Two Dedicated Pillars
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(30px, 4vw, 46px)',
            fontWeight: 800,
            color: '#0A2E18',
            margin: '0 0 14px 0',
            letterSpacing: '-0.02em',
          }}>
            Choose Your Real Estate Experience
          </h2>
          <p style={{
            color: '#4A5568',
            fontSize: 16,
            maxWidth: 720,
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            Select whether you want to explore our directly owned premium inventory with end-to-end guidance, or browse and list on our open property marketplace.
          </p>
        </div>

        {/* 2 Big Brand Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 32,
        }}>
          {/* LEFT: OD REALTOR CARD */}
          <div
            onMouseEnter={() => setHoveredCard('realtor')}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              background: '#FFFFFF',
              borderRadius: 24,
              padding: '40px 32px',
              border: hoveredCard === 'realtor' ? '2px solid #C9A84C' : '1px solid rgba(201,168,76,0.25)',
              boxShadow: hoveredCard === 'realtor'
                ? '0 24px 60px rgba(201,168,76,0.25)'
                : '0 8px 30px rgba(0,0,0,0.06)',
              transform: hoveredCard === 'realtor' ? 'translateY(-8px)' : 'translateY(0)',
              transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top accent pill */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: 'linear-gradient(90deg, #1B5E35, #C9A84C)',
            }} />

            <div>
              {/* Logo on top */}
              <div style={{
                background: '#0D1F12',
                padding: '18px 24px',
                borderRadius: 16,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 24,
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
              }}>
                <img
                  src="/realtor.png"
                  alt="OD Realtor Logo"
                  style={{ height: 64, width: 'auto', objectFit: 'contain' }}
                />
              </div>

              <div style={{
                fontSize: 12,
                fontWeight: 800,
                color: '#C9A84C',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}>
                Exclusive Inventory
              </div>

              <h3 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 28,
                fontWeight: 800,
                color: '#1B5E35',
                margin: '0 0 12px 0',
              }}>
                OD Realtor
              </h3>

              <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
                Our proprietary collection of premium residential and commercial developments. Properties that we have acquired, vetted, or directly constructed for discerning buyers.
              </p>

              {/* Container: What we do */}
              <div style={{
                background: 'rgba(27,94,53,0.05)',
                border: '1px solid rgba(27,94,53,0.15)',
                borderRadius: 16,
                padding: '20px',
                marginBottom: 28,
              }}>
                <div style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#1B5E35',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 14,
                }}>
                  What We Do at OD Realtor:
                </div>

                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}>
                  {[
                    'Direct sale of OD Realtor’s verified property inventory',
                    '100% Clear title, RERA registered & lawyer audited',
                    'Guided chauffeur-driven site inspections',
                    'Pre-approved home loans from SBI, HDFC & leading banks',
                    'End-to-end stamp duty, registration & mutation support',
                  ].map((item, idx) => (
                    <li key={idx} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      fontSize: 13,
                      color: '#2D3748',
                      lineHeight: 1.4,
                    }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        background: '#C9A84C',
                        color: '#0A2E18',
                        fontSize: 11,
                        fontWeight: 900,
                        flexShrink: 0,
                        marginTop: 1,
                      }}>
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button
              href="/realtor"
              variant="gold"
              size="lg"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Enter OD Realtor (Verified Stock) →
            </Button>
          </div>

          {/* RIGHT: OD REALTORS CARD */}
          <div
            onMouseEnter={() => setHoveredCard('realtors')}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              background: '#FFFFFF',
              borderRadius: 24,
              padding: '40px 32px',
              border: hoveredCard === 'realtors' ? '2px solid #266626' : '1px solid rgba(38,102,38,0.25)',
              boxShadow: hoveredCard === 'realtors'
                ? '0 24px 60px rgba(38,102,38,0.22)'
                : '0 8px 30px rgba(0,0,0,0.06)',
              transform: hoveredCard === 'realtors' ? 'translateY(-8px)' : 'translateY(0)',
              transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top accent pill */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: 'linear-gradient(90deg, #266626, #5AAD5A)',
            }} />

            <div>
              {/* Logo on top */}
              <div style={{
                background: '#F5F9F5',
                padding: '18px 24px',
                borderRadius: 16,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 24,
                border: '1px solid rgba(38,102,38,0.2)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
              }}>
                <img
                  src="/realtors.png"
                  alt="OD Realtors Logo"
                  style={{ height: 64, width: 'auto', objectFit: 'contain' }}
                />
              </div>

              <div style={{
                fontSize: 12,
                fontWeight: 800,
                color: '#266626',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}>
                Open Community Marketplace
              </div>

              <h3 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 28,
                fontWeight: 800,
                color: '#163716',
                margin: '0 0 12px 0',
              }}>
                OD Realtors
              </h3>

              <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
                Odisha&apos;s open real estate network where independent owners, verified brokers, and sellers list properties, and buyers discover authentic regional deals.
              </p>

              {/* Container: What we do */}
              <div style={{
                background: 'rgba(38,102,38,0.05)',
                border: '1px solid rgba(38,102,38,0.15)',
                borderRadius: 16,
                padding: '20px',
                marginBottom: 28,
              }}>
                <div style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#266626',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 14,
                }}>
                  What We Do at OD Realtors:
                </div>

                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}>
                  {[
                    'Any property owner or broker in Odisha can request a listing',
                    'Admin team personally inspects & validates every submission',
                    'Zero fake listings — strict approval process before going live',
                    'Buyers can inquire directly with seller or through our desk',
                    'Covers Bhubaneswar, Cuttack, Puri, Rourkela & Sambalpur',
                  ].map((item, idx) => (
                    <li key={idx} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      fontSize: 13,
                      color: '#2D3748',
                      lineHeight: 1.4,
                    }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        background: '#266626',
                        color: '#FFFFFF',
                        fontSize: 11,
                        fontWeight: 900,
                        flexShrink: 0,
                        marginTop: 1,
                      }}>
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button
              href="/realtors"
              variant="green"
              size="lg"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Enter OD Realtors (Marketplace) →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
