"use client";

import React, { forwardRef } from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  helper,
  required,
  rows = 3,
  style,
  ...props
}, ref) => {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && (
        <label style={{
          color: '#0D331A',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}>
          {label} {required && <span style={{ color: '#DC2626' }}>*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        required={required}
        rows={rows}
        style={{
          width: '100%',
          padding: '8px 12px',
          background: '#FFFFFF',
          border: error ? '1.5px solid #DC2626' : '1.5px solid #D1D5DB',
          borderRadius: '10px',
          color: '#0D331A',
          fontSize: '13px',
          outline: 'none',
          boxSizing: 'border-box',
          resize: 'vertical',
          fontFamily: 'inherit',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          ...style,
        }}
        onFocus={e => {
          if (!error) {
            e.currentTarget.style.borderColor = '#16A34A';
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(22, 163, 74, 0.15)';
          }
        }}
        onBlur={e => {
          if (!error) {
            e.currentTarget.style.borderColor = '#D1D5DB';
            e.currentTarget.style.boxShadow = 'none';
          }
        }}
        {...props}
      />
      {error && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{error}</span>}
      {helper && !error && <span style={{ color: '#4B5563', fontSize: '11px' }}>{helper}</span>}
    </div>
  );
});

Textarea.displayName = 'Textarea';
