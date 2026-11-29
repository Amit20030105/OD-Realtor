"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { HubFooter } from "@/components/hub/HubFooter";
import { PropertyVideoGrid } from "@/components/sections/PropertyVideoGrid";
import { SellerRequestModal } from "@/components/modals/SellerRequestModal";

export default function PropertiesExplorePage() {
  const [activeBrand, setActiveBrand] = useState<"all" | "realtor" | "realtors">("all");
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#0D331A] flex flex-col font-sans">
      <HubNavbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Page Header */}
        <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D331A]/5 border border-[#0D331A]/15 text-[#0D331A] text-xs font-black uppercase tracking-widest mb-4">
            🔍 Odisha Real Estate Explorer
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D331A] tracking-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Explore Listed Properties in Odisha
          </h1>

          <p className="text-[#0D331A]/65 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Browse verified handpicked developer homes from OD Realtor, or explore community peer-to-peer listings on OD Realtors.
          </p>

          {/* Brand Filter Tabs */}
          <div className="inline-flex items-center gap-2 bg-[#F4F9F5] p-2 rounded-2xl border border-black/5 flex-wrap justify-center shadow-xs">
            <button
              onClick={() => setActiveBrand("all")}
              className={`font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition-all ${
                activeBrand === "all"
                  ? "bg-[#0D331A] text-white shadow-md"
                  : "text-[#0D331A]/70 hover:text-[#0D331A] hover:bg-white"
              }`}
            >
              All Properties (Combined)
            </button>

            <button
              onClick={() => setActiveBrand("realtor")}
              className={`font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                activeBrand === "realtor"
                  ? "bg-[#C9A84C] text-[#071209] shadow-md shadow-[#C9A84C]/25"
                  : "text-[#0D331A]/70 hover:text-[#0D331A] hover:bg-white"
              }`}
            >
              <span>🏢 OD Realtor (Developer Luxury)</span>
            </button>

            <button
              onClick={() => setActiveBrand("realtors")}
              className={`font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                activeBrand === "realtors"
                  ? "bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/25"
                  : "text-[#0D331A]/70 hover:text-[#0D331A] hover:bg-white"
              }`}
            >
              <span>🌐 OD Realtors (Open Marketplace)</span>
            </button>
          </div>
        </section>

        {/* Video Tours Grid Showcase */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <PropertyVideoGrid
            brand={activeBrand}
            title={
              activeBrand === "realtor"
                ? "OD Realtor: Verified Luxury & Developer Video Tours"
                : activeBrand === "realtors"
                ? "OD Realtors: Community Marketplace Video Walkthroughs"
                : "Featured Odisha Video Tours & Walkthroughs"
            }
            subtitle="Click any video to play the walkthrough, view specifications, or connect directly on WhatsApp."
            limit={12}
          />
        </section>

        {/* List Property Call to Action */}
        <section className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#0D331A] via-[#165A36] to-[#0D331A] text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl">
            <h3
              className="text-2xl sm:text-3xl font-extrabold text-[#DFC06A] mb-3 tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Have a Property to Sell in Odisha?
            </h3>
            <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto mb-6">
              List your residential flat, commercial office, or approved plot on OD Realtors. 100% free listing with instant buyer leads.
            </p>
            <button
              onClick={() => setIsSellerModalOpen(true)}
              className="bg-[#DFC06A] hover:bg-white text-[#0D331A] font-extrabold text-sm px-8 py-3.5 rounded-full shadow-lg transition-all hover:scale-105"
            >
              + List Your Property Free on OD Realtors
            </button>
          </div>
        </section>
      </main>

      <HubFooter />

      <SellerRequestModal
        isOpen={isSellerModalOpen}
        onClose={() => setIsSellerModalOpen(false)}
      />
    </div>
  );
}
