import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { WORKSPACES } from "../data";

export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 pb-12 sm:px-10 lg:px-12">
      <Reveal delay={80}>
        <div className="paper-glass flex flex-col items-start justify-between gap-4 rounded-full px-6 py-4 text-xs text-slate-600 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0f766e] text-[11px] font-bold text-white">
              Q
            </span>
            <span className="text-sm font-bold tracking-tight text-[#0f766e]">
              QOOK
            </span>
            <span className="hidden h-3.5 w-px bg-slate-200 sm:inline-block" />
            <span className="hidden text-slate-500 sm:inline">
              QR Ordering &amp; Kitchen Operations Platform
            </span>
          </div>
          <div className="flex items-center gap-6 font-medium text-slate-600">
            {WORKSPACES.map((ws) => (
              <Link
                key={ws.role}
                href={ws.href}
                prefetch={false}
                className="transition hover:text-[#0f766e]"
              >
                {ws.role}
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
