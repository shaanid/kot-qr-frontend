import { NextResponse, type NextRequest } from "next/server";
import { isTokenFresh, SESSION_COOKIE } from "@/features/admin/auth/token";

/**
 * Optimistic route guard for /admin (cookie read only, no network calls).
 * The authoritative check is the DAL (`getCurrentUser`), which verifies the
 * token with the Go API.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authed = isTokenFresh(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname === "/admin/logout") return NextResponse.next();

  if (pathname === "/admin/login") {
    return authed
      ? NextResponse.redirect(new URL("/admin/dashboard", request.url))
      : NextResponse.next();
  }

  if (!authed) {
    const response = NextResponse.redirect(new URL("/admin/login", request.url));
    response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
