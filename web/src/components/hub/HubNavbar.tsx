"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { SellerRequestModal } from "../modals/SellerRequestModal";
import { InterestFormModal } from "../modals/InterestFormModal";
import { BrandDomain, getBrandFromHost, getPortalHref } from "@/lib/domains";

// ── 1. Gateway Main Nav Links (Pure Gateway: Home, About, Gallery, Contact) ──
const MAIN_GATEWAY_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "GALLERY", href: "/gallery" },
  { label: "CONTACT", href: "/contact" },
];

// ── 2. OD Realtor (Developer Luxury) Portal Nav Links ──
const REALTOR_PORTAL_LINKS = [
  { label: "HOME", href: "/realtor" },
  { label: "DEVELOPER INVENTORY", href: "/properties?brand=realtor" },
  { label: "4K TOURS", href: "/reels?brand=realtor" },
  { label: "ABOUT", href: "/about?brand=realtor" },
  { label: "GALLERY", href: "/gallery?brand=realtor" },
  { label: "CONTACT", href: "/contact?brand=realtor" },
];

// ── 3. OD Realtors (Open Marketplace) Portal Nav Links ──
const REALTORS_PORTAL_LINKS = [
  { label: "HOME", href: "/realtors" },
  { label: "MARKETPLACE", href: "/properties?brand=realtors" },
  { label: "RESALE & PLOTS", href: "/reels?brand=realtors" },
  { label: "ABOUT", href: "/about?brand=realtors" },
  { label: "GALLERY", href: "/gallery?brand=realtors" },
  { label: "CONTACT", href: "/contact?brand=realtors" },
];

function HubNavbarContent() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sellerOpen, setSellerOpen] = useState(false);
  const [interestOpen, setInterestOpen] = useState(false);
  const [sellerBrand, setSellerBrand] = useState<"realtor" | "realtors">("realtors");
  const [hostBrand, setHostBrand] = useState<BrandDomain | null>(null);
  const [currentHost, setCurrentHost] = useState<string>("");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const brandQuery = searchParams?.get("brand");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const host = window.location.host;
    setCurrentHost(host);
    setHostBrand(getBrandFromHost(host));
  }, []);

  const realtorHref = getPortalHref("realtor", currentHost);
  const realtorsHref = getPortalHref("realtors", currentHost);

  const isRealtorPage =
    (pathname.startsWith("/realtor") && !pathname.startsWith("/realtors")) ||
    brandQuery === "realtor" ||
    (pathname === "/" && !brandQuery && hostBrand === "realtor");
  const isRealtorsPage =
    pathname.startsWith("/realtors") ||
    brandQuery === "realtors" ||
    (pathname === "/" && !brandQuery && hostBrand === "realtors");
  const isMainGateway = pathname === "/" && !brandQuery && !hostBrand;

  // Determine active nav links based on portal
  const activeNavLinks = isRealtorPage
    ? REALTOR_PORTAL_LINKS.map((l) =>
        l.label === "HOME" ? { ...l, href: realtorHref } : l
      )
    : isRealtorsPage
    ? REALTORS_PORTAL_LINKS.map((l) =>
        l.label === "HOME" ? { ...l, href: realtorsHref } : l
      )
    : MAIN_GATEWAY_LINKS;

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-[990] transition-all duration-300 border-b border-[#16A34A]/40 ${
          scrolled
            ? "bg-white/95 shadow-md shadow-green-950/5"
            : "bg-white/92"
        } backdrop-blur-xl`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-14">
            {/* ── Main Gateway Logo (Links to /) ── */}
            {/* ── Logos: Both in one bordered container ── */}
            <div className="flex items-center border-2 border-[#16A34A] rounded-xl">
              <Link href={realtorHref} title="OD Realtor" className="flex items-center px-3 py-1.5">
                <img
                  src="/realtor.png"
                  alt="OD Realtor"
                  width={96}
                  height={36}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <div className="w-0.5 h-9 bg-[#16A34A]/50 shrink-0" />
              <Link href={realtorsHref} title="OD Realtors" className="flex items-center px-3 py-1.5">
                <img
                  src="/realtors.png"
                  alt="OD Realtors"
                  width={96}
                  height={36}
                  className="h-9 w-auto object-contain"
                />
              </Link>
            </div>

            {/* ── Desktop Nav Links (Contextual to page) ── */}
            <div className="hidden lg:flex items-center gap-7">
              {activeNavLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href + link.label}
                    href={link.href}
                    className={`text-xs font-black tracking-widest uppercase transition-colors duration-200 ${
                      isActive
                        ? "text-[#16A34A] underline underline-offset-8 decoration-2"
                        : "text-[#0D331A]/70 hover:text-[#0D331A]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* ── Desktop Action Button (Separated by Brand, None on Main Gateway) ── */}
            <div className="hidden lg:flex items-center gap-3">
              {/* ON MAIN GATEWAY (path === '/'): NO Action Button (Pure Gateway) */}
              {isMainGateway ? null : isRealtorPage ? (
                /* ON OD REALTOR PORTAL: List Luxury Property + Book VIP Site Visit */
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => {
                      setSellerBrand("realtor");
                      setSellerOpen(true);
                    }}
                    className="bg-[#0D331A] hover:bg-[#165A36] text-[#DFC06A] text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-full transition-all duration-200 hover:scale-105 shadow-sm border border-[#C9A84C]/50 flex items-center gap-1.5"
                  >
                    <span className="font-extrabold text-sm">+</span>
                    <span>LIST LUXURY PROPERTY</span>
                  </button>
                  <button
                    onClick={() => setInterestOpen(true)}
                    className="bg-gradient-to-r from-[#C9A84C] via-[#E2C975] to-[#B58E34] hover:from-[#DFC06A] hover:to-[#C9A84C] text-[#091D13] text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-full transition-all duration-200 hover:scale-105 shadow-md flex items-center gap-1 border border-[#B58E34]/50"
                  >
                    <span>BOOK VISIT</span>
                    <span className="text-sm">→</span>
                  </button>
                </div>
              ) : (
                /* ON OD REALTORS PORTAL (or other pages): Post Property Free Ad */
                <button
                  onClick={() => {
                    setSellerBrand("realtors");
                    setSellerOpen(true);
                  }}
                  className="bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 shadow-md flex items-center gap-1.5 border border-emerald-400/40"
                >
                  <span className="font-extrabold text-sm">+</span>
                  <span>POST PROPERTY AD</span>
                </button>
              )}
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-[#0D331A] hover:text-[#16A34A] transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile Drawer ── */}
        {menuOpen && (
          <div className="lg:hidden border-t border-green-950/10 bg-white/98 backdrop-blur-xl px-4 pb-6 pt-4 shadow-xl">
            <div className="grid grid-cols-2 gap-2 mb-4">
              <Link
                href={realtorHref}
                onClick={() => setMenuOpen(false)}
                className="text-center text-[#8B6914] border border-[#C9A84C]/50 font-black text-xs py-2 rounded-xl bg-[#C9A84C]/10 uppercase tracking-wider"
              >
                OD Realtor
              </Link>
              <Link
                href={realtorsHref}
                onClick={() => setMenuOpen(false)}
                className="text-center text-[#166534] border border-[#16A34A]/40 font-black text-xs py-2 rounded-xl bg-[#16A34A]/10 uppercase tracking-wider"
              >
                OD Realtors
              </Link>
            </div>

            <div className="flex flex-col gap-1">
              {activeNavLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#0D331A]/80 hover:text-[#0D331A] py-2.5 px-3 rounded-lg hover:bg-green-50 text-xs font-black tracking-widest uppercase transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Portal Specific Action */}
            {!isMainGateway && (
              <div className="mt-4 pt-3 border-t border-gray-100">
                {isRealtorPage ? (
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        setSellerBrand("realtor");
                        setSellerOpen(true);
                      }}
                      className="w-full bg-[#0D331A] text-[#DFC06A] text-xs font-black uppercase tracking-wider py-3 rounded-xl shadow-md text-center border border-[#C9A84C]/40"
                    >
                      + List Luxury Property (Villas / Flats)
                    </button>
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        setInterestOpen(true);
                      }}
                      className="w-full bg-gradient-to-r from-[#C9A84C] to-[#B58E34] text-[#091D13] text-xs font-black uppercase tracking-wider py-3 rounded-xl shadow-md text-center"
                    >
                      Book Visit →
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setSellerBrand("realtors");
                      setSellerOpen(true);
                    }}
                    className="w-full bg-[#16A34A] text-white text-xs font-black uppercase tracking-wider py-3 rounded-xl shadow-md text-center"
                  >
                    + Post Property Free Ad
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Seller Request Modal */}
      <SellerRequestModal
        isOpen={sellerOpen}
        onClose={() => setSellerOpen(false)}
        brand={sellerBrand}
      />

      {/* VIP Interest Modal */}
      <InterestFormModal
        isOpen={interestOpen}
        onClose={() => setInterestOpen(false)}
        property={{
          title: "VIP Developer Site Visit Advisory",
          brand: "realtor",
          location: "Odisha RERA Master Developments",
        }}
      />
    </>
  );
}

export function HubNavbar() {
  return (
    <Suspense fallback={<div className="h-20 bg-white" />}>
      <HubNavbarContent />
    </Suspense>
  );
}
