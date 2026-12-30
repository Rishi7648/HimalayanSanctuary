"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import type { AdminSession } from "@/types";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Mountain,
  MapPin,
  Tags,
  CalendarCheck,
  FileText,
  Star,
  Inbox,
  Users,
  HelpCircle,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/trips", label: "Trips", icon: Mountain },
  { href: "/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/itineraries", label: "Itineraries", icon: CalendarCheck },
  { href: "/admin/blogs", label: "Blogs", icon: FileText },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/team", label: "Team members", icon: Users },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/settings", label: "Website settings", icon: Settings },
];

type AdminShellProps = {
  children: ReactNode;
  user?: AdminSession["user"];
};

export default function AdminShell({ children, user }: AdminShellProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <div className="flex min-h-screen bg-cream-100">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-forest-950 text-cream-100 transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-cream-50 text-forest-900">
            <Mountain size={18} />
          </span>
          <div className="leading-tight">
            <p className="font-display text-base text-cream-50">Himalayan Sanctuary</p>
            <p className="text-[10px] uppercase tracking-widest2 text-ember-400">Admin</p>
          </div>
          <button type="button" className="ml-auto text-cream-100/70 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin navigation">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${
                isActive(item.href) ? "bg-white/10 font-medium text-cream-50" : "text-cream-100/65 hover:bg-white/5 hover:text-cream-50"
              }`}
            >
              <item.icon size={16} /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="truncate text-xs text-cream-100/60">{user?.email}</p>
          <p className="text-[10px] uppercase tracking-wider text-ember-400">{user?.role?.replace("_", " ")}</p>
          <Link href="/" target="_blank" className="mt-3 flex items-center gap-2 rounded-md px-3 py-2 text-xs text-cream-100/70 hover:bg-white/5">
            <ExternalLink size={14} /> View website
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="mt-1 flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-ember-300 hover:bg-white/5"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-forest-950/40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-forest-900/10 bg-white px-4 sm:px-6">
          <button type="button" className="grid h-9 w-9 place-items-center rounded-md border border-forest-900/15 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={17} />
          </button>
          <p className="hidden text-xs text-mountain-900/50 sm:block">Content management</p>
          <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-800">
            {user?.name || "Administrator"}
          </span>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
