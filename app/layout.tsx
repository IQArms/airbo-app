import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { PlatformDisclaimer } from "@/components/trust/PlatformDisclaimer";

export const metadata: Metadata = {
  title: "Air-Bo Energy Platform",
  description: "Energy intelligence for better workdays, with privacy built in.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="hu"><body>{children}<PlatformDisclaimer/><Analytics/><SpeedInsights/></body></html>;
}
