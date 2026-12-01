"use client";

import React from "react";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { CulturalArtsSection } from "@/components/hub/CulturalArtsSection";
import { HubFooter } from "@/components/hub/HubFooter";
import AnimatedPortal from "@/components/AnimatedPortal";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-[#16A34A] selection:text-white">
      {/* ── Top Header Bar ── */}
      <HubNavbar />

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex flex-col pt-14">
        {/* ── ANIMATED PORTAL GATEWAY (replaces old dual-card section) ── */}
        <AnimatedPortal />

        {/* ══════════════════════════════════════════════════════
            AD / FESTIVAL OFFERS SECTION: Cultural Arts (continues naturally after horizontal scroll)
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
