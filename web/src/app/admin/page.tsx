"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminAuthGuard, logoutAdmin } from "./components/AdminAuthGuard";
import { AdminSidebar } from "./components/AdminSidebar";
import { PropertiesTab } from "./components/tabs/PropertiesTab";
import { AdsTab } from "./components/tabs/AdsTab";
import { GalleryTab } from "./components/tabs/GalleryTab";
import { ReelsTab } from "./components/tabs/ReelsTab";
import { BlogsTab } from "./components/tabs/BlogsTab";
import { EnquiriesTab } from "./components/tabs/EnquiriesTab";
import { TeamTab } from "./components/tabs/TeamTab";
import { BuyerInterestTab } from "./components/tabs/BuyerInterestTab";
import { SellerRequestsTab } from "./components/tabs/SellerRequestsTab";
import { BuyerContactsTab } from "./components/tabs/BuyerContactsTab";
import { CulturalArtsTab } from "./components/tabs/CulturalArtsTab";
import {
  Menu,
  Building2,
  Inbox,
  FileCheck2,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

const tabs = [
  { id: "buyerInterest",  label: "Buyer Interest",           desc: "Real-time submissions from property video modals and detail inquiry forms.", group: "LEADS" },
  { id: "sellerRequests", label: "Seller Requests",          desc: "Approve or review property listings submitted by owners on OD Realtors.", group: "LEADS" },
  { id: "buyerContacts",  label: "Marketplace Buyer Leads",  desc: "Direct buyer inquiries for community and resale listings.", group: "LEADS" },
  { id: "enquiries",      label: "General Enquiries",        desc: "General contact messages received via hub and portal desks.", group: "LEADS" },
  { id: "properties",     label: "Properties & Inventory",   desc: "Full database of verified developer inventory and community listings.", group: "INVENTORY" },
  { id: "reels",          label: "4K Reels & Video Tours",   desc: "Video walkthrough assets, Instagram reels, and WhatsApp routing.", group: "INVENTORY" },
  { id: "culturalArts",   label: "Cultural Arts (Festivals)", desc: "Manage festive discount campaigns (Rath Yatra, Diwali, Raja Parba).", group: "CONTENT" },
  { id: "ads",            label: "Hero Carousel Panels",     desc: "Configure 4-panel split hero and carousel spotlight properties.", group: "INVENTORY" },
  { id: "gallery",        label: "Gallery Media",            desc: "Architectural photos and project renders.", group: "INVENTORY" },
  { id: "blogs",          label: "Market Insights & Blogs",  desc: "Odisha real estate articles, price trends, and buyer guides.", group: "CONTENT" },
  { id: "team",           label: "Team & Leadership",        desc: "Management profiles and advisory contacts.", group: "CONTENT" },
];

const SIDEBAR_W = 260;

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("buyerInterest");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  const renderTab = () => {
    switch (activeTab) {
      case "buyerInterest":  return <BuyerInterestTab />;
      case "sellerRequests": return <SellerRequestsTab />;
      case "buyerContacts":  return <BuyerContactsTab />;
      case "properties":     return <PropertiesTab />;
      case "reels":          return <ReelsTab />;
      case "culturalArts":   return <CulturalArtsTab />;
      case "enquiries":      return <EnquiriesTab />;
      case "ads":            return <AdsTab />;
      case "gallery":        return <GalleryTab />;
      case "blogs":          return <BlogsTab />;
      case "team":           return <TeamTab />;
      default:               return <BuyerInterestTab />;
    }
  };

  return (
    <AdminAuthGuard portalTitle="OD Real Estate Group" portalSubtitle="Master Control Administration">
      <div className="min-h-screen bg-[#f6f9fc] flex admin-theme">
        {/* Mobile Backdrop */}
        {mobileSidebarOpen && (
          <div
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-[#0b2342]/45 backdrop-blur-xs z-30 lg:hidden"
          />
        )}

        {/* Left Admin Sidebar (Meta Fab Standard) */}
        <AdminSidebar
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={logoutAdmin}
          sidebarWidth={SIDEBAR_W}
          mobileOpen={mobileSidebarOpen}
        />

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-[#dce5ee] px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#dce5ee] text-[#0b2342] hover:bg-[#eaf3fb] cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-semibold text-[#0b2342] tracking-[-0.015em] truncate">
                  {currentTab.label}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#eaf3fb] text-[#145da0] border border-[#dce5ee] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-pulse" />
                  Live Operational
                </span>
              </div>
              <p className="text-xs text-[#627287] truncate mt-0.5">{currentTab.desc}</p>
            </div>
          </div>

          {/* Header Action Tools */}
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="/admin/realtor"
              className="px-3 py-1.5 rounded-lg border border-[#dce5ee] bg-white hover:bg-[#eaf3fb] text-[#0b2342] text-xs font-semibold transition-colors"
            >
              OD Realtor (Luxury)
            </Link>

            <Link
              href="/admin/realtors"
              className="px-3 py-1.5 rounded-lg border border-[#dce5ee] bg-white hover:bg-[#eaf3fb] text-[#0b2342] text-xs font-semibold transition-colors"
            >
              OD Realtors (Market)
            </Link>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#0f5b2b] text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Website
            </a>
          </div>
        </header>

        {/* Executive Stat Cards Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 p-4 sm:px-6 sm:pt-6">
          <div className="bg-white border border-[#dce5ee] rounded-xl p-3.5 flex items-center justify-between shadow-xs">
            <div>
              <div className="text-[10.5px] uppercase font-bold text-[#627287] tracking-wider">Properties Inventory</div>
              <div className="text-xl font-bold text-[#0b2342] mt-0.5">24 Active</div>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#eaf3fb] border border-[#dce5ee] flex items-center justify-center text-[#15803D]">
              <Building2 className="w-4 h-4" />
            </div>
          </div>

          <div className="bg-white border border-[#dce5ee] rounded-xl p-3.5 flex items-center justify-between shadow-xs">
            <div>
              <div className="text-[10.5px] uppercase font-bold text-[#627287] tracking-wider">Buyer Leads</div>
              <div className="text-xl font-bold text-[#15803D] mt-0.5">Active Queue</div>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] flex items-center justify-center text-[#15803D]">
              <Inbox className="w-4 h-4" />
            </div>
          </div>

          <div className="bg-white border border-[#dce5ee] rounded-xl p-3.5 flex items-center justify-between shadow-xs">
            <div>
              <div className="text-[10.5px] uppercase font-bold text-[#627287] tracking-wider">Marketplace Requests</div>
              <div className="text-xl font-bold text-[#b58e34] mt-0.5">Pending Review</div>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#fefce8] border border-[#fef08a] flex items-center justify-center text-[#b58e34]">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>

          <div className="bg-white border border-[#dce5ee] rounded-xl p-3.5 flex items-center justify-between shadow-xs">
            <div>
              <div className="text-[10.5px] uppercase font-bold text-[#627287] tracking-wider">ORERA Odisha</div>
              <div className="text-xl font-bold text-[#0b2342] mt-0.5">100% Verified</div>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#f8fbfe] border border-[#dce5ee] flex items-center justify-center text-[#627287]">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Tab Content Body Area */}
        <main className="flex-1 p-4 sm:px-6 sm:pb-6">
          {renderTab()}
        </main>
      </div>
    </div>
    </AdminAuthGuard>
  );
}
