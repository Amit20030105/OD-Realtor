"use client";
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import { Navbar, Footer } from "@/components/Landing";
import { AnimatedHeader } from "@/components/AnimatedHeader";

export default function Page() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  
  return (
    <motion.main initial={{ opacity: 0, y: 20, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(10px)" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ background: "var(--cream)", minHeight: "100vh", overflowX: "hidden" }}>
      <Navbar ready={ready} />
      <AnimatedHeader title="RERA Compliance" subtitle="Information regarding our Real Estate Regulatory Authority compliance." />
      
      <section style={{ padding: "80px 24px", minHeight: "50vh" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", background: "white", padding: "60px", borderRadius: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.03)" }}>
          <h2 style={{ fontSize: "1.8rem", color: "var(--forest-900)", marginBottom: 24 }}>RERA Compliance</h2>
          <p style={{ color: "var(--forest-800)", lineHeight: 1.8 }}>
            This page is currently under construction. Please check back later for the complete legal documentation and policies.
          </p>
        </div>
      </section>

      <Footer />
    </motion.main>
  );
}
