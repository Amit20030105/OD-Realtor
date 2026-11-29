"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { VideoPlayerModal, VideoModalData } from "../modals/VideoPlayerModal";
import { InterestFormModal, InterestPropertyData } from "../modals/InterestFormModal";
import { SellerRequestModal } from "../modals/SellerRequestModal";

export interface SplitPanelData {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  category: string;
  location: string;
  brand: "realtor" | "realtors";
  videoUrl?: string;
  imageUrl: string;
  externalVideoUrl?: string;
  reraNumber?: string;
  ctaText?: string;
  ctaLink?: string;
  status?: "Available" | "Sold Out";
}

const REALTOR_PANELS: SplitPanelData[] = [
  {
    id: "panel-villas",
    title: "The Sovereign Villa & Estate Collection",
    subtitle: "Private gated duplex villas with landscaped courtyards, imported Italian marble, and zero brokerage. 100% RERA verified.",
    price: "₹1.85 Cr – ₹4.50 Cr",
    category: "3 & 4 BHK Luxury Villas",
    location: "Patia & Khandagiri, Bhubaneswar",
    brand: "realtor",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "RP/19/2024/00452",
    ctaText: "Explore Villas",
    ctaLink: "/realtor",
  },
  {
    id: "panel-penthouses",
    title: "Sky Penthouses & Tower Suites",
    subtitle: "Ascend to sky-level living with 360° panoramic city views over Bhubaneswar. Private sky lounges and high-speed elevators.",
    price: "₹1.25 Cr – ₹2.90 Cr",
    category: "4 BHK Sky Penthouse",
    location: "Jaydev Vihar & Saheed Nagar",
    brand: "realtor",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41445-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "RP/19/2024/00789",
    ctaText: "Explore Penthouses",
    ctaLink: "/realtor",
  },
  {
    id: "panel-waterfront",
    title: "Emerald Bay Waterfront Mansions",
    subtitle: "Twin City waterfront living with private infinity pool deck, EV car charger, and personal home theater room on Mahanadi bank.",
    price: "₹3.20 Cr – ₹6.50 Cr",
    category: "5 BHK Waterfront Estate",
    location: "Trisulia / Cuttack Highway",
    brand: "realtor",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-kitchen-in-an-expensive-house-41442-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "RP/19/2024/00454",
    ctaText: "Explore Waterfront",
    ctaLink: "/realtor",
  },
  {
    id: "panel-commercial",
    title: "Flagship Corporate Hubs & IT Arcades",
    subtitle: "Institutional-grade commercial office spaces and high-street retail arcades with guaranteed 8–10% gross rental returns.",
    price: "₹2.10 Cr – ₹15 Cr",
    category: "Grade-A Commercial Space",
    location: "Infocity & Chandrasekharpur",
    brand: "realtor",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "ORERA Approved Commercial",
    ctaText: "Explore Commercial",
    ctaLink: "/properties?type=Commercial",
  },
];

const REALTORS_PANELS: SplitPanelData[] = [
  {
    id: "panel-market-resale",
    title: "Ready 2BHK & 3BHK Family Resale Homes",
    subtitle: "Direct peer-to-peer home buying without broker markups. East-facing, clear title, immediate possession in prime neighborhoods.",
    price: "₹38 Lakh – ₹85 Lakh",
    category: "2 & 3 BHK Resale Flats",
    location: "Khandagiri & Sundarpada, BBSR",
    brand: "realtors",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-kitchen-in-an-expensive-house-41442-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "Verified Owner Listing",
    ctaText: "Browse Resale",
    ctaLink: "/realtors",
  },
  {
    id: "panel-market-plots",
    title: "Approved Residential & Villa Plots",
    subtitle: "Clear demarcation with 30ft wide concrete road, electricity, and drainage lines. Ready for immediate boundary and construction.",
    price: "₹45 Lakh – ₹1.20 Cr",
    category: "BDA Approved Land",
    location: "Pahala Twin City NH-16",
    brand: "realtors",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-white-walls-and-parquet-floor-41444-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "Freehold Clean Title",
    ctaText: "Browse Plots",
    ctaLink: "/realtors",
  },
  {
    id: "panel-market-duplex",
    title: "Independent Freehold Duplexes",
    subtitle: "Standalone homes on freehold land with private borewell, car porch, and spacious terrace in fast-growing suburban corridors.",
    price: "₹62 Lakh – ₹1.10 Cr",
    category: "Independent Duplex",
    location: "Hanspal & Patia Link, BBSR",
    brand: "realtors",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-living-room-with-luxury-furnishings-41443-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "Direct Owner Sale",
    ctaText: "Browse Duplexes",
    ctaLink: "/realtors",
  },
  {
    id: "panel-market-commercial",
    title: "High-Street Showrooms & Office Floors",
    subtitle: "High-visibility road-facing commercial shops, showrooms, and office suites with strong footfall and consistent rental yields.",
    price: "₹75 Lakh – ₹3.50 Cr",
    category: "Retail & Office Space",
    location: "Saheed Nagar & Rasulgarh",
    brand: "realtors",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41445-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85",
    reraNumber: "Verified Commercial",
    ctaText: "Browse Commercial",
    ctaLink: "/realtors",
  },
];

interface SplitHeroProps {
  brand?: "realtor" | "realtors" | "all";
}

export function SplitHero({ brand = "realtor" }: SplitHeroProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Modals state
  const [activeVideoModal, setActiveVideoModal] = useState<VideoModalData | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [interestProperty, setInterestProperty] = useState<InterestPropertyData | null>(null);
  const [isInterestModalOpen, setIsInterestModalOpen] = useState(false);
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const panels = brand === "realtors" ? REALTORS_PANELS : REALTOR_PANELS;

  // Autoplay all panels on mount continuously (muted + black & white initially)
  useEffect(() => {
    panels.forEach((p) => {
      const v = videoRefs.current[p.id];
      if (v) {
        v.muted = true;
        v.play().catch(() => {});
      }
    });
  }, [panels]);

  const handlePanelHover = (index: number | null) => {
    setHoveredIndex(index);
    panels.forEach((panel, i) => {
      const v = videoRefs.current[panel.id];
      if (v) {
        if (index === i) {
          // Hovered panel: unmute audio and ensure playing
          v.muted = false;
          v.volume = 0.6;
          v.play().catch(() => {});
        } else {
          // Non-hovered panels: muted black and white autoplay
          v.muted = true;
          v.play().catch(() => {});
        }
      }
    });
  };

  const handleOpenVideo = (panel: SplitPanelData) => {
    // Direct link to video (YouTube, Instagram, Facebook) as requested: no modal, direct navigation
    const targetUrl = panel.externalVideoUrl || (panel.brand === "realtor" ? "https://instagram.com/odrealtor" : "https://youtube.com/@odrealtor");
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  const isRealtor = brand === "realtor";

  return (
    <div className="relative w-full bg-[#F3F6F3] pt-[84px] pb-6 px-3 sm:px-4 lg:px-6 border-b border-black/5">
      {/* Outer container matching Lenstalk aesthetic with rounded corners */}
      <div className="flex flex-col lg:flex-row h-[84vh] min-h-[580px] max-h-[920px] w-full overflow-hidden gap-2.5 sm:gap-3.5">
        {panels.map((slide, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <motion.div
              key={slide.id || index}
              className={`relative flex-1 h-full overflow-hidden group cursor-pointer border border-white/10 ${
                index === 0 ? "lg:rounded-l-[2.5rem]" : ""
              } ${
                index === panels.length - 1 ? "lg:rounded-r-[2.5rem]" : ""
              } rounded-2xl lg:rounded-3xl shadow-2xl transition-all duration-300 ${
                isHovered
                  ? isRealtor
                    ? "border-[#DFC06A]/70 shadow-[0_0_35px_rgba(201,168,76,0.35)]"
                    : "border-[#4ADE80]/70 shadow-[0_0_35px_rgba(74,222,128,0.35)]"
                  : "hover:border-white/30"
              }`}
              animate={{
                flex:
                  hoveredIndex === null
                    ? 1
                    : hoveredIndex === index
                    ? isMobile
                      ? 1.4
                      : 1.35
                    : isMobile
                    ? 0.6
                    : 0.88,
              }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handlePanelHover(index)}
              onMouseLeave={() => handlePanelHover(null)}
              onClick={() => handleOpenVideo(slide)}
            >
              {/* Background Media */}
              <div className="absolute inset-0 z-0">
                <AnimatePresence mode="wait">
                  {slide.videoUrl ? (
                    <video
                      key="video"
                      ref={(el) => {
                        videoRefs.current[slide.id] = el;
                      }}
                      src={slide.videoUrl}
                      poster={slide.imageUrl}
                      autoPlay
                      muted={hoveredIndex !== index}
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                      style={{
                        filter: isHovered
                          ? "grayscale(0%) contrast(108%) saturate(115%)"
                          : "grayscale(100%) contrast(105%) brightness(85%)",
                        opacity: isHovered ? 0.95 : 0.65,
                        transform: isHovered ? "scale(1.05)" : "scale(1)",
                        transition: "filter 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease, transform 0.8s ease",
                      }}
                    />
                  ) : (
                    <img
                      key="image"
                      src={slide.imageUrl}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                      style={{
                        filter: isHovered
                          ? "grayscale(0%) contrast(108%) saturate(115%)"
                          : "grayscale(100%) contrast(105%) brightness(85%)",
                        opacity: isHovered ? 0.95 : 0.65,
                        transform: isHovered ? "scale(1.05)" : "scale(1)",
                        transition: "filter 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease, transform 0.8s ease",
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Vignette Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/20 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent h-40 pointer-events-none" />
              </div>

              {/* Top Luxury Chips (Clean typography, no box backgrounds as requested) */}
              <div className="relative z-10 p-5 lg:p-6 flex items-start justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider drop-shadow-sm ${
                      isRealtor ? "text-[#DFC06A]" : "text-[#4ADE80]"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isRealtor ? "bg-[#DFC06A]" : "bg-[#4ADE80]"
                      } animate-pulse`}
                    />
                    {slide.category}
                  </span>

                  <span className="text-white/80 font-bold text-xs flex items-center gap-1 drop-shadow-sm">
                    <svg className="w-3.5 h-3.5 text-[#DFC06A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {slide.location.split(",")[0]}
                  </span>
                </div>

                {/* Price: Clean, prominent font size, background removed */}
                <span
                  className={`font-black text-sm sm:text-base lg:text-lg tracking-tight drop-shadow-md shrink-0 ${
                    isRealtor ? "text-[#DFC06A]" : "text-[#4ADE80]"
                  }`}
                >
                  {slide.price}
                </span>
              </div>



              {/* Bottom Content Wrapper matching Lenstalk */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 lg:p-8 flex flex-col justify-end">
                <div className="space-y-2.5 flex flex-col items-start text-left">
                  {/* Title - Clean Google-Style Plus Jakarta Sans */}
                  <h2
                    className="text-lg sm:text-xl lg:text-2xl font-extrabold uppercase text-white leading-tight tracking-tight drop-shadow-md"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {slide.title}
                  </h2>

                  {/* Single Sleek "Video with Details" Button (or SOLD OUT badge if marked sold in admin) */}
                  <div className="pt-1">
                    {slide.status === 'Sold Out' ? (
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider backdrop-blur-md bg-red-950/85 text-red-200 border border-red-500/60 shadow-lg cursor-not-allowed">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span>SOLD OUT</span>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenVideo(slide);
                        }}
                        className={`group/btn inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider backdrop-blur-md bg-black/60 transition-all duration-300 hover:scale-105 border ${
                          isRealtor
                            ? "text-[#DFC06A] border-[#DFC06A] blob-pulse-gold hover:bg-[#DFC06A] hover:text-[#0D331A]"
                            : "text-[#4ADE80] border-[#4ADE80] blob-pulse-green hover:bg-[#4ADE80] hover:text-[#0D331A]"
                        }`}
                      >
                        {/* Glowing light dhabba / beacon */}
                        <span className="relative flex h-2 w-2">
                          <span
                            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                              isRealtor ? "bg-[#DFC06A]" : "bg-[#4ADE80]"
                            }`}
                          />
                          <span
                            className={`relative inline-flex rounded-full h-2 w-2 ${
                              isRealtor ? "bg-[#DFC06A]" : "bg-[#4ADE80]"
                            }`}
                          />
                        </span>

                        <span>Video with Details</span>

                        <svg
                          className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Vertical Title (Visible when not hovered - Lenstalk Aesthetic) */}
              <div
                className={`absolute top-24 left-1/2 -translate-x-1/2 pointer-events-none hidden lg:block transition-all duration-500 z-10 ${
                  isHovered ? "opacity-0 -translate-y-4" : "opacity-25"
                }`}
              >
                <span className="text-white font-black text-xs uppercase tracking-[0.4em] [writing-mode:vertical-lr] rotate-180">
                  {slide.category}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Video Player Modal */}
      {activeVideoModal && (
        <VideoPlayerModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          video={activeVideoModal}
          onInterestClick={(videoData) => {
            setIsVideoModalOpen(false);
            setInterestProperty({
              id: videoData.id,
              reelId: videoData.id,
              title: videoData.title,
              price: videoData.price,
              location: videoData.location,
              brand: videoData.brand,
            });
            setIsInterestModalOpen(true);
          }}
        />
      )}

      {/* Interest Form Modal */}
      {interestProperty && (
        <InterestFormModal
          isOpen={isInterestModalOpen}
          onClose={() => setIsInterestModalOpen(false)}
          property={interestProperty}
        />
      )}

      {/* Seller Request Modal */}
      <SellerRequestModal
        isOpen={isSellerModalOpen}
        onClose={() => setIsSellerModalOpen(false)}
      />
    </div>
  );
}
