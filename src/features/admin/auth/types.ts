/** User as returned by the Go API (`models.User`). */
export interface ApiUser {
  id: number;
  role_id: number;
  role: string;
  name: string;
  email: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginResponse {
  token: string;
  token_type: "Bearer";
  expires_at: string;
  user: ApiUser;
}

/** The narrow user shape that is safe to hand to Client Components. */
export interface SessionUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface LoginState {
  /** Problems with what was typed, shown under the matching field. */
  fieldErrors?: { email?: string; password?: string };
  /** Anything else (server down, wrong role), shown as a toast. */
  error?: string;
  email?: string;
  remember?: boolean;
}

export const ADMIN_ROLE = "admin";
