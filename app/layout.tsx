import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ProgramFeedbackFromPath } from "@/components/feedback/ProgramFeedbackPrompt";
import { PlatformDisclaimer } from "@/components/trust/PlatformDisclaimer";
import { ReflectionRetestWidget } from "@/components/reflection/ReflectionRetestWidget";
import { MainNavigation } from "@/components/navigation/MainNavigation";

export const metadata: Metadata = {
  title: "Air-Bo Energiaintelligencia",
  description: "Energiafelismerések jobb munkanapokhoz, beépített adatvédelemmel.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="hu"><body><MainNavigation/>{children}<ProgramFeedbackFromPath/><ReflectionRetestWidget/><PlatformDisclaimer/><Analytics/><SpeedInsights/></body></html>;
}
