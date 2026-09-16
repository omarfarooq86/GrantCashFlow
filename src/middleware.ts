import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Edge-compatible middleware — no Prisma/Node.js imports
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token =
    request.cookies.get("authjs.session-token")?.value ||
    request.cookies.get("__Secure-authjs.session-token")?.value;

  const isAuth = !!token;
  const isAuthPage =
    pathname.startsWith("/login") || pathname.startsWith("/register");
  const isApiRoute = pathname.startsWith("/api/");
  const isPublicPage =
    pathname === "/" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/llms.txt" ||
    pathname === "/opengraph-image" ||
    pathname.startsWith("/about") ||
    pathname === "/contact" ||
    pathname === "/delivery" ||
    pathname.startsWith("/free-grant-writing-tools") ||
    pathname.startsWith("/demo") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/pricing") ||
    pathname.startsWith("/welcome") ||
    pathname.startsWith("/refund") ||
    pathname.startsWith("/compare") ||
    pathname.startsWith("/docs") ||
    pathname.startsWith("/score") ||
    pathname.startsWith("/nonprofits") ||
    pathname.startsWith("/privacy") ||
    pathname.startsWith("/terms");

  // Allow API routes and public pages
  if (isApiRoute || isPublicPage) return NextResponse.next();

  // Redirect authenticated users away from auth pages
  if (isAuthPage) {
    if (isAuth) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // Protected routes require authentication
  if (!isAuth) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
