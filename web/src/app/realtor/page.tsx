"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { SplitHero } from "@/components/hub/SplitHero";
import { CulturalArtsSection } from "@/components/hub/CulturalArtsSection";
import { HubFooter } from "@/components/hub/HubFooter";
import { PropertyVideoGrid } from "@/components/sections/PropertyVideoGrid";
import { SellerRequestModal } from "@/components/modals/SellerRequestModal";
import { InterestFormModal } from "@/components/modals/InterestFormModal";
import { RollingMetricItem } from "@/components/common/RollingCounter";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#B58E34] bg-[#C9A84C]/10 border border-[#C9A84C]/30 px-4 py-1.5 rounded-full">
      <span className="w-1.5 h-1.5 rounded-full bg-[#B58E34]" />
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D331A] tracking-tight mt-3"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {children}
    </h2>
  );
}

function StatCard({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="bg-white border-2 border-[#C9A84C]/25 rounded-3xl p-7 text-center shadow-md hover:border-[#C9A84C] hover:shadow-xl transition-all duration-300">
      <div
        className="text-[#B58E34] text-3xl sm:text-4xl font-extrabold mb-1 tracking-tight"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {value}
      </div>
      <div className="text-[#0D331A] font-extrabold text-sm sm:text-base">{label}</div>
      {sub && <div className="text-[#0D331A]/60 text-xs mt-1 font-medium">{sub}</div>}
    </div>
  );
}

function LuxuryServiceCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="bg-white hover:bg-[#FBFDFB] border border-[#0D331A]/10 hover:border-[#C9A84C] rounded-3xl p-7 transition-all duration-300 group shadow-sm hover:shadow-xl">
      <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-200 inline-block">{icon}</div>
      <h3 className="text-[#0D331A] font-extrabold text-lg mb-2 group-hover:text-[#B58E34] transition-colors">
        {title}
      </h3>
      <p className="text-[#0D331A]/65 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

export default function RealtorPage() {
  const [sellerOpen, setSellerOpen] = useState(false);
  const [interestOpen, setInterestOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBFDFB] text-[#0D331A] flex flex-col font-sans">
      <HubNavbar />

      <main className="flex-1">
        {/* ── 1. Hero — Lenstalk 4-Panel Video Split Hero for OD Realtor ── */}
        <SplitHero brand="realtor" />

        {/* ── Cultural Arts: Festive Luxury Offers (Rath Yatra / Diwali) ── */}
        <CulturalArtsSection brand="realtor" />

        {/* ── 2. Brand Identity Banner (70% White / 25% Forest Green / 5% Gold) ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-black/5">
          <div className="max-w-[1100px] mx-auto text-center">
            <div className="inline-flex items-center justify-center p-3 mb-6">
              <img src="/realtor.png" alt="OD Realtor" className="h-20 w-auto object-contain" />
            </div>
            <div className="text-[#B58E34] text-xs font-black uppercase tracking-widest mb-3">
              Direct Developer Brand · Handpicked Inventory · Zero Brokerage
            </div>
            <h1
              className="text-[#0D331A] text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              OD Realtor Luxury Collection
            </h1>
            <p className="text-[#0D331A]/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Odisha's most trusted curated property brand. We partner directly with RERA-certified developers to bring you audited luxury villas, sky penthouses, and commercial hubs with 4K video walkthroughs and a 100% zero-commission promise.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <button
                onClick={() => setSellerOpen(true)}
                className="bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-xl flex items-center gap-2"
              >
                <span>+ List Luxury Villa / Property</span>
              </button>
              <button
                onClick={() => setInterestOpen(true)}
                className="bg-[#0D331A] hover:bg-[#165A36] text-[#DFC06A] font-extrabold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-xl border border-[#C9A84C]/40"
              >
                Book Visit
              </button>
              <Link
                href="/properties?brand=realtor"
                className="bg-white hover:bg-[#F4F9F5] border-2 border-[#0D331A]/15 text-[#0D331A] font-bold px-7 py-3.5 rounded-full text-sm transition-all"
              >
                Browse Curated Inventory
              </Link>
            </div>
          </div>
        </section>

        {/* ── 3. Developer Metrics Strip (Rolling Counter) ── */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F4F9F5] border-b border-black/5">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-black/5">
              <RollingMetricItem prefix="₹" value="1200" suffix="+ Cr" label="Developer Volume" sub="Verified Sales" />
              <RollingMetricItem value="100" suffix="%" label="ORERA Certified" sub="Zero Unapproved Projects" />
              <RollingMetricItem prefix="₹" value="0" label="Brokerage Charged" sub="Direct Builder Contract" />
              <RollingMetricItem value="24" suffix="/7" label="VIP Advisory" sub="Private Relationship Desk" />
            </div>
          </div>
        </section>

        {/* ── 4. Curated Luxury Properties Grid ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white border-b border-black/5">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <SectionLabel>Handpicked Master Developments</SectionLabel>
                <SectionTitle>Featured Luxury Residences</SectionTitle>
                <p className="text-[#0D331A]/60 text-sm sm:text-base mt-2">
                  Each property is 100% physically inspected and verified for title ownership and construction timelines.
                </p>
              </div>
              <Link
                href="/properties?brand=realtor"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#C9A84C] via-[#E2C975] to-[#B58E34] hover:from-[#DFC06A] hover:to-[#C9A84C] text-[#0A2613] text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 shrink-0 border border-[#B58E34]/60"
              >
                <span>Explore Full Developer Portfolio</span>
                <span className="text-sm font-black">→</span>
              </Link>
            </div>

            <PropertyVideoGrid brand="realtor" limit={6} />
          </div>
        </section>

        {/* ── 5. Luxury Concierge Services ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FBFDFB]">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16">
              <SectionLabel>White-Glove Buyer Assistance</SectionLabel>
              <SectionTitle>Why Odisha's Elite Choose OD Realtor</SectionTitle>
              <p className="text-[#0D331A]/65 text-sm sm:text-base mt-3 max-w-xl mx-auto">
                Comprehensive concierge support from site discovery to interior handover.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <LuxuryServiceCard
                icon="💎"
                title="Strict Zero Brokerage"
                desc="Direct institutional agreements with developers guarantee you pay authentic builder prices without hidden commission overheads."
              />
              <LuxuryServiceCard
                icon="⚖️"
                title="Exhaustive Legal Scrutiny"
                desc="Our high court legal panel verifies mother deed, mutation records, BDA layout approvals, and ORERA compliance certificates."
              />
              <LuxuryServiceCard
                icon="🚗"
                title="Chauffeured VIP Site Visits"
                desc="Enjoy private luxury SUV transport with a senior property advisor for curated multi-project walkthroughs in one afternoon."
              />
              <LuxuryServiceCard
                icon="🎥"
                title="4K HDR Drone & Video Tours"
                desc="Experience cinematic high-definition floor walkthroughs and aerial drone vantage points for out-of-state and NRI buyers."
              />
              <LuxuryServiceCard
                icon="🌐"
                title="Dedicated NRI Client Desk"
                desc="End-to-end guidance for Non-Resident Odias, covering RBI FEMA regulations, NRE/NRO account repatriations, and virtual closings."
              />
              <LuxuryServiceCard
                icon="🏦"
                title="Priority Wealth Banking"
                desc="Pre-cleared builder portfolios enable express home loan approvals with lowest available interest rates from premier banks."
              />
            </div>
          </div>
        </section>

        {/* ── 6. Bottom Private Consultation CTA ── */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#0D331A] via-[#155530] to-[#0D331A] text-white">
          <div className="max-w-[900px] mx-auto text-center">
            <span className="bg-[#DFC06A] text-[#0D331A] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 inline-block shadow-sm">
              Private Concierge
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Seeking an Exclusive Luxury Villa or Sky Suite?
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
              Connect directly with our senior developer relationship desk. Get confidential off-market inventory, pre-launch pricing, and tailored site visits.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setInterestOpen(true)}
                className="bg-[#DFC06A] hover:bg-white text-[#0D331A] font-extrabold px-8 py-4 rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-xl"
              >
                Schedule VIP Consultation
              </button>
              <a
                href="https://wa.me/919437000000?text=Hi%20OD%20Realtor,%20I%20am%20interested%20in%20curated%20luxury%20properties"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold px-8 py-4 rounded-full text-sm backdrop-blur-md transition-all flex items-center gap-2"
              >
                <span>WhatsApp VIP Desk</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <HubFooter />

      {/* Modals */}
      <SellerRequestModal isOpen={sellerOpen} onClose={() => setSellerOpen(false)} brand="realtor" />
      {interestOpen && (
        <InterestFormModal
          isOpen={interestOpen}
          onClose={() => setInterestOpen(false)}
          property={{
            id: "vip-realtor-consultation",
            title: "OD Realtor VIP Luxury Consultation",
            price: "₹1.85 Cr – ₹6.50 Cr",
            location: "Patia & Khandagiri, Bhubaneswar",
            brand: "realtor",
          }}
        />
      )}
    </div>
  );
}
