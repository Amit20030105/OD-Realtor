"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Inbox,
  FileCheck2,
  MessageSquareText,
  Mail,
  Building2,
  Video,
  Sparkles,
  ImageIcon,
  LayoutGrid,
  BookOpen,
  Users,
  ShieldCheck,
  ExternalLink,
  X,
} from "lucide-react";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  buyerInterest: Inbox,
  sellerRequests: FileCheck2,
  buyerContacts: MessageSquareText,
  enquiries: Mail,
  properties: Building2,
  reels: Video,
  culturalArts: Sparkles,
  ads: ImageIcon,
  gallery: LayoutGrid,
  blogs: BookOpen,
  team: Users,
};

export function AdminSidebar({
  tabs,
  activeTab,
  setActiveTab,
  onLogout,
  sidebarWidth = 260,
  mobileOpen: externalMobileOpen,
}: {
  tabs: { id: string; label: string; desc?: string; group?: string }[];
  activeTab: string;
  setActiveTab: (id: string) => void;
  onLogout?: () => void;
  sidebarWidth?: number;
  mobileOpen?: boolean;
}) {
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const mobileOpen = externalMobileOpen !== undefined ? externalMobileOpen : internalMobileOpen;
  const setMobileOpen = externalMobileOpen !== undefined ? () => {} : setInternalMobileOpen;

  const leadTabs = tabs.filter((t) => t.group === "LEADS");
  const inventoryTabs = tabs.filter((t) => t.group === "INVENTORY");
  const contentTabs = tabs.filter((t) => t.group === "CONTENT");

  const renderNavGroup = (title: string, groupTabs: typeof tabs) => (
    <div className="space-y-0.5 mb-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-3 pb-1">
        {title}
      </p>
      {groupTabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = ICONS[tab.id] || Building2;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              setMobileOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-colors text-left cursor-pointer ${
              isActive
                ? "bg-[#15803D] text-white shadow-xs font-semibold"
                : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-white/60"}`} />
              <span className="truncate">{tab.label}</span>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <aside
      className={`fixed lg:sticky top-0 left-0 z-40 h-screen text-white flex flex-col justify-between shrink-0 transition-transform duration-200 select-none ${
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
      style={{
        width: sidebarWidth,
        background: "linear-gradient(180deg, #133926 0%, #0d281a 52%, #07170f 100%)",
        boxShadow: "2px 0 16px 0 rgba(0, 0, 0, 0.18)",
      }}
    >
      <div className="flex flex-col min-h-0 flex-1 overflow-hidden">
        {/* Brand Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center p-1">
              <img src="/realtor.png" alt="OD" className="h-5 w-auto object-contain" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white leading-tight">OD Realitor</div>
              <div className="text-[10px] uppercase tracking-widest text-[#86EFAC] font-bold">
                Master Console
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 text-white/70 hover:text-white cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav List Area */}
        <nav className="flex-1 p-3.5 space-y-2 overflow-y-auto hide-scrollbar">
          {/* Dedicated Brand Portals Card (Clean Meta Fab style) */}
          <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 space-y-1 mb-3">
            <div className="px-1 text-[10px] uppercase tracking-widest text-white/45 font-bold">
              Brand Portals
            </div>
            <Link
              href="/admin/realtor"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#EDD48E] hover:bg-white/10 transition-colors"
            >
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFC06A]" />
                OD Realtor (Luxury)
              </span>
              <span className="text-[10px] text-white/40">Admin ↗</span>
            </Link>
            <Link
              href="/admin/realtors"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#86EFAC] hover:bg-white/10 transition-colors"
            >
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                OD Realtors (Market)
              </span>
              <span className="text-[10px] text-white/40">Admin ↗</span>
            </Link>
          </div>

          {renderNavGroup("LEAD PIPELINE", leadTabs)}
          {renderNavGroup("INVENTORY & MEDIA", inventoryTabs)}
          {renderNavGroup("EDITORIAL & CMS", contentTabs)}
        </nav>
      </div>

      {/* User Profile Card & Quick Actions (Direct Meta Fab Standard) */}
      <div className="p-3.5 border-t border-white/10 space-y-2.5 shrink-0">
        <div className="p-2.5 rounded-xl bg-white/[0.08] border border-white/10">
          <div className="text-xs font-semibold text-white truncate">Amit Kumar Nayak</div>
          <div className="text-[11px] text-white/65 truncate">odrealtors@gmail.com</div>
          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#86EFAC] bg-[#16A34A]/25 px-2 py-0.5 rounded-full border border-[#16A34A]/30">
            <ShieldCheck className="w-3 h-3" />
            Super Admin
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-[11.5px] font-semibold text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Site
          </Link>
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-[11.5px] font-semibold text-red-200 border border-red-500/30 transition-colors cursor-pointer"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
