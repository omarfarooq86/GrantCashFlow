"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Bookmark, BookmarkCheck, DollarSign, Building2, Calendar, ExternalLink } from "lucide-react";
import { formatCurrency, formatRelativeDate } from "@/lib/utils";
import { toast } from "sonner";

interface Grant {
  sourceId: string;
  title: string;
  funderName: string;
  funderType: string;
  amount: number;
  deadline: string;
  category: string;
  description: string;
  requirements?: string;
  sourceUrl?: string;
  isSaved: boolean;
}

export default function GrantsPage() {
  const [grants, setGrants] = useState<Grant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [funderType, setFunderType] = useState("all");
  const [apiConfig, setApiConfig] = useState<{ apiUrl: string; apiKey: string } | null>(null);
  const [sampleGrants, setSampleGrants] = useState<Grant[]>([]);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  // Load config on mount
  useEffect(() => {
    fetch("/api/grants")
      .then((r) => r.json())
      .then((data) => {
        if (data.config) setApiConfig(data.config);
        if (data.sampleGrants) setSampleGrants(data.sampleGrants);
        if (data.savedSourceIds) setSavedIds(new Set(data.savedSourceIds));
      });
  }, []);

  const fetchGrants = async (searchQuery?: string) => {
    setIsLoading(true);
    const q = searchQuery ?? query;

    // Try Grants.gov API directly from browser (solves IPv6 issue)
    if (apiConfig?.apiKey) {
      try {
        const catMap: Record<string, string> = {
          program: "education",
          operating: "community_development",
          capital: "infrastructure",
          capacity_building: "health",
        };
        const filters: Record<string, unknown> = { opportunity_status: { one_of: ["posted"] } };
        if (category !== "all" && catMap[category]) {
          filters.funding_category = { one_of: [catMap[category]] };
        }

        const res = await fetch(apiConfig.apiUrl, {
          method: "POST",
          headers: {
            "X-API-Key": apiConfig.apiKey,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: q || "grant",
            filters,
            pagination: { page_offset: 1, page_size: 25, sort_order: [{ order_by: "post_date", sort_direction: "descending" }] },
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const opportunities = data.data || [];
          const liveGrants: Grant[] = opportunities.map((opp: Record<string, unknown>) => {
            const s = (opp.summary || {}) as Record<string, unknown>;
            return {
              sourceId: `gov-${opp.opportunity_number || opp.opportunity_id}`,
              title: (opp.opportunity_title as string) || "",
              funderName: (opp.agency_name as string) || "U.S. Government",
              funderType: "government",
              amount: (s.award_ceiling as number) || 0,
              deadline: (s.close_date as string) || "",
              category: category !== "all" ? category : "program",
              description: (s.summary_description as string)?.replace(/<[^>]*>/g, "") || "",
              sourceUrl: `https://simpler.grants.gov/opportunity/${opp.opportunity_id}`,
              isSaved: savedIds.has(`gov-${opp.opportunity_number || opp.opportunity_id}`),
            };
          });

          // Merge with sample grants for foundation results
          const foundationGrants = funderType === "government" ? [] : sampleGrants.filter((g) => g.funderType !== "government");
          let results = [...liveGrants, ...foundationGrants.map((g) => ({ ...g, isSaved: savedIds.has(g.sourceId) }))];

          // Apply client-side funder type filter
          if (funderType === "foundation") results = results.filter((g) => g.funderType === "foundation");
          if (funderType === "corporate") results = results.filter((g) => g.funderType === "corporate");

          setGrants(results);
          setIsLoading(false);
          return;
        }
      } catch {
        // API failed — fall through to sample data
      }
    }

    // Fallback: filter sample grants locally
    let results = sampleGrants.map((g) => ({ ...g, isSaved: savedIds.has(g.sourceId) }));
    if (q) {
      const lower = q.toLowerCase();
      results = results.filter(
        (g) =>
          g.title.toLowerCase().includes(lower) ||
          g.funderName.toLowerCase().includes(lower) ||
          g.description.toLowerCase().includes(lower)
      );
    }
    if (category !== "all") results = results.filter((g) => g.category === category);
    if (funderType !== "all") results = results.filter((g) => g.funderType === funderType);

    setGrants(results);
    setIsLoading(false);
  };

  // Fetch on category/funderType change
  useEffect(() => {
    if (apiConfig) fetchGrants();
  }, [category, funderType, apiConfig]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchGrants();
  };

  const handleSave = async (grant: Grant) => {
    const res = await fetch("/api/grants/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(grant),
    });
    const data = await res.json();

    setGrants((prev) =>
      prev.map((g) =>
        g.sourceId === grant.sourceId ? { ...g, isSaved: data.saved } : g
      )
    );

    toast.success(data.saved ? "Grant saved!" : "Grant removed from saved");
  };

  const categoryBadge = (cat: string) => {
    const colors: Record<string, "default" | "secondary" | "outline"> = {
      operating: "default",
      program: "secondary",
      capital: "outline",
      capacity_building: "default",
      research: "secondary",
    };
    return (
      <Badge variant={colors[cat] || "outline"}>
        {cat.replace("_", " ")}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Discover Grants</h1>
        <p className="text-sm text-zinc-500">
          Find grants that match your organization&apos;s mission and goals.
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSearch} className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <Input
                placeholder="Search grants by keyword..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={category} onValueChange={(v) => setCategory(v || "all")}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="operating">Operating</SelectItem>
                <SelectItem value="program">Program</SelectItem>
                <SelectItem value="capital">Capital</SelectItem>
                <SelectItem value="capacity_building">Capacity Building</SelectItem>
              </SelectContent>
            </Select>
            <Select value={funderType} onValueChange={(v) => setFunderType(v || "all")}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Funder Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Funders</SelectItem>
                <SelectItem value="government">Government</SelectItem>
                <SelectItem value="foundation">Foundation</SelectItem>
                <SelectItem value="corporate">Corporate</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit">Search</Button>
          </form>
        </CardContent>
      </Card>

      {/* Grants List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : grants.length === 0 ? (
        <div className="py-16 text-center">
          <Search className="mx-auto mb-4 h-12 w-12 text-zinc-200" />
          <h3 className="text-lg font-medium">No grants found</h3>
          <p className="mt-1 text-sm text-zinc-500">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {grants.map((grant) => (
            <Card key={grant.sourceId} className="group transition-all hover:border-primary/30">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base leading-snug line-clamp-2">{grant.title}</CardTitle>
                    <CardDescription className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate max-w-[180px]">{grant.funderName}</span>
                      </span>
                      <span className="flex items-center gap-1 font-medium text-foreground/70">
                        {formatCurrency(grant.amount)}
                      </span>
                      {grant.deadline && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatRelativeDate(grant.deadline)}
                        </span>
                      )}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {categoryBadge(grant.category)}
                    <Button
                      variant={grant.isSaved ? "default" : "outline"}
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleSave(grant)}
                      title={grant.isSaved ? "Saved" : "Save grant"}
                    >
                      {grant.isSaved ? (
                        <BookmarkCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-foreground/50 line-clamp-2 mb-3">{grant.description}</p>
                <div className="flex gap-2">
                  {grant.sourceUrl && (
                    <a href={grant.sourceUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="h-7 text-xs">
                        <ExternalLink className="mr-1 h-3 w-3" />
                        View Source
                      </Button>
                    </a>
                  )}
                  <a href={`/dashboard/proposals/new?grantId=${grant.sourceId}`}>
                    <Button size="sm" className="h-7 text-xs">
                      Start Proposal
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
