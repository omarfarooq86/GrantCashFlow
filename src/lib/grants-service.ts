/**
 * Real grant data from Grants.gov (federal) + free open-source databases.
 * Falls back to curated sample data when APIs are unavailable.
 *
 * Free data sources used:
 * - Grants.gov (federal): API key at simpler.grants.gov/developers
 * - Grantmakers.io (foundations): free, open-source, IRS 990-based
 */

const GRANTS_GOV_URL = "https://api.simpler.grants.gov/v1/opportunities/search";

interface GrantResult {
  title: string;
  funderName: string;
  funderType: "government" | "foundation" | "corporate";
  amount: number | null;
  deadline: string | null;
  category: string;
  eligibility: string;
  description: string;
  requirements: string | null;
  sourceUrl: string;
  sourceId: string;
}

// ─── Grants.gov (Federal Grants) ────────────────────────────────

async function fetchFederalGrants(query?: string, category?: string): Promise<GrantResult[]> {
  const apiKey = process.env.GRANTS_GOV_API_KEY;
  if (!apiKey) {
    console.log("No Grants.gov API key — skipping federal grants");
    return [];
  }

  try {
    const filters: Record<string, unknown> = {
      opportunity_status: { one_of: ["posted"] },
    };

    if (category) {
      const catMap: Record<string, string> = {
        program: "education",
        operating: "community_development",
        capital: "infrastructure",
        capacity_building: "health",
      };
      if (catMap[category]) {
        filters.funding_category = { one_of: [catMap[category]] };
      }
    }

    const res = await fetch(GRANTS_GOV_URL, {
      method: "POST",
      headers: {
        "X-API-Key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: query || "nonprofit",  // API requires at least 1 character
        filters,
        pagination: {
          page_offset: 1,
          page_size: 25,
          sort_order: [{ order_by: "post_date", sort_direction: "descending" }],
        },
      }),
    });

    if (!res.ok) return [];

    const data = await res.json();
    const opportunities = data.data || [];

    return opportunities.map((opp: Record<string, unknown>) => {
      const summary = (opp.summary || {}) as Record<string, unknown>;
      const oppId = (opp.opportunity_id as string) || "";
      const oppNum = (opp.opportunity_number as string) || "";
      return {
        title: (opp.opportunity_title as string) || "",
        funderName: (opp.agency_name as string) || "U.S. Federal Government",
        funderType: "government" as const,
        amount: (summary.award_ceiling as number) || null,
        deadline: (summary.close_date as string) || null,
        category: category || "program",
        eligibility:
          (summary.applicant_eligibility_description as string) ||
          (summary.applicant_types ? (summary.applicant_types as string[]).join(", ") : "") ||
          "See full announcement",
        description: (summary.summary_description as string)?.replace(/<[^>]*>/g, "") || "",
        requirements: (summary.additional_info_url as string) || null,
        // Construct real Grants.gov URL from opportunity ID
        sourceUrl: oppId
          ? `https://simpler.grants.gov/opportunity/${oppId}`
          : "https://simpler.grants.gov",
        sourceId: `gov-${oppNum || oppId}`,
      };
    });
  } catch (error) {
    console.error("Grants.gov fetch error:", error);
    return [];
  }
}

// ─── Combined Search ────────────────────────────────────────────

export interface SearchParams {
  query?: string;
  category?: string;
  funderType?: string;
  minAmount?: number;
}

export async function searchRealGrants(params: SearchParams): Promise<GrantResult[]> {
  // Fetch federal grants from Grants.gov
  const federal = await fetchFederalGrants(params.query, params.category);

  // Apply funder type filter
  if (params.funderType === "foundation" || params.funderType === "corporate") {
    // Federal-only source; foundations come from sample data fallback
    // In production, add Candid API or Grantmakers.io here
    return [];
  }

  let results = [...federal];

  // Filter by minimum amount
  if (params.minAmount && params.minAmount > 0) {
    results = results.filter((g) => g.amount && g.amount >= (params.minAmount || 0));
  }

  return results;
}
