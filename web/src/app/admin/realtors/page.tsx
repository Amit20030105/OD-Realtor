"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AdminAuthGuard, logoutAdmin } from "../components/AdminAuthGuard";
import { SellerRequestsTab } from "../components/tabs/SellerRequestsTab";
import { BuyerContactsTab } from "../components/tabs/BuyerContactsTab";
import { PropertiesTab } from "../components/tabs/PropertiesTab";
import { EnquiriesTab } from "../components/tabs/EnquiriesTab";
import { usePortalUrls } from "@/hooks/usePortalHref";

const REALTORS_TABS = [
  { id: "sellerRequests", label: "Seller Approval Queue", icon: "📋", desc: "Review, approve or reject property listings submitted by owners" },
  { id: "buyerContacts", label: "Buyer Contact Leads", icon: "📞", desc: "Direct phone and WhatsApp inquiries from prospective buyers" },
  { id: "properties", label: "Active Marketplace Inventory", icon: "🏡", desc: "Approved resale 2BHK/3BHK flats, duplexes & demarcated plots" },
  { id: "enquiries", label: "Marketplace Support", icon: "💬", desc: "Owner queries, verification requests and documentation help" },
];

export default function RealtorsAdminPage() {
  const [activeTab, setActiveTab] = useState("sellerRequests");
  const { realtorsHref } = usePortalUrls();
  const currentTab = REALTORS_TABS.find((t) => t.id === activeTab) || REALTORS_TABS[0];

  return (
    <AdminAuthGuard
      portalTitle="OD REALTORS"
      portalSubtitle="Open Marketplace & Seller Admin"
      portalLogo="/realtors.png"
    >
      <div className="min-h-screen bg-[#F8FAF9] text-[#0D331A] flex flex-col font-sans">
        {/* ── Top Command Bar (80% White / 20% Emerald Green) ── */}
        <header className="bg-white border-b-2 border-[#16A34A]/30 px-6 sm:px-10 py-4 shadow-sm sticky top-0 z-50">
          <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href={realtorsHref} className="flex items-center gap-3 group">
                <div className="p-1 inline-flex items-center">
                  <img src="/realtors.png" alt="OD Realtors" className="h-10 w-auto object-contain" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#0D331A] font-extrabold text-lg tracking-tight">
                      OD REALTORS
                    </span>
                    <span className="bg-[#16A34A] text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full shadow-xs">
                      Marketplace Portal
                    </span>
                  </div>
                  <div className="text-[#16A34A] text-[10px] font-bold tracking-wider uppercase">
                    Peer-to-Peer Seller Approval &amp; Buyer Match Admin
                  </div>
                </div>
              </Link>
            </div>

            {/* Quick Action Navigation */}
            <div className="flex items-center gap-3 flex-wrap">
              <Link
                href="/admin/realtor"
                className="bg-[#C9A84C]/15 hover:bg-[#C9A84C]/25 text-[#B58E34] border border-[#C9A84C]/40 text-xs font-extrabold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
              >
                <span>← Switch to OD Realtor Luxury Admin</span>
              </Link>
              <Link
                href="/admin"
                className="bg-[#0D331A]/5 hover:bg-[#0D331A]/10 text-[#0D331A] border border-[#0D331A]/15 text-xs font-bold px-4 py-2 rounded-xl transition-all"
              >
                Master Hub
              </Link>
              <Link
                href={realtorsHref}
                target="_blank"
                className="bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-black px-4 py-2 rounded-xl transition-all flex items-center gap-1 shadow-sm"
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
          <div className="bg-[#F8FAF9] border border-[#16A34A]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider block">Listing Cost</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#0D331A] mt-0.5">100% Free to Post</div>
            <span className="text-[11px] text-[#0D331A]/55">Zero seller upfront charge</span>
          </div>
          <div className="bg-[#F8FAF9] border border-[#16A34A]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider block">Seller Queue</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#16A34A] mt-0.5">Instant Verification</div>
            <span className="text-[11px] text-[#0D331A]/55">Document audit in 24 hrs</span>
          </div>
          <div className="bg-[#F8FAF9] border border-[#16A34A]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider block">Buyer Connectivity</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#0D331A] mt-0.5">Direct WhatsApp / Call</div>
            <span className="text-[11px] text-[#0D331A]/55">Unmasked genuine leads</span>
          </div>
          <div className="bg-[#F8FAF9] border border-[#16A34A]/25 rounded-2xl p-4">
            <span className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider block">Marketplace Reach</span>
            <div className="text-xl sm:text-2xl font-extrabold text-[#0D331A] mt-0.5">All 30 Districts</div>
            <span className="text-[11px] text-[#0D331A]/55">Across Odisha state</span>
          </div>
        </div>
      </section>

      {/* ── Main Workspace ── */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto px-6 sm:px-10 py-8 flex flex-col lg:flex-row gap-8">
        {/* Left Tab Navigation */}
        <aside className="lg:w-72 shrink-0">
          <div className="bg-white border border-[#16A34A]/20 rounded-3xl p-3 shadow-sm sticky top-28 space-y-1">
            <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#16A34A]">
              OD Realtors Modules
            </div>
            {REALTORS_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? "bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/20"
                      : "text-[#0D331A]/70 hover:bg-[#F0FDF4] hover:text-[#0D331A]"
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
        <main className="flex-1 bg-white border border-[#16A34A]/20 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden">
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
            {activeTab === "sellerRequests" && <SellerRequestsTab />}
            {activeTab === "buyerContacts" && <BuyerContactsTab />}
            {activeTab === "properties" && <PropertiesTab />}
            {activeTab === "enquiries" && <EnquiriesTab />}
          </div>
        </main>
      </div>
    </div>
    </AdminAuthGuard>
  );
}
