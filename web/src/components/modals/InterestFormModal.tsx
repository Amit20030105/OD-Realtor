"use client";

import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { DatePicker } from '../ui/DatePicker';
import { Button } from '../ui/Button';
import { getApiUrl } from '@/lib/api';

export interface InterestPropertyData {
  id?: string;
  reelId?: string;
  title: string;
  price?: string;
  location?: string;
  brand?: 'realtor' | 'realtors';
}

export interface InterestFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: InterestPropertyData | null;
}

export function InterestFormModal({ isOpen, onClose, property }: InterestFormModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: any) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!fullName || !phone) {
      setError('Please provide your name and phone number');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch(getApiUrl('/api/buyer-interest'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyTitle: property?.title || 'Selected Property',
          propertyPrice: property?.price,
          propertyLocation: property?.location,
          propertyId: property?.id,
          reelId: property?.reelId,
          brand: property?.brand || 'realtor',
          fullName,
          phone,
          email,
          visitDate: visitDate ? new Date(visitDate) : undefined,
          message,
        })
      });

      const data = await res.json();
      if (!res.ok || data.success === false) {
        throw new Error(data.error || 'Failed to submit interest');
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFullName('');
        setPhone('');
        setEmail('');
        setVisitDate('');
        setMessage('');
        onClose();
      }, 2500);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Schedule a Visit / Get Details"
      subtitle="Fill in your details and our property advisor will call you."
      size="md"
    >
      {property && (
        <div style={{
          background: '#F0FDF4',
          border: '1.5px solid #86EFAC',
          borderRadius: 12,
          padding: '8px 14px',
          marginBottom: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 6,
        }}>
          <div>
            <div style={{ color: '#0D331A', fontWeight: 800, fontSize: 14 }}>
              {property.title}
            </div>
            {property.location && (
              <div style={{ color: '#15803D', fontSize: 12, fontWeight: 500 }}>
                📍 {property.location}
              </div>
            )}
          </div>
          {property.price && (
            <div style={{
              color: '#15803D',
              fontWeight: 800,
              fontSize: 13,
              background: '#DCFCE7',
              padding: '4px 10px',
              borderRadius: 6,
              border: '1px solid #86EFAC'
            }}>
              {property.price}
            </div>
          )}
        </div>
      )}

      {success ? (
        <div style={{
          textAlign: 'center',
          padding: '24px 10px',
        }}>
          <div style={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            background: '#DCFCE7',
            border: '2px solid #16A34A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            color: '#16A34A',
            fontSize: 24,
          }}>
            ✓
          </div>
          <h4 style={{ color: '#0D331A', fontSize: 18, fontWeight: 800, margin: '0 0 6px 0' }}>
            Request Submitted!
          </h4>
          <p style={{ color: '#4B5563', fontSize: 13, margin: 0 }}>
            Thank you! Our OD Realtor specialist will contact you shortly to confirm your visit.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Row 1: Full Name & Contact Number (2 columns!) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
          }}>
            <Input
              label="Full Name"
              placeholder="e.g. Ramesh Chandra Das"
              value={fullName}
              onChange={(e: any) => setFullName(e.target.value)}
              required
            />

            <Input
              label="Contact Number"
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e: any) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Row 2: Email Address & Preferred Site Visit Date (2 columns!) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
          }}>
            <Input
              label="Email Address (Optional)"
              type="email"
              placeholder="ramesh@example.com"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
            />

            <DatePicker
              label="Preferred Site Visit Date"
              value={visitDate}
              onChange={(e: any) => setVisitDate(e.target.value)}
              helper="Choose your preferred date"
            />
          </div>

          {/* Row 3: Questions / Specific Requirements */}
          <Textarea
            label="Questions / Specific Requirements"
            placeholder="Ask about floor plan, loan eligibility, discount, possession date..."
            value={message}
            onChange={(e: any) => setMessage(e.target.value)}
            rows={2}
          />

          {error && (
            <div style={{
              background: '#FEE2E2',
              border: '1.5px solid #FCA5A5',
              borderRadius: 10,
              padding: '8px 12px',
              color: '#B91C1C',
              fontSize: 12,
              fontWeight: 600,
            }}>
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="green"
            size="md"
            loading={loading}
            style={{
              width: '100%',
              marginTop: 4,
              height: '42px',
              background: 'linear-gradient(135deg, #16A34A, #15803D)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '14px',
              boxShadow: '0 4px 16px rgba(22, 163, 74, 0.25)',
              border: 'none',
            }}
          >
            Submit Request — Get Callback →
          </Button>

          <p style={{
            color: '#4B5563',
            fontSize: 11,
            textAlign: 'center',
            margin: '2px 0 0 0',
            fontWeight: 500,
          }}>
            🔒 100% Privacy Guaranteed. Your details are safe with OD Realtor Group.
          </p>
        </form>
      )}
    </Modal>
  );
}
