import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { WORKSPACES } from "../data";

export function Workspaces() {
  return (
    <section
      id="workspaces"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12"
    >
      <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
            Workspace Portals
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0f293a] sm:text-4xl">
            Step into your shift.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-slate-600">
          Three purpose-built interfaces for management, the kitchen pass, and
          floor service.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {WORKSPACES.map((ws, idx) => {
          const Icon = ws.Icon;
          const [num, label] = ws.tag.split(" / ");

          return (
            <Reveal key={ws.role} delay={idx * 110} className="flex">
              <Link
                href={ws.href}
                prefetch={false}
                className="paper-card group relative flex w-full flex-col justify-between overflow-hidden rounded-[2rem] p-8 ring-1 ring-slate-900/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-200/90 hover:shadow-[0_28px_64px_-20px_rgba(15,118,110,0.18)]"
              >
                {/* Faded watercolor graphic backdrop — kept in upper-right */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-2 h-52 w-64 opacity-[0.20] transition-all duration-500 group-hover:scale-105 group-hover:opacity-[0.34] [mask-image:radial-gradient(ellipse_85%_85%_at_75%_25%,#000_18%,transparent_90%)]"
                >
                  <Image
                    src={ws.image}
                    alt=""
                    fill
                    sizes="260px"
                    className="object-cover mix-blend-multiply brightness-[1.04] contrast-[1.04]"
                  />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-teal-100/90 bg-white/95 text-[#0f766e] shadow-xs transition-colors duration-300 group-hover:border-[#0f766e] group-hover:bg-[#0f766e] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-semibold text-[#0f766e]">
                        {num}
                      </span>
                      <span className="font-mono text-[10px] text-slate-300">
                        ·
                      </span>
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                        {label}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-8 text-2xl font-bold tracking-tight text-[#0f293a]">
                    {ws.role} Portal
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {ws.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 space-y-5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] font-medium text-slate-500">
                    {ws.pills.map((pill, pillIdx) => (
                      <span
                        key={pill}
                        className="inline-flex items-center gap-2.5"
                      >
                        {pillIdx > 0 && (
                          <span className="h-1 w-1 rounded-full bg-teal-400/80" />
                        )}
                        <span>{pill}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200/70 pt-4">
                    <span className="text-sm font-semibold text-[#0f293a] transition-colors group-hover:text-[#0f766e]">
                      Enter {ws.role} Portal
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white text-[#0f293a] transition-all duration-300 group-hover:border-[#0f766e] group-hover:bg-[#0f766e] group-hover:text-white">
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
