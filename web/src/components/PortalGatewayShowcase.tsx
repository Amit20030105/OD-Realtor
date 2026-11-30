"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ArrowRight, ArrowLeft } from "lucide-react";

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
  { top: "14%", left: "12%", size: 22 },
  { top: "22%", right: "14%", size: 16 },
  { bottom: "22%", left: "16%", size: 18 },
  { bottom: "16%", right: "12%", size: 24 },
];

export default function PortalGatewayShowcase({
  portalId,
  portalName,
  portalLogo,
  onClose,
}: PortalGatewayShowcaseProps) {
  const router = useRouter();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);

  const slides = portalId === "realtor" ? REALTOR_SLIDES : REALTORS_SLIDES;

  useEffect(() => {
    const scroller = scrollerRef.current;
    const section = sectionRef.current;
    const mover = moverRef.current;
    if (!scroller || !section || !mover) return;

    scroller.scrollTop = 0;

    // Wheel event redirect: convert vertical wheel directly into smooth horizontal scroll
    const onWheel = (e: WheelEvent) => {
      // If user is scrolling vertically with mouse wheel, translate to scroller vertical scroll
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        scroller.scrollTop += e.deltaY;
      }
    };
    section.addEventListener("wheel", onWheel, { passive: false });

    const ctx = gsap.context(() => {
      const cardFloats = gsap.utils.toArray<HTMLElement>(".ap-card-float", mover);
      const cardMotions = gsap.utils.toArray<HTMLElement>(".ap-card-motion", mover);
      const stars = gsap.utils.toArray<HTMLElement>(".ap-twinkle-star", section);

      // 1. Continuous gentle floating animation on each card
      cardFloats.forEach((el, idx) => {
        gsap.to(el, {
          y: 15,
          duration: 2.2 + idx * 0.15,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      });

      // 2. Subtle twinkling 4-point star SVGs
      stars.forEach((star, idx) => {
        gsap.fromTo(
          star,
          { scale: 0.8, opacity: 0.4 },
          {
            scale: 1.2,
            opacity: 1,
            duration: 1.4 + (idx % 3) * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: (idx % 4) * 0.25,
          }
        );
      });

      // Set initial section theme
      gsap.set(section, {
        backgroundColor: slides[0].bgColor,
        "--b": slides[0].accentColor,
      });

      // 3. Pinned Horizontal Scroll + Choreography Timeline (scoped to showcase scroller)
      const totalTransitions = slides.length - 1;
      const scrollDistance = (slides.length - 1) * window.innerWidth;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller: scroller,
          start: "top top",
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          end: () => "+=" + scrollDistance,
        },
      });

      // Horizontal pan across the full timeline
      tl.to(
        mover,
        {
          x: () => -(mover.scrollWidth - window.innerWidth),
          ease: "none",
          duration: totalTransitions,
        },
        0
      );

      // Per-slide background, --b accent, and card choreography
      for (let i = 0; i < totalTransitions; i++) {
        const nextSlide = slides[i + 1];
        const outCard = cardMotions[i];
        const inCard = cardMotions[i + 1];

        // Smoothly transition section background & --b CSS variable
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

        if (outCard && inCard) {
          if (i === 0) {
            // Slide 1 -> 2
            tl.to(
              outCard,
              { yPercent: -100, xPercent: -50, rotation: -15, duration: 1, ease: "power1.inOut" },
              i
            );
            tl.from(
              inCard,
              { yPercent: 100, xPercent: 50, rotation: 15, duration: 1, ease: "power1.inOut" },
              i
            );
          } else if (i === 1) {
            // Slide 2 -> 3
            tl.to(
              outCard,
              { yPercent: 100, xPercent: -50, rotation: 15, duration: 1, ease: "power1.inOut" },
              i
            );
            tl.from(
              inCard,
              { yPercent: -100, xPercent: 50, rotation: -15, duration: 1, ease: "power1.inOut" },
              i
            );
          } else {
            // Slide 3 -> 4 (and any additional slides)
            tl.to(outCard, { scale: 0.5, duration: 1, ease: "power1.inOut" }, i);
            tl.from(inCard, { scale: 1.5, duration: 1, ease: "power1.inOut" }, i);
          }
        }
      }
    }, sectionRef);

    // Ensure ScrollTrigger measures accurately after mount/layout
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      section.removeEventListener("wheel", onWheel);
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [portalId, slides]);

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
          width: min(540px, 92vw);
          height: 530px;
          perspective: 1500px;
          position: relative;
        }

        .playing-card {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 18px;
          padding: 12px;
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
          box-shadow: 0 22px 45px rgba(0, 0, 0, 0.32);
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
          transform: rotateX(15deg) rotateY(-18deg);
          box-shadow: 0 35px 60px rgba(0, 0, 0, 0.6);
        }
        .collectible-card-shell:has(.hover-zone.tr:hover) .playing-card {
          transform: rotateX(15deg) rotateY(18deg);
          box-shadow: 0 35px 60px rgba(0, 0, 0, 0.6);
        }
        .collectible-card-shell:has(.hover-zone.bl:hover) .playing-card {
          transform: rotateX(-15deg) rotateY(-18deg);
          box-shadow: 0 35px 60px rgba(0, 0, 0, 0.6);
        }
        .collectible-card-shell:has(.hover-zone.br:hover) .playing-card {
          transform: rotateX(-15deg) rotateY(18deg);
          box-shadow: 0 35px 60px rgba(0, 0, 0, 0.6);
        }

        /* Holographic rainbow shimmer */
        .shimmer {
          position: absolute;
          inset: 0;
          border-radius: 18px;
          pointer-events: none;
          z-index: 15;
          mix-blend-mode: color-dodge;
          opacity: 0.3;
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
          opacity: 0.7;
          background-position: 15% 15%;
        }
        .collectible-card-shell:has(.hover-zone.tr:hover) .shimmer {
          opacity: 0.7;
          background-position: 85% 15%;
        }
        .collectible-card-shell:has(.hover-zone.bl:hover) .shimmer {
          opacity: 0.7;
          background-position: 15% 85%;
        }
        .collectible-card-shell:has(.hover-zone.br:hover) .shimmer {
          opacity: 0.7;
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

      <div
        ref={scrollerRef}
        className="fixed top-20 left-0 right-0 bottom-0 z-30 overflow-y-auto overflow-x-hidden overscroll-contain"
      >
        <section
          ref={sectionRef}
          className="w-full h-full overflow-hidden relative"
          style={{ "--b": slides[0].accentColor } as React.CSSProperties}
        >
        {/* Top Floating Controls: Portal Brand + Back to Split */}
        <div className="absolute top-5 left-5 right-5 z-40 flex items-center justify-between pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-md shadow-md border border-black/10">
            <img src={portalLogo} alt={portalName} className="w-7 h-7 object-contain" />
            <span className="text-xs font-extrabold tracking-wide text-[#0D331A] uppercase">
              {portalName} Gateway
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Back to portal split view"
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-[#0D331A] text-xs font-extrabold uppercase tracking-wider shadow-md border border-black/10 transition-transform hover:scale-105 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back (Esc)</span>
          </button>
        </div>

        {/* Scroll hint pill & Navigation controls */}
        <div className="absolute bottom-5 left-0 right-0 z-40 flex items-center justify-between px-6 pointer-events-none">
          <button
            type="button"
            onClick={() => {
              if (scrollerRef.current) {
                scrollerRef.current.scrollBy({ top: -window.innerWidth * 0.9, behavior: "smooth" });
              }
            }}
            aria-label="Previous card"
            className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-black uppercase tracking-wider shadow-lg border border-black/10 transition-transform hover:scale-105 cursor-pointer"
            style={{ color: "var(--b)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <div
            className="text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-black/20 text-white backdrop-blur-sm"
          >
            Scroll or Click Arrows • 01–04
          </div>

          <button
            type="button"
            onClick={() => {
              if (scrollerRef.current) {
                scrollerRef.current.scrollBy({ top: window.innerWidth * 0.9, behavior: "smooth" });
              }
            }}
            aria-label="Next card"
            className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-black uppercase tracking-wider shadow-lg border border-black/10 transition-transform hover:scale-105 cursor-pointer"
            style={{ color: "var(--b)" }}
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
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
                    className="uppercase font-black text-[25vw] sm:text-[20vw] lg:text-[15vw] leading-none tracking-tighter opacity-[0.09] transition-colors duration-300"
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

                {/* Card Choreography Wrapper + Floating Motion Wrapper */}
                <div className="ap-card-motion relative z-10 flex flex-col items-center">
                  <div className="ap-card-float">
                    <div className="collectible-card-shell scale-[0.65] sm:scale-75 md:scale-90 lg:scale-100 origin-center">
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
                        <div className="relative z-10 flex flex-col h-full rounded-[12px] border border-white/20 bg-black/15 p-4 justify-between">
                          {/* Header */}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#EDD48E]">
                                {slide.stageLabel}
                              </div>
                              <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white leading-tight mt-0.5">
                                {slide.title}
                              </h2>
                            </div>
                            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              <span>{slide.badgeMetric}</span>
                            </div>
                          </div>

                          {/* Art / Visual Box */}
                          <div
                            className="relative my-3 flex-1 rounded-xl overflow-hidden border border-white/25 flex flex-col items-center justify-center p-5"
                            style={{
                              background: slide.artBoxGradient,
                              transform: "translateZ(24px)",
                            }}
                          >
                            {/* Subtle watermark pattern icon */}
                            <svg
                              className="absolute right-3 bottom-3 w-28 h-28 opacity-15 pointer-events-none"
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
                              <div className="w-20 h-20 rounded-2xl bg-white/90 shadow-lg p-2.5 flex items-center justify-center mb-3">
                                <img
                                  src={portalLogo}
                                  alt={portalName}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div
                                className="text-xs font-black uppercase tracking-[0.2em]"
                                style={{ color: darkArt ? "#FFFFFF" : "#0A2E18" }}
                              >
                                {portalName}
                              </div>
                              <div
                                className="text-[11px] font-semibold mt-0.5 opacity-80"
                                style={{ color: darkArt ? "#E2EFE6" : "#1B5E35" }}
                              >
                                Odisha&apos;s Premier Real Estate Network
                              </div>
                            </div>
                          </div>

                          {/* Info Panel (2 clean rows + footer) */}
                          <div className="rounded-xl bg-black/30 border border-white/15 p-3 space-y-2">
                            <div className="flex items-start justify-between gap-3 text-xs border-b border-white/10 pb-2">
                              <span className="font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0 text-[10px]">
                                {slide.highlight1Label}
                              </span>
                              <span className="text-right text-white/90 font-medium leading-snug">
                                {slide.highlight1Value}
                              </span>
                            </div>
                            <div className="flex items-start justify-between gap-3 text-xs">
                              <span className="font-extrabold uppercase tracking-wider text-[#EDD48E] shrink-0 text-[10px]">
                                {slide.highlight2Label}
                              </span>
                              <span className="text-right text-white/90 font-medium leading-snug">
                                {slide.highlight2Value}
                              </span>
                            </div>
                            <div className="pt-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/60">
                              <span>{slide.footerLabel}</span>
                              <span>Card {String(idx + 1).padStart(2, "0")}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section Action Button */}
                  <button
                    type="button"
                    onClick={() => router.push(slide.ctaHref)}
                    className="ap-gateway-btn -mt-12 sm:-mt-6 lg:mt-3 inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider cursor-pointer"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        </section>
      </div>
    </>
  );
}
