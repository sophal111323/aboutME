import { NextRequest, NextResponse } from "next/server";

const MUTATING_METHODS = new Set(["POST", "PATCH", "PUT", "DELETE"]);

function isSameOrigin(request: NextRequest): boolean {
  const host = request.headers.get("host");
  if (!host) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  return true;
}

function hasSessionCookie(request: NextRequest): boolean {
  return Boolean(
    request.cookies.get("authjs.session-token")?.value ||
      request.cookies.get("__Secure-authjs.session-token")?.value
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminEnabled = process.env.ADMIN_ENABLED === "true";

  // 0. Close Admin Panel, Admin APIs, and Auth endpoints unless explicitly enabled
  if (!isAdminEnabled) {
    if (pathname.startsWith("/api/admin") || pathname.startsWith("/api/auth")) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "NOT_FOUND",
            message: "The requested resource was not found.",
          },
        },
        {
          status: 404,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    if (pathname.startsWith("/admin")) {
      return new NextResponse("404 Not Found", {
        status: 404,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }
  }

  // 1. CSRF / Same-Origin check on mutating API routes
  if (
    MUTATING_METHODS.has(request.method) &&
    (pathname.startsWith("/api/admin") ||
      pathname.startsWith("/api/auth") ||
      pathname === "/api/contact")
  ) {
    if (!isSameOrigin(request)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "CSRF_FORBIDDEN",
            message: "Cross-origin state-changing requests are not permitted.",
          },
        },
        { status: 403 }
      );
    }
  }

  // 2. Protect Admin UI routes (excluding /admin/login)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!hasSessionCookie(request)) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Prevent caching of Admin & Auth API responses
  const response = NextResponse.next();
  if (pathname.startsWith("/api/admin") || pathname.startsWith("/api/auth")) {
    response.headers.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
  }

  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/api/auth/:path*",
    "/api/contact",
  ],
};
