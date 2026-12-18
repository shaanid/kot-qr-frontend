"use client";

import { ErrorState } from "@/components/ui/ErrorState";

// Catches failures in the (panel) layout itself — e.g. the API is unreachable
// while loading the signed-in account — where the Shell can't render.
export default function AdminError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="flex min-h-dvh flex-col">
      <ErrorState
        error={error}
        retry={retry}
        title="Admin panel unavailable"
        description="We couldn't reach the server. Check your connection and try again."
      >
        <a
          href="/admin/logout"
          className="inline-flex h-9 items-center rounded-md border border-slate-200 bg-white px-4 text-[13px] font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Back to sign in
        </a>
      </ErrorState>
    </main>
  );
}
