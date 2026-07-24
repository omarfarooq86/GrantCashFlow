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
};

export default nextConfig;
