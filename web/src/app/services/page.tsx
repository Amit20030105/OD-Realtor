"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { HubFooter } from "@/components/hub/HubFooter";
import { SellerRequestModal } from "@/components/modals/SellerRequestModal";

export default function ServicesPage() {
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);

  const services = [
    {
      icon: "🏢",
      brand: "realtor",
      brandBadge: "OD Realtor Luxury",
      badgeColor: "bg-[#C9A84C]/15 text-[#B58E34] border-[#C9A84C]/30",
      title: "Handpicked Developer Inventory & Zero Brokerage",
      desc: "Direct developer sales for luxury duplex villas, sky penthouses, and gated master communities across Bhubaneswar and Cuttack. As an authorized developer marketing partner, we charge 0% buyer commission while providing RERA-certified documentation.",
      tags: ["0% Buyer Brokerage", "Direct Builder Contract", "Patia & Khandagiri"],
    },
    {
      icon: "🌐",
      brand: "realtors",
      brandBadge: "OD Realtors Marketplace",
      badgeColor: "bg-[#16A34A]/15 text-[#16A34A] border-[#16A34A]/30",
      title: "100% Free Marketplace Listing & Direct Buyer Matching",
      desc: "Sell your residential flat, independent house, or commercial shop fast without paying upfront charges. List on the OD Realtors community marketplace and connect directly with verified buyers via phone or WhatsApp.",
      tags: ["100% Free Listing", "Direct Owner Connect", "Instant WhatsApp Leads"],
    },
    {
      icon: "🎬",
      brand: "realtor",
      brandBadge: "Media Production",
      badgeColor: "bg-[#0D331A]/10 text-[#0D331A] border-[#0D331A]/20",
      title: "4K Cinematic Video Walkthroughs & Aerial Drone Surveys",
      desc: "We produce vertical video reels, full 4K horizontal walkthroughs, and high-altitude drone shots of the locality, society roads, and amenities so out-of-station buyers can inspect properties digitally.",
      tags: ["Cinematic 4K Tours", "Aerial Drone Video", "High-Resolution Floorplans"],
    },
    {
      icon: "🛡️",
      brand: "both",
      brandBadge: "Legal Protection",
      badgeColor: "bg-[#0D331A]/10 text-[#0D331A] border-[#0D331A]/20",
      title: "Odisha RERA Legal Scrutiny & 30-Year Title Search",
      desc: "Every property listed or sold through our desks undergoes a 30-year non-encumbrance verification, BDA/BMC plan sanction check, mutations chain verification, and ORERA compliance certification.",
      tags: ["ORERA Audited", "30-Year Search", "BDA/BMC Sanctions"],
    },
    {
      icon: "🌏",
      brand: "both",
      brandBadge: "Global Desk",
      badgeColor: "bg-[#0D331A]/10 text-[#0D331A] border-[#0D331A]/20",
      title: "NRI Real Estate Portfolio Advisory & Remote Management",
      desc: "Customized advisory for Non-Resident Odias (NRO/NRI) residing in the USA, Middle East, Singapore, and across metro India. We facilitate power of attorney execution, digital closings, and tenant management.",
      tags: ["NRI Concierge", "Virtual Closings", "FEMA Compliance"],
    },
    {
      icon: "🏦",
      brand: "both",
      brandBadge: "Banking Partners",
      badgeColor: "bg-[#0D331A]/10 text-[#0D331A] border-[#0D331A]/20",
      title: "Priority Home Loan Approvals with Tier-1 Banks",
      desc: "Direct institutional tie-ups with SBI, HDFC Bank, ICICI Bank, and Axis Bank. Pre-cleared legal property files ensure express home loan sanctions within 48 to 72 hours with maximum loan-to-value ratios.",
      tags: ["SBI / HDFC / ICICI", "Lowest Interest Rates", "Fast-Track Sanctions"],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0D331A] flex flex-col font-sans">
      <HubNavbar />

      <main className="flex-1 pt-24">
        {/* ── 1. Hero ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#F4F9F5] border-b border-black/5 text-center">
          <div className="max-w-[1000px] mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D331A]/5 border border-[#0D331A]/15 text-[#0D331A] text-xs font-black uppercase tracking-widest mb-6">
              Comprehensive Real Estate Services
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0D331A] tracking-tight mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Professional Real Estate Advisory
            </h1>
            <p className="text-[#0D331A]/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              From zero-brokerage developer transactions to free community listings, title legal audits, and NRI portfolio management.
            </p>
          </div>
        </section>

        {/* ── 2. Services Grid (Lenstalk Styled Cards) ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white border-b border-black/5">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((s, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#0D331A]/10 hover:border-[#16A34A] rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-4xl group-hover:scale-110 transition-transform duration-200">{s.icon}</span>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${s.badgeColor}`}>
                        {s.brandBadge}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-extrabold text-[#0D331A] mb-3 group-hover:text-[#16A34A] transition-colors tracking-tight leading-snug"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {s.title}
                    </h3>

                    <p className="text-[#0D331A]/65 text-sm leading-relaxed mb-6">{s.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-black/5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="bg-[#F4F9F5] text-[#0D331A] text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-black/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. Bottom CTA ── */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#0D331A] via-[#155530] to-[#0D331A] text-white text-center">
          <div className="max-w-[800px] mx-auto">
            <h2
              className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Need Tailored Real Estate Assistance in Odisha?
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto mb-8">
              Whether you are buying a luxury villa, selling a family home, or investing from abroad — our expert advisors are ready to help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setIsSellerModalOpen(true)}
                className="bg-[#DFC06A] hover:bg-white text-[#0D331A] font-extrabold px-8 py-3.5 rounded-full text-sm transition-all shadow-xl"
              >
                + List Property Free
              </button>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold px-8 py-3.5 rounded-full text-sm backdrop-blur-md transition-all"
              >
                Contact Legal &amp; Sales Desk
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HubFooter />

      <SellerRequestModal isOpen={isSellerModalOpen} onClose={() => setIsSellerModalOpen(false)} />
    </div>
  );
}
