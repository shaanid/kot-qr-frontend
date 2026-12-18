"use client";

import { ErrorState } from "@/components/ui/ErrorState";

// Renders inside the admin Shell, so the sidebar stays usable.
export default function PanelError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorState error={error} retry={retry} />;
}
