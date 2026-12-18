"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Bike,
  CakeSlice,
  Carrot,
  ChefHat,
  Cherry,
  Citrus,
  Coffee,
  ConciergeBell,
  Cookie,
  CookingPot,
  CupSoda,
  Drumstick,
  Croissant,
  Fish,
  type LucideIcon,
  Pizza,
  QrCode,
  Receipt,
  Salad,
  Sandwich,
  Smartphone,
  Soup,
  Sparkles,
  Utensils,
  Wine,
} from "lucide-react";
import { BrineLogo } from "@/components/ui/Logo";

const SLIDES = [
  {
    title: "Orders from the table",
    text: "Guests scan the QR on their table, browse the menu and order without waiting for a server.",
  },
  {
    title: "Straight to the kitchen",
    text: "Every order lands on the kitchen display the moment it is placed. No paper tickets.",
  },
  {
    title: "Service at a glance",
    text: "Follow tables, orders and sales as they happen, all from one admin portal.",
  },
];

const BG = "#134e4a";
const INK = "#0c3835";

/** Tubes that join the pieces; each one leaving an edge re-enters on the opposite edge. */
const TUBES = [
  "M0 50H30", "M90 50H190", "M250 50H320",
  "M60 0V20", "M60 80V200", "M60 260V320",
  "M220 0V22", "M220 66V145", "M220 195V320",
  "M166 170H195", "M245 170H320", "M0 170H24",
  "M85 230H118Q140 230 140 212V196",
];

/** Icons inside a frame: [icon, x, y, size]. */
const FRAMED: [LucideIcon, number, number, number][] = [
  [ChefHat, 44, 34, 32],
  [CookingPot, 126, 156, 28],
  [QrCode, 205, 155, 30],
  [Receipt, 45, 215, 30],
  [Bike, 137, 277, 26],
];

/** Loose icons: [icon, x, y, size, rotation]. */
const LOOSE: [LucideIcon, number, number, number, number][] = [
  [Coffee, 112, 84, 30, -8],
  [Salad, 162, 96, 28, 6],
  [Bell, 268, 92, 28, 10],
  [Croissant, 2, 96, 28, -12],
  [Pizza, 258, 222, 34, 12],
  [Smartphone, 98, 246, 26, -10],
  [Fish, 252, 270, 26, -6],
  [Sandwich, 2, 286, 28, 6],
  [Utensils, 128, 4, 24, -14],
  [Sparkles, 262, 2, 16, 0],
  [ConciergeBell, 272, 126, 26, 8],
  [Soup, 2, 206, 26, -6],
  [Wine, 92, 124, 22, 12],
  [CakeSlice, 168, 200, 24, -8],
  [CupSoda, 92, 297, 20, 10],
  [Cookie, 232, 106, 20, -10],
  [Citrus, 192, 120, 18, 8],
  [Drumstick, 258, 182, 22, 12],
  [Cherry, 176, 234, 20, -6],
  [Carrot, 6, 248, 20, 14],
];

const BUBBLES: [number, number, number][] = [
  [104, 200, 4], [112, 186, 2.5], [286, 22, 5], [302, 36, 2.5],
  [26, 130, 2.5], [200, 82, 2.5], [208, 92, 1.5], [198, 258, 2.5], [304, 206, 3], [112, 30, 2.5],
];

function Pattern() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" style={{ color: INK }}>
      <defs>
        <pattern id="brine-art" width={320} height={320} patternUnits="userSpaceOnUse" patternTransform="scale(0.8)">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {TUBES.map((d) => (
              <g key={d}>
                <path d={d} stroke={INK} strokeWidth={9} />
                <path d={d} stroke={BG} strokeWidth={4.5} />
              </g>
            ))}
            <path d="M60 290H128M172 290H214" stroke={INK} strokeWidth={2} />
          </g>

          <g fill={BG} stroke={INK} strokeWidth={2}>
            {/* coil on the top tube */}
            {[118, 136, 154, 172].map((x) => (
              <ellipse key={x} cx={x} cy={50} rx={8} ry={15} />
            ))}
            {/* frames */}
            <circle cx={60} cy={50} r={30} />
            <rect x={190} y={22} width={60} height={44} rx={8} />
            <circle cx={140} cy={170} r={26} />
            <rect x={195} y={145} width={50} height={50} rx={10} />
            <rect x={35} y={200} width={50} height={60} rx={8} />
            <circle cx={150} cy={290} r={22} />
            <circle cx={30} cy={170} r={6} />
            <circle cx={60} cy={290} r={4} fill={INK} />
            <circle cx={220} cy={290} r={5} fill={INK} />
          </g>

          {/* dashed ring round the chef, and a squiggle */}
          <circle cx={60} cy={50} r={38} fill="none" stroke={INK} strokeWidth={2.25} strokeDasharray="3 6" />
          <path
            d="M262 310q5 -6 10 0t10 0t10 0t10 0"
            fill="none"
            stroke={INK}
            strokeWidth={2.25}
            strokeLinecap="round"
          />

          {/* kitchen display: a screen with ticket lines */}
          <path
            d="M200 34h18M200 44h30M200 54h22M236 32v24"
            fill="none"
            stroke={INK}
            strokeWidth={2}
            strokeLinecap="round"
          />

          {FRAMED.map(([Icon, x, y, size], i) => (
            <Icon key={`f${i}`} x={x} y={y} width={size} height={size} strokeWidth={2.25} />
          ))}
          {LOOSE.map(([Icon, x, y, size, rotate], i) => (
            <g key={`l${i}`} transform={`rotate(${rotate} ${x + size / 2} ${y + size / 2})`}>
              <Icon x={x} y={y} width={size} height={size} strokeWidth={2.25} />
            </g>
          ))}
          {BUBBLES.map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={2.25} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#brine-art)" />
    </svg>
  );
}

export function Panel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setActive((a) => (a + 1) % SLIDES.length), 5000);
    return () => clearTimeout(id);
  }, [active]);

  const slide = SLIDES[active];

  return (
    <aside className="hidden lg:block">
      <div className="relative flex h-full flex-col overflow-hidden bg-[#134e4a] px-10 py-12 text-white xl:px-12">
        <Pattern />

        <Link
          href="/"
          className="relative w-fit brightness-0 invert transition-opacity hover:opacity-85"
        >
          <BrineLogo size="sm" />
        </Link>

        <div className="relative mt-auto">
          <div key={active} className="animate-fade-up" aria-live="polite">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight">
              {slide.title}
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">{slide.text}</p>
          </div>

          <div className="mt-7 flex gap-2" role="tablist" aria-label="Highlights">
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={s.title}
                onClick={() => setActive(i)}
                className="group py-2"
              >
                <span
                  className={`block h-[3px] w-8 rounded-full transition-colors ${
                    i === active ? "bg-white" : "bg-white/25 group-hover:bg-white/50"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-6 text-xs font-medium text-white/70">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span className="text-white/45">© BRINE</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
