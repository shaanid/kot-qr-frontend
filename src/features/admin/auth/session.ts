import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "./token";

/**
 * Stores the API's JWT in an httpOnly cookie: unreadable by browser JS (XSS-safe),
 * sent automatically with every request to this Next.js app.
 *
 * `remember`: persist until the token expires; otherwise a browser-session cookie.
 */
export async function createSession(
  token: string,
  expiresAt: Date,
  remember: boolean,
) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember && { expires: expiresAt }),
  });
}

export async function getSessionToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
