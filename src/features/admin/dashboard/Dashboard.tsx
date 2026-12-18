import type { ComponentType, CSSProperties, ReactNode } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChefHat,
  CircleDot,
  Clock3,
  IndianRupee,
  ReceiptText,
  ShoppingBag,
  Sparkles,
  Timer,
} from "lucide-react";
import { Chart } from "./Chart";
import { Today } from "./Today";
import {
  HOURLY_ORDERS,
  KPIS,
  PIPELINE,
  RECENT_ORDERS,
  TABLES,
  TOP_ITEMS,
  type Kpi,
  type OrderStatus,
  type TableState,
} from "./data";

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;

const ORDER_STATUS: Record<
  OrderStatus,
  { label: string; icon: Icon; chip: string; tile: string }
> = {
  new: {
    label: "New",
    icon: Sparkles,
    chip: "bg-sky-50 text-sky-700 ring-sky-200/70",
    tile: "bg-sky-50 text-sky-600 ring-sky-100",
  },
  preparing: {
    label: "Preparing",
    icon: ChefHat,
    chip: "bg-amber-50 text-amber-700 ring-amber-200/70",
    tile: "bg-amber-50 text-amber-600 ring-amber-100",
  },
  ready: {
    label: "Ready",
    icon: CheckCircle2,
    chip: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
    tile: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  },
  served: {
    label: "Served",
    icon: CircleDot,
    chip: "bg-slate-100 text-slate-600 ring-slate-200/70",
    tile: "bg-slate-50 text-slate-500 ring-slate-200/70",
  },
};

const TABLE_STATE: Record<TableState, { label: string; tile: string; dot: string }> = {
  free: {
    label: "Free",
    tile: "border-slate-200/80 bg-white text-slate-400",
    dot: "bg-slate-300",
  },
  occupied: {
    label: "Occupied",
    tile: "border-teal-200 bg-teal-50/70 text-teal-800",
    dot: "bg-teal-500",
  },
  attention: {
    label: "Needs attention",
    tile: "border-amber-300 bg-amber-50 text-amber-800",
    dot: "bg-amber-500",
  },
};

const KPI_ICON: Record<Kpi["icon"], Icon> = {
  revenue: IndianRupee,
  orders: ShoppingBag,
  ticket: ReceiptText,
  prep: Timer,
};

/* ------------------------------------------------------------------ */

function fadeUp(i: number): CSSProperties {
  return { animationDelay: `${i * 70}ms` };
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
      <span className="h-1 w-1 rounded-full bg-teal-400/80" />
      {children}
    </p>
  );
}

function Card({
  title,
  eyebrow,
  action,
  children,
  className = "",
  style,
}: {
  title: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section
      style={style}
      className={`animate-fade-up rounded-xl border border-slate-200/70 bg-white p-5 sm:p-6 ${className}`}
    >
      <header className="mb-5 flex items-start justify-between gap-4">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="mt-1 text-[15px] font-semibold tracking-tight text-[#0f293a]">
            {title}
          </h2>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-500 transition hover:bg-slate-50 hover:text-[#0f766e]"
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
    </Link>
  );
}

function Delta({ kpi }: { kpi: Pick<Kpi, "delta" | "lowerIsBetter"> }) {
  const up = kpi.delta >= 0;
  const good = kpi.lowerIsBetter ? !up : up;
  const Arrow = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
        good ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
      }`}
    >
      <Arrow className="h-3 w-3" strokeWidth={2.5} />
      {Math.abs(kpi.delta)}%
    </span>
  );
}

/** Seven-day mini bar trend. Decorative: the value and comparison are in text beside it. */
function MiniBars({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const min = Math.min(...values) * 0.8;
  return (
    <div aria-hidden className="flex h-9 items-end gap-[2px]">
      {values.map((v, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-t-[2px] ${
            i === values.length - 1 ? "bg-[#0d9488]" : "bg-teal-100"
          }`}
          style={{ height: `${((v - min) / (max - min)) * 100}%` }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Dashboard() {

  const occupied = TABLES.filter((t) => t.state !== "free").length;
  const attention = TABLES.filter((t) => t.state === "attention").length;
  const occupancy = Math.round((occupied / TABLES.length) * 100);

  const maxSold = Math.max(...TOP_ITEMS.map((i) => i.sold));
  const inKitchen = PIPELINE.filter((p) => p.status !== "served").reduce(
    (s, p) => s + p.count,
    0,
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 animate-fade-up">
        <div>
          <Eyebrow>Overview</Eyebrow>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0f293a] sm:text-[28px]">
            Dashboard
          </h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <Today />
          </p>
        </div>
      </div>

      {/* KPI strip */}
      <section
        style={fadeUp(1)}
        aria-label="Today at a glance"
        className="animate-fade-up overflow-hidden rounded-xl border border-slate-200/70 bg-white"
      >
        <dl className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {KPIS.map((kpi, i) => {
            const Icon = KPI_ICON[kpi.icon];
            return (
              <div
                key={kpi.label}
                className={`group relative p-5 transition hover:bg-slate-50/60 sm:p-6 ${
                  i % 2 === 1 ? "sm:border-l sm:border-slate-100 lg:border-l-0" : ""
                } ${i > 1 ? "sm:border-t sm:border-slate-100 lg:border-t-0" : ""}`}
              >
                {i === 0 && (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 bg-[#0f766e]"
                  />
                )}
                <dt className="flex items-center gap-2 text-sm font-medium text-slate-500">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-50 text-[#0f766e] ring-1 ring-inset ring-teal-100">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {kpi.label}
                </dt>
                <dd className="mt-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[28px] font-semibold leading-none tracking-tight tabular-nums text-[#0f293a]">
                      {kpi.value}
                    </p>
                    <p className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-400">
                      <Delta kpi={kpi} />
                      <span className="tabular-nums">vs {kpi.previous}</span>
                    </p>
                  </div>
                  <MiniBars values={kpi.trend} />
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      {/* Kitchen pipeline */}
      <section
        style={fadeUp(5)}
        className="animate-fade-up rounded-xl border border-slate-200/70 bg-white p-2"
        aria-label="Kitchen pipeline"
      >
        <ol className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {PIPELINE.map((stage, i) => {
            const s = ORDER_STATUS[stage.status];
            const Icon = s.icon;
            return (
              <li
                key={stage.status}
                className="relative flex items-center gap-3 rounded-lg px-4 py-3 transition hover:bg-slate-50"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ring-1 ${s.tile}`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">{s.label}</p>
                  <p className="flex items-baseline gap-2">
                    <span className="text-xl font-semibold tabular-nums text-[#0f293a]">
                      {stage.count}
                    </span>
                    <span className="truncate text-[11px] text-slate-400">
                      {stage.note}
                    </span>
                  </p>
                </div>
                {i < PIPELINE.length - 1 && (
                  <ArrowRight
                    aria-hidden
                    className="absolute -right-2.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-slate-300 md:block"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Chart + live orders */}
      <div className="grid gap-4 xl:grid-cols-12">
        <Card
          title="Sales by hour"
          eyebrow="Today · 11:00 – 22:00"
          className="flex flex-col xl:col-span-8"
          style={fadeUp(6)}
        >
          <Chart data={HOURLY_ORDERS} />
        </Card>

        <Card
          title="Live orders"
          eyebrow={`${inKitchen} in kitchen`}
          className="xl:col-span-4"
          style={fadeUp(7)}
          action={<CardLink href="/admin/dashboard">All</CardLink>}
        >
          <ul className="-mx-2 space-y-1">
            {RECENT_ORDERS.map((o) => {
              const s = ORDER_STATUS[o.status];
              const Icon = s.icon;
              return (
                <li
                  key={o.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition hover:bg-slate-50"
                >
                  <span className="flex h-10 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50/60">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      Table
                    </span>
                    <span className="text-xs font-semibold text-[#0f293a]">
                      {o.table.replace("T-", "")}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#0f293a]">
                      {o.id}
                      <span className="ml-2 font-normal tabular-nums text-slate-500">
                        {o.total}
                      </span>
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock3 className="h-3 w-3" />
                      {o.placedAgo} · {o.items} items
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium ring-1 ring-inset ${s.chip}`}
                  >
                    <Icon className="h-3 w-3" />
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      {/* Floor + top items */}
      <div className="grid gap-4 xl:grid-cols-12">
        <Card
          title="Floor"
          eyebrow={`${occupied} of ${TABLES.length} tables seated`}
          className="xl:col-span-7"
          style={fadeUp(8)}
          action={
            attention > 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-800 ring-1 ring-inset ring-amber-200">
                <AlertCircle className="h-3.5 w-3.5" />
                {attention} need attention
              </span>
            ) : null
          }
        >
          {/* Occupancy meter */}
          <div className="mb-5">
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-2xl font-semibold tabular-nums text-[#0f293a]">
                {occupancy}%
                <span className="ml-1.5 text-xs font-normal text-slate-400">occupancy</span>
              </span>
              <span className="flex items-center gap-4 text-[11px] text-slate-500">
                {(Object.keys(TABLE_STATE) as TableState[]).map((k) => (
                  <span key={k} className="inline-flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${TABLE_STATE[k].dot}`} />
                    {TABLE_STATE[k].label}
                  </span>
                ))}
              </span>
            </div>
            <div className="flex h-2 gap-[2px] overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-teal-500"
                style={{ width: `${((occupied - attention) / TABLES.length) * 100}%` }}
              />
              <div
                className="h-full bg-amber-500"
                style={{ width: `${(attention / TABLES.length) * 100}%` }}
              />
            </div>
          </div>

          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
            {TABLES.map((t) => {
              const st = TABLE_STATE[t.state];
              return (
                <li
                  key={t.number}
                  title={`${t.number} · ${st.label}${t.since ? ` · ${t.since}` : ""}`}
                  className={`relative flex aspect-square flex-col items-center justify-center rounded-lg border text-center transition ${st.tile}`}
                >
                  {t.state === "attention" && (
                    <AlertCircle
                      aria-label="Needs attention"
                      className="absolute right-1 top-1 h-3 w-3 text-amber-600"
                    />
                  )}
                  <span className="text-sm font-semibold">{t.number.replace("T-", "")}</span>
                  <span className="text-[10px] tabular-nums opacity-70">
                    {t.since ?? "free"}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card
          title="Top selling today"
          eyebrow="By quantity"
          className="xl:col-span-5"
          style={fadeUp(9)}
          action={<CardLink href="/admin/dashboard">Menu</CardLink>}
        >
          <ol className="space-y-4">
            {TOP_ITEMS.map((item, i) => (
              <li key={item.name} className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                    i === 0
                      ? "bg-[#0f766e] text-white"
                      : "border border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-medium text-[#0f293a]">
                      {item.name}
                      <span className="ml-2 text-[11px] font-normal text-slate-400">
                        {item.category}
                      </span>
                    </p>
                    <p className="shrink-0 text-sm font-semibold tabular-nums text-[#0f293a]">
                      {item.revenue}
                    </p>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#0d9488]"
                        style={{ width: `${(item.sold / maxSold) * 100}%` }}
                      />
                    </div>
                    <span className="w-12 text-right text-[11px] tabular-nums text-slate-500">
                      {item.sold} sold
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  );
}
