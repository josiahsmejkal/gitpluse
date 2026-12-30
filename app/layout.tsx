import type { Metadata } from "next";
import "./globals.css";
import "./refinements.css";
import "./themes.css";
import { SiteFooter } from "@/components/ui/site-footer";
import { ScrollMotion } from "@/components/effects/scroll-motion";
import { PulseGrid } from "@/components/effects/pulse-grid";
import { ScrollEdges } from "@/components/effects/scroll-edges";
import { ThemeProvider } from "@/components/theme/theme-provider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gitpluse.vercel.app";
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GitPulse — GitHub Profile Analysis",
    template: "%s | GitPulse",
  },
  description:
    "Analyze public GitHub profiles, repositories, languages, activity, and profile health with GitPulse.",
  applicationName: "GitPulse",
  keywords: [
    "GitHub profile analysis",
    "GitHub repository insights",
    "developer statistics",
    "GitHub language analysis",
    "profile health",
  ],
  authors: [{ name: "Josiah Smejkal" }],
  creator: "Josiah Smejkal",
  publisher: "GitPulse",
  category: "Developer Tools",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "GitPulse",
    title: "GitPulse — GitHub Profile Analysis",
    description:
      "Explore GitHub profiles, repositories, languages, activity, and profile health.",
  },
  twitter: {
    card: "summary",
    title: "GitPulse — GitHub Profile Analysis",
    description:
      "Explore GitHub profiles, repositories, languages, activity, and profile health.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "GitPulse",
    description:
      "Analyze public GitHub profiles, repositories, languages, activity, and profile health.",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    url: siteUrl,
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider />
        <PulseGrid />
        <div className="site-content">
          <a className="skip-link" href="#main-content">Skip to content</a>
          <ScrollMotion />
          {children}
          <SiteFooter />
        </div>
        <ScrollEdges />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
