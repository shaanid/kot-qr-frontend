import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { getSessionToken } from "./session";
import { ADMIN_ROLE, type ApiUser, type SessionUser } from "./types";

/**
 * Data Access Layer: the single, authoritative auth check.
 * Verifies the token against the Go API (signature, expiry, user still active)
 * and that the user is an admin. Deduplicated per request via `cache`.
 *
 * Call it from any Server Component / Server Action that needs the admin.
 */
export const getCurrentUser = cache(async (): Promise<SessionUser> => {
  const token = await getSessionToken();
  if (!token) redirect("/admin/login");

  let user: ApiUser;
  try {
    ({ user } = await api<{ user: ApiUser }>("/auth/user", { token }));
  } catch (err) {
    // Invalid / expired / revoked token: clear the cookie via the logout route.
    if (err instanceof ApiError && err.status === 401) redirect("/admin/logout");
    throw err;
  }

  if (user.role !== ADMIN_ROLE) redirect("/admin/logout");

  return { id: user.id, name: user.name, email: user.email, role: user.role };
});

/** Token for authenticated API calls from Server Components / Actions. */
export async function requireToken(): Promise<string> {
  await getCurrentUser();
  return (await getSessionToken())!;
}
