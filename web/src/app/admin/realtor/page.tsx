"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AdminAuthGuard, logoutAdmin } from "../components/AdminAuthGuard";
import { PropertiesTab } from "../components/tabs/PropertiesTab";
import { ReelsTab } from "../components/tabs/ReelsTab";
import { BuyerInterestTab } from "../components/tabs/BuyerInterestTab";
import { EnquiriesTab } from "../components/tabs/EnquiriesTab";
import { AdsTab } from "../components/tabs/AdsTab";
import { GalleryTab } from "../components/tabs/GalleryTab";
import { usePortalUrls } from "@/hooks/usePortalHref";

const REALTOR_TABS = [
  { id: "buyerInterest", label: "VIP Buyer Leads", icon: "💎", desc: "Private buyer requests from 4K video modals & VIP site visit forms" },
  { id: "properties", label: "Curated Developer Inventory", icon: "🏛️", desc: "Handpicked RERA villas, duplexes & sky penthouses" },
  { id: "reels", label: "4K Reels & Walkthroughs", icon: "🎬", desc: "Cinematic drone shots, interior reels & video tours" },
  { id: "ads", label: "Split Hero Panels", icon: "🖼️", desc: "Hero accordion showcase slides and spotlight luxury units" },
  { id: "enquiries", label: "Developer Enquiries", icon: "📩", desc: "General concierge and NRI advisory requests" },
  { id: "gallery", label: "Architectural Gallery", icon: "📸", desc: "High-resolution renders and master elevation photos" },
];

export default function RealtorAdminPage() {
  const [activeTab, setActiveTab] = useState("buyerInterest");
  const { realtorHref } = usePortalUrls();
  const currentTab = REALTOR_TABS.find((t) => t.id === activeTab) || REALTOR_TABS[0];

  return (
    <AdminAuthGuard
      portalTitle="OD REALTOR"
      portalSubtitle="Curated Luxury Developer Admin"
      portalLogo="/realtor.png"
    >
      <div className="min-h-screen bg-[#FBFDFB] text-[#0D331A] flex flex-col font-sans">
        {/* ── Top Command Bar (70% White / 25% Green / 5% Gold) ── */}
        <header className="bg-white border-b-2 border-[#C9A84C]/30 px-6 sm:px-10 py-4 shadow-sm sticky top-0 z-50">
          <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href={realtorHref} className="flex items-center gap-3 group">
                <div className="p-1 inline-flex items-center">
                  <img src="/realtor.png" alt="OD Realtor" className="h-10 w-auto object-contain" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#0D331A] font-extrabold text-lg tracking-tight">
                      OD REALTOR
                    </span>
                    <span className="bg-[#0D331A] text-[#DFC06A] text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[#C9A84C]/30">
                      Luxury Portal
                    </span>
                  </div>
                  <div className="text-[#B58E34] text-[10px] font-bold tracking-wider uppercase">
                    Developer Inventory &amp; VIP Concierge Admin
                  </div>
                </div>
              </Link>
            </div>

            {/* Quick Action Navigation */}
            <div className="flex items-center gap-3 flex-wrap">
              <Link
                href="/admin/realtors"
                className="bg-[#16A34A]/10 hover:bg-[#16A34A]/20 text-[#16A34A] border border-[#16A34A]/30 text-xs font-extrabold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
              >
                <span>Switch to OD Realtors Admin →</span>
              </Link>
              <Link
                href="/admin"
                className="bg-[#0D331A]/5 hover:bg-[#0D331A]/10 text-[#0D331A] border border-[#0D331A]/15 text-xs font-bold px-4 py-2 rounded-xl transition-all"
              >
                Master Hub
              </Link>
              <Link
                href={realtorHref}
                target="_blank"
                className="bg-[#0D331A] hover:bg-[#165A36] text-[#DFC06A] text-xs font-black px-4 py-2 rounded-xl transition-all flex items-center gap-1 shadow-sm"
              >
                <span>Live Website</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </Link>
              <button
                type="button"
                onClick={logoutAdmin}
                className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1"
                title="Sign out of Admin"
              >
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

      {/* ── Operational Quick Metrics Strip ── */}
      <section className="bg-white border-b border-black/5 px-6 sm:px-10 py-5">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#FBFDFB] border border-[#C9A84C]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#B58E34] uppercase tracking-wider block">Target Portfolio</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#0D331A] mt-0.5">₹1.85 Cr – ₹6.50 Cr</div>
            <span className="text-[11px] text-[#0D331A]/55">Ultra-luxury duplexes &amp; suites</span>
          </div>
          <div className="bg-[#FBFDFB] border border-[#C9A84C]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#B58E34] uppercase tracking-wider block">Buyer Commission</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#16A34A] mt-0.5">0% Zero Brokerage</div>
            <span className="text-[11px] text-[#0D331A]/55">Direct builder contracts</span>
          </div>
          <div className="bg-[#FBFDFB] border border-[#C9A84C]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#B58E34] uppercase tracking-wider block">Legal Audit Level</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#0D331A] mt-0.5">100% ORERA Certified</div>
            <span className="text-[11px] text-[#0D331A]/55">Encumbrance verified</span>
          </div>
          <div className="bg-[#FBFDFB] border border-[#C9A84C]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#B58E34] uppercase tracking-wider block">Media Standard</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#0D331A] mt-0.5">4K Cinematic HDR</div>
            <span className="text-[11px] text-[#0D331A]/55">Drone &amp; floor tours</span>
          </div>
        </div>
      </section>

      {/* ── Main Workspace ── */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto px-6 sm:px-10 py-8 flex flex-col lg:flex-row gap-8">
        {/* Left Tab Navigation */}
        <aside className="lg:w-72 shrink-0">
          <div className="bg-white border border-[#0D331A]/10 rounded-3xl p-3 shadow-sm sticky top-28 space-y-1">
            <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#B58E34]">
              OD Realtor Modules
            </div>
            {REALTOR_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? "bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/20"
                      : "text-[#0D331A]/70 hover:bg-[#F4F9F5] hover:text-[#0D331A]"
                  }`}
                >
                  <span className="text-base">{tab.icon}</span>
                  <span className="flex-1">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Tab Content */}
        <main className="flex-1 bg-white border border-[#0D331A]/10 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden">
          <div className="border-b border-black/5 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{currentTab.icon}</span>
              <div>
                <h2 className="text-xl font-extrabold text-[#0D331A] tracking-tight">{currentTab.label}</h2>
                <p className="text-[#0D331A]/60 text-xs mt-0.5">{currentTab.desc}</p>
              </div>
            </div>
          </div>

          {/* Render Active Tab */}
          <div>
            {activeTab === "buyerInterest" && <BuyerInterestTab />}
            {activeTab === "properties" && <PropertiesTab />}
            {activeTab === "reels" && <ReelsTab />}
            {activeTab === "ads" && <AdsTab />}
            {activeTab === "enquiries" && <EnquiriesTab />}
            {activeTab === "gallery" && <GalleryTab />}
          </div>
        </main>
      </div>
    </div>
    </AdminAuthGuard>
  );
}
