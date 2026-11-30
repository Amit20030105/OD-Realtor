"use client";

import React, { useState } from "react";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { CulturalArtsSection } from "@/components/hub/CulturalArtsSection";
import { HubFooter } from "@/components/hub/HubFooter";
import AnimatedPortal from "@/components/AnimatedPortal";

export default function Home() {
  const [isGatewayOpen, setIsGatewayOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-[#16A34A] selection:text-white">
      {/* ── Top Header Bar ── */}
      <HubNavbar />

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex flex-col pt-20">
        {/* ── ANIMATED PORTAL GATEWAY (replaces old dual-card section) ── */}
        <AnimatedPortal onOpenChange={setIsGatewayOpen} />

        {/* ══════════════════════════════════════════════════════
            AD / FESTIVAL OFFERS SECTION: Cultural Arts (hidden when gateway showcase is active)
           ══════════════════════════════════════════════════════ */}
        {!isGatewayOpen && (
          <section className="w-full bg-[#EBF5EE] border-t border-[#16A34A]/15">
            <CulturalArtsSection brand="all" />
          </section>
        )}
      </main>

      {/* ── Footer ── */}
      {!isGatewayOpen && <HubFooter />}
    </div>
  );
}
