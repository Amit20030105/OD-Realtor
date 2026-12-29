"use client";

import React from "react";
import Link from "next/link";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { HubFooter } from "@/components/hub/HubFooter";
import { usePortalUrls } from "@/hooks/usePortalHref";

/* ─── Lenstalk-style subtle watermark ───────────────────────────────────── */
const WatermarkText = ({ text }: { text: string }) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-6 opacity-[0.03] text-7xl md:text-9xl font-black uppercase leading-none tracking-tighter whitespace-nowrap text-[#0D331A]">
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i}>{text}</span>
      ))}
    </div>
  </div>
);

export default function AboutPage() {
  const { realtorHref, realtorsHref } = usePortalUrls();
  const stats = [
    { label: "Total Transaction Volume", value: "₹1,200+ Cr", sub: "Across Odisha since inception" },
    { label: "Verified Luxury Units", value: "450+ Homes", sub: "RERA-certified developer stock" },
    { label: "Community Marketplace Listings", value: "15,000+", sub: "Active on OD Realtors network" },
    { label: "Satisfied Families", value: "25,000+", sub: "Registered buyers and sellers" },
    { label: "Legal Due Diligence", value: "100% Clean", sub: "Zero encumbrance title guarantee" },
    { label: "Twin City Corridors", value: "12 Districts", sub: "Bhubaneswar, Cuttack, Puri & more" },
  ];

  const timeline = [
    {
      year: "2019",
      title: "Foundation of OD Realtor Group",
      text: "Established in Bhubaneswar to solve the lack of transparency, illegal layout marketing, and unfair brokerage markups in Odisha.",
    },
    {
      year: "2021",
      title: "Direct Developer Tie-ups & Zero Brokerage",
      text: "Pioneered the institutional zero-brokerage model for buyers by partnering directly with ORERA-approved tier-1 developers.",
    },
    {
      year: "2023",
      title: "Launch of OD Realtors Community Marketplace",
      text: "Introduced Odisha's first 100% free peer-to-peer property listing network connecting genuine home sellers with buyers directly.",
    },
    {
      year: "2024",
      title: "4K Cinematic Walkthrough Studio & Legal Audit Desk",
      text: "Equipped our in-house media team with 4K cameras and drones to produce virtual video tours, alongside a senior legal scrutiny cell.",
    },
    {
      year: "2026",
      title: "₹1,200+ Cr Milestone & Twin City Expansion",
      text: "Facilitating thousands of happy home purchases across Bhubaneswar, Cuttack, Puri, and Sambalpur with dual-brand specialization.",
    },
  ];

  const leaders = [
    {
      name: "Managing Director",
      role: "Founder & Chief Executive Officer",
      desc: "20+ years steering real estate investments, developer alliances, and urban planning compliance across Eastern India.",
      badge: "OD Group Leadership",
    },
    {
      name: "Head of Developer Alliances",
      role: "VP — OD Realtor Luxury Brand",
      desc: "Curates developer partnerships, legal audit clearances, and zero-brokerage institutional contracts.",
      badge: "OD Realtor",
    },
    {
      name: "Community Operations Lead",
      role: "VP — OD Realtors Marketplace",
      desc: "Oversees seller verification, peer-to-peer buyer support, and direct owner WhatsApp connectivity.",
      badge: "OD Realtors",
    },
    {
      name: "Chief Legal Counsel",
      role: "High Court Bar & RERA Specialist",
      desc: "Leads a 6-member advocate scrutiny cell verifying mother deeds, mutation chains, and non-encumbrance certificates.",
      badge: "Legal Panel",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0D331A] flex flex-col font-sans">
      <HubNavbar />

      <main className="flex-1 pt-24">
        {/* ── 1. Hero: Who We Are (Lenstalk Inspired with Watermark) ── */}
        <section className="relative py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F4F9F5] to-white border-b border-black/5 overflow-hidden">
          <WatermarkText text="OD GROUP • REALTOR • REALTORS" />

          <div className="relative z-10 max-w-[1100px] mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D331A]/5 border border-[#0D331A]/15 text-[#0D331A] text-xs font-black uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
              Corporate Profile &amp; Mission
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0D331A] tracking-tight mb-6 leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Pioneering Odisha&apos;s Real Estate Landscape
            </h1>

            <p className="text-[#0D331A]/70 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-10">
              OD Realtor Group operates on a singular premise: real estate in Odisha should be transparent, verified, and accessible. We eliminate exorbitant brokerage, obscure land records, and developer delays through our two dedicated divisions.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href={realtorHref}
                className="bg-[#0D331A] hover:bg-[#165A36] text-[#DFC06A] font-extrabold px-7 py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-md"
              >
                Explore OD Realtor (Luxury)
              </Link>
              <Link
                href={realtorsHref}
                className="bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold px-7 py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-md"
              >
                Explore OD Realtors (Marketplace)
              </Link>
            </div>
          </div>
        </section>

        {/* ── 2. Company In Numbers ── */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-black/5">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {stats.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#FBFDFB] border border-[#0D331A]/10 rounded-3xl p-6 text-center hover:border-[#16A34A] hover:shadow-lg transition-all"
                >
                  <div
                    className="text-[#0D331A] text-2xl sm:text-3xl font-extrabold mb-1 tracking-tight"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {item.value}
                  </div>
                  <div className="text-xs font-bold text-[#0D331A] mt-1">{item.label}</div>
                  <div className="text-[10px] text-[#0D331A]/50 mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. Dual Brand Architecture Explanation ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#F8FAF9] border-b border-black/5">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-black text-[#16A34A] uppercase tracking-widest bg-[#16A34A]/10 px-3.5 py-1.5 rounded-full">
                Brand Separation
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D331A] tracking-tight mt-3"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Why We Created Two Distinct Brands
              </h2>
              <p className="text-[#0D331A]/65 text-base max-w-2xl mx-auto mt-3">
                Different real estate goals require different ecosystems. Here is how our dual model protects both developer buyers and community sellers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* OD Realtor */}
              <div className="bg-white border-2 border-[#C9A84C]/35 rounded-[2.5rem] p-8 sm:p-10 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-1 inline-flex items-center">
                    <img src="/realtor.png" alt="OD Realtor" className="h-10 w-auto object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0D331A]">OD REALTOR</h3>
                    <span className="text-[#B58E34] text-[11px] font-black uppercase tracking-wider">
                      Developer Handpicked Luxury
                    </span>
                  </div>
                </div>
                <p className="text-[#0D331A]/70 text-sm leading-relaxed mb-6">
                  Serves buyers seeking premium ready and under-construction villas, sky penthouses, and gated communities. As an authorized developer partner, we represent builder inventories with guaranteed zero buyer brokerage, full ORERA compliance, and chauffeured VIP site inspections.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["0% Brokerage", "RERA Audited", "Luxury Duplexes", "VIP Chauffeur"].map((t) => (
                    <span key={t} className="bg-[#C9A84C]/10 text-[#B58E34] border border-[#C9A84C]/30 text-xs font-bold px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* OD Realtors */}
              <div className="bg-white border-2 border-[#16A34A]/35 rounded-[2.5rem] p-8 sm:p-10 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-1 inline-flex items-center">
                    <img src="/realtors.png" alt="OD Realtors" className="h-10 w-auto object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0D331A]">OD REALTORS</h3>
                    <span className="text-[#16A34A] text-[11px] font-black uppercase tracking-wider">
                      Open Community Marketplace
                    </span>
                  </div>
                </div>
                <p className="text-[#0D331A]/70 text-sm leading-relaxed mb-6">
                  Odisha's peer-to-peer real estate exchange. Enables individual property owners to post their resale apartments, independent houses, and approved plots for 100% free. Serious buyers contact owners directly via phone and WhatsApp with zero hidden middleman fees.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["100% Free Listing", "Direct Owner Phone", "2BHK/3BHK Resale", "Approved Plots"].map((t) => (
                    <span key={t} className="bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/30 text-xs font-bold px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. Lenstalk-style Evolution Timeline ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white border-b border-black/5">
          <div className="max-w-[1000px] mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-black text-[#0D331A] uppercase tracking-widest bg-[#0D331A]/5 px-3.5 py-1.5 rounded-full">
                Milestones &amp; Journey
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D331A] tracking-tight mt-3"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Our Journey of Trust in Odisha
              </h2>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 md:before:left-1/2 before:w-0.5 before:bg-[#0D331A]/10">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className={`md:w-1/2 ${idx % 2 === 0 ? "md:text-right md:pr-12" : "md:order-2 md:pl-12"}`}>
                    <span className="text-[#16A34A] font-black text-sm uppercase tracking-wider block mb-1">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#0D331A] mb-2">{item.title}</h3>
                    <p className="text-[#0D331A]/65 text-sm leading-relaxed">{item.text}</p>
                  </div>

                  {/* Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-4 border-[#16A34A] shadow-md z-10 flex items-center justify-center" />

                  <div className={`hidden md:block md:w-1/2 ${idx % 2 === 0 ? "md:order-2" : ""}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Leadership & Legal Board ── */}
        <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FBFDFB]">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-black text-[#0D331A] uppercase tracking-widest bg-[#0D331A]/5 px-3.5 py-1.5 rounded-full">
                Expert Governance
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D331A] tracking-tight mt-3"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Executive Leadership &amp; Legal Scrutiny
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {leaders.map((lead, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#0D331A]/10 rounded-3xl p-7 hover:border-[#C9A84C] hover:shadow-xl transition-all"
                >
                  <span className="bg-[#0D331A]/5 text-[#0D331A] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-4 inline-block">
                    {lead.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0D331A] mb-1">{lead.name}</h3>
                  <div className="text-xs font-bold text-[#16A34A] mb-3">{lead.role}</div>
                  <p className="text-xs text-[#0D331A]/60 leading-relaxed">{lead.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <HubFooter />
    </div>
  );
}
