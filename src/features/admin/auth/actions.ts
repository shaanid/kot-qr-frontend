"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { createSession, deleteSession, getSessionToken } from "./session";
import { ADMIN_ROLE, type LoginResponse, type LoginState } from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const remember = formData.get("remember") === "on";

  const fail = (error: string): LoginState => ({ error, email, remember });
  const invalid = (fieldErrors: LoginState["fieldErrors"]): LoginState => ({
    fieldErrors,
    email,
    remember,
  });

  const fieldErrors: LoginState["fieldErrors"] = {};
  if (!email) fieldErrors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email address.";
  if (!password) fieldErrors.password = "Please enter your password.";
  if (fieldErrors.email || fieldErrors.password) return invalid(fieldErrors);

  let res: LoginResponse;
  try {
    res = await api<LoginResponse>("/auth/login", {
      method: "POST",
      body: { email, password },
    });
  } catch (err) {
    if (err instanceof ApiError) {
      if (err.status === 400 || err.status === 401) {
        return invalid({ password: "Incorrect email or password." });
      }
      if (err.status === 429) {
        return fail(
          `Too many failed attempts. Try again in ${waitText(err.retryAfter)}.`,
        );
      }
      if (err.status === 503) {
        return fail("Can't reach the server. Please try again shortly.");
      }
    }
    console.error("[auth] login failed:", err);
    return fail("Something went wrong. Please try again.");
  }

  if (res.user.role !== ADMIN_ROLE) {
    return fail("This account doesn't have admin access.");
  }

  await createSession(res.token, new Date(res.expires_at), remember);
  redirect("/admin/dashboard");
}

export async function logout() {
  const token = await getSessionToken();
  if (token) {
    // Revoke the token on the API so a copied token stops working too.
    // Sign-out must never get stuck, so a failure here is only logged.
    await api("/auth/logout", { method: "POST", token }).catch((err) => {
      if (!(err instanceof ApiError && err.status === 401)) {
        console.error("[auth] token revocation failed:", err);
      }
    });
  }
  await deleteSession();
  redirect("/admin/login");
}

/** "a few minutes" style wait from a Retry-After value in seconds. */
function waitText(seconds?: number) {
  if (!seconds || seconds <= 60) return "a minute";
  const minutes = Math.ceil(seconds / 60);
  return `${minutes} minutes`;
}
