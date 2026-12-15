import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Flame, Zap } from "lucide-react";
import { BrineLogo } from "@/components/ui/Logo";
import kitchenArt from "../../../../public/images/kitchen-login.jpg";
import { KitchenLoginForm } from "./KitchenLoginForm";

const KDS_PILLS = [
  { label: "Station Routing", Icon: Flame },
  { label: "Live Prep Timers", Icon: Clock },
  { label: "Instant 86'd Sync", Icon: Zap },
];

export function KitchenLoginView() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-[#f2f9f7] via-[#f7faf9] to-[#ecf6f3] text-[#0f293a]">
      {/* Subtle Sunlit Coastal Ambient Washes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-teal-200/35 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-[440px] w-[440px] rounded-full bg-emerald-100/45 blur-3xl" />
      </div>

      {/* Minimalist Top Bar */}
      <header className="animate-nav-in mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-7 sm:px-10 lg:px-12 lg:pt-9">
        <Link
          href="/"
          className="inline-flex items-center transition-opacity hover:opacity-85"
        >
          <BrineLogo />
        </Link>

        <nav aria-label="Page navigation">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-2xs backdrop-blur-sm transition hover:border-teal-300 hover:text-[#0f766e]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </nav>
      </header>

      {/* Main Editorial Split */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-10 sm:px-10 lg:px-12 lg:py-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Elevated Floating Login Card */}
          <div className="animate-hero-reveal order-2 lg:order-1 lg:col-span-5">
            <div className="mx-auto w-full max-w-[440px] rounded-2xl border border-teal-900/[0.08] bg-white/92 p-7 shadow-[0_24px_64px_-20px_rgba(15,41,58,0.14)] backdrop-blur-xl sm:p-9 lg:mx-0">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-[#f0fdfa] px-2.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0f766e] animate-pulse-soft" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0f766e]">
                    02 / Kitchen KDS
                  </span>
                </div>

                <h1 className="mt-3.5 text-2xl font-bold tracking-tight text-[#0f293a] sm:text-[1.7rem]">
                  Kitchen Login
                </h1>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Welcome back. Enter your kitchen credentials to open the pass.
                </p>
              </div>

              <KitchenLoginForm />
            </div>
          </div>

          {/* Right: Editorial Copy + Capability Pills + Seamless Watercolor */}
          <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-4">
            <div className="mx-auto max-w-2xl lg:ml-auto lg:mr-0">
              <div className="animate-hero-reveal">
                <h2 className="text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0f293a] sm:text-4xl lg:text-[2.9rem]">
                  Fire the pass{" "}
                  <span className="text-[#0f766e]">in calm sync.</span>
                </h2>
                <p className="mt-3.5 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
                  Station-routed tickets, live prep timers, and instant
                  86&apos;d updates across every screen in the kitchen.
                </p>

                {/* Lightweight KDS Capability Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {KDS_PILLS.map(({ label, Icon }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-teal-900/[0.08] bg-white/75 px-3 py-1 text-xs font-medium text-[#0f293a] shadow-2xs backdrop-blur-sm"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#0f766e]" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-6 aspect-[11/8] w-full max-w-[600px]">
                <Image
                  src={kitchenArt}
                  alt="Minimalist coastal ink-and-watercolor sketch of a sunlit restaurant kitchen with stove, range hood, and pass counter"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-contain object-left mix-blend-multiply brightness-[1.03] contrast-[1.04]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="mx-auto flex w-full max-w-7xl items-center justify-center px-6 pb-7 text-xs text-slate-500 sm:px-10 lg:px-12">
        <span>© 2026 BRINE. All rights reserved.</span>
      </footer>
    </div>
  );
}
