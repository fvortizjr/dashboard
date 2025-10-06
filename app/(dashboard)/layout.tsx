"use client";

import React from "react";
import ResponsiveSidebar from "@/components/ResponsiveSidebar";
import ThemeToggle from "@/components/ThemeToggle";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // desktop collapse state (sidebar rail)
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    // expose the sidebar width to children via a CSS var
    <div
      className="flex min-h-screen w-full"
      style={{ ["--sb-w" as any]: collapsed ? "5rem" : "18rem" }} // 5rem (w-20) rail, 18rem (w-72) expanded
    >
      <ResponsiveSidebar
        collapsed={collapsed}
        onCollapseToggle={() => setCollapsed((v) => !v)}
      />

      {/* margin-left is 0 on mobile; on md+ it follows the sidebar width */}
      <main className="ml-0 flex min-h-screen flex-1 flex-col p-4 md:ml-[var(--sb-w)] md:p-8 transition-[margin] duration-300">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">
            GSD Admin
          </h1>
          <ThemeToggle />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          {children}
        </div>
      </main>
    </div>
  );
}
