"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getApiUrl } from "@/lib/api";

export interface CulturalArtItem {
  _id?: string;
  id?: string;
  title: string;
  festivalName: string;
  discountTag: string;
  subtitle?: string;
  description?: string;
  bannerImageUrl: string;
  brand: "realtor" | "realtors" | "all";
  ctaText?: string;
  ctaLink?: string;
  validTill?: string;
  isActive?: boolean;
}

const FALLBACK_FESTIVALS: CulturalArtItem[] = [
  {
    id: "f1",
    title: "Rath Yatra Mahotsav — Divine Property Utsav",
    festivalName: "Rath Yatra Mahotsav",
    discountTag: "Flat 10% Special Festive Rebate",
    subtitle: "Auspicious blessings for your dream home in Puri, Bhubaneswar & Cuttack. Zero brokerage on verified developer inventory.",
    description: "Celebrate the sacred Rath Yatra with limited-time direct builder discounts, free registration assistance, and zero brokerage on all verified RERA residences.",
    bannerImageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
    brand: "all",
    ctaText: "Claim Rath Yatra Festive Offer",
    ctaLink: "/properties",
    validTill: "Limited Festival Period",
  },
  {
    id: "f2",
    title: "Raja Parba Special — Zero Brokerage Home Carnival",
    festivalName: "Raja Parba Carnival",
    discountTag: "Free Modular Kitchen + Zero Stamp Duty",
    subtitle: "Celebrate Odisha's agricultural prosperity with ready-to-move family flats, duplexes, and demarcated plots.",
    description: "Verified resale homes and approved villa plots with complete title documentation and festival subsidies across Patia, Khandagiri, and Hanspal.",
    bannerImageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=85",
    brand: "realtors",
    ctaText: "Explore Raja Offers",
    ctaLink: "/realtors",
    validTill: "Festival Window Open",
  },
  {
    id: "f3",
    title: "Diwali Griha Pravesh Mahotsav",
    festivalName: "Diwali Mahotsav",
    discountTag: "Assured Gold Coin on Every Booking",
    subtitle: "Brighten your future with prime developer villas and commercial IT suites in Infocity, Patia.",
    description: "Exclusive festive interest rate subsidies and developer gift hampers for spot bookings.",
    bannerImageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=85",
    brand: "realtor",
    ctaText: "View Diwali Collection",
    ctaLink: "/realtor",
    validTill: "Limited Period Offer",
  },
];

export function CulturalArtsSection({ brand = "all" }: { brand?: "realtor" | "realtors" | "all" }) {
  const [items, setItems] = useState<CulturalArtItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    async function loadCulturalArts() {
      try {
        const brandParam = brand !== "all" ? `&brand=${brand}` : "";
        const res = await fetch(getApiUrl(`/api/cultural-arts?activeOnly=true${brandParam}`));
        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json) ? json : json.data && Array.isArray(json.data) ? json.data : [];
          if (list.length > 0) {
            setItems(list);
            return;
          }
        }
      } catch {
        // Fallback gracefully
      }
      const filtered = brand === "all" ? FALLBACK_FESTIVALS : FALLBACK_FESTIVALS.filter((f) => f.brand === brand || f.brand === "all");
      setItems(filtered);
    }
    loadCulturalArts();
  }, [brand]);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;

  const current = items[currentIndex] || items[0];

  return (
    <section className="relative w-full bg-[#06140A] text-white overflow-hidden border-y border-[#C9A84C]/30 shadow-2xl">
      {/* Full width, half-height container */}
      <div className="relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] max-h-[500px] w-full flex items-center overflow-hidden">
        {/* Background Image with Cinematic Scrims */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000 transform scale-105"
          style={{
            backgroundImage: `url(${current.bannerImageUrl})`,
            filter: "brightness(0.32) saturate(1.2)",
          }}
        />

        {/* Traditional Odishan Golden Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06140A] via-[#06140A]/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06140A] via-transparent to-[#06140A]/40 z-10" />

        {/* Content Container */}
        <div className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 w-full">
          <div className="max-w-2xl flex flex-col items-start text-left">
            {/* Festival Badge & Discount Pill */}
            <div className="flex items-center gap-2.5 flex-wrap mb-3.5">
              <span className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#DFC06A] text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#DFC06A] animate-ping" />
                <span>🏛️ {current.festivalName}</span>
              </span>

              <span className="bg-[#16A34A] text-white font-black text-xs px-3.5 py-1 rounded-full shadow-md uppercase tracking-wide">
                {current.discountTag}
              </span>
            </div>

            {/* Main Festive Title */}
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-white leading-tight tracking-tight mb-3 drop-shadow-lg"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {current.title}
            </h2>

            {/* Subtitle / Description */}
            <p className="text-white/80 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 line-clamp-2 max-w-xl drop-shadow-sm">
              {current.subtitle || current.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3.5 flex-wrap">
              <Link
                href={current.ctaLink || "/properties"}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] via-[#DFC06A] to-[#D4AF37] hover:from-[#DFC06A] hover:to-[#EDD48E] text-[#0A2617] font-black text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-xl hover:scale-105 transition-all duration-200"
              >
                <span>{current.ctaText || "Claim Festival Offer"}</span>
                <span>→</span>
              </Link>

              {current.validTill && (
                <span className="text-white/60 text-xs font-semibold flex items-center gap-1.5">
                  <span>⏳</span>
                  <span>Offer valid: {typeof current.validTill === "string" ? current.validTill : "Limited Time"}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Carousel Indicators (if multiple festivals) */}
        {items.length > 1 && (
          <div className="absolute bottom-5 right-6 sm:right-10 z-20 flex items-center gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Festival slide ${idx + 1}`}
                className={`transition-all rounded-full ${
                  currentIndex === idx
                    ? "w-7 h-2 bg-[#DFC06A] shadow-[0_0_8px_#DFC06A]"
                    : "w-2 h-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
