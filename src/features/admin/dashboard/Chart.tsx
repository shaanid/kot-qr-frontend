"use client";

import { useState } from "react";
import type { HourlyOrders } from "./data";

const LINE = "#0d9488"; // validated teal: chroma + contrast on white

type Metric = "orders" | "revenue";

const METRICS: Record<
  Metric,
  { label: string; format: (v: number) => string; axis: (v: number) => string }
> = {
  orders: {
    label: "Orders",
    format: (v) => `${v} orders`,
    axis: (v) => String(v),
  },
  revenue: {
    label: "Revenue",
    format: (v) => `₹${v.toLocaleString("en-IN")}`,
    axis: (v) => (v >= 1000 ? `₹${v / 1000}k` : `₹${v}`),
  },
};

/** Round the max up to a clean axis top with 4 even steps. */
function niceTop(max: number) {
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  return step * 4;
}

/** Smooth path with horizontal tangents: never overshoots the data. */
function smoothPath(pts: [number, number][]) {
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const mx = (px + x) / 2;
    return `${d} C${mx},${py} ${mx},${y} ${x},${y}`;
  }, "");
}

export function Chart({ data }: { data: HourlyOrders[] }) {
  const [metric, setMetric] = useState<Metric>("orders");
  const [active, setActive] = useState<number | null>(null);

  const m = METRICS[metric];
  const values = data.map((d) => d[metric]);
  const top = niceTop(Math.max(...values));
  const ticks = [0, 1, 2, 3, 4].map((i) => (top / 4) * i);
  const total = values.reduce((s, v) => s + v, 0);
  const avg = Math.round(total / values.length);
  const peakIdx = values.indexOf(Math.max(...values));
  const last = data.length - 1;

  // Plot space: x 0–1000, y 0–100, stretched to the box.
  const xPct = (i: number) => (i / last) * 100;
  const yPct = (v: number) => 100 - (v / top) * 100;
  const line = smoothPath(values.map((v, i) => [xPct(i) * 10, yPct(v)]));
  const area = `${line} L1000,100 L0,100 Z`;

  const focus = active ?? peakIdx;
  const align = (i: number) =>
    i === 0 ? "translateX(0)" : i === last ? "translateX(-100%)" : "translateX(-50%)";
  const show = (v: number) => (metric === "orders" ? String(v) : m.format(v));

  return (
    <div className="flex flex-1 flex-col">
      {/* Summary + metric switch */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <dl className="flex gap-8">
          {[
            ["Total", show(total)],
            ["Peak hour", data[peakIdx].hour],
            ["Hourly avg.", show(avg)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-slate-400">{label}</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-[#0f293a]">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div role="radiogroup" aria-label="Chart metric" className="inline-flex rounded-lg bg-slate-100 p-0.5">
          {(Object.keys(METRICS) as Metric[]).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={metric === key}
              onClick={() => setMetric(key)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                metric === key
                  ? "bg-white text-[#0f293a] ring-1 ring-slate-200"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {METRICS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Plot */}
      <div className="flex min-h-60 flex-1 pt-10">
        {/* Y axis */}
        <div className="relative w-11 shrink-0">
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute right-3 -translate-y-1/2 font-mono text-[10px] tabular-nums text-slate-400"
              style={{ top: `${yPct(t)}%` }}
            >
              {m.axis(t)}
            </span>
          ))}
        </div>

        <div className="relative flex-1" onMouseLeave={() => setActive(null)}>
          {/* Grid */}
          {ticks.map((t) => (
            <div
              key={t}
              className={`absolute inset-x-0 border-t ${
                t === 0 ? "border-slate-200" : "border-dashed border-slate-100"
              }`}
              style={{ top: `${yPct(t)}%` }}
            />
          ))}

          {/* Area + line */}
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden
          >
            <defs>
              <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={LINE} stopOpacity="0.22" />
                <stop offset="100%" stopColor={LINE} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={area} fill="url(#chart-fill)" />
            <path
              d={line}
              fill="none"
              stroke={LINE}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Crosshair */}
          <div
            className="pointer-events-none absolute inset-y-0 border-l border-slate-300 transition-[left,opacity] duration-150"
            style={{ left: `${xPct(focus)}%`, opacity: active === null ? 0 : 1 }}
          />

          {/* Focus dot */}
          <span
            className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white ring-4 ring-teal-600/15 transition-[left,top] duration-150"
            style={{ left: `${xPct(focus)}%`, top: `${yPct(values[focus])}%`, backgroundColor: LINE }}
          />

          {/* Tooltip — shows the peak when idle */}
          <div
            className="pointer-events-none absolute z-10 whitespace-nowrap rounded-lg bg-[#0f293a] px-3 py-2 text-white transition-[left,top] duration-150"
            style={{
              left: `${xPct(focus)}%`,
              top: `${yPct(values[focus])}%`,
              transform: `${align(focus)} translateY(calc(-100% - 12px))`,
            }}
          >
            <p className="font-mono text-[10px] text-white/55">
              {active === null ? `Peak · ${data[focus].hour}` : data[focus].hour}
            </p>
            <p className="text-xs font-semibold tabular-nums">{m.format(values[focus])}</p>
          </div>

          {/* Hover / keyboard targets, one per hour */}
          {data.map((d, i) => (
            <button
              key={d.hour}
              type="button"
              aria-label={`${d.hour}: ${d.orders} orders, ₹${d.revenue.toLocaleString("en-IN")}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="absolute inset-y-0 cursor-crosshair outline-none"
              style={{
                left: `${Math.max(0, xPct(i - 0.5))}%`,
                width: `${(i === 0 || i === last ? 0.5 : 1) * (100 / last)}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* X axis */}
      <div className="relative ml-11 mt-2 h-4">
        {data.map((d, i) =>
          (last - i) % 2 === 0 ? (
            <span
              key={d.hour}
              className={`absolute font-mono text-[10px] tabular-nums ${
                i === focus && active !== null ? "text-[#0f293a]" : "text-slate-400"
              }`}
              style={{ left: `${xPct(i)}%`, transform: align(i) }}
            >
              {d.hour}
            </span>
          ) : null,
        )}
      </div>

      {/* Table view for screen readers */}
      <table className="sr-only">
        <caption>Orders and revenue per hour today</caption>
        <thead>
          <tr>
            <th>Hour</th>
            <th>Orders</th>
            <th>Revenue</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.hour}>
              <td>{d.hour}</td>
              <td>{d.orders}</td>
              <td>₹{d.revenue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
