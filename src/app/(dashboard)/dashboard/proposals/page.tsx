"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, FileText, ArrowRight } from "lucide-react";

interface Proposal {
  id: string;
  title: string;
  status: string;
  dueDate: string | null;
  updatedAt: string;
  grant?: { title: string; funderName: string } | null;
}

export default function ProposalsPage() {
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Proposals</h1>
          <p className="text-sm text-zinc-500">
            Track and manage all your grant proposals.
          </p>
        </div>
        <Link href="/dashboard/proposals/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Proposal
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : proposals.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <FileText className="mx-auto mb-4 h-12 w-12 text-zinc-200" />
            <h3 className="text-lg font-medium">No proposals yet</h3>
            <p className="mt-1 text-sm text-zinc-500">
              Create your first AI-powered grant proposal.
            </p>
            <Link href="/dashboard/proposals/new">
              <Button className="mt-4">
                Create Proposal
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {proposals.map((proposal) => (
            <Link
              key={proposal.id}
              href={`/dashboard/proposals/${proposal.id}`}
              className="block"
            >
              <Card className="transition-all hover:border-primary/30 hover:shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-base">{proposal.title}</CardTitle>
                    <p className="mt-1 text-sm text-zinc-500">
                      {proposal.grant
                        ? `For: ${proposal.grant.title} (${proposal.grant.funderName})`
                        : "General proposal"}
                      {" · "}
                      Updated {new Date(proposal.updatedAt).toLocaleDateString()}
                      {proposal.dueDate &&
                        ` · Due ${new Date(proposal.dueDate).toLocaleDateString()}`}
                    </p>
                  </div>
                  {statusBadge(proposal.status)}
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
