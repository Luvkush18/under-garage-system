"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CheckSquare,
  Megaphone,
  CalendarDays,
  Table2,
  IndianRupee,
  StickyNote,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { currentUser, getUserInitialColor } from "@/lib/fakeUser";

const navItems = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/announcements", label: "Announcements", icon: Megaphone },
  { href: "/meetings", label: "Meetings", icon: CalendarDays },
  { href: "/leads", label: "Leads", icon: Table2 },
  { href: "/money", label: "Money", icon: IndianRupee },
  { href: "/notes", label: "Notes", icon: StickyNote },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[250px] shrink-0 h-screen sticky top-0 flex flex-col border-r border-slate-800 bg-slate-950">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-800">
        <span className="text-base font-bold tracking-widest text-white uppercase">
          Under
          <span className="text-slate-500">-</span>
          Garage
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-slate-800 text-white"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
              )}
            >
              <Icon
                size={16}
                className={isActive ? "text-indigo-400" : "text-slate-500"}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      <div className="px-3 py-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-slate-900">
          <div
            className={cn(
              "h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0",
              getUserInitialColor(currentUser.initials)
            )}
          >
            {currentUser.initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {currentUser.displayName}
            </p>
            <p className="text-xs text-slate-500">Founder</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
