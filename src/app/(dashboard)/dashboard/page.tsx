import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  FileText,
  Search,
  Calendar,
  CheckCircle2,
  Clock,
  TrendingUp,
  Plus,
} from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [proposals, savedGrants, upcomingDeadlines] = await Promise.all([
    prisma.proposal.findMany({
      where: { organization: { users: { some: { id: session.user.id } } } },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
    prisma.savedGrant.count({
      where: { organization: { users: { some: { id: session.user.id } } }, isInterested: true },
    }),
    prisma.proposal.findMany({
      where: {
        organization: { users: { some: { id: session.user.id } } },
        dueDate: { gte: new Date() },
        status: { not: "submitted" },
      },
      orderBy: { dueDate: "asc" },
      take: 5,
    }),
  ]);

  const stats = [
    {
      title: "Active Proposals",
      value: proposals.length,
      icon: FileText,
      color: "text-blue-600 bg-gradient-to-br from-blue-50 to-indigo-50",
    },
    {
      title: "Saved Grants",
      value: savedGrants,
      icon: Search,
      color: "text-emerald-600 bg-gradient-to-br from-emerald-50 to-green-50",
    },
    {
      title: "Upcoming Deadlines",
      value: upcomingDeadlines.length,
      icon: Calendar,
      color: "text-amber-600 bg-gradient-to-br from-amber-50 to-orange-50",
    },
    {
      title: "Success Rate",
      value: "—",
      icon: TrendingUp,
      color: "text-purple-600 bg-gradient-to-br from-purple-50 to-violet-50",
    },
  ];

  const statusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      draft: "secondary",
      in_review: "default",
      submitted: "default",
      won: "default",
      rejected: "destructive",
      withdrawn: "outline",
    };
    return <Badge variant={variants[status] || "secondary"}>{status.replace("_", " ")}</Badge>;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-zinc-500">
            Welcome back! Here&apos;s your grant pipeline at a glance.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/grants">
            <Button>
              <Search className="mr-2 h-4 w-4" />
              Find Grants
            </Button>
          </Link>
          <Link href="/dashboard/proposals/new">
            <Button variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              New Proposal
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-500">
                {stat.title}
              </CardTitle>
              <div className={`rounded-lg p-2 ${stat.color}`}>
                <stat.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Proposals */}
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Proposals</CardTitle>
          </CardHeader>
          <CardContent>
            {proposals.length === 0 ? (
              <div className="py-8 text-center text-sm text-zinc-500">
                <FileText className="mx-auto mb-2 h-8 w-8 text-zinc-300" />
                <p>No proposals yet.</p>
                <Link href="/dashboard/proposals/new">
                  <Button variant="link">Create your first proposal</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {proposals.map((proposal) => (
                  <Link
                    key={proposal.id}
                    href={`/dashboard/proposals/${proposal.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  >
                    <div>
                      <p className="font-medium text-sm">{proposal.title}</p>
                      <p className="text-xs text-zinc-500">
                        Updated {new Date(proposal.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    {statusBadge(proposal.status)}
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingDeadlines.length === 0 ? (
              <div className="py-8 text-center text-sm text-zinc-500">
                <Clock className="mx-auto mb-2 h-8 w-8 text-zinc-300" />
                <p>No upcoming deadlines. Great job!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingDeadlines.map((proposal) => (
                  <Link
                    key={proposal.id}
                    href={`/dashboard/proposals/${proposal.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  >
                    <div>
                      <p className="font-medium text-sm">{proposal.title}</p>
                      <p className="text-xs text-zinc-500">
                        Due {proposal.dueDate ? new Date(proposal.dueDate).toLocaleDateString() : "N/A"}
                      </p>
                    </div>
                    {statusBadge(proposal.status)}
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
