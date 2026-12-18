import { LayoutDashboard, Users, type LucideIcon } from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  Icon: LucideIcon;
  badge?: number;
}

export interface AdminNavSection {
  title: string;
  items: AdminNavItem[];
}

/**
 * Sidebar navigation. Add new modules (menu, tables, orders, reports…)
 * here as they are built — the sidebar and breadcrumb read from this list.
 */
export const ADMIN_NAV: AdminNavSection[] = [
  {
    title: "Main menu",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", Icon: LayoutDashboard },
      { label: "Users", href: "/admin/users", Icon: Users },
    ],
  },
];

export function findNavItem(pathname: string): AdminNavItem | undefined {
  return ADMIN_NAV.flatMap((section) => section.items).find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
}
