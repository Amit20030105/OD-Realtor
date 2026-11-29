"use client";
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import { Navbar, Footer, BlogSection } from "@/components/Landing";
import { AnimatedHeader } from "@/components/AnimatedHeader";

export default function Page() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  
  return (
    <motion.main initial={{ opacity: 0, y: 20, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(10px)" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ background: "var(--cream)", minHeight: "100vh", overflowX: "hidden" }}>
      <Navbar ready={ready} />
      <AnimatedHeader title="Our Blog" subtitle="Insights, tips, and the latest news in real estate." />
      <BlogSection />
      <Footer />
    </motion.main>
  );
}
