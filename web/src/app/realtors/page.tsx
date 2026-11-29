"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { SplitHero } from "@/components/hub/SplitHero";
import { CulturalArtsSection } from "@/components/hub/CulturalArtsSection";
import { HubFooter } from "@/components/hub/HubFooter";
import { PropertyVideoGrid } from "@/components/sections/PropertyVideoGrid";
import { SellerRequestModal } from "@/components/modals/SellerRequestModal";
import { BuyerContactModal } from "@/components/modals/BuyerContactModal";
import { RollingMetricItem } from "@/components/common/RollingCounter";

function CommunityBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#15803D] bg-[#16A34A]/10 border border-[#16A34A]/25 px-4 py-1.5 rounded-full">
      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
      {children}
    </span>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <h2
        className="text-[#0D331A] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && <p className="text-[#0D331A]/65 text-base mt-2.5 max-w-xl">{subtitle}</p>}
    </div>
  );
}

function MarketMetric({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="bg-white border-2 border-[#16A34A]/20 rounded-3xl p-7 text-center shadow-md hover:border-[#16A34A] hover:shadow-xl transition-all duration-300">
      <div
        className="text-[#16A34A] text-3xl sm:text-4xl font-extrabold mb-1 tracking-tight"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {value}
      </div>
      <div className="text-[#0D331A] font-extrabold text-sm sm:text-base">{label}</div>
      {sub && <div className="text-[#0D331A]/60 text-xs mt-1 font-medium">{sub}</div>}
    </div>
  );
}

function MarketplaceFeature({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-white border border-[#16A34A]/15 hover:border-[#16A34A] rounded-3xl p-7 transition-all duration-300 hover:shadow-xl group">
      <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-200 inline-block">
        {icon}
      </div>
      <h3 className="text-[#0D331A] font-extrabold text-lg mb-2 group-hover:text-[#16A34A] transition-colors">
        {title}
      </h3>
      <p className="text-[#0D331A]/65 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

export default function RealtorsPage() {
  const [sellerOpen, setSellerOpen] = useState(false);
  const [buyerModalOpen, setBuyerModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0D331A] flex flex-col font-sans">
      <HubNavbar />

      <main className="flex-1">
        {/* ── 1. Hero — Lenstalk 4-Panel Video Split Hero for OD Realtors ── */}
        <SplitHero brand="realtors" />

        {/* ── Cultural Arts: Community & Festive Discount Offers (Raja Parba) ── */}
        <CulturalArtsSection brand="realtors" />

        {/* ── 2. Marketplace Identity Banner (80% White / 20% Emerald Green) ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-black/5">
          <div className="max-w-[1100px] mx-auto text-center">
            <div className="inline-flex items-center justify-center p-3 mb-6">
              <img
                src="/realtors.png"
                alt="OD Realtors"
                className="h-20 w-auto object-contain"
              />
            </div>
            <div className="text-[#16A34A] text-xs font-black uppercase tracking-widest mb-3">
              Open Real Estate Network · Verified Resale · Zero Hidden Fees
            </div>
            <h1
              className="text-[#0D331A] text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              OD Realtors Open Marketplace
            </h1>
            <p className="text-[#0D331A]/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Where verified property owners, local agents, and genuine buyers connect directly across Odisha. Verified title papers, transparent direct negotiations, and zero middlemen commissions.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <button
                onClick={() => setSellerOpen(true)}
                className="bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold px-8 py-4 rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-xl shadow-[#16A34A]/20"
              >
                + List Your Property Free
              </button>
              <Link
                href="/properties?brand=realtors"
                className="bg-white hover:bg-[#F0FDF4] border-2 border-[#0D331A]/15 text-[#0D331A] font-bold px-8 py-4 rounded-full text-sm transition-all"
              >
                Browse Marketplace Inventory
              </Link>
            </div>
          </div>
        </section>

        {/* ── 3. Marketplace Statistics (Rolling Counter) ── */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F0FDF4] border-b border-black/5">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-black/5">
              <RollingMetricItem value="15000" suffix="+" label="Active Listings" sub="Across Odisha Districts" />
              <RollingMetricItem value="100" suffix="%" label="Free to Post" sub="Zero Listing Fees" />
              <RollingMetricItem prefix="₹" value="0" label="Middleman Charge" sub="Direct Owner Connect" />
              <RollingMetricItem value="24" suffix=" hr" label="Verification" sub="Admin Document Check" />
            </div>
          </div>
        </section>

        {/* ── 4. Resale & Plot Inventory Grid ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white border-b border-black/5">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <CommunityBadge>Community Feed</CommunityBadge>
                <div className="mt-2">
                  <SectionHeading
                    title="Direct Owner Resale & Plots"
                    subtitle="Ready 2BHK/3BHK family flats, duplexes, and demarcated approved plots in top residential hubs."
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => setSellerOpen(true)}
                  className="bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg border border-emerald-400/30"
                  style={{ color: "#FFFFFF" }}
                >
                  <span style={{ color: "#FFFFFF" }}>+ Post Ad Free</span>
                </button>
              </div>
            </div>

            <PropertyVideoGrid brand="realtors" limit={6} />
          </div>
        </section>

        {/* ── 5. Why Choose OD Realtors Marketplace ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#F8FAF9]">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16">
              <CommunityBadge>Fair & Transparent</CommunityBadge>
              <h2
                className="text-[#0D331A] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-3"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Why Buyers &amp; Sellers Prefer OD Realtors
              </h2>
              <p className="text-[#0D331A]/65 text-sm sm:text-base mt-3 max-w-xl mx-auto">
                Built specifically for Odisha's local real estate community to eliminate unfair agent cut-offs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <MarketplaceFeature
                icon="📝"
                title="100% Free Listing"
                desc="Property owners can post resale apartments, independent houses, and plots without paying any registration or monthly subscription fees."
              />
              <MarketplaceFeature
                icon="📱"
                title="Direct WhatsApp & Call Connect"
                desc="Prospective buyers contact genuine sellers directly. No call centers, no gatekeepers, and no surprise brokerage deducted later."
              />
              <MarketplaceFeature
                icon="🛡️"
                title="Verified Title & Khata Support"
                desc="Our local verification desk checks legal patta, mutation receipts, and encumbrance certificates before listing publicly."
              />
              <MarketplaceFeature
                icon="🎥"
                title="Video Listing Uploads"
                desc="Upload your mobile phone video walkthrough directly to showcase sunlight, ventilation, and interior room finishes."
              />
              <MarketplaceFeature
                icon="🤝"
                title="Transparent Price Negotiation"
                desc="Sellers and buyers negotiate the final sale price face-to-face with complete transparency and zero agent interference."
              />
              <MarketplaceFeature
                icon="⚖️"
                title="Legal Documentation Assistance"
                desc="Access experienced deed writers and registration lawyers for drafting sales agreements, sale deeds, and stamp duty payments."
              />
            </div>
          </div>
        </section>

        {/* ── 6. Bottom Seller CTA ── */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#0D331A] via-[#15803D] to-[#0D331A] text-white">
          <div className="max-w-[900px] mx-auto text-center">
            <span className="bg-white text-[#0D331A] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 inline-block shadow-sm">
              Instant Listing
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Ready to Sell or Rent Out Your Property?
            </h2>
            <p className="text-white/85 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
              Post your property details on OD Realtors today. Receive inquiries directly on your phone from serious buyers across Odisha with zero commission.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setSellerOpen(true)}
                className="bg-white hover:bg-[#F0FDF4] text-[#0D331A] font-extrabold px-8 py-4 rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-xl"
              >
                + Post Free Listing Now
              </button>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold px-8 py-4 rounded-full text-sm backdrop-blur-md transition-all"
              >
                Need Help Posting?
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HubFooter />

      {/* Modals */}
      <SellerRequestModal isOpen={sellerOpen} onClose={() => setSellerOpen(false)} />
      <BuyerContactModal
        isOpen={buyerModalOpen}
        onClose={() => setBuyerModalOpen(false)}
        property={{
          id: "general-inquiry",
          title: "Marketplace Property Inquiry",
          price: "Price on Request",
          location: "Bhubaneswar, Odisha",
        }}
      />
    </div>
  );
}
