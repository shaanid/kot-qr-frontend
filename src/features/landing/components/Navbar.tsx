import Link from "next/link";
import { NAV_LINKS } from "../data";

export function Navbar() {
  return (
    <header className="animate-nav-in sticky top-4 z-40 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
      <div className="paper-glass flex h-14 items-center justify-between rounded-full px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0f766e] text-xs font-bold text-white">
            Q
          </span>
          <span className="text-base font-bold tracking-tight text-[#0f766e]">
            QOOK
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6 text-xs font-medium text-slate-600 sm:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[#0f766e]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
