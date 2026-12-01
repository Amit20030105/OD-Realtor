"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, ShieldCheck, Sparkles, Building2, Handshake } from "lucide-react";
import PortalGatewayShowcase from "./PortalGatewayShowcase";

/* ═══════════════════════════════════════════════════════════════════
   PORTAL DATA — real logos, high-converting marketing copy
   ═══════════════════════════════════════════════════════════════════ */
const PORTALS = [
  {
    id: "realtor" as const,
    name: "OD Realtor",
    logo: "/realtor.png",
    eyebrow: "ORERA Certified • Direct Developer",
    headline: "Zero Brokerage Luxury Portfolio",
    tagline:
      "Audited villas, sky penthouses & commercial hubs across Bhubaneswar & Puri with transparent builder pricing.",
    metrics: [
      { value: "₹0", label: "Brokerage" },
      { value: "100%", label: "ORERA Audited" },
      { value: "4K", label: "Video Tours" },
    ],
    cta: "Enter Developer Portfolio",
  },
  {
    id: "realtors" as const,
    name: "OD Realtors",
    logo: "/realtors.png",
    eyebrow: "Verified P2P • Direct Owner Connect",
    headline: "Odisha's Open Property Network",
    tagline:
      "Connect directly with verified owners of BDA/CDA approved plots, ready resale flats, and standalone duplexes.",
    metrics: [
      { value: "Zero", label: "Fake Listings" },
      { value: "Direct", label: "Owner Desk" },
      { value: "BDA/CDA", label: "Clear Title" },
    ],
    cta: "Explore Open Marketplace",
  },
];

/* ═══════════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export default function AnimatedPortal() {
  const [expanded, setExpanded] = useState<"realtor" | "realtors" | null>(null);
  const [hovered, setHovered] = useState<"realtor" | "realtors" | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* Scroll to top when opening gateway showcase so pinned ScrollTrigger starts cleanly */
  useEffect(() => {
    if (expanded) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [expanded]);

  /* Esc to close */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (expanded) {
    const activePortal = PORTALS.find((p) => p.id === expanded)!;
    return (
      <PortalGatewayShowcase
        portalId={activePortal.id}
        portalName={activePortal.name}
        portalLogo={activePortal.logo}
        onClose={() => setExpanded(null)}
      />
    );
  }

  // Diagonal split coordinates (top X%, bottom X%) that glide smoothly on hover
  const topSplit = hovered === "realtor" ? 64 : hovered === "realtors" ? 48 : 56;
  const botSplit = hovered === "realtor" ? 50 : hovered === "realtors" ? 34 : 42;

  const realtor = PORTALS[0];
  const realtors = PORTALS[1];

  return (
    <>
      <style>{`
        .ap-stage {
          --ap-h: calc(100svh - 56px);
          position: relative;
          width: 100%;
          min-height: 540px;
          height: var(--ap-h);
          overflow: hidden;
          user-select: none;
          background: #F5ECD4;
        }

        /* Full-area diagonal clickable halves */
        .ap-zone {
          position: absolute;
          inset: 0;
          cursor: pointer;
          outline: none;
          transition:
            clip-path 0.65s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.45s ease;
        }

        .ap-zone-realtor {
          z-index: 2;
          background:
            radial-gradient(circle at 24% 30%, rgba(212, 175, 55, 0.22) 0%, transparent 55%),
            repeating-linear-gradient(
              -35deg,
              transparent,
              transparent 18px,
              rgba(181, 142, 52, 0.045) 18px,
              rgba(181, 142, 52, 0.045) 19px
            ),
            linear-gradient(145deg, #FFFDF7 0%, #FBF3DC 52%, #EFE1B8 100%);
        }

        .ap-zone-realtors {
          z-index: 2;
          background:
            radial-gradient(circle at 76% 70%, rgba(16, 185, 129, 0.28) 0%, transparent 55%),
            repeating-linear-gradient(
              -35deg,
              transparent,
              transparent 18px,
              rgba(6, 78, 59, 0.05) 18px,
              rgba(6, 78, 59, 0.05) 19px
            ),
            linear-gradient(145deg, #ECFDF5 0%, #BDF5DA 48%, #6EE7B7 100%);
        }

        /* Subtle dim on inactive side when user focuses the opposite portal */
        .ap-stage[data-hovered="realtor"] .ap-zone-realtors {
          filter: saturate(0.85) brightness(0.96);
        }
        .ap-stage[data-hovered="realtors"] .ap-zone-realtor {
          filter: saturate(0.85) brightness(0.96);
        }

        /* Subtle breathing background orbs */
        @keyframes apOrbFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(12px, -14px) scale(1.06); }
        }
        .ap-orb {
          position: absolute;
          border-radius: 9999px;
          pointer-events: none;
          filter: blur(55px);
          animation: apOrbFloat 8s ease-in-out infinite;
        }

        /* Architectural shimmer sweep on hover */
        .ap-zone::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 25%,
            rgba(255, 255, 255, 0.35) 48%,
            transparent 70%
          );
          transform: translateX(-110%);
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }
        .ap-zone:hover::before {
          transform: translateX(110%);
        }

        /* Content column inside each diagonal half */
        .ap-inner {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: min(410px, 41vw);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 5;
        }
        .ap-inner-realtor {
          left: clamp(24px, 6vw, 96px);
        }
        .ap-inner-realtors {
          right: clamp(24px, 6vw, 96px);
        }

        .ap-zone:hover .ap-inner {
          transform: translateY(-52%) scale(1.025);
        }

        /* Logo sizing & optical parity */
        .ap-logo-box {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 118px;
          margin-bottom: 10px;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ap-zone:hover .ap-logo-box {
          transform: translateY(-3px) scale(1.04);
        }
        .ap-logo-realtor {
          width: 148px;
          height: 112px;
          object-fit: contain;
          filter: drop-shadow(0 8px 18px rgba(139, 105, 20, 0.16));
        }
        .ap-logo-realtors {
          width: 142px;
          height: 112px;
          object-fit: contain;
          filter: drop-shadow(0 8px 18px rgba(6, 78, 59, 0.16));
        }

        /* Systematic hairline metrics bar (NOT cards) */
        .ap-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          width: 100%;
          max-width: 360px;
          margin: 16px 0 20px;
          padding: 10px 0;
        }
        .ap-metric-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 6px;
        }
        .ap-metric-item + .ap-metric-item {
          border-left: 1px solid currentColor;
        }

        /* Interactive CTA Pill */
        .ap-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 26px;
          border-radius: 9999px;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.35s ease,
            background-color 0.3s ease;
          overflow: hidden;
        }
        .ap-zone:hover .ap-cta {
          transform: translateY(-2px);
        }
        .ap-cta-arrow {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ap-zone:hover .ap-cta-arrow {
          transform: translateX(4px);
        }

        /* Live pulse dot */
        @keyframes apPulseRing {
          0% { transform: scale(0.95); opacity: 0.9; }
          70% { transform: scale(1.7); opacity: 0; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        .ap-pulse-dot {
          position: relative;
          width: 7px;
          height: 7px;
          border-radius: 9999px;
        }
        .ap-pulse-dot::after {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          background: inherit;
          animation: apPulseRing 2s cubic-bezier(0.2, 0.6, 0.3, 1) infinite;
        }

        /* Animated glowing energy beam along diagonal divider */
        @keyframes apSeamPulse {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }
        .ap-seam-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 6;
          pointer-events: none;
        }
        .ap-seam-line {
          transition: all 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          animation: apSeamPulse 3s ease-in-out infinite;
        }

        /* Center interactive emblem sitting right on the diagonal seam */
        .ap-center-node {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 8;
          pointer-events: none;
          transition: left 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s ease;
        }

        /* Responsive Mobile & Tablet Stacked Layout */
        @media (max-width: 900px) {
          .ap-stage {
            --ap-h: auto;
            height: auto;
            min-height: calc(100svh - 56px);
            display: flex;
            flex-direction: column;
          }
          .ap-zone {
            position: relative;
            inset: auto;
            clip-path: none !important;
            width: 100%;
            min-height: 360px;
            padding: 36px 20px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .ap-zone-realtor {
            border-bottom: 3px solid rgba(181, 142, 52, 0.35);
          }
          .ap-inner {
            position: relative;
            top: auto;
            left: auto !important;
            right: auto !important;
            transform: none !important;
            width: 100%;
            max-width: 400px;
          }
          .ap-zone:hover .ap-inner {
            transform: scale(1.015) !important;
          }
          .ap-logo-box {
            height: 92px;
            margin-bottom: 8px;
          }
          .ap-logo-realtor {
            width: 120px;
            height: 88px;
          }
          .ap-logo-realtors {
            width: 116px;
            height: 88px;
          }
          .ap-seam-svg,
          .ap-center-node {
            display: none;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="ap-stage"
        data-hovered={hovered ?? "none"}
        aria-label="Choose OD Realtor or OD Realtors Portal"
      >
        {/* ═══ LEFT DIAGONAL ZONE: OD REALTOR (DEVELOPER LUXURY) ═══ */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Open OD Realtor Developer Luxury Showcase"
          className="ap-zone ap-zone-realtor"
          style={{
            clipPath: `polygon(0% 0%, ${topSplit}% 0%, ${botSplit}% 100%, 0% 100%)`,
          }}
          onMouseEnter={() => setHovered("realtor")}
          onMouseLeave={() => setHovered(null)}
          onClick={() => setExpanded("realtor")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setExpanded("realtor");
            }
          }}
        >
          {/* Ambient Gold Orb & Architectural Watermark */}
          <div
            className="ap-orb"
            style={{
              width: 320,
              height: 320,
              top: "-60px",
              left: "-40px",
              background: "rgba(212, 175, 55, 0.24)",
            }}
          />
          <Building2
            aria-hidden="true"
            className="hidden md:block absolute bottom-6 left-8 w-44 h-44 text-[#92700C]/[0.06] pointer-events-none"
            strokeWidth={1}
          />

          <div className="ap-inner ap-inner-realtor">
            {/* Animated Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A84C]/15 border border-[#B58E34]/30 text-[#7A5C0A] text-[10px] font-black uppercase tracking-[0.18em] mb-3">
              <span className="ap-pulse-dot bg-[#B58E34]" />
              <span>{realtor.eyebrow}</span>
            </div>

            {/* Crisp Brand Logo */}
            <div className="ap-logo-box">
              <img
                src={realtor.logo}
                alt={realtor.name}
                width={148}
                height={112}
                loading="eager"
                fetchPriority="high"
                className="ap-logo-realtor"
              />
            </div>

            {/* Marketing Headline & Tagline */}
            <h2 className="text-[#0D331A] text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight leading-snug">
              {realtor.headline}
            </h2>
            <p className="text-[#6B5008]/90 text-xs sm:text-sm font-medium leading-relaxed mt-1.5 max-w-[350px]">
              {realtor.tagline}
            </p>

            {/* Systematic Hairline Metrics Strip */}
            <div
              className="ap-metrics text-[#B58E34]/35 border-y border-[#B58E34]/25"
              aria-hidden="true"
            >
              {realtor.metrics.map((m) => (
                <div key={m.label} className="ap-metric-item">
                  <span className="text-[#0D331A] font-black text-sm sm:text-base tracking-tight">
                    {m.value}
                  </span>
                  <span className="text-[#7A5C0A] font-bold text-[10px] uppercase tracking-wider mt-0.5">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* High-Contrast Animated CTA */}
            <div className="ap-cta bg-[#0D331A] text-[#EDD48E] shadow-[0_12px_28px_rgba(13,51,26,0.22)] border border-[#C9A84C]/40">
              <Sparkles className="w-3.5 h-3.5 text-[#DFC06A]" />
              <span>{realtor.cta}</span>
              <ArrowRight className="ap-cta-arrow w-4 h-4 text-[#DFC06A]" />
            </div>

            <span className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A5C0A]/70">
              Tap anywhere on left side
            </span>
          </div>
        </div>

        {/* ═══ RIGHT DIAGONAL ZONE: OD REALTORS (OPEN MARKETPLACE) ═══ */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Open OD Realtors Marketplace Showcase"
          className="ap-zone ap-zone-realtors"
          style={{
            clipPath: `polygon(${topSplit}% 0%, 100% 0%, 100% 100%, ${botSplit}% 100%)`,
          }}
          onMouseEnter={() => setHovered("realtors")}
          onMouseLeave={() => setHovered(null)}
          onClick={() => setExpanded("realtors")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setExpanded("realtors");
            }
          }}
        >
          {/* Ambient Emerald Orb & Architectural Watermark */}
          <div
            className="ap-orb"
            style={{
              width: 340,
              height: 340,
              bottom: "-70px",
              right: "-50px",
              background: "rgba(16, 185, 129, 0.28)",
              animationDelay: "-3.5s",
            }}
          />
          <Handshake
            aria-hidden="true"
            className="hidden md:block absolute top-6 right-8 w-44 h-44 text-[#064E3B]/[0.07] pointer-events-none"
            strokeWidth={1}
          />

          <div className="ap-inner ap-inner-realtors">
            {/* Animated Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#064E3B]/10 border border-[#064E3B]/25 text-[#064E3B] text-[10px] font-black uppercase tracking-[0.18em] mb-3">
              <span className="ap-pulse-dot bg-[#16A34A]" />
              <span>{realtors.eyebrow}</span>
            </div>

            {/* Crisp Brand Logo */}
            <div className="ap-logo-box">
              <img
                src={realtors.logo}
                alt={realtors.name}
                width={142}
                height={112}
                loading="eager"
                fetchPriority="high"
                className="ap-logo-realtors"
              />
            </div>

            {/* Marketing Headline & Tagline */}
            <h2 className="text-[#042F22] text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight leading-snug">
              {realtors.headline}
            </h2>
            <p className="text-[#064E3B]/90 text-xs sm:text-sm font-medium leading-relaxed mt-1.5 max-w-[350px]">
              {realtors.tagline}
            </p>

            {/* Systematic Hairline Metrics Strip */}
            <div
              className="ap-metrics text-[#064E3B]/25 border-y border-[#064E3B]/20"
              aria-hidden="true"
            >
              {realtors.metrics.map((m) => (
                <div key={m.label} className="ap-metric-item">
                  <span className="text-[#042F22] font-black text-sm sm:text-base tracking-tight">
                    {m.value}
                  </span>
                  <span className="text-[#064E3B] font-bold text-[10px] uppercase tracking-wider mt-0.5">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* High-Contrast Animated CTA */}
            <div className="ap-cta bg-[#064E3B] text-white shadow-[0_12px_28px_rgba(6,78,59,0.28)] border border-emerald-300/40">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>{realtors.cta}</span>
              <ArrowRight className="ap-cta-arrow w-4 h-4 text-emerald-300" />
            </div>

            <span className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#064E3B]/75">
              Tap anywhere on right side
            </span>
          </div>
        </div>

        {/* ═══ PRECISION GLOWING DIAGONAL SEAM SVG ═══ */}
        <svg
          className="ap-seam-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="apSeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#16A34A" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <line
            x1={topSplit}
            y1="0"
            x2={botSplit}
            y2="100"
            stroke="url(#apSeamGrad)"
            strokeWidth="0.45"
            className="ap-seam-line"
          />
        </svg>

        {/* Center Floating Gateway Divider Emblem */}
        <div
          className="ap-center-node hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white/95 backdrop-blur-md shadow-[0_8px_28px_rgba(13,51,26,0.18)] border-2 border-[#16A34A]/40"
          style={{
            left: `${(topSplit + botSplit) / 2}%`,
            transform: `translate(-50%, -50%) rotate(${
              hovered === "realtor" ? -12 : hovered === "realtors" ? 12 : 0
            }deg) scale(${hovered ? 1.08 : 1})`,
          }}
          aria-hidden="true"
        >
          <span className="text-[10px] font-black tracking-widest text-[#0D331A]">
            OD
          </span>
        </div>
      </section>
    </>
  );
}
