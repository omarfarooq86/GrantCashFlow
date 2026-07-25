"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { Menu, Bell, X, Settings, CreditCard, LogOut } from "lucide-react";

interface DashboardHeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : user.email?.[0]?.toUpperCase() || "U";

  const notifications = [
    { id: 1, text: "3 new grants match your profile", time: "2 hours ago", unread: true, href: "/dashboard/grants" },
    { id: 2, text: "Proposal 'Youth Program' due in 5 days", time: "Yesterday", unread: true, href: "/dashboard/proposals" },
    { id: 3, text: "New feature: AI Budget Builder is live", time: "3 days ago", unread: false, href: null },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-purple-200/20 bg-white/80 backdrop-blur-xl px-4 lg:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden text-foreground/60">
        <Menu className="h-5 w-5" />
      </Button>
      <div className="flex-1" />

      {/* Notification Bell */}
      <div className="relative">
        <Button variant="ghost" size="icon" className="relative text-foreground/60 hover:text-foreground" onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}>
          <Bell className="h-5 w-5" />
          {notifications.some((n) => n.unread) && (
            <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />
            </span>
          )}
        </Button>
        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 rounded-2xl border border-purple-200/20 bg-white shadow-2xl p-2 z-50">
            <div className="flex items-center justify-between px-3 py-2">
              <h4 className="text-sm font-semibold">Notifications</h4>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowNotifications(false)}><X className="h-3.5 w-3.5" /></Button>
            </div>
            <div className="space-y-0.5">
              {notifications.map((n) => (
                <div key={n.id} className={`rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-violet-50 ${n.unread ? "bg-violet-50/60" : ""} ${n.href ? "cursor-pointer" : ""}`} onClick={() => { if (n.href) { setShowNotifications(false); window.location.href = n.href; } }}>
                  <div className="flex items-start gap-2">
                    {n.unread && <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-500" />}
                    <div><p className="text-foreground/80">{n.text}</p><p className="text-xs text-foreground/30 mt-0.5">{n.time}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* User Menu */}
      <div className="relative" ref={userMenuRef}>
        <button
          className="cursor-pointer"
          onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
        >
          <Avatar className="h-9 w-9 ring-2 ring-primary/10 transition-all hover:ring-primary/30">
            <AvatarImage src={user.image || undefined} alt={user.name || ""} />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">{initials}</AvatarFallback>
          </Avatar>
        </button>

        {showUserMenu && (
          <div className="absolute right-0 top-12 w-56 rounded-2xl border border-purple-200/20 bg-white shadow-2xl py-2 z-50">
            <div className="px-4 py-2 border-b border-purple-200/10">
              <p className="font-medium text-sm">{user.name}</p>
              <p className="text-xs text-foreground/40">{user.email}</p>
            </div>
            <div className="py-1">
              <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:bg-violet-50 transition-colors" onClick={() => setShowUserMenu(false)}>
                <Settings className="h-4 w-4" /> Settings
              </Link>
              <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:bg-violet-50 transition-colors" onClick={() => setShowUserMenu(false)}>
                <CreditCard className="h-4 w-4" /> Billing
              </Link>
            </div>
            <div className="border-t border-purple-200/10 py-1">
              <button
                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
