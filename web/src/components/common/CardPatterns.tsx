import React from "react";

export const HalftonePattern = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs>
      <pattern id="halftone-dots" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="2" fill="currentColor" opacity="0.15" />
      </pattern>
    </defs>
    <rect width="100" height="100" fill="url(#halftone-dots)" />
  </svg>
);

export const GridPattern = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs>
      <pattern id="grid-pattern" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      </pattern>
    </defs>
    <rect width="100" height="100" fill="url(#grid-pattern)" />
  </svg>
);

export const DotGridPattern = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs>
      <pattern id="dot-grid" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.5" fill="currentColor" opacity="0.12" />
      </pattern>
    </defs>
    <rect width="100" height="100" fill="url(#dot-grid)" />
  </svg>
);

interface PatternBackgroundProps {
  pattern?: "halftone" | "grid" | "dotgrid";
  opacity?: number;
  className?: string;
}

export const PatternBackground: React.FC<PatternBackgroundProps> = ({
  pattern = "halftone",
  opacity = 0.2,
  className = "",
}) => {
  const patterns: Record<string, React.ComponentType> = {
    halftone: HalftonePattern,
    grid: GridPattern,
    dotgrid: DotGridPattern,
  };

  const PatternComponent = patterns[pattern] || HalftonePattern;

  return (
    <div
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
      style={{ opacity }}
    >
      <PatternComponent />
    </div>
  );
};

export default PatternBackground;
