"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { logout } from "../../auth/actions";
import type { SessionUser } from "../../auth/types";
import { useSidebar } from "./context";

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]!.toUpperCase())
      .join("") || "?"
  );
}

export function AccountCard({ user }: { user: SessionUser }) {
  const { collapsed } = useSidebar();
  const [confirming, setConfirming] = useState(false);

  return (
    <div
      className={`flex items-center gap-3 rounded-lg px-2 py-2 ${
        collapsed ? "flex-col" : ""
      }`}
    >
      <span
        title={collapsed ? user.name : undefined}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-xs font-semibold text-white"
      >
        {initials(user.name)}
      </span>
      {!collapsed && (
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-[#0f293a]">
            {user.name}
          </p>
          <p className="truncate text-[11px] capitalize text-slate-500">
            {user.role}
          </p>
        </div>
      )}
      <button
        type="button"
        aria-label="Sign out"
        aria-haspopup="dialog"
        title="Sign out"
        onClick={() => setConfirming(true)}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white hover:text-rose-600"
      >
        <LogOut className="h-4 w-4" />
      </button>
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={logout}
        icon={LogOut}
        tone="danger"
        title="Sign out of BRINE?"
        description="Your session will end on this device. You'll need to sign in again to get back in."
        cancelLabel="Stay signed in"
        confirmLabel="Sign out"
        pendingLabel="Signing out…"
      />
    </div>
  );
}

export function AccountCardSkeleton() {
  const { collapsed } = useSidebar();

  return (
    <div
      aria-hidden
      className={`flex items-center gap-3 rounded-lg px-2 py-2 ${
        collapsed ? "flex-col" : ""
      }`}
    >
      <span className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-slate-200" />
      {!collapsed && (
        <div className="flex-1 space-y-1.5">
          <span className="block h-3 w-24 animate-pulse rounded bg-slate-200" />
          <span className="block h-2.5 w-12 animate-pulse rounded bg-slate-200" />
        </div>
      )}
    </div>
  );
}
