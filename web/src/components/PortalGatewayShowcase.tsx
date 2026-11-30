"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ArrowRight, ArrowLeft, ArrowDown } from "lucide-react";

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
    cardFrameGradient: "linear-gradient(145deg, #047857 0%, #064E3B 55%, #052E16 100%)",
    artBoxGradient: "linear-gradient(135deg, #064E3B 0%, #0D6938 55%, #10B981 100%)",
    highlight1Label: "INVENTORY",
    highlight1Value: "Ready commercial & apartment floors",
    highlight2Label: "NETWORK",
    highlight2Value: "Bhubaneswar, Cuttack, Puri & Odisha",
    footerLabel: "OD Realtors • 02/04",
    ctaLabel: "View Resale Buildings",
    ctaHref: "/properties?brand=realtors",
    iconPath: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
  },
  {
    id: "resale-flats",
    stageLabel: "STAGE 03 • OWNER RESALE",
    title: "READY FLATS & HOMES",
    badgeMetric: "ZERO COMMISSION",
    watermark: "RESALE",
    bgColor: "#E6F4EA",
    accentColor: "#065F46",
    btnHoverText: "#FFFFFF",
    cardFrameGradient: "linear-gradient(145deg, #065F46 0%, #047857 55%, #34D399 100%)",
    artBoxGradient: "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 55%, #86EFAC 100%)",
    highlight1Label: "SETTLEMENT",
    highlight1Value: "Direct owner negotiations & instant visits",
    highlight2Label: "LEGAL DESK",
    highlight2Value: "Free encumbrance & registry checks",
    footerLabel: "OD Realtors • 03/04",
    ctaLabel: "Discover Resale Flats",
    ctaHref: "/reels?brand=realtors",
    iconPath: "M3 21V10l4-3v14M7 21V7l5-4 5 4v14M12 21v-6h5v6M17 21V10l4 3v8",
  },
  {
    id: "post-property",
    stageLabel: "STAGE 04 • SELLER PORTAL",
    title: "POST PROPERTY FREE",
    badgeMetric: "FREE LISTING",
    watermark: "CONNECT",
    bgColor: "#081C10",
    accentColor: "#A7F3D0",
    btnHoverText: "#081C10",
    cardFrameGradient: "linear-gradient(145deg, #10B981 0%, #059669 45%, #022C22 100%)",
    artBoxGradient: "linear-gradient(135deg, #047857 0%, #064E3B 55%, #10B981 100%)",
    highlight1Label: "EXPOSURE",
    highlight1Value: "10,000+ verified buyers across Odisha",
    highlight2Label: "COMMISSION",
    highlight2Value: "Keep 100% of your property deal value",
    footerLabel: "OD Realtors • 04/04",
    ctaLabel: "Enter OD Realtors",
    ctaHref: "/realtors",
    iconPath: "M12 4v16m8-8H4",
  },
];

const STAR_POSITIONS = [
  { top: "12%", left: "8%", size: 14 },
  { top: "22%", right: "12%", size: 18 },
  { bottom: "24%", left: "14%", size: 16 },
  { bottom: "16%", right: "10%", size: 20 },
  { top: "45%", left: "28%", size: 12 },
  { top: "52%", right: "26%", size: 14 },
];

export default function PortalGatewayShowcase({
  portalId,
  portalName,
  portalLogo,
  onClose,
}: PortalGatewayShowcaseProps) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);
  const [currentIdx, setCurrentIdx] = useState(0);

  const slides = portalId === "realtor" ? REALTOR_SLIDES : REALTORS_SLIDES;

  useEffect(() => {
    const section = sectionRef.current;
    const mover = moverRef.current;
    if (!section || !mover) return;

    const ctx = gsap.context(() => {
      // Background star twinkling
      const stars = section.querySelectorAll(".ap-twinkle-star");
      stars.forEach((star, idx) => {
        gsap.fromTo(
          star,
          { scale: 0.8, opacity: 0.35 },
          {
            scale: 1.25,
            opacity: 1,
            duration: 1.4 + (idx % 3) * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: (idx % 4) * 0.25,
          }
        );
      });

      // Initial theme
      gsap.set(section, {
        backgroundColor: slides[0].bgColor,
        "--b": slides[0].accentColor,
      });

      // Total horizontal translation
      const totalTransitions = slides.length - 1;
      const isMobile = window.innerWidth < 768;
      // Controlled scroll distance so user can smoothly finish cards and transition into vertical page
      const scrollDistance = isMobile ? 800 : 1400;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80px",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          end: () => "+=" + scrollDistance,
          onUpdate: (self) => {
            const idx = Math.min(
              slides.length - 1,
              Math.floor(self.progress * slides.length)
            );
            setCurrentIdx(idx);
          },
        },
      });

      // Pure horizontal mover translation (no crazy vertical card flying!)
      tl.to(
        mover,
        {
          x: () => -(mover.scrollWidth - window.innerWidth),
          ease: "none",
          duration: totalTransitions,
        },
        0
      );

      // Background color smooth interpolation
      for (let i = 0; i < totalTransitions; i++) {
        const nextSlide = slides[i + 1];
        tl.to(
          section,
          {
            backgroundColor: nextSlide.bgColor,
            "--b": nextSlide.accentColor,
            duration: 1,
            ease: "none",
          },
          i
        );
      }
    }, sectionRef);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [portalId, slides]);

  const scrollToSlide = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const isMobile = window.innerWidth < 768;
    const scrollDistance = isMobile ? 800 : 1400;
    const progress = index / (slides.length - 1);
    const targetScroll = section.offsetTop - 80 + progress * scrollDistance;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const handleNextOrDown = () => {
    if (currentIdx < slides.length - 1) {
      scrollToSlide(currentIdx + 1);
    } else {
      // On last slide, smoothly scroll down into next vertical section
      const section = sectionRef.current;
      if (section) {
        const isMobile = window.innerWidth < 768;
        const scrollDistance = isMobile ? 800 : 1400;
        const targetScroll = section.offsetTop - 80 + scrollDistance + 150;
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    }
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
        /* Card height reduced by 20% for perfect vertical clearance */
        .collectible-card-shell {
          width: min(380px, 86vw);
          height: 338px;
          perspective: 1200px;
          position: relative;
        }

        @media (max-width: 640px) {
          .collectible-card-shell {
            width: min(320px, 92vw);
            height: 298px;
          }
        }

        .playing-card {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 16px;
          padding: 10px;
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.3);
          overflow: hidden;
        }

        /* 4 invisible hover tilt quadrants */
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
          transform: rotateX(10deg) rotateY(-12deg);
          box-shadow: 0 25px 45px rgba(0, 0, 0, 0.5);
        }
        .collectible-card-shell:has(.hover-zone.tr:hover) .playing-card {
          transform: rotateX(10deg) rotateY(12deg);
          box-shadow: 0 25px 45px rgba(0, 0, 0, 0.5);
        }
        .collectible-card-shell:has(.hover-zone.bl:hover) .playing-card {
          transform: rotateX(-10deg) rotateY(-12deg);
          box-shadow: 0 25px 45px rgba(0, 0, 0, 0.5);
        }
        .collectible-card-shell:has(.hover-zone.br:hover) .playing-card {
          transform: rotateX(-10deg) rotateY(12deg);
          box-shadow: 0 25px 45px rgba(0, 0, 0, 0.5);
        }

        /* Holographic rainbow shimmer */
        .shimmer {
          position: absolute;
          inset: 0;
          border-radius: 16px;
          pointer-events: none;
          z-index: 15;
          mix-blend-mode: color-dodge;
          opacity: 0.28;
          background: linear-gradient(
            125deg,
            rgba(255, 0, 128, 0.12) 0%,
            rgba(255, 204, 0, 0.22) 20%,
            rgba(0, 255, 170, 0.24) 40%,
            rgba(0, 162, 255, 0.22) 60%,
            rgba(204, 0, 255, 0.2) 80%,
            rgba(255, 255, 255, 0.16) 100%
          );
          background-size: 220% 220%;
          background-position: 50% 50%;
          transition: opacity 0.35s ease, background-position 0.35s ease;
        }

        .collectible-card-shell:has(.hover-zone.tl:hover) .shimmer {
          opacity: 0.6;
          background-position: 15% 15%;
        }
        .collectible-card-shell:has(.hover-zone.tr:hover) .shimmer {
          opacity: 0.6;
          background-position: 85% 15%;
        }
        .collectible-card-shell:has(.hover-zone.bl:hover) .shimmer {
          opacity: 0.6;
          background-position: 15% 85%;
        }
        .collectible-card-shell:has(.hover-zone.br:hover) .shimmer {
          opacity: 0.6;
          background-position: 85% 85%;
        }

        .ap-gateway-btn {
          border: 2px solid var(--b);
          color: var(--b);
          background: transparent;
          transition: background-color 0.25s ease, color 0.25s ease, transform 0.2s ease;
        }
        .ap-gateway-btn:hover {
          background-color: var(--b);
          color: var(--btn-hover-text, #ffffff);
          transform: translateY(-2px);
        }
      `}</style>

      <section
        ref={sectionRef}
        className="w-full h-[calc(100vh-80px)] overflow-hidden relative"
        style={{ "--b": slides[0].accentColor } as React.CSSProperties}
      >
        {/* Animated Bottom Control Dock (Crystal Clear, High Contrast) */}
        <div className="absolute bottom-5 left-0 right-0 z-40 flex items-center justify-between px-5 sm:px-12 pointer-events-none">
          {/* Animated Prev Button */}
          <button
            type="button"
            onClick={() => scrollToSlide(Math.max(0, currentIdx - 1))}
            disabled={currentIdx === 0}
            aria-label="Previous card"
            className="group pointer-events-auto inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#0D331A] text-white text-xs font-black uppercase tracking-wider shadow-2xl border-2 border-[#C9A84C] hover:bg-[#165A36] transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <div className="w-5 h-5 rounded-full bg-[#C9A84C] text-[#0D331A] flex items-center justify-center transition-transform group-hover:-translate-x-0.5">
              <ArrowLeft className="w-3 h-3 stroke-[2.5]" />
            </div>
            <span className="font-extrabold text-[#DFC06A]">PREV</span>
          </button>

          {/* Center Interactive Pill & Dot Indicators */}
          <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-2 rounded-full bg-[#0D331A]/95 backdrop-blur-md shadow-2xl border border-[#C9A84C]/50 text-white">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#DFC06A]">
              {String(currentIdx + 1).padStart(2, "0")} / 04
            </span>
            <div className="flex items-center gap-1.5">
              {slides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => scrollToSlide(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className="transition-all duration-300 rounded-full cursor-pointer"
                  style={{
                    width: dotIdx === currentIdx ? "18px" : "6px",
                    height: "6px",
                    backgroundColor: dotIdx === currentIdx ? "#DFC06A" : "rgba(255,255,255,0.35)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Animated Next / Scroll Down Button */}
          <button
            type="button"
            onClick={handleNextOrDown}
            aria-label="Next card or scroll down"
            className="group pointer-events-auto inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#0D331A] text-white text-xs font-black uppercase tracking-wider shadow-2xl border-2 border-[#C9A84C] hover:bg-[#165A36] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span className="font-extrabold text-[#DFC06A]">
              {currentIdx === slides.length - 1 ? "SCROLL DOWN" : "NEXT"}
            </span>
            <div className="w-5 h-5 rounded-full bg-[#C9A84C] text-[#0D331A] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              {currentIdx === slides.length - 1 ? (
                <ArrowDown className="w-3 h-3 stroke-[2.5]" />
              ) : (
                <ArrowRight className="w-3 h-3 stroke-[2.5]" />
              )}
            </div>
          </button>
        </div>

        {/* Horizontal Flex Mover */}
        <div
          ref={moverRef}
          className="flex h-full"
          style={{ width: `${slides.length * 100}vw` }}
        >
          {slides.map((slide, idx) => {
            const darkArt = isDarkBg(slide.bgColor);
            return (
              <div
                key={slide.id}
                className="w-screen h-full relative flex flex-col items-center justify-center px-4 shrink-0 overflow-hidden"
                style={{ "--btn-hover-text": slide.btnHoverText } as React.CSSProperties}
              >
                {/* Oversized Watermark Background Typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
                >
                  <span
                    className="uppercase font-black text-[24vw] sm:text-[18vw] lg:text-[14vw] leading-none tracking-tighter opacity-[0.08] transition-colors duration-300"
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

                {/* Card Choreography Wrapper */}
                <div className="relative z-10 flex flex-col items-center">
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
                      <div className="relative z-10 flex flex-col h-full rounded-[12px] border border-white/20 bg-black/15 p-3 sm:p-3.5 justify-between">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[8px] sm:text-[8.5px] font-bold tracking-[0.16em] uppercase text-[#EDD48E]">
                              {slide.stageLabel}
                            </div>
                            <h2 className="text-sm sm:text-base font-black uppercase tracking-tight text-white leading-tight mt-0.5">
                              {slide.title}
                            </h2>
                          </div>
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[9px] font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0">
                            <Star className="w-2.5 h-2.5 fill-current" />
                            <span>{slide.badgeMetric}</span>
                          </div>
                        </div>

                        {/* Art / Visual Box (Height optimized by 20%) */}
                        <div
                          className="relative my-1.5 flex-1 rounded-xl overflow-hidden border border-white/25 flex flex-col items-center justify-center p-2.5"
                          style={{
                            background: slide.artBoxGradient,
                            transform: "translateZ(18px)",
                          }}
                        >
                          {/* Subtle watermark pattern icon */}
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
                            <div className="w-11 h-11 rounded-xl bg-white/95 shadow-md p-1.5 flex items-center justify-center mb-1">
                              <img
                                src={portalLogo}
                                alt={portalName}
                                width={36}
                                height={36}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div
                              className="text-[10px] font-black uppercase tracking-[0.2em]"
                              style={{ color: darkArt ? "#FFFFFF" : "#0A2E18" }}
                            >
                              {portalName}
                            </div>
                            <div
                              className="text-[9px] font-semibold mt-0.5 opacity-80"
                              style={{ color: darkArt ? "#E2EFE6" : "#1B5E35" }}
                            >
                              Odisha&apos;s Premier Real Estate Network
                            </div>
                          </div>
                        </div>

                        {/* Info Panel (2 compact rows + footer) */}
                        <div className="rounded-xl bg-black/35 border border-white/15 p-2 space-y-1">
                          <div className="flex items-start justify-between gap-2 text-[10px] border-b border-white/10 pb-1">
                            <span className="font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0 text-[8.5px]">
                              {slide.highlight1Label}
                            </span>
                            <span className="text-right text-white/90 font-medium leading-tight text-[10px]">
                              {slide.highlight1Value}
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-2 text-[10px]">
                            <span className="font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0 text-[8.5px]">
                              {slide.highlight2Label}
                            </span>
                            <span className="text-right text-white/90 font-medium leading-tight text-[10px]">
                              {slide.highlight2Value}
                            </span>
                          </div>
                          <div className="pt-0.5 flex items-center justify-between text-[8.5px] font-bold uppercase tracking-widest text-white/60">
                            <span>{slide.footerLabel}</span>
                            <span>Card {String(idx + 1).padStart(2, "0")}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section Action Button */}
                  <button
                    type="button"
                    onClick={() => router.push(slide.ctaHref)}
                    className="ap-gateway-btn mt-3 inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer shadow-md"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
