"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Digit = ({ digit, isVisible, index = 0 }: { digit: string; isVisible: boolean; index?: number }) => {
  const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const targetNum = parseInt(digit);

  return (
    <div className="relative h-[1em] overflow-hidden inline-block leading-none">
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isVisible && !isNaN(targetNum) ? `-${targetNum * 10}%` : "0%" }}
        transition={{
          duration: 1.6,
          ease: [0.16, 1, 0.3, 1],
          delay: index * 0.08,
        }}
        className="flex flex-col"
      >
        {digits.map((d, i) => (
          <span key={i} className="inline-block h-[1em] leading-none text-center">
            {d}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export const RollingNumber = ({ value, isVisible }: { value: string; isVisible: boolean }) => {
  return (
    <div className="inline-flex items-center">
      {value.split("").map((char, i) =>
        isNaN(parseInt(char)) ? (
          <span key={i} className="inline-block">
            {char}
          </span>
        ) : (
          <Digit key={i} digit={char} isVisible={isVisible} index={i} />
        )
      )}
    </div>
  );
};

interface MetricItemProps {
  prefix?: string;
  value: string;
  suffix?: string;
  label: string;
  sub?: string;
}

export const RollingMetricItem: React.FC<MetricItemProps> = ({
  prefix,
  value,
  suffix,
  label,
  sub,
}) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.3,
  });

  return (
    <div ref={containerRef} className="flex flex-col items-center text-center p-4 sm:p-6 group">
      <div
        className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D331A] tracking-tight flex items-center justify-center"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {prefix && <span className="mr-0.5">{prefix}</span>}
        <RollingNumber value={value} isVisible={isInView} />
        {suffix && <span className="ml-0.5 text-2xl sm:text-3xl font-extrabold text-[#16A34A]">{suffix}</span>}
      </div>
      <div className="text-xs sm:text-sm font-bold text-[#0D331A] mt-2 uppercase tracking-wider">
        {label}
      </div>
      {sub && <div className="text-[11px] text-[#0D331A]/50 mt-0.5">{sub}</div>}
    </div>
  );
};
