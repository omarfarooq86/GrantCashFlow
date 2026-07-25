"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard, Search, FileText, Calendar, FolderOpen, Settings, Sparkles, ChevronLeft, Shield,
} from "lucide-react";
import { useState } from "react";

export function DashboardNav() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { data: session } = useSession();
  const isAdmin = (session?.user as any)?.role === "admin";

  const navigation = [
    {
      section: "Main",
      items: [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { name: "Discover Grants", href: "/dashboard/grants", icon: Search },
        { name: "My Proposals", href: "/dashboard/proposals", icon: FileText },
        { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
        { name: "Documents", href: "/dashboard/documents", icon: FolderOpen },
        ...(isAdmin ? [{ name: "Admin Panel", href: "/dashboard/admin", icon: Shield }] : []),
      ],
    },
    { section: "Settings", items: [{ name: "Settings", href: "/dashboard/settings", icon: Settings }] },
  ];

  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-white/5 bg-gradient-to-b from-[#141030] to-[#1a1540] transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-white/5 px-4">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400 to-indigo-400 shadow-md shadow-violet-500/20">
            <Sparkles className="h-3.5 w-3.5 text-[#1a1540]" />
          </div>
          {!collapsed && (
            <span className="font-heading text-lg font-bold text-white tracking-tight">GrantCashFlow</span>
          )}
        </Link>
        <Button
          variant="ghost" size="icon"
          className="absolute -right-3 top-4 hidden lg:flex h-6 w-6 text-white/50 hover:text-white hover:bg-white/20 rounded-full border border-white/20 bg-[#1a1540] shadow-md"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronLeft className={cn("h-3.5 w-3.5 transition-transform duration-300", collapsed && "rotate-180")} />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto p-3">
        {navigation.map((section) => (
          <div key={section.section}>
            {!collapsed && (
              <h4 className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-white/20">
                {section.section}
              </h4>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-gradient-to-r from-violet-500/20 to-indigo-500/20 text-white shadow-sm"
                        : "text-white/40 hover:bg-white/5 hover:text-white"
                    )}
                    title={collapsed ? item.name : undefined}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {!collapsed && item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="border-t border-white/5 p-4">
          <p className="text-xs text-white/15 font-medium">GrantCashFlow Beta v0.3</p>
        </div>
      )}
    </div>
  );
}
