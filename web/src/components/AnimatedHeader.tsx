"use client";
import React from 'react';
import { motion } from 'framer-motion';

export function AnimatedHeader({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="noise" style={{ padding: "180px 24px 100px", background: "var(--forest-950)", textAlign: "center", position: "relative", overflow: "hidden" }}>
      {/* Subtle radial gradient and gold grid */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at center, rgba(45,90,67,0.15) 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.02, backgroundImage: "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)", backgroundSize: "4rem 4rem" }} />
      
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ position: "relative", zIndex: 10 }}>
        <h1 className="display-lg" style={{ color: "var(--gold-500)", marginBottom: 16 }}>{title}</h1>
        <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #D4AF37, #EDD68A)", margin: "0 auto 24px" }} />
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, margin: "0 auto", lineHeight: 1.6, fontWeight: 300 }}>{subtitle}</p>
      </motion.div>
    </div>
  );
}
