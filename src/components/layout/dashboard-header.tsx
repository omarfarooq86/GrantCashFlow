"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { Menu, Bell, X } from "lucide-react";

interface DashboardHeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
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
        <Button
          variant="ghost"
          size="icon"
          className="relative text-foreground/60 hover:text-foreground"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <Bell className="h-5 w-5" />
          {notifications.some((n) => n.unread) && (
            <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />
            </span>
          )}
        </Button>

        {/* Notifications dropdown */}
        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 rounded-2xl border border-purple-200/20 bg-white shadow-2xl shadow-primary/5 p-2 z-50">
            <div className="flex items-center justify-between px-3 py-2">
              <h4 className="text-sm font-semibold">Notifications</h4>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setShowNotifications(false)}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="space-y-0.5">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-violet-50 ${
                    n.unread ? "bg-violet-50/60" : ""
                  } ${n.href ? "cursor-pointer" : ""}`}
                  onClick={() => {
                    if (n.href) {
                      setShowNotifications(false);
                      window.location.href = n.href;
                    }
                  }}
                >
                  <div className="flex items-start gap-2">
                    {n.unread && (
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-500" />
                    )}
                    <div>
                      <p className={`${n.href ? "hover:text-primary transition-colors" : ""} text-foreground/80`}>{n.text}</p>
                      <p className="text-xs text-foreground/30 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {notifications.length === 0 && (
              <p className="px-3 py-8 text-center text-sm text-foreground/30">
                No notifications yet
              </p>
            )}
          </div>
        )}
      </div>

      {/* User Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Avatar className="h-9 w-9 cursor-pointer ring-2 ring-primary/10 transition-all hover:ring-primary/30">
            <AvatarImage src={user.image || undefined} alt={user.name || ""} />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56 mt-2" align="end">
          <DropdownMenuLabel>
            <div className="flex flex-col">
              <span className="font-medium">{user.name}</span>
              <span className="text-xs text-foreground/40">{user.email}</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link href="/dashboard/settings" className="w-full">
              Settings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/dashboard/settings" className="w-full">
              Billing
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-red-500 focus:text-red-600"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
