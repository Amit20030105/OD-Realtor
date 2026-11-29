"use client";

import React, { forwardRef } from 'react';
import Link from 'next/link';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'green' | 'green-outline' | 'gold-outline' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'gold',
  size = 'md',
  loading = false,
  href,
  className = '',
  children,
  disabled,
  style,
  ...props
}, ref) => {
  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: { padding: '8px 16px', fontSize: '13px', borderRadius: '10px' },
    md: { padding: '12px 24px', fontSize: '15px', borderRadius: '14px' },
    lg: { padding: '16px 32px', fontSize: '17px', borderRadius: '16px' },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    gold: {
      background: 'linear-gradient(135deg, #C9A84C, #A8831C)',
      color: '#0A2E18',
      fontWeight: 700,
      border: '1px solid rgba(255,255,255,0.25)',
      boxShadow: '0 8px 24px rgba(201,168,76,0.3)',
    },
    green: {
      background: 'linear-gradient(135deg, #266626, #1A4D1A)',
      color: '#FFFFFF',
      fontWeight: 700,
      border: '1px solid rgba(255,255,255,0.15)',
      boxShadow: '0 8px 24px rgba(38,102,38,0.35)',
    },
    'green-outline': {
      background: 'transparent',
      color: '#3D8B3D',
      fontWeight: 600,
      border: '1.5px solid #266626',
    },
    'gold-outline': {
      background: 'transparent',
      color: '#DFC06A',
      fontWeight: 600,
      border: '1.5px solid #C9A84C',
    },
    ghost: {
      background: 'rgba(255,255,255,0.06)',
      color: '#FFFFFF',
      fontWeight: 500,
      border: '1px solid rgba(255,255,255,0.12)',
    },
    dark: {
      background: '#0D1F12',
      color: '#FFFFFF',
      fontWeight: 600,
      border: '1px solid rgba(201,168,76,0.25)',
    }
  };

  const combinedStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.65 : 1,
    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
    textDecoration: 'none',
    letterSpacing: '0.01em',
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  const content = (
    <>
      {loading && (
        <svg
          style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }}
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      )}
      {children}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} style={combinedStyles} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      style={combinedStyles}
      className={className}
      {...props}
    >
      {content}
    </button>
  );
});

Button.displayName = 'Button';
