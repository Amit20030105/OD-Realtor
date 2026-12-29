"use client";

import { useEffect, useState } from "react";
import { BrandDomain, getBrandFromHost, getPortalHref } from "@/lib/domains";

/**
 * Returns the active host string, resolved brand domain (null on localhost/hub),
 * and a helper that produces clean portal links without `/realtor` or `/realtors`
 * duplication on production domains.
 */
export function usePortalUrls() {
  const [currentHost, setCurrentHost] = useState<string>("");

  useEffect(() => {
    setCurrentHost(window.location.host);
  }, []);

  const hostBrand: BrandDomain | null = getBrandFromHost(currentHost);

  return {
    currentHost,
    hostBrand,
    realtorHref: getPortalHref("realtor", currentHost),
    realtorsHref: getPortalHref("realtors", currentHost),
    getHref: (brand: BrandDomain) => getPortalHref(brand, currentHost),
  };
}
