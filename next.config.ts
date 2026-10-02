import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production optimizations for Lighthouse score
  compress: true,
  poweredByHeader: false,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Experimental optimizations
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-icons",
      "date-fns",
    ],
  },

  // Enable React strict mode for development
  reactStrictMode: true,

  // Security & caching headers
  async headers() {
    return [
      // Cache public marketing pages at CDN level.
      // Nothing account-specific may appear in this list's *inclusions* — the
      // negative lookahead must exclude every authenticated or payment route,
      // or it would be served from cache to the wrong visitor.
      {
        source: "/((?!dashboard|api|onboarding|welcome|register|login|checkout).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      // Security headers for all pages
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
