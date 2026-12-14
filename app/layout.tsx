import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ProgramFeedbackFromPath } from "@/components/feedback/ProgramFeedbackPrompt";
import { PlatformDisclaimer } from "@/components/trust/PlatformDisclaimer";
import { ReflectionRetestWidget } from "@/components/reflection/ReflectionRetestWidget";
import { MainNavigation } from "@/components/navigation/MainNavigation";
import { auth } from "@/src/lib/auth/auth";
import { getCurrentAccess } from "@/src/lib/access/access";

export const metadata: Metadata = {
  title: "Air-Bo Energiaintelligencia",
  description: "Energiafelismerések jobb munkanapokhoz, beépített adatvédelemmel.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();
  const email = session?.user?.email ?? null;
  const adminEmails = (process.env.ADMIN_EMAILS ?? "").split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  const initialRole = email && adminEmails.includes(email.toLowerCase()) ? "admin" : null;
  const initialPlan = email ? (await getCurrentAccess()).plan : null;

  return <html lang="hu"><body><MainNavigation initialEmail={email} initialRole={initialRole} initialPlan={initialPlan}/>{children}<ProgramFeedbackFromPath/><ReflectionRetestWidget/><PlatformDisclaimer/><Analytics/><SpeedInsights/></body></html>;
}
