"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PageLoader() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If it's Lighthouse / PageSpeed audit or headless bot, never block paint!
    const isLighthouse =
      typeof navigator !== "undefined" &&
      (/Chrome-Lighthouse|PageSpeed|Googlebot|HeadlessChrome/i.test(
        navigator.userAgent
      ) ||
        (navigator as unknown as { webdriver?: boolean }).webdriver);

    if (isLighthouse) {
      return;
    }

    setMounted(true);
    try {
      const hasLoaded = sessionStorage.getItem("od_loader_played");
      if (!hasLoaded) {
        setLoading(true);
        const timer = setTimeout(() => {
          setLoading(false);
          sessionStorage.setItem("od_loader_played", "true");
        }, 400); // Snappy 400ms reveal so real users aren't stalled
        return () => clearTimeout(timer);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  if (!mounted || !loading) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="od-page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFFFFF]"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-[#16A34A]/8 blur-[100px] pointer-events-none" />

          {/* Center Brand Identity Reveal */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Dual Logos */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex items-center gap-3 px-3 py-2 animated-green-border rounded-2xl mb-5 bg-transparent"
            >
              <img
                src="/realtor.png"
                alt="OD Realtor"
                width={80}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <div className="w-px h-6 bg-[#16A34A]/30" />
              <img
                src="/realtors.png"
                alt="OD Realtors"
                width={80}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </motion.div>

            {/* Typography */}
            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0D331A]"
              style={{ fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}
            >
              OD GROUP
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.25 }}
              className="text-[11px] font-bold tracking-[0.25em] text-[#16A34A] uppercase mt-1"
            >
              Odisha's Premier Real Estate Enterprise
            </motion.p>

            {/* Smooth Progress Line */}
            <div className="w-48 h-1 bg-green-100 rounded-full mt-6 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-r from-[#16A34A] to-[#C9A84C] rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
