export const SESSION_COOKIE = "brine_admin_session";

/**
 * Optimistic check used by the proxy: the token is present and its `exp`
 * claim is in the future. It does NOT verify the signature: the Go API does
 * that on every request, and the DAL (`getCurrentUser`) relies on it.
 */
export function isTokenFresh(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const { exp } = JSON.parse(json) as { exp?: number };
    return typeof exp === "number" && exp * 1000 > Date.now();
  } catch {
    return false;
  }
}
