"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import watercolorDining from "../../../public/images/watercolor-dining.jpg";
import watercolorKitchen from "../../../public/images/watercolor-kitchen.jpg";
import {
  ArrowRightIcon,
  FlameIcon,
  LayoutGridIcon,
  UsersTableIcon,
} from "./Icons";
import { StepStage, type StepId } from "./StepMockups";


const STEPS: { id: StepId; title: string; caption: string; body: string }[] = [
  {
    id: "scan",
    title: "Scan",
    caption: "Guest",
    body: "Guests scan the stand on their table. The menu opens instantly, already tied to Table 07.",
  },
  {
    id: "order",
    title: "Order",
    caption: "Guest",
    body: "They pick dishes, add notes, and send the order straight from their phone. No app, no waiting.",
  },
  {
    id: "cook",
    title: "Cook",
    caption: "Kitchen",
    body: "A ticket lands on the kitchen display, split by station, with a live prep timer.",
  },
  {
    id: "serve",
    title: "Serve",
    caption: "Floor staff",
    body: "When the pass bumps it ready, floor staff get an alert and run the plates to the table.",
  },
];

const STEP_DURATION_MS = 5000;

const WORKSPACES = [
  {
    role: "Admin",
    tag: "01 / CONTROL",
    href: "/admin/login",
    description:
      "Design dynamic menus, generate table QR codes, manage staff roles, and monitor real-time shift revenue.",
    pills: ["Menu Studio", "QR Generator", "Analytics"],
    badgeTone: "bg-[#0f766e]/10 text-[#0f766e] border-teal-200",
    Icon: LayoutGridIcon,
  },
  {
    role: "Kitchen",
    tag: "02 / DISPLAY",
    href: "/kitchen/login",
    description:
      "Stream incoming QR orders into station-routed KDS tickets with live prep timers and one-tap bump alerts.",
    pills: ["Station Routing", "Prep Timers", "86'd Sync"],
    badgeTone: "bg-[#1e3a5f]/10 text-[#1e3a5f] border-slate-200",
    Icon: FlameIcon,
  },
  {
    role: "Staff",
    tag: "03 / FLOOR",
    href: "/staff/login",
    description:
      "Track live table occupancy, respond to guest QR requests, edit active checks, and turn tables faster.",
    pills: ["Floor Matrix", "Table Sessions", "Ready Alerts"],
    badgeTone: "bg-teal-600/10 text-teal-800 border-teal-200",
    Icon: UsersTableIcon,
  },
];

export function QookLandingSections() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [soldOut, setSoldOut] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % STEPS.length),
      STEP_DURATION_MS,
    );
    return () => clearTimeout(timer);
  }, [active, autoPlay]);

  function pickStep(index: number) {
    setAutoPlay(false);
    setActive(index);
  }

  return (
    <>
      {/* How It Works — auto-playing 4-step journey */}
      <section
        id="live-flow"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24 pt-8 sm:px-10 lg:px-12"
      >
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
            How it works
          </span>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0f293a] sm:text-4xl">
            From table scan to served plate, in four calm steps.
          </h2>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Step list with connected vertical timeline rail */}
          <ol className="relative space-y-2 lg:col-span-5">
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-7 left-[33px] top-7 w-px bg-gradient-to-b from-teal-200/80 via-slate-200/80 to-slate-200/40"
            />
            {STEPS.map((step, i) => {
              const isActive = i === active;
              return (
                <li key={step.id} className="relative">
                  <button
                    type="button"
                    onClick={() => pickStep(i)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group relative w-full rounded-2xl border px-5 py-3.5 text-left transition-all duration-300 ${
                      isActive
                        ? "paper-card border-teal-200/70 py-4.5 shadow-[0_18px_40px_-18px_rgba(15,118,110,0.16)]"
                        : "border-transparent hover:bg-white/60"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold transition-all duration-300 ${
                          isActive
                            ? "bg-[#0f766e] text-white ring-4 ring-[#f0fdfa] shadow-[0_4px_12px_-2px_rgba(15,118,110,0.45)]"
                            : "border border-slate-200 bg-[#f7faf9] text-slate-400 group-hover:border-teal-200 group-hover:bg-white group-hover:text-[#0f766e]"
                        }`}
                      >
                        0{i + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3
                            className={`text-[17px] font-semibold tracking-tight transition ${
                              isActive
                                ? "text-[#0f293a]"
                                : "text-slate-600 group-hover:text-[#0f293a]"
                            }`}
                          >
                            {step.title}
                          </h3>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                              isActive
                                ? "font-semibold text-[#0f766e]"
                                : "font-medium text-slate-400 group-hover:text-slate-500"
                            }`}
                          >
                            {step.caption}
                          </span>
                        </div>

                        <div
                          className={`grid transition-all duration-300 ${
                            isActive
                              ? "mt-1.5 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="text-sm leading-6 text-slate-600">
                              {step.body}
                            </p>
                            {isActive && (
                              <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-teal-100/70">
                                <span
                                  key={`${active}-${autoPlay}`}
                                  className={`block h-full rounded-full bg-[#0f766e] ${
                                    autoPlay ? "animate-step-progress" : "w-full"
                                  }`}
                                  style={{ animationDuration: `${STEP_DURATION_MS}ms` }}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Watercolor stage — borderless, aligned right to match hero artwork */}
          <div className="lg:col-span-7 lg:ml-auto lg:w-full lg:max-w-[600px] lg:translate-x-8 xl:translate-x-12">
            <StepStage step={STEPS[active].id} />
          </div>
        </div>
      </section>

      {/* Editorial Watercolor Showcase 1: Guest Dining Experience */}
      <section
        id="story"
        className="border-y border-slate-200/70 bg-white/60 py-20 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:radial-gradient(closest-side_at_56%_52%,#000_58%,transparent_98%)]">
                <Image
                  src={watercolorDining}
                  alt="Coastal teal and navy watercolor illustration of a modern bistro table with QR stand and dishware"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover mix-blend-multiply brightness-[1.04] contrast-[1.03]"
                  priority={false}
                />
              </div>
              <div className="paper-glass mt-2 inline-flex items-center gap-3 rounded-full px-4 py-2 lg:absolute lg:bottom-2 lg:left-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0f766e]">
                  Table 07 · QR Active
                </span>
                <span className="h-3 w-px bg-teal-200" />
                <span className="text-xs font-medium text-slate-600">
                  0.8s load · 0 app installs
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
                01 · Guest Experience
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0f293a] sm:text-4xl">
                Zero-app QR menus that feel as calm as your dining room.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Guests scan the table stand and browse a calm, mobile-native
                menu already bound to their table session—complete with
                modifiers, dietary tags, and live order tracking.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  "Table-Bound QR Tokens",
                  "Group Ordering",
                  "Live Order Status",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-teal-100 bg-white px-3.5 py-1.5 text-xs font-medium text-[#1e3a5f]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Watercolor Showcase 2: Kitchen & 86'd Sync */}
      <section className="border-b border-slate-200/70 bg-[#f7faf9] py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6 lg:pr-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
                02 · Kitchen Rhythm
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0f293a] sm:text-4xl">
                Station-routed tickets, calmer dinner rushes.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Split grill, wok, and bar orders automatically. Running low on
                a special? Mark it 86&apos;d once and every table QR updates
                immediately.
              </p>

              {/* Interactive 86'd Toggle */}
              <div className="paper-card mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
                <div>
                  <p
                    className={`text-sm font-semibold transition ${
                      soldOut ? "text-slate-400 line-through" : "text-[#0f293a]"
                    }`}
                  >
                    Saffron Sea Bass Special
                  </p>
                  <p className="font-mono text-xs text-slate-500">
                    $28.00 · Hot Line Station
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSoldOut((v) => !v)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition ${
                    soldOut
                      ? "bg-rose-100 text-rose-700"
                      : "bg-[#f0fdfa] text-[#0f766e] ring-1 ring-teal-200"
                  }`}
                >
                  {soldOut ? "86'd (Hidden on QR)" : "In Stock (Live)"}
                </button>
              </div>
            </div>

            <div className="relative order-1 lg:order-2 lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:radial-gradient(closest-side_at_50%_50%,#000_58%,transparent_98%)]">
                <Image
                  src={watercolorKitchen}
                  alt="Coastal teal and deep navy culinary abstract watercolor illustration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover mix-blend-multiply brightness-[1.04] contrast-[1.03]"
                />
              </div>
              <div className="paper-glass mt-2 inline-flex items-center gap-3 rounded-full px-4 py-2 lg:absolute lg:bottom-2 lg:right-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0f766e]">
                  KDS · Live Prep
                </span>
                <span className="h-3 w-px bg-teal-200" />
                <span className="text-xs font-medium text-slate-600">
                  Avg Ticket Time: 04:20
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Workspace Portals */}
      <section
        id="workspaces"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-teal-200 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0f766e]">
            Workspace Portals
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0f293a] sm:text-4xl">
            Step into your shift.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Three focused interfaces built for Admin, Kitchen, and Floor Staff.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {WORKSPACES.map((ws) => {
            const Icon = ws.Icon;
            return (
              <Link
                key={ws.role}
                href={ws.href}
                prefetch={false}
                className="paper-card group flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-200 hover:shadow-[0_28px_60px_-18px_rgba(15,118,110,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${ws.badgeTone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-medium text-slate-400">
                      {ws.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#0f293a]">
                    {ws.role} Portal
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    {ws.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {ws.pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-lg border border-slate-200/80 bg-[#f7faf9] px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-slate-200/70 pt-5 text-sm font-semibold text-[#1e3a5f]">
                  <span>Enter {ws.role}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0fdfa] text-[#0f766e] transition group-hover:bg-[#0f766e] group-hover:text-white">
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="mx-auto max-w-7xl px-6 pb-12 sm:px-10 lg:px-12">
        <div className="paper-card flex flex-col items-start justify-between gap-4 rounded-2xl px-6 py-5 text-xs text-slate-600 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold tracking-tight text-[#0f766e]">
              QOOK
            </span>
            <span>QR Ordering &amp; Kitchen Operations Platform</span>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <Link
              href="/admin/login"
              prefetch={false}
              className="hover:text-[#0f766e]"
            >
              Admin
            </Link>
            <Link
              href="/kitchen/login"
              prefetch={false}
              className="hover:text-[#0f766e]"
            >
              Kitchen
            </Link>
            <Link
              href="/staff/login"
              prefetch={false}
              className="hover:text-[#0f766e]"
            >
              Staff
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
