import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getBrandFromHost, getConfiguredDomains } from "@/lib/domains";

/**
 * Dual-domain host-based routing proxy (Next.js 16):
 * - odrealtor.com / www.odrealtor.com   → OD Realtor served cleanly at `/`
 * - odrealtors.com / www.odrealtors.com → OD Realtors served cleanly at `/`
 * - Any `/realtor` or `/realtors` path on production domains redirects (308)
 *   to the clean root domain (`https://odrealtor.com` or `https://odrealtors.com`)
 *   so URLs never repeat `/realtors/realtors` or `odrealtors.com/realtors`.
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

  // Collapse `/realtor` or `/realtor/...` to clean canonical URL on odrealtor.com
  if (pathname === "/realtor" || pathname.startsWith("/realtor/")) {
    const subPath = pathname.slice("/realtor".length) || "/";
    return NextResponse.redirect(`${realtorOrigin}${subPath}${search}`, 308);
  }

  // Collapse `/realtors` or `/realtors/...` to clean canonical URL on odrealtors.com
  if (pathname === "/realtors" || pathname.startsWith("/realtors/")) {
    const subPath = pathname.slice("/realtors".length) || "/";
    return NextResponse.redirect(`${realtorsOrigin}${subPath}${search}`, 308);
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
