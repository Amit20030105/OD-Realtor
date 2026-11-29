"use client";

import React, { useState } from 'react';
import { PropertyRequirementModal } from './modals/PropertyRequirementModal';

export function FloatingRequirementBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        style={{
          position: 'fixed',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 900,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 12px 8px 18px',
          background: 'rgba(13, 31, 18, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(201,168,76,0.45)',
          borderRadius: 9999,
          boxShadow: '0 12px 36px rgba(0,0,0,0.5), 0 0 24px rgba(201,168,76,0.2)',
          maxWidth: '92vw',
        }}
      >
        <button
          onClick={() => setIsOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            color: '#FFFFFF',
            cursor: 'pointer',
            padding: 0,
            outline: 'none',
          }}
        >
          <span style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #C9A84C, #A8831C)',
            color: '#0A2E18',
            fontSize: 16,
            fontWeight: 800,
          }}>
            🔑
          </span>
          <div style={{ textAlign: 'left' }}>
            <div style={{
              color: '#DFC06A',
              fontWeight: 800,
              fontSize: 'clamp(12px, 2.5vw, 14px)',
              letterSpacing: '0.02em',
            }}>
              Find My Property
            </div>
            <div style={{
              color: '#A8C5A8',
              fontSize: '11px',
              display: 'none',
            }}>
              Tell Us What You Need
            </div>
          </div>
        </button>

        <button
          onClick={() => setIsOpen(true)}
          style={{
            background: 'linear-gradient(135deg, #C9A84C, #A8831C)',
            color: '#0A2E18',
            fontWeight: 700,
            fontSize: 13,
            padding: '8px 18px',
            borderRadius: 9999,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(201,168,76,0.35)',
            whiteSpace: 'nowrap',
          }}
        >
          Tell Us What You Need →
        </button>
      </div>

      <PropertyRequirementModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
