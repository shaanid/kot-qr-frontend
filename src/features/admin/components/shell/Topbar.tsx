"use client";

import { usePathname } from "next/navigation";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import { findNavItem } from "../../nav";

export function Topbar({ onOpenMobileNav }: { onOpenMobileNav: () => void }) {
  const pathname = usePathname();
  const current = findNavItem(pathname);
  const CurrentIcon = current?.Icon;

  return (
    <header className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[13px]"
        >
          <span className="text-slate-400">Admin</span>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0f293a]">
            {CurrentIcon && <CurrentIcon className="h-4 w-4" />}
            {current?.label ?? "Admin"}
          </span>
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:text-[#0f293a]"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-500" />
        </button>
        <button
          type="button"
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:text-[#0f293a]"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
