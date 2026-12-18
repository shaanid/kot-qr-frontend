/**
 * Mirrors the backend `users` + `roles` tables. Replace SAMPLE_USERS with
 * the users API once it exists.
 */

export type UserRole = "admin" | "kitchen" | "staff";

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string; // ISO date
}

export const ROLE_META: Record<
  UserRole,
  { label: string; description: string; className: string }
> = {
  admin: {
    label: "Admin",
    description: "Full access to menus, tables, users and reports",
    className: "bg-[#0f293a] text-white",
  },
  kitchen: {
    label: "Kitchen",
    description: "Kitchen display (KDS) — tickets and prep status",
    className: "bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-200",
  },
  staff: {
    label: "Staff",
    description: "Floor staff — tables, sessions and guest requests",
    className: "bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-200",
  },
};

export const SAMPLE_USERS: AdminUser[] = [
  { id: 1, name: "Administrator", email: "admin@example.com", role: "admin", isActive: true, createdAt: "2026-11-02" },
  { id: 2, name: "Ravi Menon", email: "ravi.menon@brine.app", role: "kitchen", isActive: true, createdAt: "2026-11-05" },
  { id: 3, name: "Aisha Khan", email: "aisha.khan@brine.app", role: "staff", isActive: true, createdAt: "2026-11-08" },
  { id: 4, name: "Joseph Thomas", email: "joseph.t@brine.app", role: "kitchen", isActive: true, createdAt: "2026-11-12" },
  { id: 5, name: "Meera Nair", email: "meera.nair@brine.app", role: "staff", isActive: false, createdAt: "2026-11-15" },
  { id: 6, name: "Fahad Ali", email: "fahad.ali@brine.app", role: "staff", isActive: true, createdAt: "2026-11-21" },
  { id: 7, name: "Lakshmi Das", email: "lakshmi.das@brine.app", role: "admin", isActive: true, createdAt: "2026-12-01" },
  { id: 8, name: "Arjun Pillai", email: "arjun.p@brine.app", role: "kitchen", isActive: false, createdAt: "2026-12-09" },
];

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}
