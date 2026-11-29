"use client";

import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { getApiUrl } from '@/lib/api';

export interface BuyerContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: {
    id?: string;
    title: string;
    price?: string;
    location?: string;
  } | null;
}

export function BuyerContactModal({ isOpen, onClose, property }: BuyerContactModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredCallTime, setPreferredCallTime] = useState('Anytime');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: any) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!fullName || !phone) {
      setError('Please provide your full name and phone number');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch(getApiUrl('/api/buyer-contacts'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId: property?.id,
          propertyTitle: property?.title || 'Marketplace Property',
          fullName,
          phone,
          preferredCallTime,
          preferredDate: preferredDate ? new Date(preferredDate) : undefined,
          message,
        })
      });

      const data = await res.json();
      if (!res.ok || data.success === false) {
        throw new Error(data.error || 'Failed to submit request');
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFullName('');
        setPhone('');
        setPreferredDate('');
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
      title="Contact Verified Seller"
      subtitle="OD Realtors Marketplace • Verified Buyer Connect"
      size="md"
    >
      {property && (
        <div style={{
          background: '#F0FDF4',
          border: '1.5px solid #86EFAC',
          borderRadius: 14,
          padding: '12px 16px',
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          <div>
            <div style={{ color: '#0D331A', fontWeight: 800, fontSize: 15 }}>
              {property.title}
            </div>
            {property.location && (
              <div style={{ color: '#15803D', fontSize: 13, fontWeight: 500, marginTop: 2 }}>
                📍 {property.location}
              </div>
            )}
          </div>
          {property.price && (
            <div style={{
              color: '#15803D',
              fontWeight: 800,
              fontSize: 15,
              background: '#DCFCE7',
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid #86EFAC'
            }}>
              {property.price}
            </div>
          )}
        </div>
      )}

      {success ? (
        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: '#DCFCE7', border: '2px solid #16A34A',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', color: '#16A34A', fontSize: 28,
          }}>
            ✓
          </div>
          <h4 style={{ color: '#0D331A', fontSize: 20, fontWeight: 800, margin: '0 0 8px 0' }}>
            Inquiry Sent!
          </h4>
          <p style={{ color: '#4B5563', fontSize: 14, margin: 0 }}>
            Our admin team and verified partner will contact you directly at your chosen time.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Row 1: Full Name & Contact Number (2 columns) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
          }}>
            <Input
              label="Your Full Name"
              placeholder="e.g. Subrat Mohapatra"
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

          {/* Row 2: Best Time & Preferred Date (2 columns) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
          }}>
            <Select
              label="Best Time to Call"
              value={preferredCallTime}
              onChange={(e: any) => setPreferredCallTime(e.target.value)}
              options={[
                { value: 'Anytime', label: 'Anytime during office hours' },
                { value: 'Morning', label: 'Morning (10 AM - 1 PM)' },
                { value: 'Afternoon', label: 'Afternoon (1 PM - 4 PM)' },
                { value: 'Evening', label: 'Evening (4 PM - 7 PM)' }
              ]}
            />

            <DatePicker
              label="Preferred Contact Date"
              value={preferredDate}
              onChange={(e: any) => setPreferredDate(e.target.value)}
            />
          </div>

          {/* Row 3: Message for Seller / Broker */}
          <Textarea
            label="Message for Seller / Broker"
            placeholder="Tell us what you'd like to inspect or negotiate..."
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
            Connect With Seller / Admin →
          </Button>
        </form>
      )}
    </Modal>
  );
}
