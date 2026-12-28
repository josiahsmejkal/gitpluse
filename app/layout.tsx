import type { Metadata } from "next";
import "./globals.css";
import "./refinements.css";
import "./themes.css";
import { SiteFooter } from "@/components/ui/site-footer";
import { ScrollMotion } from "@/components/effects/scroll-motion";
import { PulseGrid } from "@/components/effects/pulse-grid";
import { ThemeProvider } from "@/components/theme/theme-provider";
export const metadata: Metadata = { title: "GitPulse — Developer activity badges", description: "Turn public GitHub activity into a dynamic developer badge." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider/><PulseGrid/><div className="site-content"><a className="skip-link" href="#main-content">Skip to content</a><ScrollMotion/>{children}<SiteFooter/></div></body></html>;
}
