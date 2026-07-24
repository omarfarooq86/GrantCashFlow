"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar as CalendarIcon, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";

interface Proposal {
  id: string;
  title: string;
  status: string;
  dueDate: string | null;
  grant?: { title: string; funderName: string } | null;
}

export default function CalendarPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/proposals")
      .then((res) => res.json())
      .then((data) => {
        setProposals(data.proposals || []);
        setIsLoading(false);
      });
  }, []);

  const now = new Date();
  // Exclude completed/final proposals from calendar
  const active = proposals.filter(
    (p) => !["submitted", "won", "rejected", "withdrawn"].includes(p.status)
  );
  const withDates = active
    .filter((p) => p.dueDate)
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime());
  const upcoming = withDates.filter((p) => new Date(p.dueDate!) >= now);
  const overdue = withDates.filter((p) => new Date(p.dueDate!) < now);
  const unscheduled = active.filter((p) => !p.dueDate);

  const urgencyBadge = (dueDate: string) => {
    const days = Math.ceil((new Date(dueDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return <Badge variant="destructive">Overdue</Badge>;
    if (days <= 7) return <Badge variant="destructive">Due soon ({days}d)</Badge>;
    if (days <= 30) return <Badge variant="default">{days} days</Badge>;
    return <Badge variant="secondary">{days} days</Badge>;
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Grant Calendar</h1>
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Grant Calendar</h1>
        <p className="text-sm text-foreground/50">
          Track all your grant deadlines. Proposals appear here once they have a due date.
        </p>
      </div>

      {proposals.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <CalendarIcon className="mx-auto mb-4 h-12 w-12 text-foreground/15" />
            <h3 className="text-lg font-medium">No proposals yet</h3>
            <p className="mt-1 text-sm text-foreground/40">
              Create a proposal from the &quot;Discover Grants&quot; page and it will appear here.
            </p>
            <Link href="/dashboard/proposals/new">
              <Badge className="mt-4 cursor-pointer px-4 py-2">Create Your First Proposal →</Badge>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <>
          {overdue.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-red-600">
                <AlertTriangle className="h-5 w-5" />
                Overdue ({overdue.length})
              </h2>
              <div className="space-y-2">
                {overdue.map((p) => (
                  <Link key={p.id} href={`/dashboard/proposals/${p.id}`}>
                    <Card className="border-red-200 bg-red-50/40 hover:border-red-300 transition-colors">
                      <CardContent className="flex items-center justify-between py-4">
                        <div>
                          <p className="font-medium">{p.title}</p>
                          <p className="text-sm text-foreground/40">
                            Was due {new Date(p.dueDate!).toLocaleDateString()}
                            {p.grant && ` · ${p.grant.funderName}`}
                          </p>
                        </div>
                        {urgencyBadge(p.dueDate!)}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {upcoming.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <Clock className="h-5 w-5" />
                Upcoming ({upcoming.length})
              </h2>
              <div className="space-y-2">
                {upcoming.map((p) => (
                  <Link key={p.id} href={`/dashboard/proposals/${p.id}`}>
                    <Card className="hover:border-primary/20 transition-colors">
                      <CardContent className="flex items-center justify-between py-4">
                        <div>
                          <p className="font-medium">{p.title}</p>
                          <p className="text-sm text-foreground/40">
                            Due {new Date(p.dueDate!).toLocaleDateString()}
                            {p.grant && ` · ${p.grant.funderName}`}
                          </p>
                        </div>
                        {urgencyBadge(p.dueDate!)}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {unscheduled.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-foreground/40">
                Unscheduled ({unscheduled.length})
              </h2>
              <div className="space-y-2">
                {unscheduled.map((p) => (
                  <Link key={p.id} href={`/dashboard/proposals/${p.id}`}>
                    <Card className="hover:border-primary/20 transition-colors opacity-70">
                      <CardContent className="flex items-center justify-between py-4">
                        <div>
                          <p className="font-medium">{p.title}</p>
                          <p className="text-sm text-foreground/30">No due date set</p>
                        </div>
                        <Badge variant="outline">Draft</Badge>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
