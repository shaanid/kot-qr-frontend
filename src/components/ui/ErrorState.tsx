"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCw } from "lucide-react";

interface ErrorStateProps {
  error: unknown;
  retry: () => void;
  title?: string;
  description?: string;
  /** Extra action rendered next to "Try again" (e.g. a link home). */
  children?: React.ReactNode;
}

/**
 * Shared fallback for error.tsx boundaries. In production, Server Component
 * errors reach the client with a generic message and a `digest` that matches
 * the server log entry, so we show the digest as a support reference.
 */
export function ErrorState({
  error,
  retry,
  title = "Something went wrong",
  description = "We couldn't load this page. This is usually temporary — please try again.",
  children,
}: ErrorStateProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : undefined;

  return (
    <div role="alert" className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 text-center shadow-[0_12px_40px_-20px_rgba(15,41,58,0.3)]">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-md bg-rose-50 text-rose-600">
          <AlertTriangle className="h-5 w-5" aria-hidden />
        </span>
        <h1 className="mt-4 text-base font-semibold text-[#0f293a]">{title}</h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{description}</p>
        {digest && (
          <p className="mt-3 font-mono text-[11px] text-slate-400">Reference: {digest}</p>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex h-9 items-center gap-2 rounded-md bg-[#0f766e] px-4 text-[13px] font-semibold text-white transition hover:bg-[#0d6560]"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden />
            Try again
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
