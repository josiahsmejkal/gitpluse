import type { Metadata } from "next";
import "./globals.css";
import "./refinements.css";
<<<<<<< HEAD
import { SiteFooter } from "@/components/ui/site-footer";
import { ScrollMotion } from "@/components/effects/scroll-motion";
import { PulseGrid } from "@/components/effects/pulse-grid";
=======
import { SiteFooter } from "@/components/site-footer";
import { ScrollMotion } from "@/components/scroll-motion";
import { PulseGrid } from "@/components/pulse-grid";
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
export const metadata: Metadata = { title: "GitPulse — Developer activity badges", description: "Turn public GitHub activity into a dynamic developer badge." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><PulseGrid/><div className="site-content"><ScrollMotion/>{children}<SiteFooter/></div></body></html>;
}
