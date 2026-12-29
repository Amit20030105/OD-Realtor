import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  getBrandFromHost,
  getConfiguredDomains,
  isCrossDomainRedirectEnabled,
} from "@/lib/domains";

/**
 * Dual-domain host-based routing proxy (Next.js 16):
 * - odrealtor.com / www.odrealtor.com   → OD Realtor served at `/`
 *   - `/realtor` redirects (307) cleanly to `/`
 *   - `/realtors` serves OD Realtors directly (200 OK) until
 *     NEXT_PUBLIC_ENABLE_CROSS_DOMAIN_REDIRECT=true (after odrealtors.com DNS
 *     points to this server instead of GoDaddy parking)
 * - odrealtors.com / www.odrealtors.com → OD Realtors served at `/`
 *   - `/realtors` redirects (307) cleanly to `/`
 *   - `/realtor` redirects (307) to `https://odrealtor.com/`
 * - localhost / preview hosts           → keeps dual-brand hub at `/`
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Guard against any internal rewrite re-entry
  if (request.headers.get("x-od-rewritten") === "1") {
    return NextResponse.next();
  }

  // Always keep admin console, API routes, and Next internals untouched
  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next")
  ) {
    return NextResponse.next();
  }

  const rawHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const hostBrand = getBrandFromHost(rawHost);

  // On localhost / unrecognized hosts, leave default hub + path routing intact
  if (!hostBrand) {
    return NextResponse.next();
  }

  const { realtorOrigin, realtorsOrigin } = getConfiguredDomains();

  // Root `/` rewrites internally to the active domain's portal page
  if (pathname === "/") {
    const targetPath = hostBrand === "realtor" ? "/realtor" : "/realtors";
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = targetPath;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-brand", hostBrand);
    requestHeaders.set("x-od-rewritten", "1");

    const response = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
    response.headers.set("x-brand", hostBrand);
    return response;
  }

  // Same-brand `/realtor` on odrealtor.com -> clean `/`
  if (
    hostBrand === "realtor" &&
    (pathname === "/realtor" || pathname.startsWith("/realtor/"))
  ) {
    const subPath = pathname.slice("/realtor".length) || "/";
    return NextResponse.redirect(`${realtorOrigin}${subPath}${search}`, 307);
  }

  // Cross-brand `/realtors` on odrealtor.com:
  // Serve directly (200 OK) until odrealtors.com DNS cutover is enabled.
  if (
    hostBrand === "realtor" &&
    (pathname === "/realtors" || pathname.startsWith("/realtors/"))
  ) {
    if (isCrossDomainRedirectEnabled()) {
      const subPath = pathname.slice("/realtors".length) || "/";
      return NextResponse.redirect(`${realtorsOrigin}${subPath}${search}`, 307);
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-brand", "realtors");
    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    response.headers.set("x-brand", "realtors");
    return response;
  }

  // Same-brand `/realtors` on odrealtors.com -> clean `/`
  if (
    hostBrand === "realtors" &&
    (pathname === "/realtors" || pathname.startsWith("/realtors/"))
  ) {
    const subPath = pathname.slice("/realtors".length) || "/";
    return NextResponse.redirect(`${realtorsOrigin}${subPath}${search}`, 307);
  }

  // Cross-brand `/realtor` on odrealtors.com -> live odrealtor.com
  if (
    hostBrand === "realtors" &&
    (pathname === "/realtor" || pathname.startsWith("/realtor/"))
  ) {
    const subPath = pathname.slice("/realtor".length) || "/";
    return NextResponse.redirect(`${realtorOrigin}${subPath}${search}`, 307);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-brand", hostBrand);
  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static files and metadata files.
     */
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
