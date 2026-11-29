"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import env from '@/config/env';
import { getApiUrl } from '@/lib/api';

function ContactSectionContent() {
  const searchParams = useSearchParams();
  const brandQuery = searchParams?.get('brand');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState(brandQuery === 'realtors' ? 'realtors' : 'realtor');
  const [role, setRole] = useState<'buyer' | 'seller' | 'broker'>('buyer');
  const [propertyType, setPropertyType] = useState('3BHK');
  const [budget, setBudget] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (brandQuery === 'realtors' || brandQuery === 'realtor') {
      setBrand(brandQuery);
    }
  }, [brandQuery]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      setError('Please provide your name and phone number');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch(getApiUrl('/api/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          brand,
          role,
          propertyType,
          budget,
          meetingDate: meetingDate ? new Date(meetingDate) : undefined,
          message,
        })
      });

      const data = await res.json();
      if (!res.ok || data.success === false) {
        throw new Error(data.error || 'Failed to submit enquiry');
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFullName('');
        setEmail('');
        setPhone('');
        setBudget('');
        setMeetingDate('');
        setMessage('');
      }, 3000);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact-section"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white text-[#0D331A]"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0D331A] bg-[#0D331A]/5 px-4 py-1.5 rounded-full mb-3">
            Reach Out Directly
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D331A] tracking-tight mt-2"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Get In Touch With OD Group
          </h2>
          <p className="text-[#0D331A]/65 text-base max-w-xl mx-auto mt-3">
            Looking to buy a dream home, list a property for sale, or schedule a physical site visit? Our advisory team will reach back within 24 hours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left Column: Office Contacts */}
          <div className="bg-[#F8FAF9] rounded-3xl border border-[#0D331A]/10 p-8 sm:p-10 flex flex-col gap-8 shadow-sm">
            <div>
              <h3
                className="text-2xl font-extrabold text-[#0D331A] mb-2 tracking-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                OD Realtor Headquarters
              </h3>
              <p className="text-[#0D331A]/65 text-sm leading-relaxed">
                Serving Bhubaneswar, Cuttack, Puri, Rourkela and the entire state of Odisha.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <span style={{
                  fontSize: 18,
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: '#FEF3C7',
                  border: '1px solid #FDE68A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  📍
                </span>
                <div>
                  <div style={{ color: '#0D331A', fontWeight: 800, fontSize: 14 }}>Corporate Office</div>
                  <div style={{ color: '#374151', fontSize: 14, marginTop: 3, fontWeight: 500, lineHeight: 1.5 }}>
                    Plot No. 142/A, Infocity Avenue, Patia, Bhubaneswar, Odisha — 751024
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <span style={{
                  fontSize: 18,
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: '#DCFCE7',
                  border: '1px solid #BBF7D0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  📞
                </span>
                <div>
                  <div style={{ color: '#0D331A', fontWeight: 800, fontSize: 14 }}>Direct Line / Site Visit Desk</div>
                  <div style={{ color: '#374151', fontSize: 14, marginTop: 3, fontWeight: 500 }}>
                    +91 94370 12345 / +91 78945 67890
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <span style={{
                  fontSize: 18,
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: '#E0F2FE',
                  border: '1px solid #BAE6FD',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  ✉️
                </span>
                <div>
                  <div style={{ color: '#0D331A', fontWeight: 800, fontSize: 14 }}>Email Inquiries</div>
                  <div style={{ color: '#374151', fontSize: 14, marginTop: 3, fontWeight: 500 }}>
                    contact@odrealtor.com / sales@odrealtors.com
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <span style={{
                  fontSize: 18,
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: '#FEF9C3',
                  border: '1px solid #FEF08A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  🕐
                </span>
                <div>
                  <div style={{ color: '#0D331A', fontWeight: 800, fontSize: 14 }}>Operating Hours</div>
                  <div style={{ color: '#374151', fontSize: 14, marginTop: 3, fontWeight: 500, lineHeight: 1.5 }}>
                    Monday – Saturday: 9:30 AM – 7:30 PM (Sunday Site Visits By Appointment)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="bg-white border-2 border-[#0D331A]/10 rounded-3xl p-8 sm:p-10 shadow-xl">
            {success ? (
              <div style={{ textAlign: 'center', padding: '40px 10px' }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '50%',
                  background: '#DCFCE7', border: '2px solid #16A34A',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px', color: '#16A34A', fontSize: 28,
                }}>
                  ✓
                </div>
                <h4 style={{ color: '#0D331A', fontSize: 22, fontWeight: 800, margin: '0 0 8px 0' }}>
                  Enquiry Submitted Successfully!
                </h4>
                <p style={{ color: '#4B5563', fontSize: 14, margin: 0 }}>
                  Thank you, {fullName}. Our property manager will connect with you via call or WhatsApp.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
                  <Input
                    label="Your Name"
                    placeholder="e.g. Deepak Kumar Sahoo"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    required
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="deepak@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />

                  <Select
                    label="Select Brand Desk"
                    value={brand}
                    onChange={e => setBrand(e.target.value)}
                    options={[
                      { value: 'realtor', label: 'OD Realtor (Own Stock)' },
                      { value: 'realtors', label: 'OD Realtors (Marketplace)' }
                    ]}
                  />
                </div>

                {/* Role Radio Pills */}
                <div>
                  <label style={{
                    color: '#0D331A',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: 8,
                  }}>
                    I am a:
                  </label>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {(['buyer', 'seller', 'broker'] as const).map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        style={{
                          padding: '10px 18px',
                          borderRadius: 10,
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: 'pointer',
                          background: role === r ? '#16A34A' : '#F3F4F6',
                          color: role === r ? '#FFFFFF' : '#1F2937',
                          border: role === r ? '1.5px solid #16A34A' : '1.5px solid #D1D5DB',
                          boxShadow: role === r ? '0 4px 12px rgba(22, 163, 74, 0.25)' : 'none',
                          transition: 'all 0.2s ease',
                          textTransform: 'capitalize',
                        }}
                      >
                        {r === 'buyer' ? '👤 Property Buyer' : r === 'seller' ? '🏠 Property Seller' : '🤝 Registered Broker'}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
                  <Select
                    label="Property Category"
                    value={propertyType}
                    onChange={e => setPropertyType(e.target.value)}
                    options={[
                      { value: '1BHK', label: '1 BHK Apartment' },
                      { value: '2BHK', label: '2 BHK Apartment' },
                      { value: '3BHK', label: '3 BHK Luxury Apartment' },
                      { value: 'Villa', label: 'Duplex / Independent Villa' },
                      { value: 'Plot', label: 'Approved Residential Plot' },
                      { value: 'Commercial', label: 'Commercial Office / Space' }
                    ]}
                  />

                  <Input
                    label="Expected Budget"
                    placeholder="e.g. ₹60-90 Lakh"
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                  />
                </div>

                <DatePicker
                  label="Preferred Meeting / Site Visit Date"
                  value={meetingDate}
                  onChange={e => setMeetingDate(e.target.value)}
                  helper="When would you like our advisor to meet or call you?"
                />

                <Textarea
                  label="Message / Property Details"
                  placeholder="Share details about the property you want to buy, sell or inspect..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows={2}
                />

                {error && (
                  <div style={{
                    background: '#FEE2E2',
                    border: '1.5px solid #FCA5A5',
                    borderRadius: 10,
                    padding: '10px 14px',
                    color: '#B91C1C',
                    fontSize: 13,
                    fontWeight: 600,
                  }}>
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  loading={loading}
                  style={{
                    width: '100%',
                    marginTop: 8,
                    background: 'linear-gradient(135deg, #16A34A, #15803D)',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '16px',
                    boxShadow: '0 8px 24px rgba(22, 163, 74, 0.3)',
                    border: 'none',
                  }}
                >
                  Submit Enquiry — Connect With Us →
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <Suspense fallback={<div className="py-20 bg-white" />}>
      <ContactSectionContent />
    </Suspense>
  );
}
