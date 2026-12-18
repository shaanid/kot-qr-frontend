"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, PanelLeft, Settings, X } from "lucide-react";
import { BrineLogo } from "@/components/ui/Logo";
import { ADMIN_NAV } from "../../nav";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const CURRENT_ADMIN = {
  name: "Administrator",
  role: "Admin",
  initials: "AD",
};

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      <div
        aria-hidden
        onClick={onCloseMobile}
        className={`fixed inset-0 z-30 bg-[#0f293a]/30 backdrop-blur-sm transition-opacity lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-[#f1f6f5] px-3 py-4 transition-all duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:bg-transparent ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "w-[76px]" : "w-[248px]"}`}
      >
        {/* Brand + collapse */}
        <div
          className={`flex items-center px-1.5 ${
            collapsed ? "flex-col gap-3" : "justify-between"
          }`}
        >
          <Link href="/admin/dashboard" className="inline-flex items-center">
            <BrineLogo size="sm" showWordmark={!collapsed} />
          </Link>
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white hover:text-[#0f293a] lg:flex"
          >
            <PanelLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="mt-8 flex-1 space-y-6 overflow-y-auto">
          {ADMIN_NAV.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <p className="mb-2 px-3 text-[11px] font-medium text-slate-500">
                  {section.title}
                </p>
              )}
              <ul className="space-y-1">
                {section.items.map(({ label, href, Icon, badge }) => {
                  const active =
                    pathname === href || pathname.startsWith(`${href}/`);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={onCloseMobile}
                        title={collapsed ? label : undefined}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${
                          collapsed ? "justify-center" : ""
                        } ${
                          active
                            ? "bg-white text-[#0f293a] ring-1 ring-slate-200/80"
                            : "text-slate-600 hover:bg-white/60 hover:text-[#0f293a]"
                        }`}
                      >
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 ${
                            active ? "text-[#0f766e]" : ""
                          }`}
                        />
                        {!collapsed && <span className="flex-1">{label}</span>}
                        {!collapsed && badge ? (
                          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0f293a] px-1.5 text-[10px] font-semibold text-white">
                            {badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer: settings + account */}
        <div className="space-y-4 pt-4">
          <button
            type="button"
            disabled
            title="Settings — coming soon"
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-slate-400 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <Settings className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>Settings</span>}
          </button>

          <div>
            {!collapsed && (
              <p className="mb-2 px-3 text-[11px] font-medium text-slate-500">
                Account
              </p>
            )}
            <div
              className={`flex items-center gap-3 rounded-lg px-2 py-2 ${
                collapsed ? "flex-col" : ""
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-xs font-semibold text-white">
                {CURRENT_ADMIN.initials}
              </span>
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#0f293a]">
                    {CURRENT_ADMIN.name}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {CURRENT_ADMIN.role}
                  </p>
                </div>
              )}
              <Link
                href="/admin/login"
                aria-label="Sign out"
                title="Sign out"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white hover:text-rose-600"
              >
                <LogOut className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
