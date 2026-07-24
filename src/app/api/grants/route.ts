import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// Sample fallback data — used when server-side API calls fail (IPv6 limitation)
const SAMPLE_GRANTS = [
  {
    title: "Community Development Block Grant 2026",
    funderName: "U.S. Department of Housing and Urban Development",
    funderType: "government",
    amount: 500000,
    deadline: "2026-09-30",
    category: "operating",
    eligibility: "Nonprofits serving low-to-moderate income communities",
    description:
      "Funding for community development activities including housing rehabilitation, public services, and economic development projects that benefit low and moderate-income persons.",
    requirements:
      "Must be a 501(c)(3). 25% matching funds required. Detailed community needs assessment required.",
    sourceUrl: "https://simpler.grants.gov/opportunity/009984f3",
    sourceId: "HUD-CDBG-2026",
  },
  {
    title: "Youth Education & Development Grant",
    funderName: "The Ford Foundation",
    funderType: "foundation",
    amount: 150000,
    deadline: "2026-10-15",
    category: "program",
    eligibility: "Nonprofits working in education, youth development, or workforce readiness",
    description:
      "Supports organizations providing educational opportunities and career development for underserved youth ages 14-24.",
    requirements:
      "Must serve at least 100 youth annually. Measurable outcomes for college readiness or job placement required.",
    sourceUrl: "https://www.fordfoundation.org/work/our-grants/explore-our-grants/",
    sourceId: "FORD-YOUTH-2026",
  },
  {
    title: "Environmental Justice Small Grants Program",
    funderName: "Environmental Protection Agency",
    funderType: "government",
    amount: 75000,
    deadline: "2026-08-01",
    category: "program",
    eligibility: "Community-based nonprofits addressing environmental and public health issues",
    description:
      "Supports projects addressing environmental and public health issues in underserved communities. Focus: air quality, water quality, food access, climate resilience.",
    requirements: "Project must be in an underserved community. Environmental outcome metrics required.",
    sourceUrl: "https://www.epa.gov/environmentaljustice/environmental-justice-small-grants-program",
    sourceId: "EPA-EJ-2026",
  },
  {
    title: "Nonprofit Capacity Building Grant",
    funderName: "Bank of America Charitable Foundation",
    funderType: "corporate",
    amount: 50000,
    deadline: "2026-11-01",
    category: "capacity_building",
    eligibility: "Small- to medium-sized nonprofits with annual revenue under $2M",
    description:
      "Strengthens nonprofit organizations through investments in leadership development, strategic planning, technology, and financial management.",
    requirements: "Must have operated 3+ years. Grant must be for capacity building, not direct services.",
    sourceUrl: "https://www.bankofamerica.com/philanthropic/foundation/",
    sourceId: "BOA-CAPACITY-2026",
  },
  {
    title: "Arts & Culture Innovation Fund",
    funderName: "National Endowment for the Arts",
    funderType: "government",
    amount: 100000,
    deadline: "2026-12-01",
    category: "program",
    eligibility: "Nonprofit arts organizations and community-based cultural programs",
    description:
      "Supports artistic excellence, creativity, and innovation. Priority to programs reaching underserved populations.",
    requirements: "1:1 matching funds required. Final report with audience demographics and impact assessment.",
    sourceUrl: "https://www.arts.gov/grants/grants-for-arts-projects",
    sourceId: "NEA-ARTS-2026",
  },
  {
    title: "Food Security & Nutrition Access Grant",
    funderName: "Walmart Foundation",
    funderType: "corporate",
    amount: 200000,
    deadline: "2026-09-15",
    category: "program",
    eligibility: "Nonprofits addressing food insecurity and nutrition education",
    description:
      "Funds organizations working to increase access to healthy food, provide nutrition education, and strengthen local food systems in underserved communities.",
    requirements: "Must serve USDA-designated food desert or low-income community. Track meals and nutrition outcomes.",
    sourceUrl: "https://walmart.org/what-we-fund/",
    sourceId: "WALMART-FOOD-2026",
  },
];

// GET /api/grants — now provides the API key and URL for client-side fetching
export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Check which grants user has saved
  const organization = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
    include: {
      grants: {
        select: { grantId: true, grant: { select: { sourceId: true } }, isInterested: true },
      },
    },
  });

  const savedSourceIds = new Set(
    organization?.grants
      .filter((s) => s.isInterested)
      .map((s) => s.grant?.sourceId)
      .filter(Boolean) || []
  );

  // Return config for client-side fetching + sample fallback
  return NextResponse.json({
    grants: [],
    config: {
      apiUrl: "https://api.simpler.grants.gov/v1/opportunities/search",
      apiKey: process.env.GRANTS_GOV_API_KEY || "",
    },
    sampleGrants: SAMPLE_GRANTS,
    savedSourceIds: [...savedSourceIds],
    source: "client",
  });
}
