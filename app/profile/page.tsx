import Link from "next/link";
import { getCurrentAccess } from "@/src/lib/access/access";
import { planFeatures, planLabels } from "@/src/lib/access/plans";

const featureLabels: Record<string, string> = { assessment: "Energiafelmérés", program_library: "Programkönyvtár", personal_recommendations: "Személyes ajánlások", energy_journey: "Energiaút", activity_history: "Aktivitási előzmények", reflection_retest: "Újramérés", advanced_insights: "Haladó insightok", organization_dashboard: "Szervezeti dashboard", admin_tools: "Admin funkciók" };

export default async function ProfilePage() {
  const access = await getCurrentAccess();
  if (!access.authenticated) return null;
  const features = [...new Set([...planFeatures[access.plan], ...access.entitlements])];
  return <main className="min-h-screen bg-mist p-6 lg:p-10"><div className="mx-auto max-w-4xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-coral">Saját profil</p><h1 className="mt-3 text-4xl font-semibold">Hozzáféréseim</h1><p className="mt-4 text-ink/60">Itt láthatod a jelenlegi Air-Bo szerepkörödet és csomagszintedet.</p><section className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-3xl bg-ink p-6 text-white shadow-soft"><p className="text-sm text-white/55">Csomagszint</p><h2 className="mt-2 text-3xl font-semibold">{planLabels[access.plan]}</h2></div><div className="rounded-3xl bg-white p-6 shadow-soft"><p className="text-sm text-ink/50">Szerepkör</p><h2 className="mt-2 text-3xl font-semibold">{access.role === "admin" ? "Admin" : "Felhasználó"}</h2></div></section><section className="mt-6 rounded-3xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold">Elérhető funkciók</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{features.map((feature) => <div key={feature} className="rounded-2xl bg-mint/30 px-4 py-3 font-semibold">✓ {featureLabels[feature] ?? feature}</div>)}</div></section><Link href="/app" className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 font-semibold text-white">Vissza az irányítópultra</Link></div></main>;
}
