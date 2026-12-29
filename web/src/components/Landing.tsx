"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
  Variants,
} from "framer-motion";

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */
const NAV = [
  { label: "Home",       href: "/" },
  { label: "About",      href: "/about" },
  { label: "Properties", href: "/properties" },
  { label: "Reels",      href: "/reels" },
  { label: "Blog",       href: "/blog" },
  { label: "Contact",    href: "/contact" },
];

const MARQUEE_ITEMS = [
  "Residential Villas",
  "Premium Apartments",
  "Commercial Spaces",
  "Verified Properties",
  "Bhubaneswar",
  "Cuttack",
  "Puri",
  "Odisha Realty",
  "Luxury Living",
];

const STATS = [
  { value: 150, suffix: "+", label: "Properties Sold" },
  { value: 98, suffix: "%",  label: "Client Satisfaction" },
  { value: 15, suffix: "+",  label: "Years of Trust" },
  { value: 500, suffix: "Cr+", label: "Total Value Managed" },
];

const PROPERTIES = [
  {
    id: 1,
    title: "Skyline Luxury Villa",
    location: "Bhubaneswar",
    price: "₹2.50 Cr",
    type: "Villa",
    beds: 4, baths: 3, area: "3200 sq.ft",
    tag: "Featured",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Emerald Heights Apt",
    location: "Bhubaneswar",
    price: "₹85 Lakh",
    type: "Apartment",
    beds: 3, baths: 2, area: "1850 sq.ft",
    tag: "New",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Greenfield Commercial",
    location: "Cuttack",
    price: "₹3.50 Cr",
    type: "Commercial",
    beds: 0, baths: 4, area: "5000 sq.ft",
    tag: "Prime",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Garden View Residency",
    location: "Puri",
    price: "₹1.20 Cr",
    type: "Apartment",
    beds: 3, baths: 2, area: "2100 sq.ft",
    tag: "New",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
];

const REELS = [
  { id: 1, title: "Luxury Villa Tour", dur: "0:45", views: "12.4K",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80" },
  { id: 2, title: "Apartment Walkthrough", dur: "1:02", views: "8.1K",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80" },
  { id: 3, title: "Commercial Space", dur: "0:58", views: "5.6K",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=400&q=80" },
  { id: 4, title: "Site Visit Highlights", dur: "1:15", views: "9.3K",
    img: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=400&q=80" },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1585128792020-803d29415281?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?auto=format&fit=crop&w=600&q=80",
];

const BLOGS = [
  {
    id: 1, cat: "Investment",
    title: "How to Choose the Right Property for Investment",
    date: "25 Aug 2025", read: "5 min",
    img: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2, cat: "Market Insights",
    title: "Top 5 Real Estate Trends Shaping 2025",
    date: "20 Aug 2025", read: "4 min",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3, cat: "Buyer's Guide",
    title: "Things You Must Do Before Buying a Property",
    date: "12 Aug 2025", read: "6 min",
    img: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=600&q=80",
  },
];

const WHY = [
  { title: "Legally Verified",    sub: "Every property cleared for ownership before it appears here." },
  { title: "Direct from Builder", sub: "No middlemen. You deal directly with OD Realtor." },
  { title: "End-to-End Support",  sub: "Loans, legal, registration — we stay with you through it all." },
  { title: "RERA Compliant",       sub: "All projects registered with RERA for your protection." },
];

/* ═══════════════════════════════════════════════════════════
   ANIMATION VARIANTS
═══════════════════════════════════════════════════════════ */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.6 } },
};
const stagger: Variants = {
  show: { transition: { staggerChildren: 0.12 } },
};
const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const slideLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/* ═══════════════════════════════════════════════════════════
   HOOKS / MICRO-COMPONENTS
═══════════════════════════════════════════════════════════ */

/* Scroll-triggered reveal wrapper */
function Reveal({ children, className = "", delay = 0, variants = fadeUp }: {
  children: React.ReactNode; className?: string; delay?: number; variants?: Variants;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Magnetic hover button */
function MagBtn({ children, className = "", href = "#", style = {} }: {
  children: React.ReactNode; className?: string; href?: string; style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.25);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: sx, y: sy, ...style }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`btn ${className}`}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}

/* Counter (animated number) */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / 60;
    const timer = setInterval(() => {
      start = Math.min(start + step, to);
      setVal(Math.round(start));
      if (start >= to) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* Gold dot divider */
const GoldLine = ({ center = false }) => (
  <div style={{
    width: 48, height: 2,
    background: "linear-gradient(90deg, #D4AF37, #EDD68A)",
    borderRadius: 2,
    margin: center ? "14px auto" : "14px 0",
  }} />
);

/* Arrow icon */
const ArrowRight = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);
const Play = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
);

/* ═══════════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════════ */
export function Navbar({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#about");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22,1,0.36,1] }}
        style={{
          position: "fixed", top: scrolled ? 16 : 24, left: 0, right: 0, zIndex: 100,
          transition: "all 0.4s ease",
          display: "flex", alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none"
        }}
      >
        <div style={{ 
          maxWidth: 1320, margin: "0 auto", padding: "0 28px", width: "100%", 
          display: "flex", justifyContent: "space-between", alignItems: "center",
          pointerEvents: "auto" 
        }}>
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img 
              src="/realtor-small.png" 
              alt="OD Realtor" 
              style={{ width: 140, height: "auto", objectFit: "contain", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.2))" }} 
            />
          </a>

          {/* Desktop nav - Liquid Glass Pill */}
          <div style={{ 
            display: "flex", 
            gap: 6, 
            background: "rgba(255, 255, 255, 0.06)", 
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
            borderRadius: 50,
            padding: "6px"
          }} className="hide-sm">
            {NAV.map(n => {
              const isActive = activeNav === n.href;
              return (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setActiveNav(n.href)}
                  whileHover={{ scale: isActive ? 1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ 
                    padding: "10px 24px",
                    borderRadius: 50,
                    background: isActive ? "#F4D03F" : "transparent",
                    color: isActive ? "#1A3326" : "rgba(255,255,255,0.9)", 
                    fontSize: "0.95rem", 
                    fontWeight: 600, 
                    letterSpacing: "0.01em", 
                    transition: "all 0.3s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: isActive ? "0 4px 14px rgba(244, 208, 63, 0.4)" : "none"
                  }}
                >
                  {n.label}
                </motion.a>
              )
            })}
          </div>

          <div style={{ 
            display: "flex", alignItems: "center",
            background: "rgba(255, 255, 255, 0.06)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
            borderRadius: 50,
            padding: "6px"
           }} className="hide-sm">

            <MagBtn href="/contact" className="btn-gold" style={{ fontSize: "0.95rem", padding: "10px 24px", borderRadius: 50, background: "#F4D03F", color: "#1A3326", fontWeight: 600, border: "none", boxShadow: "0 4px 14px rgba(244, 208, 63, 0.4)" }}>
              Book Now
            </MagBtn>
          </div>

          {/* Hamburger */}
          <button
            className="show-sm"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ 
              background: "rgba(255, 255, 255, 0.1)", 
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)", 
              color: "white", 
              cursor: "pointer", 
              padding: 10, 
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {menuOpen
              ? <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            }
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22,1,0.36,1] }}
            style={{
              position: "fixed", top: 100, left: 20, right: 20,
              background: "rgba(10, 20, 15, 0.8)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              borderRadius: 24,
              zIndex: 99, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 24,
              padding: "40px 20px"
            }}
          >
            {NAV.map((n, i) => {
              const isActive = activeNav === n.href;
              return (
              <motion.a
                key={n.href} href={n.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => { setActiveNav(n.href); setMenuOpen(false); }}
                style={{ 
                  fontFamily: "Young Serif, serif", 
                  fontSize: "1.8rem", 
                  color: isActive ? "#F4D03F" : "white" 
                }}
              >
                {n.label}
              </motion.a>
            )})}
            <MagBtn href="/contact" className="btn-gold" style={{ marginTop: 16, background: "#F4D03F", color: "#1A3326", borderRadius: 50, padding: "12px 32px" }}>
              Book Now
            </MagBtn>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO — Construction intro sequence to final reveal
═══════════════════════════════════════════════════════════ */
function Hero({ ready }: { ready: boolean }) {
  const ref = useRef(null);

  // Master timeline orchestration
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.12, 
        delayChildren: 0.2 
      }
    }
  };

  // Clean typographic split-reveal mechanics with custom cubic-bezier
  const splitTextVariants: Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  // Interface micro-fades
  const interfaceVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <motion.section 
      ref={ref}
      id="home"
      initial="hidden" 
      animate={ready ? "visible" : "hidden"}
      variants={containerVariants}
      style={{ position: "relative", minHeight: "100vh", width: "100%", background: "#050A08", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "32px", overflow: "hidden" }}
    >
      {/* ─── ANIMATED BACKGROUND VISUAL LAYER ─── */}
      <motion.div 
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      >
        {/* We use a premium property/land image with a slow, atmospheric zoom (Ken Burns effect) */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ width: "100%", height: "100%" }}
        >
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=90"
            alt="Premium Real Estate and Land"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
        
        {/* Animated Mesh/Radial Gradient Overlay for that ultra-premium feel */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at center, rgba(8,21,16,0.4) 0%, rgba(5,10,8,0.95) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, opacity: 0.05, backgroundImage: "linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)", backgroundSize: "4rem 4rem" }} />
      </motion.div>

      {/* ─── MAIN CONTENT LAYOUT ─── */}
      <div style={{ position: "relative", zIndex: 10, marginTop: "auto", maxWidth: 1000, paddingBottom: 60 }}>
        
        {/* Dynamic Status Tag */}
        <div style={{ overflow: "hidden", marginBottom: 20 }}>
          <motion.span 
            variants={splitTextVariants} 
            style={{ 
              display: "inline-flex", alignItems: "center", gap: 8, 
              padding: "6px 14px", background: "rgba(5,10,8,0.8)", 
              border: "1px solid rgba(212,175,55,0.2)", borderRadius: 50,
              fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.8)"
            }}
          >
            <span style={{ height: 6, width: 6, borderRadius: "50%", background: "#D4AF37", display: "inline-block", boxShadow: "0 0 10px #D4AF37" }} /> 
            Land & Residential Properties
          </motion.span>
        </div>

        {/* Mega Structural Headline Layout (Fixed Line Height to prevent overlap) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ overflow: "hidden", paddingBottom: 8 }}>
            <motion.h1 
              variants={splitTextVariants} 
              style={{ fontSize: "clamp(2.8rem, 7vw, 6.5rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1, color: "rgba(255,255,255,0.95)" }}
            >
              PREMIUM LAND &
            </motion.h1>
          </div>
          <div style={{ overflow: "hidden", paddingBottom: 12 }}>
            <motion.h1 
              variants={splitTextVariants} 
              style={{ fontSize: "clamp(2.8rem, 7vw, 6.5rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1, color: "#D4AF37" }}
            >
              PROPERTIES.
            </motion.h1>
          </div>
        </div>

        {/* Subtitle & Conversion CTA Row */}
        <motion.div 
          variants={interfaceVariants} 
          style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between", maxWidth: 900 }}
        >
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "clamp(1rem, 1.3vw, 1.15rem)", fontWeight: 400, lineHeight: 1.7, maxWidth: 520, margin: 0 }}>
            Discover prime agricultural land, premium residential plots, and exclusive properties curated for exceptional value and growth.
          </p>
          
          <MagBtn href="#properties" className="btn-gold" style={{ fontSize: "0.95rem", padding: "16px 36px" }}>
            Explore Properties <ArrowRight />
          </MagBtn>
        </motion.div>
      </div>
    </motion.section>
  );
}

/* ═══════════════════════════════════════════════════════════
   MARQUEE STRIP
═══════════════════════════════════════════════════════════ */
function MarqueeStrip() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div style={{ background: "var(--forest-900)", padding: "18px 0", overflow: "hidden", borderTop: "1px solid rgba(212,175,55,0.15)", borderBottom: "1px solid rgba(212,175,55,0.15)" }}>
      <div className="marquee-track">
        {items.map((item, i) => (
          <div
            key={i}
            style={{ display: "flex", alignItems: "center", gap: 24, padding: "0 28px", whiteSpace: "nowrap" }}
          >
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.9rem", fontWeight: 500, letterSpacing: "0.05em" }}>{item}</span>
            <span style={{ color: "#D4AF37", fontSize: "0.75rem" }}>◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STATS — Dark bento with animated counters
═══════════════════════════════════════════════════════════ */
function StatsSection() {
  return (
    <section style={{ background: "var(--forest-950)", padding: "90px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 2 }}>
          {STATS.map((s, i) => (
            <Reveal key={i} delay={i * 0.1} variants={scaleIn}>
              <div style={{
                textAlign: "center", padding: "48px 32px",
                borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                transition: "background 0.3s",
              }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
              >
                <div style={{ fontFamily: "Young Serif, serif", fontSize: "clamp(2.5rem, 5vw, 3.8rem)", color: "#D4AF37", lineHeight: 1, marginBottom: 10 }}>
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   BENTO — Why Choose OD Realtor
═══════════════════════════════════════════════════════════ */
export function BentoSection() {
  return (
    <section id="about" style={{ padding: "110px 24px", background: "var(--forest-100)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ marginBottom: 64, maxWidth: 560 }}>
            <span className="label-tag label-green" style={{ marginBottom: 18, display: "inline-flex" }}>Why OD Realtor</span>
            <h2 className="display-md" style={{ color: "var(--forest-900)", marginBottom: 0 }}>
              Premium Real Estate,<br />Done Right
            </h2>
            <GoldLine />
            <p style={{ color: "#6b7b6e", lineHeight: 1.8, fontSize: "0.97rem", maxWidth: 440 }}>
              We don't list everything. We curate the best — so every property you see here is one we'd buy ourselves.
            </p>
          </div>
        </Reveal>

        {/* Bento grid - fixed */}
        <div style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: 14, alignItems: "stretch" }}>
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}
            variants={scaleIn}
            style={{ borderRadius: 24, overflow: "hidden", position: "relative", minHeight: 390 }}
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              alt="Premium villa"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,21,16,0.88) 0%, transparent 55%)" }}>
              <div style={{ position: "absolute", bottom: 24, left: 24, right: 24 }}>
                <span className="tag-badge badge-gold" style={{ marginBottom: 10, display: "inline-block" }}>Verified Property</span>
                <h3 style={{ fontFamily: "Young Serif, serif", color: "white", fontSize: "1.3rem", lineHeight: 1.3 }}>
                  Every listing personally inspected &amp; legally cleared
                </h3>
              </div>
            </div>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 14 }}>
            {WHY.map((w, i) => {
              const isDark = i === 0 || i === 3;
              const emojis = ["🛡️", "🏗️", "🤝", "📋"];
              return (
                <motion.div
                  key={i}
                  initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}
                  variants={scaleIn}
                  transition={{ delay: 0.08 * i }}
                  whileHover={{ scale: 1.02 }}
                  style={{
                    borderRadius: 20, padding: "28px 24px",
                    background: isDark ? "var(--forest-900)" : "var(--ivory)",
                    border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid var(--mist)",
                    display: "flex", flexDirection: "column",
                  }}
                >
                  <div style={{ fontSize: 26, marginBottom: 14 }}>{emojis[i]}</div>
                  <h4 style={{ fontFamily: "Young Serif, serif", color: isDark ? "white" : "var(--forest-900)", fontSize: "1rem", marginBottom: 8 }}>{w.title}</h4>
                  <p style={{ color: isDark ? "rgba(255,255,255,0.52)" : "#6b7b6e", fontSize: "0.8rem", lineHeight: 1.65 }}>{w.sub}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROPERTIES — Scroll-driven horizontal slide
═══════════════════════════════════════════════════════════ */
export function PropertiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // The outer container is tall enough to create scroll distance
  // As user scrolls through it, cards slide LEFT
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Translate the track: start at 0%, end pulled left enough for all cards
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-58%"]);
  const smoothX = useSpring(x, { stiffness: 80, damping: 25 });

  return (
    <section
      id="properties"
      ref={sectionRef}
      style={{ position: "relative", height: "350vh", background: "var(--forest-900)" }}
    >
      {/* Sticky wrapper — stays in viewport while user scrolls */}
      <div style={{
        position: "sticky", top: 0,
        height: "100vh", overflow: "hidden",
        display: "flex", flexDirection: "column", justifyContent: "center",
      }}>
        {/* Header */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px", width: "100%", marginBottom: 40 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
            <Reveal>
              <div>
                <span className="label-tag label-dark" style={{ marginBottom: 12, display: "inline-flex" }}>Our Listings</span>
                <h2 className="display-md" style={{ color: "white", marginBottom: 0 }}>Featured Properties</h2>
                <GoldLine />
              </div>
            </Reveal>
            <Reveal delay={0.2} variants={fadeIn}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <a href="#" style={{ color: "#D4AF37", fontWeight: 600, fontSize: "0.9rem", display: "flex", alignItems: "center", gap: 8 }}>
                  View All <ArrowRight />
                </a>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.3)", fontSize: "0.75rem" }}>
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path d="M7 16l-4-4m0 0l4-4m-4 4h18"/>
                  </svg>
                  Scroll to explore
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div style={{ maxWidth: 1280, margin: "0 auto 32px", padding: "0 48px", width: "100%" }}>
          <div style={{ height: 2, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
            <motion.div
              style={{
                height: "100%",
                background: "linear-gradient(90deg, #D4AF37, #EDD68A)",
                scaleX: scrollYProgress,
                transformOrigin: "left",
                borderRadius: 2,
              }}
            />
          </div>
        </div>

        {/* Horizontally moving track */}
        <div style={{ overflow: "hidden", paddingLeft: 48 }}>
          <motion.div
            style={{
              display: "flex",
              gap: 24,
              x: smoothX,
              width: "max-content",
            }}
          >
            {PROPERTIES.map((p, i) => (
              <motion.div
                key={p.id}
                className="card-property"
                style={{ width: 330, flexShrink: 0 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="img-wrap">
                  <img src={p.img} alt={p.title} />
                  <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
                    <span className={`tag-badge ${p.tag === "Featured" ? "badge-gold" : p.tag === "Prime" ? "badge-green" : "badge-outline"}`}>
                      {p.tag}
                    </span>
                  </div>
                  <div style={{
                    position: "absolute", top: 14, right: 14,
                    background: "rgba(8,21,16,0.72)", backdropFilter: "blur(8px)",
                    borderRadius: 8, padding: "4px 10px",
                    fontSize: "0.72rem", color: "white", fontWeight: 600,
                  }}>
                    {p.type}
                  </div>
                </div>

                <div style={{ padding: "22px" }}>
                  <div style={{ color: "var(--forest-500)", fontSize: "0.78rem", marginBottom: 6, display: "flex", alignItems: "center", gap: 4 }}>
                    📍 {p.location}
                  </div>
                  <h3 style={{ fontFamily: "Young Serif, serif", color: "var(--forest-900)", fontSize: "1.2rem", marginBottom: 12 }}>
                    {p.title}
                  </h3>
                  <div style={{ display: "flex", gap: 14, color: "#7a8a7d", fontSize: "0.79rem", marginBottom: 18 }}>
                    {p.beds > 0 && <span>🛏 {p.beds} Bed</span>}
                    <span>🚿 {p.baths} Bath</span>
                    <span>📐 {p.area}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 14, borderTop: "1px solid var(--mist)" }}>
                    <span style={{ fontFamily: "Young Serif, serif", color: "var(--forest-800)", fontSize: "1.3rem" }}>
                      {p.price}
                    </span>
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        background: "var(--forest-900)", color: "white",
                        borderRadius: 50, padding: "9px 20px",
                        fontSize: "0.8rem", fontWeight: 600,
                        display: "flex", alignItems: "center", gap: 6,
                      }}
                    >
                      Details <ArrowRight />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   REELS & GALLERY
═══════════════════════════════════════════════════════════ */
export function ReelsSection() {
  return (
    <section id="reels" style={{ padding: "110px 24px", background: "var(--forest-900)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 16 }}>
          <Reveal>
            <div>
              <span className="label-tag label-dark" style={{ marginBottom: 14, display: "inline-flex" }}>Reels & Photos</span>
              <h2 className="display-md" style={{ color: "white" }}>See It Before You Visit</h2>
              <GoldLine />
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.93rem", maxWidth: 400, lineHeight: 1.7 }}>
                Portrait or landscape — short walkthroughs for every listed property.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2} variants={fadeIn}>
            <a href="#" style={{ color: "#D4AF37", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
              All Reels <ArrowRight />
            </a>
          </Reveal>
        </div>

        {/* Reels – portrait cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 14, marginBottom: 60 }}>
          {REELS.map((r, i) => (
            <motion.div
              key={r.id}
              className="reel-item"
              style={{ aspectRatio: "9/16" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22,1,0.36,1] }}
            >
              <img src={r.img} alt={r.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,21,16,0.9) 0%, transparent 55%)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 16 }}>
                <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.55)", marginBottom: 4 }}>👁 {r.views} · {r.dur}</div>
                <h4 style={{ fontFamily: "Young Serif, serif", color: "white", fontSize: "0.95rem" }}>{r.title}</h4>
              </div>
              <div className="play-btn">
                <div style={{ width: 54, height: 54, borderRadius: "50%", background: "rgba(212,175,55,0.85)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 12px rgba(212,175,55,0.18)" }}>
                  <Play />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gallery – horizontal landscape grid */}
        <Reveal>
          <h3 style={{ fontFamily: "Young Serif, serif", color: "#D4AF37", fontSize: "1.25rem", marginBottom: 22 }}>
            Photo Gallery
          </h3>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
          {GALLERY.map((src, i) => (
            <motion.div
              key={i}
              style={{ borderRadius: 14, overflow: "hidden", height: 150, cursor: "pointer", position: "relative" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 0 2.5px #D4AF37" }}
            >
              <img src={src} alt={`Gallery ${i+1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ABOUT — Sticky scroll split layout
═══════════════════════════════════════════════════════════ */
function AboutSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0,1], [1.05, 1]);
  const imgY     = useTransform(scrollYProgress, [0,1], ["5%", "-5%"]);

  return (
    <section ref={ref} style={{ padding: "120px 24px", background: "var(--cream)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 80, alignItems: "center" }}>
        {/* Parallax image stack */}
        <div style={{ position: "relative", minHeight: 480 }}>
          <motion.div style={{ borderRadius: 28, overflow: "hidden", height: 420, scale: imgScale }}>
            <motion.img
              src="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?auto=format&fit=crop&w=800&q=80"
              alt="OD Realtor team"
              style={{ width: "100%", height: "110%", objectFit: "cover", y: imgY }}
            />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{
              position: "absolute", bottom: -20, right: -20,
              background: "var(--forest-900)", borderRadius: 20, padding: "24px 28px",
              border: "3px solid var(--cream)",
              boxShadow: "0 16px 50px rgba(0,0,0,0.3)",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: "Young Serif, serif", fontSize: "2.6rem", color: "#D4AF37", lineHeight: 1 }}>15+</div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.78rem", marginTop: 5, letterSpacing: "0.08em" }}>Years of Excellence</div>
          </motion.div>

          {/* Dot grid */}
          <div style={{ position: "absolute", top: -16, left: -16, width: 100, height: 100, backgroundImage: "radial-gradient(circle, var(--forest-300) 1.5px, transparent 1.5px)", backgroundSize: "18px 18px", opacity: 0.6 }} />
        </div>

        {/* Text content */}
        <div>
          <Reveal>
            <span className="label-tag label-green" style={{ marginBottom: 18, display: "inline-flex" }}>Our Story</span>
            <h2 className="display-md" style={{ color: "var(--forest-900)", marginBottom: 6 }}>
              Building Dreams,<br />One Property at a Time
            </h2>
            <GoldLine />
            <p style={{ color: "#6b7b6e", lineHeight: 1.85, fontSize: "0.96rem", marginBottom: 18 }}>
              OD Realtor is a trusted real estate developer dedicated to helping individuals and businesses find their perfect space in Odisha. With over 15 years of industry experience, we bring transparency, integrity, and a personal touch to every transaction.
            </p>
            <p style={{ color: "#6b7b6e", lineHeight: 1.85, fontSize: "0.96rem", marginBottom: 40 }}>
              Every property we list is personally vetted, legally clear, and aligned with our uncompromising standards — because your investment deserves nothing less.
            </p>
          </Reveal>

          {/* Values row */}
          <Reveal delay={0.2} variants={stagger}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 44 }}>
              {["Integrity", "Transparency", "Excellence", "RERA Compliant"].map(v => (
                <motion.span
                  key={v}
                  variants={scaleIn}
                  style={{
                    background: "var(--forest-100)", border: "1px solid var(--forest-100)",
                    borderRadius: 50, padding: "8px 20px",
                    fontSize: "0.85rem", fontWeight: 600, color: "var(--forest-800)",
                  }}
                >
                  ✦ {v}
                </motion.span>
              ))}
            </div>
          </Reveal>

          <MagBtn href="/contact" className="btn-gold" style={{ fontSize: "0.92rem" }}>
            Get in Touch <ArrowRight />
          </MagBtn>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   BLOG
═══════════════════════════════════════════════════════════ */
export function BlogSection() {
  return (
    <section id="blog" style={{ padding: "110px 24px", background: "var(--ivory)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 16 }}>
          <Reveal>
            <div>
              <span className="label-tag label-green" style={{ marginBottom: 14, display: "inline-flex" }}>Latest Articles</span>
              <h2 className="display-md" style={{ color: "var(--forest-900)" }}>Real Estate Insights</h2>
              <GoldLine />
            </div>
          </Reveal>
          <Reveal delay={0.2} variants={fadeIn}>
            <a href="#" style={{ color: "var(--forest-700)", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
              All Articles <ArrowRight />
            </a>
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {BLOGS.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22,1,0.36,1] }}
              whileHover={{ y: -8, boxShadow: "0 24px 60px rgba(15,35,26,0.16)" }}
              style={{ background: "white", borderRadius: 22, overflow: "hidden", border: "1px solid var(--mist)", cursor: "pointer" }}
            >
              <div style={{ height: 200, overflow: "hidden" }}>
                <motion.img
                  src={b.img} alt={b.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div style={{ padding: "26px 24px" }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
                  <span style={{ background: "var(--forest-100)", color: "var(--forest-700)", fontSize: "0.7rem", fontWeight: 700, padding: "4px 12px", borderRadius: 50, letterSpacing: "0.06em" }}>
                    {b.cat}
                  </span>
                  <span style={{ color: "#9aab9d", fontSize: "0.75rem" }}>{b.date} · {b.read} read</span>
                </div>
                <h3 style={{ fontFamily: "Young Serif, serif", color: "var(--forest-900)", fontSize: "1.1rem", lineHeight: 1.35, marginBottom: 18 }}>{b.title}</h3>
                <a href="#" style={{ color: "var(--forest-700)", fontWeight: 700, fontSize: "0.85rem", display: "flex", alignItems: "center", gap: 6 }}>
                  Read More <ArrowRight />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CTA — Full-width dark
═══════════════════════════════════════════════════════════ */
function CTASection() {
  return (
    <section style={{ padding: "120px 24px", background: "var(--forest-950)", position: "relative", overflow: "hidden" }}>
      {/* Radial glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 400, background: "radial-gradient(ellipse, rgba(212,175,55,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
      {/* Decorative circles */}
      <div style={{ position: "absolute", top: -120, right: -60, width: 380, height: 380, borderRadius: "50%", border: "1px solid rgba(212,175,55,0.06)" }} />
      <div style={{ position: "absolute", top: -80, right: -20, width: 250, height: 250, borderRadius: "50%", border: "1px solid rgba(212,175,55,0.04)" }} />

      <div style={{ position: "relative", maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
        <Reveal variants={fadeUp}>
          <span className="label-tag label-dark" style={{ marginBottom: 24, display: "inline-flex" }}>Get Started</span>
          <h2 className="display-lg" style={{ color: "white", marginBottom: 20 }}>
            Ready to Find Your<br />
            <span style={{ color: "#D4AF37" }}>Perfect Property?</span>
          </h2>
          <GoldLine center />
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.05rem", lineHeight: 1.75, marginBottom: 48, marginTop: 20, maxWidth: 520, margin: "20px auto 48px" }}>
            Let us help you find a home or investment that matches your goals — with zero pressure, full transparency.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <MagBtn href="/contact" className="btn-gold" style={{ fontSize: "1rem", padding: "16px 40px" }}>
              Contact Us Now <ArrowRight />
            </MagBtn>
            <MagBtn href="tel:+91" className="btn-ghost-dark" style={{ fontSize: "1rem", padding: "16px 40px" }}>
              📞 Call Directly
            </MagBtn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CONTACT
═══════════════════════════════════════════════════════════ */
export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 18px", borderRadius: 12,
    border: "1.5px solid var(--mist)", background: "white",
    fontFamily: "Hanken Grotesk, sans-serif", fontSize: "0.92rem",
    color: "var(--ink)", outline: "none", transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={{ padding: "110px 24px", background: "var(--forest-100)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 80, alignItems: "start" }}>

        {/* Info side */}
        <Reveal variants={slideLeft}>
          <span className="label-tag label-green" style={{ marginBottom: 18, display: "inline-flex" }}>Reach Us</span>
          <h2 className="display-md" style={{ color: "var(--forest-900)", marginBottom: 8 }}>Let's Talk</h2>
          <GoldLine />
          <p style={{ color: "#6b7b6e", lineHeight: 1.8, marginBottom: 48, fontSize: "0.95rem" }}>
            Our team typically responds within 2 hours. We'd love to understand your needs and find the right property for you.
          </p>

          {[
            { emoji: "📞", label: "Phone / WhatsApp", val: "+91 98765 43210" },
            { emoji: "📧", label: "Email", val: "contact@odrealtor.com" },
            { emoji: "📍", label: "Address", val: "Bhubaneswar, Odisha 751001" },
          ].map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ display: "flex", alignItems: "flex-start", gap: 18, marginBottom: 28 }}
            >
              <div style={{ width: 50, height: 50, borderRadius: 14, background: "var(--forest-100)", border: "1px solid var(--forest-100)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                {c.emoji}
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", color: "#9aab9d", letterSpacing: "0.05em", marginBottom: 3 }}>{c.label}</div>
                <div style={{ fontWeight: 600, color: "var(--forest-900)" }}>{c.val}</div>
              </div>
            </motion.div>
          ))}

          <div style={{ marginTop: 40 }}>
            <div style={{ fontSize: "0.72rem", color: "#9aab9d", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 14 }}>Follow Us</div>
            <div style={{ display: "flex", gap: 10 }}>
              {["📘", "📸", "▶️"].map((s, i) => (
                <motion.a
                  key={i} href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{ width: 44, height: 44, borderRadius: 12, background: "var(--forest-100)", border: "1px solid var(--forest-100)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, cursor: "pointer" }}
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal variants={scaleIn} delay={0.15}>
          <div style={{ background: "var(--forest-100)", borderRadius: 28, padding: "44px 40px", border: "1px solid var(--forest-100)", boxShadow: "0 10px 50px rgba(15,35,26,0.08)" }}>
            <h3 style={{ fontFamily: "Young Serif, serif", color: "var(--forest-900)", fontSize: "1.6rem", marginBottom: 6 }}>Send a Message</h3>
            <p style={{ color: "#9aab9d", fontSize: "0.85rem", marginBottom: 30 }}>We'll get back within 24 hours.</p>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{ background: "var(--forest-100)", border: "1px solid var(--forest-300)", borderRadius: 12, padding: "14px 18px", marginBottom: 22, color: "var(--forest-800)", fontSize: "0.88rem", display: "flex", alignItems: "center", gap: 8 }}
                >
                  ✅ Message sent! We'll contact you shortly.
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { key: "name",  label: "Full Name",     type: "text",  ph: "Rajesh Kumar" },
                { key: "email", label: "Email Address", type: "email", ph: "you@example.com" },
                { key: "phone", label: "Phone Number",  type: "tel",   ph: "+91 98765 43210" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--forest-800)", marginBottom: 6, letterSpacing: "0.04em" }}>{f.label}</label>
                  <input
                    type={f.type} placeholder={f.ph} required
                    value={(form as any)[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={inputStyle}
                    onFocus={e => (e.target as HTMLInputElement).style.borderColor = "var(--forest-500)"}
                    onBlur={e  => (e.target as HTMLInputElement).style.borderColor = "var(--mist)"}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--forest-800)", marginBottom: 6, letterSpacing: "0.04em" }}>Message</label>
                <textarea
                  rows={4} placeholder="Tell us about your requirement..." required
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={e => (e.target as HTMLTextAreaElement).style.borderColor = "var(--forest-500)"}
                  onBlur={e  => (e.target as HTMLTextAreaElement).style.borderColor = "var(--mist)"}
                />
              </div>
              <motion.button
                type="submit"
                className="btn btn-gold"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                style={{ justifyContent: "center", fontSize: "0.96rem", padding: "15px 32px", width: "100%", border: "none", cursor: "pointer" }}
              >
                Send Message <ArrowRight />
              </motion.button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════ */
export function Footer() {
  return (
    <footer style={{ background: "var(--forest-950)", color: "white" }}>
      <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #D4AF37 30%, #EDD68A 50%, #D4AF37 70%, transparent)" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 28px 36px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 48, marginBottom: 60 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <img 
                src="/realtor.png" 
                alt="OD Realtor" 
                style={{ width: 220, height: "auto", objectFit: "contain" }} 
              />
            </div>
            <p className="f-link" style={{ display: "block", lineHeight: 1.75 }}>
              Dedicated to providing the finest properties with transparency and personalized service across Odisha.
            </p>
          </div>

          {[
            {
              title: "Quick Links",
              links: [
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Properties", href: "/properties" },
                { label: "Reels & Photos", href: "/reels" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" }
              ],
            },
            {
              title: "Properties",
              links: [
                { label: "Apartments", href: "/properties?type=apartments" },
                { label: "Villas & Bungalows", href: "/properties?type=villas" },
                { label: "Commercial Spaces", href: "/properties?type=commercial" },
                { label: "Residential Plots", href: "/properties?type=plots" },
                { label: "New Projects", href: "/properties?tag=new" }
              ],
            },
            {
              title: "Legal",
              links: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "RERA Compliance", href: "/rera" },
                { label: "Disclaimer", href: "/disclaimer" }
              ],
            },
          ].map(col => (
            <div key={col.title}>
              <h6 style={{ fontWeight: 700, color: "#D4AF37", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>{col.title}</h6>
              {col.links.map(l => <a key={l.label} href={l.href} className="f-link">{l.label}</a>)}
            </div>
          ))}
        </div>

        <div className="divider" style={{ marginBottom: 28 }} />
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} OD Realtor. All rights reserved.
          </p>
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.78rem" }}>
            Made with 💚 in Odisha
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════
   MOBILE STICKY BAR
═══════════════════════════════════════════════════════════ */
function MobileStickyBar() {
  return (
    <div className="mobile-bar">
      <a href="tel:+91" className="btn btn-ghost-dark" style={{ flex: 1, justifyContent: "center", fontSize: "0.82rem", padding: "11px 10px" }}>
        📞 Call
      </a>
      <a href="https://wa.me/91" className="btn" style={{ flex: 1, justifyContent: "center", fontSize: "0.82rem", padding: "11px 10px", background: "linear-gradient(135deg,#25D366,#128C7E)", color: "white", border: "none", borderRadius: 50 }}>
        💬 WhatsApp
      </a>
      <a href="/contact" className="btn btn-gold" style={{ flex: 1, justifyContent: "center", fontSize: "0.82rem", padding: "11px 10px" }}>
        📩 Enquire
      </a>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE ROOT
═══════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════
   PRELOADER
═══════════════════════════════════════════════════════════ */
function Preloader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 } }}
      style={{
        position: "fixed", inset: 0, zIndex: 9999, background: "#050A08",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)", transition: { duration: 0.4 } }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src="/realtor.png" alt="OD Realtor" style={{ width: 280, height: "auto", objectFit: "contain" }} />
      </motion.div>
    </motion.div>
  );
}

export default function Landing() {
  const [ready, setReady] = useState(false);
  
  return (
    <>
      <AnimatePresence>
        {!ready && <Preloader onComplete={() => setReady(true)} />}
      </AnimatePresence>
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <MarqueeStrip />
        <StatsSection />
        <BentoSection />
        <PropertiesSection />
        <ReelsSection />
        <AboutSection />
        <BlogSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
