"use client";

import React from 'react';

export interface BadgeProps {
  variant?: 'featured' | 'new' | 'sale' | 'rera' | 'pending' | 'approved' | 'rejected' | 'realtor' | 'realtors';
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Badge({ variant = 'featured', children, className = '', style }: BadgeProps) {
  const variantStyles: Record<string, React.CSSProperties> = {
    featured: {
      background: 'linear-gradient(135deg, rgba(201,168,76,0.25), rgba(168,131,28,0.2))',
      color: '#DFC06A',
      border: '1px solid rgba(201,168,76,0.45)',
    },
    new: {
      background: 'rgba(52,211,153,0.15)',
      color: '#6EE7B7',
      border: '1px solid rgba(52,211,153,0.3)',
    },
    sale: {
      background: 'rgba(239,68,68,0.15)',
      color: '#FCA5A5',
      border: '1px solid rgba(239,68,68,0.3)',
    },
    rera: {
      background: 'rgba(38,102,38,0.3)',
      color: '#95D5B2',
      border: '1px solid #266626',
    },
    pending: {
      background: 'rgba(245,158,11,0.18)',
      color: '#FCD34D',
      border: '1px solid rgba(245,158,11,0.4)',
    },
    approved: {
      background: 'rgba(16,185,129,0.18)',
      color: '#6EE7B7',
      border: '1px solid rgba(16,185,129,0.4)',
    },
    rejected: {
      background: 'rgba(239,68,68,0.18)',
      color: '#FCA5A5',
      border: '1px solid rgba(239,68,68,0.4)',
    },
    realtor: {
      background: 'rgba(27,94,53,0.3)',
      color: '#DFC06A',
      border: '1px solid rgba(201,168,76,0.5)',
    },
    realtors: {
      background: 'rgba(38,102,38,0.3)',
      color: '#7DC67D',
      border: '1px solid #266626',
    }
  };

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '4px 10px',
        borderRadius: '9999px',
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </span>
  );
}
