"use client";

import React from 'react';
import { HubNavbar } from '@/components/hub/HubNavbar';
import { ContactSection } from '@/components/hub/ContactSection';
import { HubFooter } from '@/components/hub/HubFooter';
import { FloatingRequirementBar } from '@/components/FloatingRequirementBar';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D331A] flex flex-col font-sans">
      <HubNavbar />

      <main className="flex-1 pt-24">
        <ContactSection />
      </main>

      <HubFooter />
    </div>
  );
}
