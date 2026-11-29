"use client";

import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { DatePicker } from '../ui/DatePicker';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { getApiUrl } from '@/lib/api';

export interface PropertyRequirementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyRequirementModal({ isOpen, onClose }: PropertyRequirementModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('2BHK');
  const [brand, setBrand] = useState('realtor');
  const [budget, setBudget] = useState('');
  const [sqft, setSqft] = useState('');
  const [location, setLocation] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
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
      const formattedMessage = `[Property Requirement]\nType: ${propertyType}\nBudget: ${budget || 'Not specified'}\nArea Needed: ${sqft ? `${sqft} sq.ft` : 'Not specified'}\nPreferred Location: ${location || 'Anywhere in Odisha'}\nNotes: ${message}`;

      const res = await fetch(getApiUrl('/api/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          brand,
          role: 'buyer',
          propertyType,
          budget,
          meetingDate: meetingDate ? new Date(meetingDate) : undefined,
          message: formattedMessage,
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
        setPhone('');
        setEmail('');
        setBudget('');
        setSqft('');
        setLocation('');
        setMeetingDate('');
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
      title="Tell Us Your Dream Property Requirement"
      subtitle="Looking to buy? Share your budget and preferences, and our verified consultants will find the best match for you."
      size="lg"
    >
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
            Requirement Received!
          </h4>
          <p style={{ color: '#4B5563', fontSize: 14, margin: 0 }}>
            Our property specialist will review your requirement and call you with matching properties.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 12
          }}>
            <Input
              label="Your Full Name"
              placeholder="e.g. Priyabrata Mishra"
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
            <Input
              label="Email Address"
              type="email"
              placeholder="priyabrata@example.com"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
            />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 12,
            borderTop: '1px solid #E5E7EB',
            paddingTop: 12,
          }}>
            <Select
              label="Preferred Brand"
              value={brand}
              onChange={(e: any) => setBrand(e.target.value)}
              options={[
                { value: 'realtor', label: 'OD Realtor (Own Stock)' },
                { value: 'realtors', label: 'OD Realtors (Marketplace)' }
              ]}
            />

            <Select
              label="Property Type"
              value={propertyType}
              onChange={(e: any) => setPropertyType(e.target.value)}
              options={[
                { value: '1BHK', label: '1 BHK Flat' },
                { value: '2BHK', label: '2 BHK Flat' },
                { value: '3BHK', label: '3 BHK Flat' },
                { value: 'Villa', label: 'Duplex / Independent Villa' },
                { value: 'Plot', label: 'Residential Land / Plot' },
                { value: 'Commercial', label: 'Commercial Space / Shop' }
              ]}
            />

            <Input
              label="Budget (₹)"
              placeholder="e.g. 50-80 Lakh, 1.5 Cr"
              value={budget}
              onChange={(e: any) => setBudget(e.target.value)}
            />

            <Input
              label="Required Area (sq.ft)"
              placeholder="e.g. 1200 - 1800"
              value={sqft}
              onChange={(e: any) => setSqft(e.target.value)}
            />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12
          }}>
            <Input
              label="Preferred Locality / City"
              placeholder="e.g. Patia, Khandagiri, Bhubaneswar"
              value={location}
              onChange={(e: any) => setLocation(e.target.value)}
            />

            <DatePicker
              label="Preferred Site Visit Date"
              value={meetingDate}
              onChange={(e: any) => setMeetingDate(e.target.value)}
              helper="When would you like our advisor to meet or call you?"
            />
          </div>

          <Textarea
            label="Additional Notes / Specific Needs"
            placeholder="Facing preference, road width, ready to move or under construction, loan required..."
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
            Submit My Requirement — Find Matching Properties →
          </Button>

          <p style={{
            color: '#4B5563',
            fontSize: 11,
            textAlign: 'center',
            margin: '2px 0 0 0',
            fontWeight: 500,
          }}>
            🎯 Your requirement is sent directly to OD Realtor Group Admin and will not be shared publicly.
          </p>
        </form>
      )}
    </Modal>
  );
}
