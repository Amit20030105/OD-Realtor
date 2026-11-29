"use client";

import React, { useState } from "react";
import { env } from "@/config/env";
import {
  Building2,
  Crown,
  Home as HomeIcon,
  ShieldCheck,
  LandPlot,
  Building,
  KeyRound,
  ArrowRight,
} from "lucide-react";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { CulturalArtsSection } from "@/components/hub/CulturalArtsSection";
import { HubFooter } from "@/components/hub/HubFooter";

export default function Home() {
  const [hoveredPortal, setHoveredPortal] = useState<"realtor" | "realtors" | null>(null);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-[#16A34A] selection:text-white">
      {/* ── Top Header Bar ── */}
      <HubNavbar />

      {/* ── MAIN CONTENT WITH SMOOTH WHITE-TO-GREEN GRADIENT TRANSITION ── */}
      <main className="flex-1 flex flex-col pt-20 bg-gradient-to-b from-white via-[#F3F9F5] via-40% to-[#E2EFE6]">
        {/* ── DUAL GATEWAY SECTION ── */}
        <section className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 flex-1 flex flex-col justify-center">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            
            {/* ══════════════════════════════════════════════════════
                CARD 1: OD REALTOR (Curated Developer Luxury)
               ══════════════════════════════════════════════════════ */}
            <a
              href={`${env.realtorDomain}/realtor`}
              onMouseEnter={() => setHoveredPortal("realtor")}
              onMouseLeave={() => setHoveredPortal(null)}
              className="group relative bg-white/95 hover:bg-white border-2 border-[#C9A84C]/35 hover:border-[#B58E34] rounded-[2rem] p-7 sm:p-9 lg:p-11 transition-all duration-500 shadow-lg hover:shadow-2xl flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Transparent Architectural Background Image with Hover Scale */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-[0.14] group-hover:opacity-[0.24] transition-all duration-700 scale-100 group-hover:scale-105 pointer-events-none"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />

              {/* Ambient Gold Radial Glow on Hover */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#C9A84C]/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

              <div className="relative z-10">
                {/* Category Label (Clean Typography - No Pill Background) */}
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#B58E34]" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#B58E34]">
                    Curated Developer Inventory · Brand New
                  </span>
                </div>

                {/* Centered Brand Logo */}
                <div className="flex justify-center my-6 group-hover:scale-105 transition-transform duration-500">
                  <img
                    src="/realtor.png"
                    alt="OD Realtor"
                    className="h-20 sm:h-24 lg:h-28 w-auto object-contain drop-shadow-sm"
                  />
                </div>

                {/* Tagline (Directly below logo without redundant text title) */}
                <div className="text-center mb-8">
                  <p className="text-[#0D331A]/70 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
                    Direct developer luxury portfolio. 100% RERA verified projects with zero brokerage and audited construction timelines.
                  </p>
                </div>

                {/* 4 Feature Boxes (New Flats, Villas, Duplexes, Developer Land) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {/* Feature 1: New Flats & Buildings */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#C9A84C]/25 group-hover:border-[#C9A84C]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FDF9EE] border border-[#C9A84C]/35 flex items-center justify-center text-[#B58E34] shrink-0 mt-0.5 shadow-2xs">
                      <Building2 className="w-5 h-5 text-[#B58E34]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        New Flats &amp; Buildings
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        ORERA certified towers &amp; luxury apartments
                      </p>
                    </div>
                  </div>

                  {/* Feature 2: Luxury Villas */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#C9A84C]/25 group-hover:border-[#C9A84C]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FDF9EE] border border-[#C9A84C]/35 flex items-center justify-center text-[#B58E34] shrink-0 mt-0.5 shadow-2xs">
                      <Crown className="w-5 h-5 text-[#B58E34]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        Luxury Villas
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        Private gated enclaves &amp; clubhouses
                      </p>
                    </div>
                  </div>

                  {/* Feature 3: Brand New Duplexes */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#C9A84C]/25 group-hover:border-[#C9A84C]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FDF9EE] border border-[#C9A84C]/35 flex items-center justify-center text-[#B58E34] shrink-0 mt-0.5 shadow-2xs">
                      <HomeIcon className="w-5 h-5 text-[#B58E34]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        Brand New Duplexes
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        Architect-designed standalone residences
                      </p>
                    </div>
                  </div>

                  {/* Feature 4: Developer Land */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#C9A84C]/25 group-hover:border-[#C9A84C]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FDF9EE] border border-[#C9A84C]/35 flex items-center justify-center text-[#B58E34] shrink-0 mt-0.5 shadow-2xs">
                      <LandPlot className="w-5 h-5 text-[#B58E34]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        Developer Land
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        Commercial &amp; master project land
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="relative z-10 pt-5 border-t border-[#C9A84C]/25 flex items-center justify-between">
                <span className="text-xs font-bold text-[#B58E34] uppercase tracking-wider">
                  100% ORERA Approved
                </span>
                <span className="inline-flex items-center gap-2 bg-[#0D331A] text-[#DFC06A] group-hover:bg-[#165A36] text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-full transition-all shadow-md group-hover:scale-105">
                  <span>Explore OD Realtor</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>


            {/* ══════════════════════════════════════════════════════
                CARD 2: OD REALTORS (Verified Resale & Marketplace)
               ══════════════════════════════════════════════════════ */}
            <a
              href={`${env.realtorsDomain}/realtors`}
              onMouseEnter={() => setHoveredPortal("realtors")}
              onMouseLeave={() => setHoveredPortal(null)}
              className="group relative bg-white/95 hover:bg-white border-2 border-[#16A34A]/30 hover:border-[#16A34A] rounded-[2rem] p-7 sm:p-9 lg:p-11 transition-all duration-500 shadow-lg hover:shadow-2xl flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Transparent Architectural Background Image with Hover Scale */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-[0.14] group-hover:opacity-[0.24] transition-all duration-700 scale-100 group-hover:scale-105 pointer-events-none"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=85')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />

              {/* Ambient Green Radial Glow on Hover */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#16A34A]/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

              <div className="relative z-10">
                {/* Category Label (Clean Typography - No Pill Background) */}
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#16A34A]">
                    Verified Resale · Open Community Marketplace
                  </span>
                </div>

                {/* Centered Brand Logo */}
                <div className="flex justify-center my-6 group-hover:scale-105 transition-transform duration-500">
                  <img
                    src="/realtors.png"
                    alt="OD Realtors"
                    className="h-20 sm:h-24 lg:h-28 w-auto object-contain drop-shadow-sm"
                  />
                </div>

                {/* Tagline (Directly below logo without redundant text title) */}
                <div className="text-center mb-8">
                  <p className="text-[#0D331A]/70 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
                    Peer-to-peer property network across Odisha. Connect directly with verified owners of approved plots, resale flats, and duplexes.
                  </p>
                </div>

                {/* 4 Feature Boxes (Aligned Head Title + Direct Owner Subtitle) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {/* Feature 1: Plots & Land */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#16A34A]/25 group-hover:border-[#16A34A]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] border border-[#16A34A]/30 flex items-center justify-center text-[#16A34A] shrink-0 mt-0.5 shadow-2xs">
                      <LandPlot className="w-5 h-5 text-[#16A34A]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        Plots &amp; Land
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        Approved residential &amp; villa plots
                      </p>
                    </div>
                  </div>

                  {/* Feature 2: Resale Buildings */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#16A34A]/25 group-hover:border-[#16A34A]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] border border-[#16A34A]/30 flex items-center justify-center text-[#16A34A] shrink-0 mt-0.5 shadow-2xs">
                      <Building className="w-5 h-5 text-[#16A34A]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        Resale Buildings
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        Ready commercial &amp; apartment floors
                      </p>
                    </div>
                  </div>

                  {/* Feature 3: Resale Flats */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#16A34A]/25 group-hover:border-[#16A34A]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] border border-[#16A34A]/30 flex items-center justify-center text-[#16A34A] shrink-0 mt-0.5 shadow-2xs">
                      <KeyRound className="w-5 h-5 text-[#16A34A]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        Resale Flats
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        Ready-to-move 2BHK &amp; 3BHK homes
                      </p>
                    </div>
                  </div>

                  {/* Feature 4: Resale Duplexes */}
                  <div className="bg-white/85 backdrop-blur-md border border-[#16A34A]/25 group-hover:border-[#16A34A]/50 rounded-2xl p-4 transition-all shadow-xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] border border-[#16A34A]/30 flex items-center justify-center text-[#16A34A] shrink-0 mt-0.5 shadow-2xs">
                      <HomeIcon className="w-5 h-5 text-[#16A34A]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#0D331A] font-extrabold text-sm sm:text-[14.5px] tracking-tight leading-tight">
                        Resale Duplexes
                      </h3>
                      <p className="text-[#0D331A]/65 text-xs mt-1 leading-snug">
                        Independent freehold residences
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="relative z-10 pt-5 border-t border-[#16A34A]/20 flex items-center justify-between">
                <span className="text-xs font-bold text-[#16A34A] uppercase tracking-wider">
                  Direct Owner Contact
                </span>
                <span className="inline-flex items-center gap-2 bg-[#16A34A] text-white hover:bg-[#15803D] text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-full transition-all shadow-md group-hover:scale-105">
                  <span>Explore OD Realtors</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            AD / FESTIVAL OFFERS SECTION: Cultural Arts
           ══════════════════════════════════════════════════════ */}
        <section className="w-full bg-[#EBF5EE] border-t border-[#16A34A]/15">
          <CulturalArtsSection brand="all" />
        </section>
      </main>

      {/* ── Footer ── */}
      <HubFooter />
    </div>
  );
}
