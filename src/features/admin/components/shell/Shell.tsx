"use client";

import { type ReactNode, useState } from "react";
import { SidebarContext } from "./context";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function Shell({
  children,
  account,
}: {
  children: ReactNode;
  account: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <SidebarContext value={{ collapsed }}>
      <div className="flex min-h-screen w-full bg-gradient-to-br from-[#eef4f3] via-[#f3f7f6] to-[#e9f1ef]">
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((v) => !v)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          account={account}
        />

        <div className="flex min-w-0 flex-1 flex-col p-2 sm:p-3 lg:pl-0">
          <div className="flex min-h-[calc(100vh-1.5rem)] flex-1 flex-col rounded-xl border border-slate-200/70 bg-white">
            <Topbar onOpenMobileNav={() => setMobileOpen(true)} />
            <main className="flex-1 px-4 pb-8 sm:px-6 lg:px-8">{children}</main>
          </div>
        </div>
      </div>
    </SidebarContext>
  );
}
