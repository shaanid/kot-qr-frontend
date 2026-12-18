"use client";

import "./globals.css";
import { ErrorState } from "@/components/ui/ErrorState";

// Last-resort boundary for errors in the root layout. It replaces the root
// layout, so it must render its own <html> and <body>.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#f7faf9] font-sans text-[#0f293a]">
        <title>Something went wrong · BRINE</title>
        <ErrorState error={error} retry={retry} />
      </body>
    </html>
  );
}
