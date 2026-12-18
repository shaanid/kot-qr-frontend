/**
 * Sample data for the dashboard until the admin stats API is wired up.
 * Shapes mirror the backend tables (orders, restaurant_tables, menu_items).
 */

export type OrderStatus = "new" | "preparing" | "ready" | "served";

export interface Kpi {
  label: string;
  value: string;
  /** Same metric yesterday, shown as context. */
  previous: string;
  delta: number; // % vs yesterday
  /** true when a lower number is better (e.g. prep time). */
  lowerIsBetter?: boolean;
  icon: "revenue" | "orders" | "ticket" | "prep";
  /** Last 7 days, oldest first; the last value is today. */
  trend: number[];
}

export const KPIS: Kpi[] = [
  {
    label: "Revenue",
    value: "₹48,250",
    previous: "₹42,930",
    delta: 12.4,
    icon: "revenue",
    trend: [38200, 41500, 36900, 44100, 47800, 42930, 48250],
  },
  {
    label: "Orders",
    value: "158",
    previous: "146",
    delta: 8.1,
    icon: "orders",
    trend: [121, 133, 118, 140, 152, 146, 158],
  },
  {
    label: "Avg. order value",
    value: "₹305",
    previous: "₹294",
    delta: 3.9,
    icon: "ticket",
    trend: [316, 312, 313, 315, 314, 294, 305],
  },
  {
    label: "Avg. prep time",
    value: "13m 40s",
    previous: "14m 37s",
    delta: -6.5,
    lowerIsBetter: true,
    icon: "prep",
    trend: [16.2, 15.8, 15.1, 15.4, 14.9, 14.6, 13.7],
  },
];

export interface HourlyOrders {
  hour: string;
  orders: number;
  revenue: number;
}

export const HOURLY_ORDERS: HourlyOrders[] = [
  { hour: "11:00", orders: 6, revenue: 1680 },
  { hour: "12:00", orders: 14, revenue: 4120 },
  { hour: "13:00", orders: 22, revenue: 6950 },
  { hour: "14:00", orders: 17, revenue: 5210 },
  { hour: "15:00", orders: 8, revenue: 2180 },
  { hour: "16:00", orders: 5, revenue: 1320 },
  { hour: "17:00", orders: 7, revenue: 1960 },
  { hour: "18:00", orders: 11, revenue: 3340 },
  { hour: "19:00", orders: 19, revenue: 6020 },
  { hour: "20:00", orders: 24, revenue: 7880 },
  { hour: "21:00", orders: 16, revenue: 4950 },
  { hour: "22:00", orders: 9, revenue: 2640 },
];

/** Live kitchen pipeline — current count per stage. */
export const PIPELINE: { status: OrderStatus; count: number; note: string }[] = [
  { status: "new", count: 3, note: "Oldest 2m" },
  { status: "preparing", count: 5, note: "Oldest 9m" },
  { status: "ready", count: 2, note: "Waiting 1m" },
  { status: "served", count: 148, note: "Today" },
];

export interface RecentOrder {
  id: string;
  table: string;
  items: number;
  total: string;
  status: OrderStatus;
  placedAgo: string;
}

export const RECENT_ORDERS: RecentOrder[] = [
  { id: "#1042", table: "T-07", items: 4, total: "₹1,240", status: "new", placedAgo: "1m ago" },
  { id: "#1041", table: "T-12", items: 2, total: "₹560", status: "preparing", placedAgo: "4m ago" },
  { id: "#1040", table: "T-03", items: 6, total: "₹2,180", status: "preparing", placedAgo: "7m ago" },
  { id: "#1039", table: "T-18", items: 3, total: "₹890", status: "ready", placedAgo: "11m ago" },
  { id: "#1038", table: "T-01", items: 5, total: "₹1,615", status: "served", placedAgo: "18m ago" },
];

export type TableState = "free" | "occupied" | "attention";

export const TABLES: { number: string; state: TableState; since?: string }[] =
  Array.from({ length: 24 }, (_, i) => {
    const n = i + 1;
    const state: TableState = [7, 12, 18].includes(n)
      ? "attention"
      : [1, 2, 3, 5, 9, 10, 14, 15, 16, 20, 22].includes(n)
        ? "occupied"
        : "free";
    return {
      number: `T-${String(n).padStart(2, "0")}`,
      state,
      since: state === "free" ? undefined : `${(n * 7) % 50 + 5}m`,
    };
  });

export const TOP_ITEMS = [
  { name: "Butter Chicken", category: "Mains", sold: 42, revenue: "₹14,700" },
  { name: "Garlic Naan", category: "Breads", sold: 88, revenue: "₹5,280" },
  { name: "Paneer Tikka", category: "Starters", sold: 31, revenue: "₹8,060" },
  { name: "Mango Lassi", category: "Drinks", sold: 37, revenue: "₹4,440" },
  { name: "Veg Biryani", category: "Mains", sold: 26, revenue: "₹6,240" },
];
