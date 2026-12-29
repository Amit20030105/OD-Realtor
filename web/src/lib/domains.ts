import env from "@/config/env";

export type BrandDomain = "realtor" | "realtors";

function extractHostname(urlOrHost: string | null | undefined): string {
  if (!urlOrHost) return "";
  const trimmed = urlOrHost.trim().toLowerCase();
  if (!trimmed) return "";

  try {
    const parsed = trimmed.includes("://")
      ? new URL(trimmed)
      : new URL(`http://${trimmed}`);
    return parsed.hostname.toLowerCase();
  } catch {
    return trimmed.split(":")[0].toLowerCase();
  }
}

function isLocalHostname(host: string): boolean {
  return (
    !host ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".localhost")
  );
}

/**
 * Only redirect odrealtor.com/realtors -> https://odrealtors.com once
 * odrealtors.com DNS is actually pointed to this Hostinger deployment
 * (set NEXT_PUBLIC_ENABLE_CROSS_DOMAIN_REDIRECT=true in production env).
 */
export function isCrossDomainRedirectEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_CROSS_DOMAIN_REDIRECT === "true";
}

/**
 * Resolves the canonical brand domains from env config (falling back to
 * odrealtor.com / odrealtors.com when env vars point to localhost or are unset).
 */
export function getConfiguredDomains(): {
  realtorHost: string;
  realtorsHost: string;
  realtorOrigin: string;
  realtorsOrigin: string;
} {
  const envRealtorHost = extractHostname(env.realtorDomain);
  const envRealtorsHost = extractHostname(env.realtorsDomain);
  const hasDistinctEnvDomains =
    !isLocalHostname(envRealtorHost) &&
    !isLocalHostname(envRealtorsHost) &&
    envRealtorHost !== envRealtorsHost;

  const realtorHost = hasDistinctEnvDomains ? envRealtorHost : "odrealtor.com";
  const realtorsHost = hasDistinctEnvDomains ? envRealtorsHost : "odrealtors.com";

  const realtorOrigin = hasDistinctEnvDomains
    ? env.realtorDomain.replace(/\/+$/, "")
    : "https://odrealtor.com";
  const realtorsOrigin = hasDistinctEnvDomains
    ? env.realtorsDomain.replace(/\/+$/, "")
    : "https://odrealtors.com";

  return { realtorHost, realtorsHost, realtorOrigin, realtorsOrigin };
}

/**
 * Determines which brand portal a request hostname belongs to.
 * Returns null for localhost / preview / unrecognized hosts (keeps hub at `/`).
 */
export function getBrandFromHost(rawHost: string | null | undefined): BrandDomain | null {
  const host = extractHostname(rawHost).replace(/^www\./, "");
  if (isLocalHostname(host)) return null;

  const { realtorHost, realtorsHost } = getConfiguredDomains();
  const normalizedRealtor = realtorHost.replace(/^www\./, "");
  const normalizedRealtors = realtorsHost.replace(/^www\./, "");

  if (host === normalizedRealtor || host === "odrealtor.com") return "realtor";
  if (host === normalizedRealtors || host === "odrealtors.com") return "realtors";
  return null;
}

/**
 * Builds the appropriate portal URL for the active host:
 * - On localhost/hub: internal paths `/realtor` and `/realtors`
 * - On active domain: `/` for its own brand
 * - For sibling brand: full origin only when cross-domain redirect is enabled
 *   (or when linking from odrealtors.com back to already-live odrealtor.com);
 *   otherwise keeps `/realtors` working directly on odrealtor.com with 200 OK.
 */
export function getPortalHref(
  targetBrand: BrandDomain,
  currentHost?: string | null
): string {
  const activeBrand = getBrandFromHost(currentHost);
  if (!activeBrand) {
    return targetBrand === "realtor" ? "/realtor" : "/realtors";
  }

  if (activeBrand === targetBrand) {
    return "/";
  }

  const { realtorOrigin, realtorsOrigin } = getConfiguredDomains();

  // odrealtor.com is live, so odrealtors.com -> odrealtor.com is always safe
  if (targetBrand === "realtor") {
    return realtorOrigin;
  }

  // Only link out to odrealtors.com when explicitly enabled after DNS cutover
  if (isCrossDomainRedirectEnabled()) {
    return realtorsOrigin;
  }

  return "/realtors";
}
