import "server-only";

/**
 * Thin server-side client for the Go API.
 * Runs only on the Next.js server, so the API URL and tokens never reach the browser.
 */

const API_URL = process.env.API_URL;
const TIMEOUT_MS = 10_000;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** Seconds to wait before retrying, from a 429's Retry-After header. */
    readonly retryAfter?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ApiOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  token?: string;
}

export async function api<T>(
  path: string,
  { body, token, headers, ...init }: ApiOptions = {},
): Promise<T> {
  if (!API_URL) {
    throw new Error("API_URL is not set. Copy .env.example to .env.local.");
  }

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: init.signal ?? AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    // Network failure or timeout: the API is unreachable.
    throw new ApiError(503, "Unable to reach the server.");
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const retryAfter = Number(res.headers.get("Retry-After")) || undefined;
    throw new ApiError(res.status, data?.error ?? res.statusText, retryAfter);
  }

  return data as T;
}
