"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { HubNavbar } from '@/components/hub/HubNavbar';
import { HubFooter } from '@/components/hub/HubFooter';
import { FloatingRequirementBar } from '@/components/FloatingRequirementBar';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function EventsPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('Odisha Mega Property Expo 2026');
  const [registered, setRegistered] = useState(false);

  const events = [
    {
      id: 'expo-2026',
      badge: 'FEATURED STATE EVENT',
      title: 'Odisha Mega Property Expo 2026',
      date: 'March 14–16, 2026 • 10:00 AM – 8:00 PM',
      venue: 'Janata Maidan, Chandrasekharpur, Bhubaneswar',
      desc: 'The largest real estate showcase in Eastern India featuring 60+ RERA-approved builders, zero-brokerage spot bookings, and instant spot loan sanctions by SBI and HDFC.',
      highlights: ['Spot Discount up to ₹2 Lakh', 'Chauffeured Site Visits', 'Bank Loan Pavilion', 'Free Legal Consultations'],
      brand: 'both',
    },
    {
      id: 'villa-preview',
      badge: 'OD REALTOR PRIVATE LAUNCH',
      title: 'Sovereign Villa Exclusive VIP Preview',
      date: 'Every Saturday & Sunday • 11:00 AM – 5:00 PM',
      venue: 'Royal Palms Site Experience Centre, Patia, Infocity',
      desc: 'Private walkthroughs of completed duplex villas with furnished sample houses. Experience smart home automation, Italian marble finishes, and private courtyard pools.',
      highlights: ['Sample Villa Walkthrough', 'One-on-One Architect Meeting', 'High-Tea Reception', 'Exclusive Pre-Launch Pricing'],
      brand: 'realtor',
    },
    {
      id: 'nri-summit',
      badge: 'GLOBAL INVESTOR FORUM',
      title: 'Odisha Diaspora & NRI Real Estate Summit',
      date: 'April 20, 2026 • Hybrid (Zoom Live + Hotel Mayfair BBSR)',
      venue: 'Mayfair Lagoon, Bhubaneswar & Virtual Worldwide',
      desc: 'Tailored for Non-Resident Odias seeking commercial rental assets and luxury retirement villas in Bhubaneswar, Cuttack, and Puri. Legal inheritance and tax advisory included.',
      highlights: ['8-10% Rental Yield Assets', 'Digital Power of Attorney Guidance', 'Double Taxation Advisory', 'Live 360° Video Q&A'],
      brand: 'realtor',
    },
    {
      id: 'resale-mela',
      badge: 'OD REALTORS MARKETPLACE',
      title: 'Bhubaneswar Affordable Resale Housing Mela',
      date: 'First Sunday of Every Month',
      venue: 'OD Realtors Hub, Khandagiri Square, Bhubaneswar',
      desc: 'Direct interaction mela between verified flat owners and home buyers. No middleman, direct price negotiations, and on-the-spot document checks by our legal team.',
      highlights: ['₹35L to ₹75L Flats Available', 'Direct Owner Meeting', 'On-Spot Title Verification', 'Zero Middlemen Interference'],
      brand: 'realtors',
    }
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please provide your name and phone number');
      return;
    }
    setRegistered(true);
  };

  return (
    <div
      style={{
        background: '#07150C',
        minHeight: '100vh',
        color: '#FFFFFF',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      }}
    >
      <HubNavbar />

      <main style={{ paddingTop: '100px', paddingBottom: '80px' }}>
        {/* Header */}
        <section
          style={{
            maxWidth: 1300,
            margin: '0 auto',
            padding: '40px 24px 60px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 16px',
              borderRadius: 9999,
              background: 'rgba(201,168,76,0.15)',
              border: '1px solid rgba(201,168,76,0.35)',
              color: '#DFC06A',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            🎪 Real Estate Expos & Launch Events
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(32px, 5vw, 54px)',
              fontWeight: 800,
              lineHeight: 1.15,
              margin: '0 0 20px 0',
              background: 'linear-gradient(135deg, #FFFFFF 40%, #DFC06A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Upcoming Real Estate Events in Odisha
          </h1>

          <p
            style={{
              fontSize: 'clamp(15px, 2vw, 18px)',
              color: '#C0DFD0',
              maxWidth: 780,
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Join OD Realtor Group at premier property expositions, exclusive villa preview weekends, and peer-to-peer resale melas. Register below for VIP entry passes.
          </p>
        </section>

        {/* Events List */}
        <section
          style={{
            maxWidth: 1300,
            margin: '0 auto',
            padding: '0 24px 80px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
            {events.map(ev => (
              <div
                key={ev.id}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: ev.brand === 'realtor'
                    ? '1px solid rgba(201,168,76,0.35)'
                    : ev.brand === 'realtors'
                    ? '1px solid rgba(38,102,38,0.5)'
                    : '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 24,
                  padding: '36px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: 30,
                  alignItems: 'center',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: 9999,
                      background: 'rgba(201,168,76,0.15)',
                      color: '#DFC06A',
                      width: 'fit-content',
                      border: '1px solid rgba(201,168,76,0.3)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {ev.badge}
                  </span>

                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 24,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      margin: 0,
                    }}
                  >
                    {ev.title}
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                    <div style={{ color: '#DFC06A', fontWeight: 700 }}>📅 {ev.date}</div>
                    <div style={{ color: '#95D5B2' }}>📍 {ev.venue}</div>
                  </div>

                  <p style={{ color: '#C0DFD0', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                    {ev.desc}
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 18,
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                  }}
                >
                  <div style={{ fontSize: 12, color: '#A8C5A8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Event Highlights & Inclusions
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {ev.highlights.map((h, hidx) => (
                      <div
                        key={hidx}
                        style={{
                          fontSize: 12,
                          color: '#FFFFFF',
                          background: 'rgba(255,255,255,0.05)',
                          padding: '8px 10px',
                          borderRadius: 8,
                          border: '1px solid rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <span style={{ color: '#DFC06A' }}>✓</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedEvent(ev.title);
                      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                    }}
                    style={{
                      marginTop: 6,
                      background: 'linear-gradient(135deg, #C9A84C 0%, #DFC06A 100%)',
                      color: '#0A2E18',
                      fontWeight: 800,
                      fontSize: 13,
                      padding: '12px',
                      borderRadius: 10,
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'center',
                    }}
                  >
                    Claim Free VIP Entry Pass 🎟️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Free Pass Registration Form */}
        <section
          style={{
            maxWidth: 700,
            margin: '0 auto',
            padding: '0 24px',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(27,94,53,0.4) 0%, rgba(13,31,18,0.9) 100%)',
              border: '1px solid rgba(201,168,76,0.35)',
              borderRadius: 24,
              padding: '36px',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 26,
                  color: '#DFC06A',
                  margin: '0 0 8px 0',
                }}
              >
                Register for Free Event Passes
              </h2>
              <p style={{ color: '#C0DFD0', fontSize: 13, margin: 0 }}>
                Receive instant QR Entry Pass on WhatsApp & email.
              </p>
            </div>

            {registered ? (
              <div
                style={{
                  background: 'rgba(34,197,94,0.15)',
                  border: '1px solid #22C55E',
                  borderRadius: 14,
                  padding: '24px',
                  textAlign: 'center',
                  color: '#86EFAC',
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>
                  VIP Pass Reserved Successfully!
                </div>
                <div style={{ fontSize: 13 }}>
                  We have sent your entry pass confirmation for <strong>{selectedEvent}</strong> to your WhatsApp ({phone}). See you at the event!
                </div>
              </div>
            ) : (
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ display: 'block', color: '#DFC06A', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                    Select Event
                  </label>
                  <select
                    value={selectedEvent}
                    onChange={e => setSelectedEvent(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'rgba(0,0,0,0.5)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: 10,
                      padding: '12px 14px',
                      color: '#FFFFFF',
                      fontSize: 14,
                    }}
                  >
                    {events.map(ev => (
                      <option key={ev.id} value={ev.title} style={{ background: '#0A2012', color: '#FFFFFF' }}>
                        {ev.title}
                      </option>
                    ))}
                  </select>
                </div>

                <Input
                  label="Your Full Name"
                  placeholder="e.g. Priyaranjan Mohanty"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />

                <Input
                  label="WhatsApp Phone Number"
                  placeholder="e.g. +91 94370 12345"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />

                <Button type="submit" variant="gold" size="lg">
                  Confirm Free Entry Pass 🎟️
                </Button>
              </form>
            )}
          </div>
        </section>
      </main>

      <HubFooter />
      <FloatingRequirementBar />
    </div>
  );
}
