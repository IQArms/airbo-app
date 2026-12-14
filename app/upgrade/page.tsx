import Link from "next/link";
import { ArrowLeft, LockKeyhole, Sparkles } from "lucide-react";
import { getCurrentAccess } from "@/src/lib/access/access";
import { planLabels, type AccessFeature } from "@/src/lib/access/plans";

const featureLabels: Record<AccessFeature, string> = {
  assessment: "Energiafelmérés",
  program_library: "Programkönyvtár",
  personal_recommendations: "Személyes ajánlások",
  energy_journey: "Energiaút",
  activity_history: "Aktivitási előzmények",
  reflection_retest: "Újramérés",
  advanced_insights: "Haladó insightok",
  organization_dashboard: "Szervezeti dashboard",
  admin_tools: "Admin funkciók",
};

export default async function UpgradePage({ searchParams }: { searchParams: Promise<{ feature?: string }> }) {
  const access = await getCurrentAccess();
  const { feature } = await searchParams;
  const label = featureLabels[feature as AccessFeature] ?? "Ez a funkció";

  return (
    <main className="min-h-screen bg-mist px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/app" className="inline-flex items-center gap-2 text-sm font-semibold text-ink/60"><ArrowLeft size={16} /> Vissza az irányítópultra</Link>
        <section className="mt-10 rounded-[2rem] bg-white p-8 shadow-soft sm:p-12">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-mint/40 text-ink"><LockKeyhole size={24} /></div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-coral">Csomagszinthez kötött funkció</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-.04em]">{label}</h1>
          <p className="mt-5 text-lg leading-8 text-ink/60">Ez a funkció a jelenlegi <strong className="text-ink">{planLabels[access.plan]}</strong> csomagodban még nem érhető el.</p>
          <div className="mt-8 rounded-3xl bg-ink p-6 text-white"><div className="flex items-center gap-2 font-semibold"><Sparkles size={17} className="text-mint" /> Szeretnél többet kihozni az Energy Journey-ből?</div><p className="mt-3 text-sm leading-6 text-white/60">A hozzáférési szinteket később személyre szabottan is be tudjuk állítani.</p></div>
          <Link href="/profile" className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 font-semibold text-white">Csomagom megtekintése</Link>
        </section>
      </div>
    </main>
  );
}
