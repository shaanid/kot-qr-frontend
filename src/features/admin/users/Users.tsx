"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Ellipsis,
  Pencil,
  Plus,
  Power,
  Search,
  Trash2,
  Users as UsersIcon,
} from "lucide-react";
import {
  type AdminUser,
  initials,
  ROLE_META,
  SAMPLE_USERS,
  type UserRole,
} from "./data";
import { Form, type FormValues } from "./Form";

type RoleFilter = "all" | UserRole;
type StatusFilter = "all" | "active" | "inactive";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function Users() {
  const [users, setUsers] = useState<AdminUser[]>(SAMPLE_USERS);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<AdminUser | null>(null);

  const counts = useMemo(() => {
    const c: Record<RoleFilter, number> = {
      all: users.length,
      admin: 0,
      kitchen: 0,
      staff: 0,
    };
    users.forEach((u) => c[u.role]++);
    return c;
  }, [users]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter(
      (u) =>
        (roleFilter === "all" || u.role === roleFilter) &&
        (statusFilter === "all" ||
          (statusFilter === "active") === u.isActive) &&
        (!q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q))
    );
  }, [users, roleFilter, statusFilter, query]);

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(user: AdminUser) {
    setEditing(user);
    setDialogOpen(true);
  }

  function handleSubmit(values: FormValues) {
    // TODO: call users API (POST /admin/users, PUT /admin/users/:id)
    const data = {
      name: values.name,
      email: values.email,
      role: values.role,
      isActive: values.isActive,
    };
    if (editing) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editing.id ? { ...u, ...data } : u))
      );
    } else {
      setUsers((prev) => [
        ...prev,
        {
          ...data,
          id: Math.max(0, ...prev.map((u) => u.id)) + 1,
          createdAt: new Date().toISOString().slice(0, 10),
        },
      ]);
    }
    setDialogOpen(false);
  }

  function toggleActive(user: AdminUser) {
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, isActive: !u.isActive } : u))
    );
  }

  function remove(user: AdminUser) {
    if (!window.confirm(`Delete ${user.name}? This cannot be undone.`)) return;
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
  }

  const roleChips: RoleFilter[] = ["all", "admin", "kitchen", "staff"];

  return (
    <div className="space-y-6">
      {/* Header row (mirrors the reference: title, filter chips, actions) */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <div className="mr-auto">
          <h1 className="text-2xl font-bold tracking-tight text-[#0f293a] sm:text-[28px]">
            Users
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Manage admin, kitchen and floor staff accounts.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f293a] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(15,41,58,0.5)] transition hover:bg-[#0f766e]"
        >
          <Plus className="h-4 w-4" />
          Add user
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist">
          {roleChips.map((r) => {
            const active = roleFilter === r;
            return (
              <button
                key={r}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRoleFilter(r)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[#0f293a] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                {active && (
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-sm bg-white text-[#0f293a]">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                )}
                {r === "all" ? "All" : ROLE_META[r].label}
                <span
                  className={`tabular-nums ${active ? "text-white/60" : "text-slate-400"}`}
                >
                  {counts[r]}
                </span>
              </button>
            );
          })}
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          aria-label="Filter by status"
          className="rounded-md border-0 bg-transparent py-1.5 pl-2 pr-7 text-xs font-medium text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        >
          <option value="all">Any status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <div className="relative ml-auto w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email"
            aria-label="Search users"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 text-[13px] text-[#0f293a] placeholder:text-slate-400 transition hover:border-slate-300 focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-teal-500/10"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200/80">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[13px]">
            <thead className="border-b border-slate-200/80 bg-[#f7faf9] text-[11px] font-medium text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Created</th>
                <th className="w-14 px-5 py-3" aria-label="Actions" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-[#f7faf9]/70"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                          user.isActive
                            ? "bg-teal-100 text-teal-800"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {initials(user.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0f293a]">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-semibold ${ROLE_META[user.role].className}`}
                    >
                      {ROLE_META[user.role].label}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                        user.isActive
                          ? "border-emerald-200 bg-white text-emerald-700"
                          : "border-slate-200 bg-slate-50 text-slate-500"
                      }`}
                    >
                      {user.isActive ? (
                        <Check className="h-3 w-3" strokeWidth={3} />
                      ) : (
                        <Power className="h-3 w-3" />
                      )}
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 tabular-nums text-slate-500">
                    {dateFormatter.format(new Date(user.createdAt))}
                  </td>
                  <td className="px-5 py-3.5">
                    <RowMenu
                      user={user}
                      onEdit={() => openEdit(user)}
                      onToggle={() => toggleActive(user)}
                      onDelete={() => remove(user)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
              <UsersIcon className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-semibold text-[#0f293a]">
              No users found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try a different search or filter.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-slate-100 bg-[#f7faf9] px-5 py-3 text-xs text-slate-500">
          <span>
            Showing <span className="font-semibold text-[#0f293a]">{filtered.length}</span>{" "}
            of {users.length} users
          </span>
        </div>
      </div>

      <Form
        open={dialogOpen}
        user={editing}
        existingEmails={users.map((u) => u.email.toLowerCase())}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

function RowMenu({
  user,
  onEdit,
  onToggle,
  onDelete,
}: {
  user: AdminUser;
  onEdit: () => void;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item =
    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Actions for ${user.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-[#0f293a]"
      >
        <Ellipsis className="h-4 w-4" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-9 z-20 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-[0_18px_40px_-12px_rgba(15,41,58,0.25)]"
        >
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
            className={`${item} text-slate-700 hover:bg-slate-50`}
          >
            <Pencil className="h-4 w-4 text-slate-400" />
            Edit
          </button>
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setOpen(false);
              onToggle();
            }}
            className={`${item} text-slate-700 hover:bg-slate-50`}
          >
            <Power className="h-4 w-4 text-slate-400" />
            {user.isActive ? "Deactivate" : "Activate"}
          </button>
          <div className="my-1 h-px bg-slate-100" />
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className={`${item} text-rose-600 hover:bg-rose-50`}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
