"use client";

import React, { useState, useEffect, useRef } from "react";
import PortalGatewayShowcase from "./PortalGatewayShowcase";

/* ═══════════════════════════════════════════════════════════════════
   PORTAL DATA — real logos, real routes
   ═══════════════════════════════════════════════════════════════════ */
const PORTALS = [
  {
    id: "realtor" as const,
    name: "OD Realtor",
    logo: "/realtor.png",
    tagline:
      "Direct developer luxury portfolio. 100% RERA verified projects with zero brokerage and audited construction timelines.",
  },
  {
    id: "realtors" as const,
    name: "OD Realtors",
    logo: "/realtors.png",
    tagline:
      "Peer-to-peer property network across Odisha. Connect directly with verified owners of approved plots, resale flats, and duplexes.",
  },
];

/* ═══════════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export default function AnimatedPortal() {
  const [expanded, setExpanded] = useState<"realtor" | "realtors" | null>(null);
  const [hovered, setHovered] = useState<"realtor" | "realtors" | null>(null);
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  /* intro animation */
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  /* Scroll to top when opening gateway showcase so pinned ScrollTrigger starts cleanly */
  useEffect(() => {
    if (expanded) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [expanded]);

  /* Esc to close */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const diag =
    hovered === "realtor" ? 58 : hovered === "realtors" ? 42 : 50;

  if (expanded) {
    const activePortal = PORTALS.find((p) => p.id === expanded)!;
    return (
      <PortalGatewayShowcase
        portalId={activePortal.id}
        portalName={activePortal.name}
        portalLogo={activePortal.logo}
        onClose={() => setExpanded(null)}
      />
    );
  }

  return (
    <>
      <style>{`
        @property --d {
          syntax: "<percentage>";
          initial-value: 50%;
          inherits: false;
        }

        .ap-wrap {
          --ap-h: calc(100svh - 80px);
          position: relative;
          width: 100%;
          height: var(--ap-h);
          overflow: hidden;
          cursor: default;
          font-family: inherit;
        }

        .ap-bg-realtor,
        .ap-bg-realtors {
          position: absolute;
          inset: 0;
          transition: clip-path 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .ap-bg-realtor {
          background:
            repeating-linear-gradient(
              135deg,
              transparent,
              transparent 10px,
              rgba(201, 168, 76, 0.07) 10px,
              rgba(201, 168, 76, 0.07) 11px
            ),
            linear-gradient(135deg, #FDF8EC 0%, #F5ECD4 50%, #EDE2C0 100%);
          z-index: 1;
        }

        .ap-bg-realtors {
          background:
            repeating-linear-gradient(
              135deg,
              transparent,
              transparent 10px,
              rgba(22, 163, 74, 0.08) 10px,
              rgba(22, 163, 74, 0.08) 11px
            ),
            linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 40%, #6EE7B7 100%);
          z-index: 1;
        }

        .ap-seam {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ap-seam::after {
          content: "";
          position: absolute;
          top: -5%;
          left: -5%;
          width: 141.4%;
          height: 2px;
          background: linear-gradient(90deg, #C9A84C, #16A34A);
          transform-origin: 0 0;
          transform: rotate(45deg) translateY(-1px);
          opacity: 0.5;
        }

        .ap-portal {
          position: absolute;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          transition: opacity 0.5s, transform 0.5s;
        }

        .ap-portal-realtor {
          top: 0;
          left: 0;
          width: 50%;
          height: 60%;
        }

        .ap-portal-realtors {
          bottom: 0;
          right: 0;
          width: 50%;
          height: 60%;
        }

        .ap-logo {
          width: 140px;
          height: 140px;
          object-fit: contain;
          opacity: 0;
          filter: blur(10px);
          animation: apFadeBlur 0.8s 0.3s forwards;
        }

        @keyframes apFadeBlur {
          to {
            opacity: 1;
            filter: blur(0);
          }
        }

        .ap-name {
          font-size: 1.5rem;
          font-weight: 800;
          margin: 12px 0 8px;
          opacity: 0;
          animation: apFadeUp 0.6s 0.6s forwards;
        }

        .ap-name-realtor { color: #92700C; }
        .ap-name-realtors { color: #0D6938; }

        .ap-tagline {
          font-size: 0.85rem;
          line-height: 1.5;
          max-width: 320px;
          opacity: 0;
          animation: apFadeUp 0.6s 0.8s forwards;
        }

        .ap-tagline-realtor { color: #7A5C0A; }
        .ap-tagline-realtors { color: #0A5C2E; }

        @keyframes apFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .ap-badge {
          position: relative;
          width: 100px;
          height: 100px;
          margin-top: 20px;
          cursor: pointer;
          opacity: 0;
          animation: apFadeUp 0.5s 1s forwards;
        }

        .ap-badge-text {
          position: absolute;
          inset: 0;
          animation: apSpin 12s linear infinite;
        }

        @keyframes apSpin {
          to { transform: rotate(360deg); }
        }

        .ap-badge-plus {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 1.8rem;
          font-weight: 700;
          line-height: 1;
        }

        .ap-badge-plus-realtor { color: #92700C; }
        .ap-badge-plus-realtors { color: #0D6938; }

        @media (max-width: 800px) {
          .ap-wrap {
            --ap-h: auto;
            min-height: calc(100svh - 80px);
            display: flex;
            flex-direction: column;
          }

          .ap-portal-realtor,
          .ap-portal-realtors {
            position: relative;
            top: auto;
            left: auto;
            right: auto;
            bottom: auto;
            width: 100%;
            height: auto;
            padding: 32px 20px;
            z-index: 10;
          }

          .ap-portal-realtor {
            padding-bottom: 48px;
          }
          .ap-portal-realtors {
            padding-top: 48px;
          }

          .ap-logo {
            width: 100px;
            height: 100px;
          }

          .ap-name {
            font-size: 1.25rem;
            margin: 8px 0 4px;
          }

          .ap-tagline {
            font-size: 0.8rem;
            max-width: 280px;
          }

          .ap-badge {
            width: 84px;
            height: 84px;
            margin-top: 14px;
          }

          .ap-bg-realtor {
            clip-path: polygon(0 0, 100% 0, 100% 48%, 0 52%) !important;
          }

          .ap-bg-realtors {
            clip-path: polygon(0 52%, 100% 48%, 100% 100%, 0 100%) !important;
          }

          .ap-seam::after {
            display: none;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="ap-wrap"
        style={{ position: "relative" }}
      >
        <div
          className="ap-bg-realtor"
          style={{
            clipPath: `polygon(0 0, 100% 0, 0 ${diag * 2}%)`,
          }}
        />
        <div
          className="ap-bg-realtors"
          style={{
            clipPath: `polygon(100% ${100 - diag * 2}%, 100% 100%, 0 100%)`,
          }}
        />
        <div className="ap-seam" />

        {PORTALS.map((p) => (
          <div
            key={p.id}
            className={`ap-portal ap-portal-${p.id}`}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <img
              src={p.logo}
              alt={p.name}
              width={140}
              height={140}
              className="ap-logo"
              key={`logo-${p.id}-${loaded}`}
            />
            <div className={`ap-name ap-name-${p.id}`}>{p.name}</div>
            <div className={`ap-tagline ap-tagline-${p.id}`}>{p.tagline}</div>

            <div
              className="ap-badge"
              onClick={() => setExpanded(p.id)}
              role="button"
              tabIndex={0}
              aria-label={`Explore ${p.name}`}
              onKeyDown={(e) => e.key === "Enter" && setExpanded(p.id)}
            >
              <svg className="ap-badge-text" viewBox="0 0 100 100">
                <defs>
                  <path
                    id={`circ-${p.id}`}
                    d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="3"
                  fill={p.id === "realtor" ? "#92700C" : "#0D6938"}
                >
                  <textPath href={`#circ-${p.id}`}>
                    TAP TO EXPLORE · TAP TO EXPLORE ·{" "}
                  </textPath>
                </text>
                <circle
                  cx="50"
                  cy="50"
                  r="37"
                  fill="none"
                  stroke={p.id === "realtor" ? "#C9A84C" : "#16A34A"}
                  strokeWidth="1"
                  opacity="0.4"
                />
              </svg>
              <span className={`ap-badge-plus ap-badge-plus-${p.id}`}>+</span>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
