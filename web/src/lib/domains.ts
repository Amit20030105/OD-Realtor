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
 * - On production domains: `/` for the active brand, full origin for the sibling brand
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
  return targetBrand === "realtor" ? realtorOrigin : realtorsOrigin;
}
