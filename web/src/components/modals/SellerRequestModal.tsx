"use client";
import { MultiMediaUploadButton } from "@/components/ui/MediaUploadInput";
import { appendMediaUrls } from "@/lib/cloudinaryUpload";

import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { getApiUrl } from '@/lib/api';

export interface SellerRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand?: 'realtor' | 'realtors';
}

export function SellerRequestModal({ isOpen, onClose, brand = 'realtors' }: SellerRequestModalProps) {
  const [selectedBrand, setSelectedBrand] = useState<'realtor' | 'realtors'>(brand);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('2BHK');
  const [location, setLocation] = useState('');
  const [city, setCity] = useState('Bhubaneswar');
  const [askingPrice, setAskingPrice] = useState('');
  const [area, setArea] = useState('');
  const [bhk, setBhk] = useState('2 BHK');
  const [description, setDescription] = useState('');
  const [mediaUrlInput, setMediaUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    setSelectedBrand(brand);
  }, [brand]);

  const handleSubmit = async (e: any) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!fullName || !phone || !location || !askingPrice) {
      setError('Please fill in your name, phone, property location, and asking price');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const numPrice = parseFloat(askingPrice.replace(/[^0-9.]/g, '')) || 0;
      const numArea = parseFloat(area.replace(/[^0-9.]/g, '')) || 0;

      const mediaUrls = mediaUrlInput
        .split('\n')
        .map(u => u.trim())
        .filter(u => u.length > 0);

      const res = await fetch(getApiUrl('/api/seller-requests'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          propertyType,
          location,
          city,
          askingPrice: numPrice,
          askingPriceDisplay: `₹${askingPrice}`,
          area: numArea,
          bhk,
          brand: selectedBrand,
          description,
          mediaUrls,
        })
      });

      const data = await res.json();
      if (!res.ok || data.success === false) {
        throw new Error(data.error || 'Failed to submit listing request');
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFullName('');
        setPhone('');
        setEmail('');
        setLocation('');
        setAskingPrice('');
        setArea('');
        setDescription('');
        setMediaUrlInput('');
        onClose();
      }, 3000);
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
      title="List Your Property for Sale"
      subtitle={selectedBrand === 'realtor' 
        ? "OD Realtor • Curated Developer Inventory & Luxury Residences"
        : "OD Realtors • Open Marketplace & Verified Resale Network"}
      size="lg"
    >
      {success ? (
        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: '#DCFCE7', border: '2px solid #16A34A',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px', color: '#16A34A', fontSize: 28,
          }}>
            ✓
          </div>
          <h4 style={{ color: '#0D331A', fontSize: 20, fontWeight: 800, margin: '0 0 8px 0' }}>
            Listing Request Received!
          </h4>
          <p style={{ color: '#4B5563', fontSize: 13, maxWidth: 440, margin: '0 auto', lineHeight: 1.5 }}>
            Our admin team will review your property details, verify ownership, and publish it on {selectedBrand === 'realtor' ? 'OD Realtor' : 'OD Realtors'} within 24-48 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Brand Selector Toggle */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: '#F3F9F5',
            padding: '6px 12px',
            borderRadius: 12,
            border: '1.5px solid #D1D5DB'
          }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#0D331A', textTransform: 'uppercase', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
              Brand Desk:
            </span>
            <div style={{ display: 'flex', gap: 6, flex: 1 }}>
              <button
                type="button"
                onClick={() => setSelectedBrand('realtor')}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: selectedBrand === 'realtor' ? '#0D331A' : 'transparent',
                  color: selectedBrand === 'realtor' ? '#DFC06A' : '#4B5563',
                  border: selectedBrand === 'realtor' ? '1px solid #0D331A' : '1px solid transparent',
                  boxShadow: selectedBrand === 'realtor' ? '0 2px 8px rgba(13,51,26,0.2)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                OD REALTOR (Luxury / New Stock)
              </button>
              <button
                type="button"
                onClick={() => setSelectedBrand('realtors')}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: selectedBrand === 'realtors' ? '#16A34A' : 'transparent',
                  color: selectedBrand === 'realtors' ? '#FFFFFF' : '#4B5563',
                  border: selectedBrand === 'realtors' ? '1px solid #16A34A' : '1px solid transparent',
                  boxShadow: selectedBrand === 'realtors' ? '0 2px 8px rgba(22,163,74,0.2)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                OD REALTORS (Resale / Plots / Market)
              </button>
            </div>
          </div>

          {/* Row 1: Full Name, Phone, Email (Compact 3-column grid) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 12
          }}>
            <Input
              label="Your Full Name"
              placeholder="e.g. Ananya Pattnaik"
              value={fullName}
              onChange={(e: any) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e: any) => setPhone(e.target.value)}
              required
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="ananya@example.com"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
            />
          </div>

          {/* Row 2: Property Type, City, Locality (Compact 3-column grid) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 12
          }}>
            <Select
              label="Property Type"
              value={propertyType}
              onChange={(e: any) => {
                setPropertyType(e.target.value);
                setBhk(e.target.value);
              }}
              options={[
                { value: '1BHK', label: '1 BHK Apartment' },
                { value: '2BHK', label: '2 BHK Apartment' },
                { value: '3BHK', label: '3 BHK Apartment' },
                { value: '4BHK', label: '4 BHK / Penthouse' },
                { value: 'Villa', label: 'Independent Villa' },
                { value: 'Duplex', label: 'Brand New Duplex' },
                { value: 'Plot', label: 'Residential Plot / Land' },
                { value: 'Commercial', label: 'Commercial Office / Shop' }
              ]}
            />

            <Input
              label="City"
              placeholder="Bhubaneswar, Cuttack"
              value={city}
              onChange={(e: any) => setCity(e.target.value)}
              required
            />

            <Input
              label="Locality / Area"
              placeholder="e.g. Patia, Khandagiri"
              value={location}
              onChange={(e: any) => setLocation(e.target.value)}
              required
            />
          </div>

          {/* Row 3: Expected Price & Area (Compact 2-column grid) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12
          }}>
            <Input
              label="Expected Price (in ₹)"
              placeholder="e.g. 75,00,000 or 1.25 Cr"
              value={askingPrice}
              onChange={(e: any) => setAskingPrice(e.target.value)}
              required
            />

            <Input
              label="Carpet / Super Area (sq.ft)"
              placeholder="e.g. 1450"
              value={area}
              onChange={(e: any) => setArea(e.target.value)}
            />
          </div>

          {/* Row 4: Property Highlights & Description (Compact) */}
          <Textarea
            label="Property Highlights & Description"
            placeholder="Floor number, parking available, facing, corner plot, road width, nearby landmarks..."
            value={description}
            onChange={(e: any) => setDescription(e.target.value)}
            rows={2}
          />

          {/* Row 5: Photo / Video Upload & Links */}
          <div className="space-y-2">
            <MultiMediaUploadButton
              folder="od-realtor/seller-requests"
              resourceType="auto"
              isPublic
              onUploaded={(urls) => setMediaUrlInput((prev) => appendMediaUrls(prev, urls))}
              buttonLabel="Upload Property Photos / Video (Cloudinary)"
            />
            <Textarea
              label="Photo / Video Links (One link per line)"
              placeholder="Paste Google Drive, YouTube, or direct image links"
              value={mediaUrlInput}
              onChange={(e: any) => setMediaUrlInput(e.target.value)}
              rows={2}
              helper="Upload photos/video directly or paste external URL links."
            />
          </div>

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
              background: selectedBrand === 'realtor' 
                ? 'linear-gradient(135deg, #0D331A, #1B5E35)'
                : 'linear-gradient(135deg, #16A34A, #15803D)',
              color: selectedBrand === 'realtor' ? '#DFC06A' : '#FFFFFF',
              fontWeight: 800,
              fontSize: '14px',
              boxShadow: '0 4px 16px rgba(22, 163, 74, 0.25)',
              border: selectedBrand === 'realtor' ? '1px solid #C9A84C' : 'none',
            }}
          >
            Submit Property to {selectedBrand === 'realtor' ? 'OD Realtor' : 'OD Realtors'} →
          </Button>

          <p style={{
            color: '#4B5563',
            fontSize: 11,
            textAlign: 'center',
            margin: '2px 0 0 0',
            fontWeight: 500,
          }}>
            🛡️ OD Real Estate Group reviews all properties before publishing to keep our portals 100% verified.
          </p>
        </form>
      )}
    </Modal>
  );
}
