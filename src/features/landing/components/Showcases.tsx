"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import diningArt from "../../../../public/images/dining.jpg";
import kitchenArt from "../../../../public/images/kitchen.jpg";

export function Showcases() {
  const [soldOut, setSoldOut] = useState(false);

  return (
    <>
      {/* Editorial Watercolor Showcase 1: Guest Dining Experience */}
      <section
        id="story"
        className="scroll-mt-24 border-y border-slate-200/70 bg-white/60 py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal
              variant="scale"
              className="relative lg:col-span-6 lg:-translate-x-6 xl:-translate-x-8"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:radial-gradient(closest-side_at_54%_52%,#000_58%,transparent_98%)]">
                <Image
                  src={diningArt}
                  alt="Coastal teal and navy watercolor illustration of a modern bistro table with QR stand and dishware"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="origin-right scale-[1.14] object-cover object-[75%_50%] mix-blend-multiply brightness-[1.04] contrast-[1.03]"
                  priority={false}
                />
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6 lg:pl-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
                01 · Guest Experience
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0f293a] sm:text-4xl">
                Instant table-side ordering, tailored to your dining room.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Guests scan once at the table to browse a responsive,
                session-bound menu—complete with custom modifiers, dietary
                indicators, and real-time order updates.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  "Table-Bound QR Tokens",
                  "Group Ordering",
                  "Live Order Status",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-teal-100 bg-white px-3.5 py-1.5 text-xs font-medium text-[#1e3a5f] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Watercolor Showcase 2: Kitchen & 86'd Sync */}
      <section className="border-b border-slate-200/70 bg-[#f7faf9] py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="order-2 lg:order-1 lg:col-span-6 lg:pr-6">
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
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-all duration-200 active:scale-95 ${
                    soldOut
                      ? "bg-rose-100 text-rose-700"
                      : "bg-[#f0fdfa] text-[#0f766e] ring-1 ring-teal-200 hover:bg-teal-50"
                  }`}
                >
                  {soldOut ? "86'd (Hidden on QR)" : "In Stock (Live)"}
                </button>
              </div>
            </Reveal>

            <Reveal
              variant="scale"
              delay={120}
              className="relative order-1 lg:order-2 lg:col-span-6 lg:translate-x-6 xl:translate-x-8"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:radial-gradient(closest-side_at_50%_50%,#000_58%,transparent_98%)]">
                <Image
                  src={kitchenArt}
                  alt="Coastal teal and deep navy culinary abstract watercolor illustration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover mix-blend-multiply brightness-[1.04] contrast-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
