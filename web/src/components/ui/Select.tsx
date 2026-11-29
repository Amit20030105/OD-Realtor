"use client";

import React, { forwardRef } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  label,
  options,
  error,
  placeholder,
  required,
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
      <select
        ref={ref}
        required={required}
        style={{
          width: '100%',
          padding: '8px 12px',
          height: '38px',
          background: '#FFFFFF',
          border: error ? '1.5px solid #DC2626' : '1.5px solid #D1D5DB',
          borderRadius: '10px',
          color: '#0D331A',
          fontSize: '13px',
          outline: 'none',
          boxSizing: 'border-box',
          cursor: 'pointer',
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
      >
        {placeholder && <option value="" style={{ background: '#FFFFFF', color: '#6B7280' }}>{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value} style={{ background: '#FFFFFF', color: '#0D331A' }}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{error}</span>}
    </div>
  );
});

Select.displayName = 'Select';
