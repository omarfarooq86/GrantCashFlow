import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import { QueryProvider } from "@/components/providers/query-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { PaddleProvider } from "@/components/providers/paddle-provider";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import { OrganizationSchema, SoftwareAppSchema, WebSiteSchema } from "@/components/seo/schema";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "GrantCashFlow — AI Grant Writing for Nonprofits",
  description:
    "Find grants, draft proposals with AI, and manage your pipeline — built for small nonprofits.",
  keywords: ["grant writing", "AI grant writer", "nonprofit grants", "grant management"],
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL("https://www.grantcashflow.com"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "GrantCashFlow — AI-Powered Grant Writing",
    description: "Find grants, draft proposals with AI, and manage your grant pipeline.",
    url: "https://www.grantcashflow.com",
    siteName: "GrantCashFlow",
    type: "website",
    images: [
      {
        url: "https://www.grantcashflow.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "GrantCashFlow — AI-Powered Grant Writing for Nonprofits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrantCashFlow — AI-Powered Grant Writing",
    description: "Find grants, draft proposals with AI, and manage your grant pipeline.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <OrganizationSchema />
        <SoftwareAppSchema />
        <WebSiteSchema />
        <AuthProvider>
          <QueryProvider>
          <PaddleProvider>
            {children}
            <Toaster position="top-center" richColors closeButton />
            <Analytics />
          </PaddleProvider>
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
