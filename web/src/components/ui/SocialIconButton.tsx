"use client";

import React from 'react';

export interface SocialIconButtonProps {
  type: 'instagram' | 'facebook' | 'whatsapp';
  href?: string;
  phone?: string;
  propertyTitle?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  title?: string;
}

export function SocialIconButton({
  type,
  href,
  phone,
  propertyTitle,
  size = 'md',
  className = '',
  title
}: SocialIconButtonProps) {
  let targetUrl = href || '#';
  if (type === 'whatsapp') {
    const cleanPhone = (phone || '919876543210').replace(/\D/g, '');
    const textMsg = encodeURIComponent(
      propertyTitle
        ? `Hello OD Realtor, I am interested in "${propertyTitle}". Please share more details and schedule a site visit.`
        : 'Hello OD Realtor, I would like to know more about available properties.'
    );
    targetUrl = `https://wa.me/${cleanPhone}?text=${textMsg}`;
  }

  const dim = {
    sm: { box: 28, icon: 20 },
    md: { box: 34, icon: 24 },
    lg: { box: 40, icon: 28 },
  }[size];

  const config = {
    instagram: {
      label: 'Watch Reel on Instagram',
      color: '#E1306C',
      svg: (
        <svg width={dim.icon} height={dim.icon} viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    facebook: {
      label: 'View on Facebook',
      color: '#1877F2',
      svg: (
        <svg width={dim.icon} height={dim.icon} viewBox="0 0 24 24" fill="#1877F2">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
    whatsapp: {
      label: 'Chat on WhatsApp',
      color: '#25D366',
      svg: (
        <svg width={dim.icon} height={dim.icon} viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      )
    }
  }[type];

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={title || config.label}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: dim.box,
        height: dim.box,
        background: 'transparent',
        transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease',
        cursor: 'pointer',
        flexShrink: 0,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'scale(1.22)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {config.svg}
    </a>
  );
}
