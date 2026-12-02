"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ArrowRight, ArrowLeft, ArrowDown, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface GatewayCardSlide {
  id: string;
  stageLabel: string;
  title: string;
  badgeMetric: string;
  watermark: string;
  bgColor: string;
  accentColor: string;
  btnHoverText: string;
  cardFrameGradient: string;
  artBoxGradient: string;
  highlight1Label: string;
  highlight1Value: string;
  highlight2Label: string;
  highlight2Value: string;
  footerLabel: string;
  ctaLabel: string;
  ctaHref: string;
  iconPath: string;
}

export interface PortalGatewayShowcaseProps {
  portalId: "realtor" | "realtors";
  portalName: string;
  portalLogo: string;
  onClose: () => void;
}

const REALTOR_SLIDES: GatewayCardSlide[] = [
  {
    id: "flats",
    stageLabel: "STAGE 01 • DEVELOPER INVENTORY",
    title: "NEW FLATS & BUILDINGS",
    badgeMetric: "100% ORERA",
    watermark: "FLATS",
    bgColor: "#FDF8EC",
    accentColor: "#8B6914",
    btnHoverText: "#FFFFFF",
    cardFrameGradient: "linear-gradient(145deg, #1A3326 0%, #0A2E18 60%, #5C4600 100%)",
    artBoxGradient: "linear-gradient(135deg, #FBF4DC 0%, #EDD48E 52%, #C9A84C 100%)",
    highlight1Label: "CERTIFICATION",
    highlight1Value: "ORERA certified towers & luxury apartments",
    highlight2Label: "BROKERAGE",
    highlight2Value: "Zero brokerage • Direct developer pricing",
    footerLabel: "OD Realtor • 01/04",
    ctaLabel: "Explore New Flats",
    ctaHref: "/properties?brand=realtor",
    iconPath: "M3 21V7l9-4 9 4v14M9 21V11l6-3v13M3 10l9-4 9 4",
  },
  {
    id: "villas",
    stageLabel: "STAGE 02 • SIGNATURE ENCLAVES",
    title: "LUXURY VILLAS",
    badgeMetric: "GATED 24/7",
    watermark: "VILLAS",
    bgColor: "#0A2E18",
    accentColor: "#DFC06A",
    btnHoverText: "#0A2E18",
    cardFrameGradient: "linear-gradient(145deg, #8B6914 0%, #2D2206 55%, #0F3D22 100%)",
    artBoxGradient: "linear-gradient(135deg, #0F3D22 0%, #1B5E35 55%, #8B6914 100%)",
    highlight1Label: "LIFESTYLE",
    highlight1Value: "Private gated enclaves & clubhouses",
    highlight2Label: "INSPECTION",
    highlight2Value: "Audited timelines & 4K video walkthroughs",
    footerLabel: "OD Realtor • 02/04",
    ctaLabel: "View Luxury Villas",
    ctaHref: "/realtor",
    iconPath: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
  },
  {
    id: "duplexes",
    stageLabel: "STAGE 03 • STANDALONE HOMES",
    title: "BRAND NEW DUPLEXES",
    badgeMetric: "FREEHOLD",
    watermark: "DUPLEX",
    bgColor: "#F5ECD4",
    accentColor: "#0F3D22",
    btnHoverText: "#FFFFFF",
    cardFrameGradient: "linear-gradient(145deg, #0F3D22 0%, #1B5E35 55%, #8B6914 100%)",
    artBoxGradient: "linear-gradient(135deg, #FFFDF7 0%, #F0E3BC 55%, #DFC06A 100%)",
    highlight1Label: "ARCHITECTURE",
    highlight1Value: "Architect-designed standalone residences",
    highlight2Label: "FINANCING",
    highlight2Value: "Pre-approved loans from SBI & HDFC",
    footerLabel: "OD Realtor • 03/04",
    ctaLabel: "Discover Duplexes",
    ctaHref: "/reels?brand=realtor",
    iconPath: "M3 21V10l4-3v14M7 21V7l5-4 5 4v14M12 21v-6h5v6M17 21V10l4 3v8",
  },
  {
    id: "land",
    stageLabel: "STAGE 04 • MASTER PROJECTS",
    title: "DEVELOPER LAND",
    badgeMetric: "CLEAR TITLE",
    watermark: "ESTATES",
    bgColor: "#111E14",
    accentColor: "#EDD48E",
    btnHoverText: "#111E14",
    cardFrameGradient: "linear-gradient(145deg, #C9A84C 0%, #6D520D 45%, #0A2E18 100%)",
    artBoxGradient: "linear-gradient(135deg, #163716 0%, #0A2E18 55%, #8B6914 100%)",
    highlight1Label: "ASSET CLASS",
    highlight1Value: "Commercial & master project land",
    highlight2Label: "LEGAL AUDIT",
    highlight2Value: "100% clear title & mutation support",
    footerLabel: "OD Realtor • 04/04",
    ctaLabel: "Enter OD Realtor",
    ctaHref: "/realtor",
    iconPath: "M3 21L3 11l4-3 4 3v10M15 21V11l4-3 4 3v10M11 21v-6l4-3v9",
  },
];

const REALTORS_SLIDES: GatewayCardSlide[] = [
  {
    id: "plots",
    stageLabel: "STAGE 01 • OPEN MARKETPLACE",
    title: "PLOTS & LAND",
    badgeMetric: "OWNER DIRECT",
    watermark: "PLOTS",
    bgColor: "#ECFDF5",
    accentColor: "#0D6938",
    btnHoverText: "#FFFFFF",
    cardFrameGradient: "linear-gradient(145deg, #0D6938 0%, #064E3B 60%, #16A34A 100%)",
    artBoxGradient: "linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 52%, #34D399 100%)",
    highlight1Label: "PORTFOLIO",
    highlight1Value: "Approved residential & villa plots",
    highlight2Label: "VERIFICATION",
    highlight2Value: "Personally inspected by our admin desk",
    footerLabel: "OD Realtors • 01/04",
    ctaLabel: "Explore Plots & Land",
    ctaHref: "/properties?brand=realtors",
    iconPath: "M3 21L3 11l4-3 4 3v10M15 21V11l4-3 4 3v10M11 21v-6l4-3v9",
  },
  {
    id: "buildings",
    stageLabel: "STAGE 02 • COMMERCIAL & FLOORS",
    title: "RESALE BUILDINGS",
    badgeMetric: "READY ASSETS",
    watermark: "TOWERS",
    bgColor: "#0C1F0C",
    accentColor: "#6EE7B7",
    btnHoverText: "#0C1F0C",
    cardFrameGradient: "linear-gradient(145deg, #16A34A 0%, #163716 55%, #0C1F0C 100%)",
    artBoxGradient: "linear-gradient(135deg, #064E3B 0%, #0D6938 55%, #16A34A 100%)",
    highlight1Label: "INVENTORY",
    highlight1Value: "Ready commercial & apartment floors",
    highlight2Label: "NETWORK",
    highlight2Value: "Bhubaneswar, Cuttack, Puri & Odisha",
    footerLabel: "OD Realtors • 02/04",
    ctaLabel: "View Resale Buildings",
    ctaHref: "/realtors",
    iconPath: "M3 21V7l9-4 9 4v14M9 21V11l6-3v13M3 10l9-4 9 4",
  },
  {
    id: "resale-flats",
    stageLabel: "STAGE 03 • READY TO MOVE",
    title: "RESALE FLATS",
    badgeMetric: "ZERO FAKE",
    watermark: "HOMES",
    bgColor: "#D1FAE5",
    accentColor: "#064E3B",
    btnHoverText: "#FFFFFF",
    cardFrameGradient: "linear-gradient(145deg, #064E3B 0%, #0D6938 55%, #1F4F1F 100%)",
    artBoxGradient: "linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 55%, #4ADE80 100%)",
    highlight1Label: "CONFIGURATIONS",
    highlight1Value: "Ready-to-move 2BHK & 3BHK homes",
    highlight2Label: "CONNECT",
    highlight2Value: "Direct owner contact & genuine deals",
    footerLabel: "OD Realtors • 03/04",
    ctaLabel: "Browse Resale Flats",
    ctaHref: "/reels?brand=realtors",
    iconPath: "M15 3h6v6M14 10l6.1-6.1M9 21H3v-6M10 14l-6.1 6.1",
  },
  {
    id: "resale-duplexes",
    stageLabel: "STAGE 04 • INDEPENDENT LIVING",
    title: "RESALE DUPLEXES",
    badgeMetric: "FREEHOLD",
    watermark: "DUPLEX",
    bgColor: "#064E3B",
    accentColor: "#A7F3D0",
    btnHoverText: "#064E3B",
    cardFrameGradient: "linear-gradient(145deg, #34D399 0%, #0D6938 45%, #0C1F0C 100%)",
    artBoxGradient: "linear-gradient(135deg, #0D6938 0%, #064E3B 55%, #16A34A 100%)",
    highlight1Label: "OWNERSHIP",
    highlight1Value: "Independent freehold residences",
    highlight2Label: "GUIDANCE",
    highlight2Value: "Inquire directly or via OD Realtors desk",
    footerLabel: "OD Realtors • 04/04",
    ctaLabel: "Enter OD Realtors",
    ctaHref: "/realtors",
    iconPath: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
  },
];

const STAR_POSITIONS = [
  { top: "14%", left: "8%", size: 20 },
  { top: "20%", right: "10%", size: 15 },
  { bottom: "18%", left: "12%", size: 16 },
  { bottom: "14%", right: "8%", size: 22 },
];

export default function PortalGatewayShowcase({
  portalId,
  portalName,
  portalLogo,
  onClose,
}: PortalGatewayShowcaseProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const slides = portalId === "realtor" ? REALTOR_SLIDES : REALTORS_SLIDES;
  const isRealtor = portalId === "realtor";

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const cardFloats = gsap.utils.toArray<HTMLElement>(".ap-card-float", root);
      const stars = gsap.utils.toArray<HTMLElement>(".ap-twinkle-star", root);
      const rows = gsap.utils.toArray<HTMLElement>(".ap-stage-band", root);

      // Gentle continuous float on every card
      cardFloats.forEach((el, idx) => {
        gsap.to(el, {
          y: 10,
          duration: 2.3 + idx * 0.15,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      });

      // Twinkling 4-point star SVGs
      stars.forEach((star, idx) => {
        gsap.fromTo(
          star,
          { scale: 0.8, opacity: 0.35 },
          {
            scale: 1.22,
            opacity: 0.95,
            duration: 1.5 + (idx % 3) * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: (idx % 4) * 0.25,
          }
        );
      });

      // Vertical scroll-reveal & active stage tracking (NO horizontal scroll / NO pinning)
      rows.forEach((row, idx) => {
        const cardMotion = row.querySelector(".ap-card-motion");
        const infoMotion = row.querySelector(".ap-info-motion");

        if (cardMotion) {
          gsap.fromTo(
            cardMotion,
            { y: 36, opacity: 0.25, scale: 0.95 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (infoMotion) {
          gsap.fromTo(
            infoMotion,
            { y: 28, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: row,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, rootRef);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [portalId, slides]);

  const jumpToStage = (idx: number) => {
    const target = document.getElementById(`gateway-stage-${slides[idx].id}`);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 112;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const isDarkBg = (hex: string) => {
    const c = hex.replace("#", "");
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 < 128;
  };

  return (
    <>
      <style>{`
        .collectible-card-shell {
          position: relative;
          width: min(370px, 88vw);
          height: 345px;
          perspective: 1200px;
        }
        @media (max-width: 640px) {
          .collectible-card-shell {
            width: min(330px, 90vw);
            height: 335px;
          }
        }

        .playing-card {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 18px;
          padding: 12px;
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
          box-shadow: 0 22px 45px rgba(0, 0, 0, 0.28);
          overflow: hidden;
        }

        /* 4 invisible hover quadrants */
        .hover-zone {
          position: absolute;
          width: 50%;
          height: 50%;
          z-index: 20;
        }
        .hover-zone.tl { top: 0; left: 0; }
        .hover-zone.tr { top: 0; right: 0; }
        .hover-zone.bl { bottom: 0; left: 0; }
        .hover-zone.br { bottom: 0; right: 0; }

        .collectible-card-shell:has(.hover-zone.tl:hover) .playing-card {
          transform: rotateX(12deg) rotateY(-14deg);
          box-shadow: 0 32px 58px rgba(0, 0, 0, 0.45);
        }
        .collectible-card-shell:has(.hover-zone.tr:hover) .playing-card {
          transform: rotateX(12deg) rotateY(14deg);
          box-shadow: 0 32px 58px rgba(0, 0, 0, 0.45);
        }
        .collectible-card-shell:has(.hover-zone.bl:hover) .playing-card {
          transform: rotateX(-12deg) rotateY(-14deg);
          box-shadow: 0 32px 58px rgba(0, 0, 0, 0.45);
        }
        .collectible-card-shell:has(.hover-zone.br:hover) .playing-card {
          transform: rotateX(-12deg) rotateY(14deg);
          box-shadow: 0 32px 58px rgba(0, 0, 0, 0.45);
        }

        /* Holographic rainbow shimmer */
        .shimmer {
          position: absolute;
          inset: 0;
          border-radius: 18px;
          pointer-events: none;
          z-index: 15;
          mix-blend-mode: color-dodge;
          opacity: 0.28;
          background: linear-gradient(
            125deg,
            rgba(255, 0, 128, 0.12) 0%,
            rgba(255, 204, 0, 0.25) 20%,
            rgba(0, 255, 170, 0.28) 40%,
            rgba(0, 162, 255, 0.25) 60%,
            rgba(204, 0, 255, 0.22) 80%,
            rgba(255, 255, 255, 0.18) 100%
          );
          background-size: 220% 220%;
          background-position: 50% 50%;
          transition: opacity 0.35s ease, background-position 0.35s ease;
        }

        .collectible-card-shell:has(.hover-zone.tl:hover) .shimmer {
          opacity: 0.65;
          background-position: 15% 15%;
        }
        .collectible-card-shell:has(.hover-zone.tr:hover) .shimmer {
          opacity: 0.65;
          background-position: 85% 15%;
        }
        .collectible-card-shell:has(.hover-zone.bl:hover) .shimmer {
          opacity: 0.65;
          background-position: 15% 85%;
        }
        .collectible-card-shell:has(.hover-zone.br:hover) .shimmer {
          opacity: 0.65;
          background-position: 85% 85%;
        }

        .ap-gateway-btn {
          border: 2px solid var(--b);
          color: var(--b);
          background: transparent;
          transition: background-color 0.25s ease, color 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease;
        }
        .ap-gateway-btn:hover {
          background-color: var(--b);
          color: var(--btn-hover-text, #ffffff);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.16);
        }
      `}</style>

      <div ref={rootRef} className="w-full overflow-x-hidden">
        {/* ═══ STICKY VERTICAL STAGE NAVIGATOR BAR ═══ */}
        <div className="sticky top-[56px] z-40 w-full border-b border-black/10 bg-white/95 backdrop-blur-md">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0D331A] text-white hover:bg-[#165A36] text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Portals</span>
              </button>
              <div className="flex items-center gap-2">
                <img
                  src={portalLogo}
                  alt={portalName}
                  width={36}
                  height={24}
                  className="h-6 w-auto object-contain"
                />
                <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#0D331A]">
                  {portalName} Showcase
                </span>
              </div>
            </div>

            {/* Quick Stage Jump Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {slides.map((s, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? isRealtor
                          ? "bg-[#0D331A] text-[#EDD48E] shadow-sm"
                          : "bg-[#16A34A] text-white shadow-sm"
                        : "bg-black/5 text-[#0D331A]/70 hover:bg-black/10"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")} · {s.watermark}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ═══ VERTICALLY STACKED 4 STAGE SECTIONS (UPAR-NICHE) ═══ */}
        <div>
          {slides.map((slide, idx) => {
            const darkArt = isDarkBg(slide.bgColor);
            const isEven = idx % 2 === 0;

            return (
              <section
                key={slide.id}
                id={`gateway-stage-${slide.id}`}
                className="ap-stage-band relative w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-8 overflow-hidden border-b border-black/10"
                style={
                  {
                    backgroundColor: slide.bgColor,
                    "--b": slide.accentColor,
                    "--btn-hover-text": slide.btnHoverText,
                  } as React.CSSProperties
                }
              >
                {/* Oversized Watermark Background Typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
                >
                  <span
                    className="uppercase font-black text-[22vw] sm:text-[16vw] lg:text-[12vw] leading-none tracking-tighter opacity-[0.07]"
                    style={{ color: "var(--b)" }}
                  >
                    {slide.watermark}
                  </span>
                </div>

                {/* Subtle Twinkling 4-Point Star SVGs */}
                {STAR_POSITIONS.map((pos, sIdx) => (
                  <svg
                    key={sIdx}
                    className="ap-twinkle-star absolute pointer-events-none"
                    style={{
                      ...pos,
                      width: pos.size,
                      height: pos.size,
                      color: "var(--b)",
                    }}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                  </svg>
                ))}

                {/* 2-Column Alternating Vertical Content Grid */}
                <div className="relative z-10 max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Column A: 3D Collectible Card */}
                  <div
                    className={`lg:col-span-6 flex justify-center ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="ap-card-motion">
                      <div className="ap-card-float">
                        <div className="collectible-card-shell">
                          {/* 4 Invisible Hover Tilt Quadrants */}
                          <div className="hover-zone tl" />
                          <div className="hover-zone tr" />
                          <div className="hover-zone bl" />
                          <div className="hover-zone br" />

                          {/* 3D Collectible Playing Card */}
                          <div
                            className="playing-card flex flex-col justify-between text-white"
                            style={{ background: slide.cardFrameGradient }}
                          >
                            {/* Holographic Shimmer Overlay */}
                            <div className="shimmer" />

                            {/* Card Inner Border */}
                            <div className="relative z-10 flex flex-col h-full rounded-[12px] border border-white/20 bg-black/15 p-3.5 justify-between">
                              {/* Header */}
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="text-[9px] font-bold tracking-[0.16em] uppercase text-[#EDD48E]">
                                    {slide.stageLabel}
                                  </div>
                                  <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white leading-tight mt-0.5">
                                    {slide.title}
                                  </h3>
                                </div>
                                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[10px] font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0">
                                  <Star className="w-3 h-3 fill-current" />
                                  <span>{slide.badgeMetric}</span>
                                </div>
                              </div>

                              {/* Art / Visual Box */}
                              <div
                                className="relative my-2 flex-1 rounded-xl overflow-hidden border border-white/25 flex flex-col items-center justify-center p-3"
                                style={{
                                  background: slide.artBoxGradient,
                                  transform: "translateZ(20px)",
                                }}
                              >
                                <svg
                                  className="absolute right-2 bottom-2 w-16 h-16 opacity-15 pointer-events-none"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke={darkArt ? "#FFFFFF" : "#0A2E18"}
                                  strokeWidth="1.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d={slide.iconPath} />
                                </svg>

                                <div className="relative z-10 flex flex-col items-center text-center">
                                  <div className="w-12 h-12 rounded-xl bg-white/90 shadow-md p-1.5 flex items-center justify-center mb-1">
                                    <img
                                      src={portalLogo}
                                      alt={portalName}
                                      width={48}
                                      height={48}
                                      className="w-full h-full object-contain"
                                    />
                                  </div>
                                  <div
                                    className="text-[10px] font-semibold mt-0.5 opacity-85"
                                    style={{ color: darkArt ? "#E2EFE6" : "#1B5E35" }}
                                  >
                                    Odisha&apos;s Premier Real Estate Network
                                  </div>
                                </div>
                              </div>

                              {/* Info Panel */}
                              <div className="rounded-xl bg-black/35 border border-white/15 p-2.5 space-y-1.5">
                                <div className="flex items-start justify-between gap-2 text-[11px] border-b border-white/10 pb-1.5">
                                  <span className="font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0 text-[9px]">
                                    {slide.highlight1Label}
                                  </span>
                                  <span className="text-right text-white/90 font-medium leading-tight text-[11px]">
                                    {slide.highlight1Value}
                                  </span>
                                </div>
                                <div className="flex items-start justify-between gap-2 text-[11px]">
                                  <span className="font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0 text-[9px]">
                                    {slide.highlight2Label}
                                  </span>
                                  <span className="text-right text-white/90 font-medium leading-tight text-[11px]">
                                    {slide.highlight2Value}
                                  </span>
                                </div>
                                <div className="pt-0.5 flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-white/60">
                                  <span>{slide.footerLabel}</span>
                                  <span>Stage {String(idx + 1).padStart(2, "0")}/04</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column B: Stage Details & Direct Action */}
                  <div
                    className={`ap-info-motion lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div
                      className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3 border"
                      style={{
                        color: slide.accentColor,
                        borderColor: `${slide.accentColor}44`,
                        backgroundColor: darkArt ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)",
                      }}
                    >
                      <span>{slide.stageLabel}</span>
                    </div>

                    <h2
                      className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-tight"
                      style={{ color: darkArt ? "#FFFFFF" : "#0A2E18" }}
                    >
                      {slide.title}
                    </h2>

                    <div className="mt-5 w-full max-w-md space-y-3">
                      <div
                        className="flex items-start gap-3 p-3.5 rounded-2xl border"
                        style={{
                          backgroundColor: darkArt ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.75)",
                          borderColor: darkArt ? "rgba(255,255,255,0.14)" : "rgba(10,46,24,0.12)",
                        }}
                      >
                        <CheckCircle2
                          className="w-5 h-5 shrink-0 mt-0.5"
                          style={{ color: slide.accentColor }}
                        />
                        <div className="text-left">
                          <div
                            className="text-[10px] font-black uppercase tracking-wider"
                            style={{ color: slide.accentColor }}
                          >
                            {slide.highlight1Label}
                          </div>
                          <div
                            className="text-sm font-semibold mt-0.5"
                            style={{ color: darkArt ? "#F3F4F6" : "#0D331A" }}
                          >
                            {slide.highlight1Value}
                          </div>
                        </div>
                      </div>

                      <div
                        className="flex items-start gap-3 p-3.5 rounded-2xl border"
                        style={{
                          backgroundColor: darkArt ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.75)",
                          borderColor: darkArt ? "rgba(255,255,255,0.14)" : "rgba(10,46,24,0.12)",
                        }}
                      >
                        <CheckCircle2
                          className="w-5 h-5 shrink-0 mt-0.5"
                          style={{ color: slide.accentColor }}
                        />
                        <div className="text-left">
                          <div
                            className="text-[10px] font-black uppercase tracking-wider"
                            style={{ color: slide.accentColor }}
                          >
                            {slide.highlight2Label}
                          </div>
                          <div
                            className="text-sm font-semibold mt-0.5"
                            style={{ color: darkArt ? "#F3F4F6" : "#0D331A" }}
                          >
                            {slide.highlight2Value}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                      <button
                        type="button"
                        onClick={() => router.push(slide.ctaHref)}
                        className="ap-gateway-btn inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer shadow-md"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      {idx < slides.length - 1 && (
                        <button
                          type="button"
                          onClick={() => jumpToStage(idx + 1)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-100 opacity-75"
                          style={{ color: darkArt ? "#E5E7EB" : "#0D331A" }}
                        >
                          <span>Next Stage</span>
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
