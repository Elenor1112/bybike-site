import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

// Send locale-less URLs to /en or /ar, preferring Arabic when the browser asks for it first.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const ar = accept.indexOf("ar");
  const en = accept.indexOf("en");
  const locale = ar !== -1 && (en === -1 || ar < en) ? "ar" : defaultLocale;

  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|media|icon|apple-icon|opengraph-image|favicon|robots|sitemap|.*\\..*).*)"],
};
