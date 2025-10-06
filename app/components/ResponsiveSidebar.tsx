"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar, ChevronDown, FileText, FolderClosed,
  Home, LayoutGrid, Menu, Search, Users,
} from "lucide-react";

type Props = {
  collapsed: boolean;                 // desktop rail state
  onCollapseToggle: () => void;       // chevron handler
};

export default function ResponsiveSidebar({ collapsed, onCollapseToggle }: Props) {
  const [open, setOpen] = React.useState(false); // mobile drawer
  const pathname = (typeof usePathname === "function" ? usePathname() : null) as string | null;

  const isActive = (href: string) => {
    if (!pathname && typeof window !== "undefined") return window.location.pathname === href;
    return pathname === href;
  };

  const NavItem = ({
    href, icon: Icon, label, title,
  }: { href: string; icon: React.ElementType; label: string; title?: string }) => {
    const active = isActive(href);
    return (
      <Link
        href={href}
        title={title || label}
        className={[
          "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all",
          active ? "bg-slate-900 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white",
        ].join(" ")}
        onClick={() => setOpen(false)}
      >
        <Icon className={["h-5 w-5", active ? "text-white" : "text-slate-400 group-hover:text-white"].join(" ")} />
        {/* hide labels on desktop when collapsed; still visible on mobile */}
        <span className={collapsed ? "hidden md:hidden" : "truncate"}>{label}</span>
      </Link>
    );
  };

  const TeamPill = ({ initials, name }: { initials: string; name: string }) => (
    <button
      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
      aria-label={`${name} team`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-slate-200">
        {initials}
      </span>
      <span className={collapsed ? "hidden md:hidden" : "truncate"}>{name}</span>
    </button>
  );

  return (
    <>
      {/* Mobile app bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 md:hidden">
        <div className="flex h-14 items-center px-3">
          <button
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle navigation"
            className="rounded-xl p-2 text-slate-700 hover:bg-slate-100"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* optional tiny logo glyph; remove this span entirely if you want *only* the hamburger */}
          <span className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-700">▱</span>
        </div>
      </header>

      {/* Fixed sidebar (off-canvas on mobile). Width tracks collapse state on desktop. */}
      <aside
        className={[
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-800/40 bg-slate-950 px-3 py-4 shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0",                 // always visible on md+
        ].join(" ")}
        aria-label="Primary navigation"
        style={{ width: "var(--sb-w, 18rem)" }} // 18rem default; overridden by layout's CSS var
      >
        {/* Brand row */}
        <div className="mb-4 flex items-center gap-3 px-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30">▱</span>
          <div className={collapsed ? "hidden md:hidden" : "flex-1"}>
            <p className="text-sm font-semibold text-white">GSD Admin</p>
          </div>
          {/* Desktop collapse chevron */}
          <button
            className="hidden rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white md:inline-flex"
            aria-label="Collapse sidebar"
            onClick={onCollapseToggle}
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${collapsed ? "-rotate-90" : "rotate-90"}`} />
          </button>
        </div>

        {/* Search (hide on desktop when collapsed; keep on mobile) */}
        <div className={`mb-3 px-2 ${collapsed ? "md:hidden" : ""}`}>
          <div className="flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 ring-1 ring-inset ring-slate-800 focus-within:ring-brand-700/60">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none"
            />
          </div>
        </div>

        {/* Main nav */}
        <nav className="space-y-1 px-2">
          <NavItem href="/" icon={Home} label="Dashboard" title="Manage Dashboard" />
          <NavItem href="/team" icon={Users} label="Team" />
          <NavItem href="/projects" icon={FolderClosed} label="Projects" />
          <NavItem href="/calendar" icon={Calendar} label="Calendar" />
          <NavItem href="/documents" icon={FileText} label="Documents" />
          <NavItem href="/reports" icon={LayoutGrid} label="Reports" />
        </nav>

        <div className="my-4 border-t border-slate-800" />

        {/* Teams */}
        <div className="px-2">
          <p className={`mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-slate-500 ${collapsed ? "md:hidden" : ""}`}>Your teams</p>
          <div className="space-y-1">
            <TeamPill initials="S" name="Sales" />
            <TeamPill initials="M" name="Marketing" />
            <TeamPill initials="H" name="Human Resources" />
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {open && (
        <button
          className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm md:hidden"
          aria-label="Close navigation overlay"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
