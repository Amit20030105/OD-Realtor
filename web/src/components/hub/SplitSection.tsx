"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';

export function SplitSection() {
  return (
    <section style={{
      padding: '80px 20px',
      background: '#0D1F12',
      color: '#FFFFFF',
      borderTop: '1px solid rgba(201,168,76,0.2)',
      borderBottom: '1px solid rgba(201,168,76,0.2)',
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <span style={{
            color: '#DFC06A',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 8,
          }}>
            In-Depth Brand Comparison
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 12px 0',
          }}>
            How Both Brands Serve Your Needs
          </h2>
          <p style={{ color: '#A8C5A8', fontSize: 15, maxWidth: 650, margin: '0 auto' }}>
            A unified group with two distinct workflows designed for every kind of property seeker and seller in Odisha.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: 36,
        }}>
          {/* LEFT: OD REALTOR */}
          <div style={{
            background: 'rgba(27,94,53,0.18)',
            border: '1px solid rgba(201,168,76,0.3)',
            borderRadius: 20,
            padding: '36px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <img
                  src="/realtor.png"
                  alt="OD Realtor"
                  style={{ height: 48, width: 'auto', objectFit: 'contain', borderRadius: 6 }}
                />
                <div>
                  <h3 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#DFC06A' }}>
                    OD Realtor
                  </h3>
                  <span style={{ fontSize: 12, color: '#95D5B2', fontWeight: 600 }}>
                    Direct Developer & Portfolio Sales
                  </span>
                </div>
              </div>

              <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '18px',
                borderRadius: 14,
                marginBottom: 20,
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <div style={{ color: '#DFC06A', fontWeight: 700, fontSize: 13, marginBottom: 10 }}>
                  PRIMARY ROLE & CAPABILITIES:
                </div>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: '0 0 10px 0' }}>
                  • OD Realtor holds title or exclusive mandates for all properties displayed.
                </p>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: '0 0 10px 0' }}>
                  • Zero brokerage charges on developer-direct inventory.
                </p>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: '0 0 10px 0' }}>
                  • Complete architect & civil engineer quality audit reports provided.
                </p>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                  • Dedicated relationship manager for paper verification, loans & registration.
                </p>
              </div>
            </div>

            <Button
              href="/realtor"
              variant="gold"
              size="md"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Browse OD Realtor Properties →
            </Button>
          </div>

          {/* RIGHT: OD REALTORS */}
          <div style={{
            background: 'rgba(38,102,38,0.18)',
            border: '1px solid rgba(38,102,38,0.4)',
            borderRadius: 20,
            padding: '36px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <img
                  src="/realtors.png"
                  alt="OD Realtors"
                  style={{ height: 48, width: 'auto', objectFit: 'contain', borderRadius: 6 }}
                />
                <div>
                  <h3 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#7DC67D' }}>
                    OD Realtors
                  </h3>
                  <span style={{ fontSize: 12, color: '#A8C5A8', fontWeight: 600 }}>
                    Open Verified Regional Marketplace
                  </span>
                </div>
              </div>

              <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '18px',
                borderRadius: 14,
                marginBottom: 20,
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <div style={{ color: '#7DC67D', fontWeight: 700, fontSize: 13, marginBottom: 10 }}>
                  PRIMARY ROLE & CAPABILITIES:
                </div>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: '0 0 10px 0' }}>
                  • Property owners can submit resale flats, commercial plots, and ancestral houses.
                </p>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: '0 0 10px 0' }}>
                  • Every listing is vetted by the OD Realtors verification desk before publication.
                </p>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: '0 0 10px 0' }}>
                  • Verified brokers in Bhubaneswar, Cuttack & Puri can onboard clients.
                </p>
                <p style={{ color: '#E2E8F0', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                  • Buyer requests are captured securely and shared only upon confirmation.
                </p>
              </div>
            </div>

            <Button
              href="/realtors"
              variant="green"
              size="md"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Enter OD Realtors Marketplace →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
