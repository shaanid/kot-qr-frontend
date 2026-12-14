"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { STEP_DURATION_MS, STEPS } from "../data";
import { StepPreview } from "./StepPreview";

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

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
    <section
      id="live-flow"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24 pt-8 sm:px-10 lg:px-12"
    >
      <Reveal className="max-w-2xl">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
          How it works
        </span>
        <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0f293a] sm:text-4xl">
          From table scan to served plate, in four calm steps.
        </h2>
      </Reveal>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Step list with connected vertical timeline rail */}
        <Reveal delay={100} className="lg:col-span-5">
          <ol className="relative space-y-2">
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
                                  style={{
                                    animationDuration: `${STEP_DURATION_MS}ms`,
                                  }}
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
        </Reveal>

        {/* Watercolor stage — borderless, aligned right to match hero artwork */}
        <Reveal
          variant="scale"
          delay={180}
          className="lg:col-span-7 lg:ml-auto lg:w-full lg:max-w-[600px] lg:translate-x-8 xl:translate-x-12"
        >
          <StepPreview step={STEPS[active].id} />
        </Reveal>
      </div>
    </section>
  );
}
