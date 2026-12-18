import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/features/admin/auth/token";

/**
 * Clears a stale/invalid session and returns to login.
 * Used by the DAL when the API rejects the token (cookies can't be
 * modified while rendering a Server Component). User-initiated sign-out
 * uses the `logout` Server Action instead.
 */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/admin/login", request.url));
  response.cookies.delete(SESSION_COOKIE);
  return response;
}
