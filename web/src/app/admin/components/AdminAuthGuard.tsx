"use client";

import React, { useEffect, useState } from "react";
import { AdminLogin } from "./AdminLogin";
import { getApiUrl } from "@/lib/api";

export interface AdminAuthGuardProps {
  children: React.ReactNode;
  portalTitle?: string;
  portalSubtitle?: string;
  portalLogo?: string;
}

export function logoutAdmin() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("od_admin_token");
    localStorage.removeItem("od_admin_user");
    window.location.reload();
  }
}

export function AdminAuthGuard({
  children,
  portalTitle = "OD Real Estate Group",
  portalSubtitle = "Administration & Control Portal",
  portalLogo,
}: AdminAuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("od_admin_token");
      if (!token) {
        setIsAuthenticated(false);
        return;
      }

      try {
        const res = await fetch(getApiUrl("/api/auth/verify"), {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setIsAuthenticated(true);
            return;
          }
        }

        // Invalid or expired token
        localStorage.removeItem("od_admin_token");
        localStorage.removeItem("od_admin_user");
        setIsAuthenticated(false);
      } catch {
        // Never allow bypass when backend verification fails
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuthenticated === null) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#F8FAF9",
          color: "#0D331A",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            border: "3px solid #E2E8F0",
            borderTopColor: "#16A34A",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "#0D331A" }}>
          Verifying Security Credentials...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AdminLogin
        onLoginSuccess={() => setIsAuthenticated(true)}
        portalTitle={portalTitle}
        portalSubtitle={portalSubtitle}
        portalLogo={portalLogo}
      />
    );
  }

  return <>{children}</>;
}
