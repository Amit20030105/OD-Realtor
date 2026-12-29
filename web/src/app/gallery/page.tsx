"use client";

import React, { useState, useEffect, Suspense } from "react";
import { HubNavbar } from "@/components/hub/HubNavbar";
import { HubFooter } from "@/components/hub/HubFooter";
import { getApiUrl } from "@/lib/api";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { usePortalUrls } from "@/hooks/usePortalHref";

interface GalleryPhoto {
  id: string;
  title: string;
  category: "villas" | "apartments" | "plots" | "commercial";
  categoryLabel: string;
  location: string;
  price: string;
  brand: "realtor" | "realtors";
  imageUrl: string;
  imageUrls?: string[];
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    title: "The Sovereign Villa Courtyard & Interiors",
    category: "villas",
    categoryLabel: "Luxury Villa",
    location: "Patia, Infocity, Bhubaneswar",
    price: "₹1.85 Cr",
    brand: "realtor",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    imageUrls: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "g2",
    title: "Sky Penthouse Lounge & Terrace",
    category: "apartments",
    categoryLabel: "Sky Penthouse",
    location: "Jaydev Vihar, Bhubaneswar",
    price: "₹2.45 Cr",
    brand: "realtor",
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
    imageUrls: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "g3",
    title: "Emerald Bay Waterfront Pool Deck",
    category: "villas",
    categoryLabel: "Waterfront Estate",
    location: "Trisulia / Cuttack Highway",
    price: "₹3.20 Cr",
    brand: "realtor",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
    imageUrls: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "g4",
    title: "Ready 2BHK Resale Interior",
    category: "apartments",
    categoryLabel: "Resale Flat",
    location: "Khandagiri Square, Bhubaneswar",
    price: "₹52 Lakh",
    brand: "realtors",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
    imageUrls: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "g5",
    title: "Demarcated 2,400 sq.ft Villa Plot",
    category: "plots",
    categoryLabel: "BDA Approved Land",
    location: "Pahala Twin City Corridor",
    price: "₹68 Lakh",
    brand: "realtors",
    imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "g6",
    title: "Flagship Corporate Glass Tower",
    category: "commercial",
    categoryLabel: "Grade-A IT Office",
    location: "Infocity IT Corridor, Patia",
    price: "₹2.80 Cr",
    brand: "realtor",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "g7",
    title: "Modern Minimalist Duplex Living",
    category: "villas",
    categoryLabel: "Duplex Home",
    location: "Sundarpada Main Road, Bhubaneswar",
    price: "₹62 Lakh",
    brand: "realtors",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "g8",
    title: "High-Street Ground Retail Arcade",
    category: "commercial",
    categoryLabel: "Retail Showroom",
    location: "Janpath Main Avenue, Bhubaneswar",
    price: "₹4.20 Cr",
    brand: "realtor",
    imageUrl: "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1200&q=85",
  },
];

function GalleryContent() {
  const { getHref } = usePortalUrls();
  const searchParams = useSearchParams();
  const brandQuery = searchParams?.get("brand");
  const [brandFilter, setBrandFilter] = useState<string>(brandQuery || "all");
  const [filter, setFilter] = useState<string>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [photos, setPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);

  useEffect(() => {
    if (brandQuery) {
      setBrandFilter(brandQuery);
    }
  }, [brandQuery]);

  useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch(getApiUrl("/api/gallery"));
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data) ? data : (data?.data && Array.isArray(data.data) ? data.data : []);
          if (list.length > 0) {
            setPhotos(
              list.map((item: any) => ({
                id: item._id || item.id,
                title: item.title,
                category: item.category || "villas",
                categoryLabel: item.categoryLabel || item.category || "Property",
                location: item.location || "Bhubaneswar",
                price: item.price || "",
                brand: item.brand || "realtor",
                imageUrl: item.imageUrl || item.image || item.url,
                imageUrls: item.imageUrls && Array.isArray(item.imageUrls) && item.imageUrls.length > 0
                  ? item.imageUrls
                  : [item.imageUrl || item.image || item.url],
              }))
            );
          }
        }
      } catch {
        // Fallback to initial local photos
      }
    }
    loadGallery();
  }, []);

  const handleOpenPhoto = (photo: GalleryPhoto) => {
    setSelectedPhoto(photo);
    setActiveSlideIndex(0);
  };

  const filtered = photos.filter((p) => {
    const matchCat = filter === "all" || p.category === filter;
    const matchBrand = brandFilter === "all" || p.brand === brandFilter;
    return matchCat && matchBrand;
  });

  // Active slideshow images
  const currentSlides = selectedPhoto
    ? selectedPhoto.imageUrls && selectedPhoto.imageUrls.length > 0
      ? selectedPhoto.imageUrls
      : [selectedPhoto.imageUrl]
    : [];

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => (prev - 1 + currentSlides.length) % currentSlides.length);
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => (prev + 1) % currentSlides.length);
  };

  return (
    <div className="min-h-screen bg-white text-[#0D331A] flex flex-col font-sans">
      <HubNavbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Header Hero */}
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#166534] bg-emerald-50 border border-emerald-200 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            Architecture &amp; Real Estate Showcase
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0D331A] tracking-tight mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Visual Portfolio &amp; Renders
          </h1>
          <p className="text-[#0D331A]/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore verified architectural renders, completed duplex villas, sky penthouses, and approved plots across Bhubaneswar, Cuttack, and Puri. Click any property to slide through multi-angle photography.
          </p>

          {/* Brand Portals Filter Tabs */}
          <div className="flex items-center justify-center gap-3 flex-wrap mt-7 mb-3">
            {[
              { id: "all", label: "All Portals" },
              { id: "realtor", label: "👑 OD Realtor (Curated Luxury)" },
              { id: "realtors", label: "🤝 OD Realtors (Open Marketplace)" },
            ].map((bTab) => (
              <button
                key={bTab.id}
                onClick={() => setBrandFilter(bTab.id)}
                className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  brandFilter === bTab.id
                    ? bTab.id === "realtor"
                      ? "bg-[#0D331A] text-[#DFC06A] shadow-md border border-[#C9A84C]/50"
                      : bTab.id === "realtors"
                      ? "bg-[#16A34A] text-white shadow-md border border-emerald-400/40"
                      : "bg-[#0D331A] text-white shadow-md"
                    : "bg-[#F3F4F6] text-[#4B5563] hover:bg-gray-200 border border-gray-200"
                }`}
              >
                {bTab.label}
              </button>
            ))}
          </div>

          {/* Filter Pills */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap mt-4">
            {[
              { id: "all", label: "All Categories" },
              { id: "villas", label: "Luxury Villas & Duplexes" },
              { id: "apartments", label: "Flats & Penthouses" },
              { id: "plots", label: "Approved Plots" },
              { id: "commercial", label: "Commercial Spaces" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  filter === tab.id
                    ? "bg-[#0D331A] text-white shadow-md shadow-green-950/20"
                    : "bg-[#F4F9F5] text-[#0D331A]/70 hover:bg-green-100/60 border border-green-900/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Grid */}
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((photo) => {
              const multiCount = photo.imageUrls?.length || 1;
              return (
                <div
                  key={photo.id}
                  onClick={() => handleOpenPhoto(photo)}
                  className="group relative rounded-3xl overflow-hidden bg-[#F4F9F5] border border-green-900/10 cursor-pointer shadow-sm hover:shadow-xl hover:shadow-green-950/10 transition-all duration-300 transform hover:-translate-y-1.5"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Multi-Photo Slide Badge */}
                    {multiCount > 1 && (
                      <span className="absolute bottom-3 right-3 z-10 bg-black/75 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 border border-white/20">
                        <span>🖼️ {multiCount} Slides</span>
                      </span>
                    )}
                  </div>

                  {/* Floating Chips */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border ${
                        photo.brand === "realtor"
                          ? "bg-[#C9A84C]/90 text-white border-white/20"
                          : "bg-[#16A34A]/90 text-white border-white/20"
                      }`}
                    >
                      {photo.categoryLabel}
                    </span>
                    {photo.price && (
                      <span className="bg-black/75 backdrop-blur-md text-[#DFC06A] font-black text-xs px-3 py-1 rounded-xl border border-[#DFC06A]/30">
                        {photo.price}
                      </span>
                    )}
                  </div>

                  {/* Bottom Scrim */}
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                    <h3 className="font-extrabold text-base leading-tight drop-shadow-sm mb-1">
                      {photo.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-white/75">
                      <span>📍</span>
                      <span>{photo.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Multi-Photo Sliding Carousel Lightbox Modal */}
        {selectedPhoto && (
          <div
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#081C10] rounded-3xl overflow-hidden border border-[#C9A84C]/30 shadow-2xl text-white flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors border border-white/20"
              >
                ✕
              </button>

              {/* Main Image Viewport with Slide Navigation */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[65vh] bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={currentSlides[activeSlideIndex] || selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain transition-opacity duration-300"
                />

                {/* Left/Right Slide Arrows if multiple photos */}
                {currentSlides.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevSlide}
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-all hover:scale-110"
                      aria-label="Previous photo"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>

                    <button
                      onClick={handleNextSlide}
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-all hover:scale-110"
                      aria-label="Next photo"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    {/* Slide Counter Badge */}
                    <div className="absolute top-4 left-4 z-20 bg-black/75 backdrop-blur-md border border-white/20 text-[#DFC06A] font-black text-xs px-3 py-1.5 rounded-full">
                      Photo {activeSlideIndex + 1} of {currentSlides.length}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnails Row (if multiple photos) */}
              {currentSlides.length > 1 && (
                <div className="px-6 py-2.5 bg-black/40 flex items-center gap-2.5 overflow-x-auto border-t border-white/10">
                  {currentSlides.map((url, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => setActiveSlideIndex(sIdx)}
                      className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                        activeSlideIndex === sIdx
                          ? "border-[#DFC06A] scale-105 shadow-[0_0_10px_#DFC06A]"
                          : "border-white/20 opacity-50 hover:opacity-100"
                      }`}
                    >
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Property Details Footer */}
              <div className="p-6 sm:p-7 flex items-center justify-between gap-4 flex-wrap bg-[#05140A] border-t border-white/10">
                <div>
                  <div className="text-[#DFC06A] text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                    <span>{selectedPhoto.categoryLabel}</span>
                    <span>·</span>
                    <span>{selectedPhoto.brand === "realtor" ? "OD Realtor (Curated Luxury)" : "OD Realtors (Open Marketplace)"}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">{selectedPhoto.title}</h2>
                  <p className="text-white/60 text-xs sm:text-sm mt-1">📍 {selectedPhoto.location}</p>
                </div>
                <div className="flex items-center gap-3">
                  {selectedPhoto.price && (
                    <div className="text-2xl font-black text-[#DFC06A]">{selectedPhoto.price}</div>
                  )}
                  <Link
                    href={getHref(selectedPhoto.brand === "realtor" ? "realtor" : "realtors")}
                    className="bg-[#DFC06A] hover:bg-white text-[#0A2617] font-black text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg transition-all hover:scale-105"
                  >
                    Explore Portal →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <HubFooter />
    </div>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <GalleryContent />
    </Suspense>
  );
}
