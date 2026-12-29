import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getBrandFromHost, getConfiguredDomains } from "@/lib/domains";

/**
 * Dual-domain host-based routing proxy (Next.js 16):
 * - odrealtor.com / www.odrealtor.com   → serves OD Realtor (`/realtor`) at `/`
 * - odrealtors.com / www.odrealtors.com → serves OD Realtors (`/realtors`) at `/`
 * - localhost / preview hosts           → keeps dual-brand hub at `/`
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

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

  // Root `/` rewrites cleanly to the active domain's portal page
  if (pathname === "/") {
    const targetPath = hostBrand === "realtor" ? "/realtor" : "/realtors";
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = targetPath;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-brand", hostBrand);

    const response = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
    response.headers.set("x-brand", hostBrand);
    return response;
  }

  // Keep cross-domain brand routes canonicalized to their own domain
  if (
    hostBrand === "realtor" &&
    (pathname === "/realtors" || pathname.startsWith("/realtors/"))
  ) {
    const subPath = pathname.slice("/realtors".length) || "/";
    return NextResponse.redirect(`${realtorsOrigin}${subPath}${search}`, 307);
  }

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
