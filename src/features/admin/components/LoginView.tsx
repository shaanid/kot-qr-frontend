import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ConciergeBell, Flame } from "lucide-react";
import { BrineLogo } from "@/components/ui/Logo";
import adminArt from "../../../../public/images/admin.png";
import { LoginForm } from "./LoginForm";

const PORTAL_CARDS = [
  {
    tag: "02 / DISPLAY",
    title: "Kitchen KDS",
    description:
      "Station-routed tickets, live prep timers, and instant 86'd sync.",
    href: "/kitchen/login",
    Icon: Flame,
  },
  {
    tag: "03 / FLOOR",
    title: "Floor Staff",
    description:
      "Live table occupancy, guest QR requests, and faster table turns.",
    href: "/staff/login",
    Icon: ConciergeBell,
  },
];

export function LoginView() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0f293a]">
      {/* Top Light Coastal Mist Banner */}
      <section className="relative overflow-hidden border-b border-teal-900/[0.06] bg-gradient-to-br from-[#eef7f5] via-[#f6fbfa] to-[#e7f3f0]">
        {/* Subtle ambient washes + atmospheric watercolor backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-teal-200/35 blur-3xl" />
          <div className="absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-emerald-100/45 blur-3xl" />
          <div className="absolute -bottom-10 right-[10%] hidden h-[480px] w-[660px] opacity-[0.26] lg:block">
            <Image
              src={adminArt}
              alt=""
              fill
              sizes="660px"
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-10 lg:px-12 lg:pb-24 lg:pt-10">
          {/* Top Brand + Back Link */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <BrineLogo />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-[#0f766e]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to home
            </Link>
          </div>

          {/* Left Hero Copy */}
          <div className="mt-12 max-w-lg lg:mt-14">
            <h1 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0f293a] sm:text-4xl lg:text-[2.75rem]">
              Command your{" "}
              <span className="text-[#0f766e]">dining room.</span>
            </h1>
            <p className="mt-3.5 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
              Manage menus, tabletop QR stands, and live shift operations in
              one calm workspace.
            </p>
          </div>
        </div>
      </section>

      {/* Lower Crisp White Section + Overlapping Right Login Card */}
      <main className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pb-10 sm:px-10 lg:px-12">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Other Portals */}
          <div className="order-2 pt-4 lg:order-1 lg:col-span-7 lg:pt-12">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Switch Workspace
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {PORTAL_CARDS.map(({ tag, title, description, href, Icon }) => (
                <Link
                  key={title}
                  href={href}
                  prefetch={false}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_24px_-14px_rgba(15,41,58,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300/80 hover:bg-[#f7fbfa] hover:shadow-[0_18px_38px_-16px_rgba(15,118,110,0.18)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-teal-100 bg-[#f0fdfa] text-[#0f766e] transition-colors group-hover:border-[#0f766e] group-hover:bg-[#0f766e] group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          {tag}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#0f766e]" />
                    </div>

                    <h3 className="mt-4 text-base font-bold tracking-tight text-[#0f293a] transition-colors group-hover:text-[#0f766e]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-slate-500">
                      {description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side: Overlapping Floating Login Card */}
          <div className="order-1 -mt-12 lg:order-2 lg:col-span-5 lg:-mt-44">
            <div className="mx-auto w-full max-w-[420px] rounded-xl border border-slate-200/90 bg-white/95 p-7 shadow-[0_24px_60px_-18px_rgba(15,41,58,0.14)] backdrop-blur-xl sm:p-9 lg:ml-auto lg:mr-0">
              <div className="mb-6">
                <h2 className="text-2xl font-bold tracking-tight text-[#0f293a]">
                  Admin Login
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Welcome back. Enter your credentials to continue.
                </p>
              </div>

              <LoginForm />
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <footer className="mt-14 text-center text-xs text-slate-500">
          © 2026 BRINE. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
