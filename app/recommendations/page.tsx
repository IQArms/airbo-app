import Link from "next/link";
import { ArrowLeft, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { getFeaturedContent } from "@/src/data/content";
import { RecommendedContentGrid } from "@/components/content/RecommendedContentGrid";
import { RecommendationTracking } from "@/components/analytics/RecommendationTracking";
import { requireSession } from "@/src/lib/auth/session";
import { AssessmentRepository } from "@/src/lib/repositories";
import { recommendPrograms } from "@/lib/programs/recommendation-service";
import type { CategoryScores } from "@/lib/assessment/types";
import type { ProgramPersona } from "@/lib/programs/types";

const personaLabels: Record<string, string> = { "Stable Performer": "Stabil teljesítő", "Focus Builder": "Fókuszépítő", "Recovery Needed": "Regenerációra figyelő", "Energy Rebuilder": "Energiaépítő", "Growth Mode": "Fejlődési üzemmód", "Peak Performer": "Csúcsteljesítő" };

export default async function RecommendationsPage() {
  const session = await requireSession();
  const snapshots = session.user?.id ? await AssessmentRepository.listSnapshots(session.user.id) : [];
  const latest = snapshots.at(-1);
  const recommendedPrograms = latest ? recommendPrograms(latest.persona as ProgramPersona, latest.categoryScores as unknown as CategoryScores, 3) : [];
  const assessment = latest ? { persona: latest.persona as ProgramPersona, explanation: "A legutóbbi energiafelmérésed alapján összeállított következő lépések.", recommendations: recommendedPrograms.map((program) => ({ tags: program.tags })), dailyProgram: { steps: recommendedPrograms.map((program) => ({ program })) } } : null;
  const featured = assessment ? getFeaturedContent({ persona: assessment.persona, recommendationTags: assessment.recommendations.flatMap((item) => item.tags), programCategory: assessment.dailyProgram.steps[0]?.program.category }) : { programs: [], videos: [], content: [] };
  return <main className="min-h-screen bg-mist"><RecommendationTracking programs={featured.programs}/><header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-10"><Link href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-mint"><Leaf size={21}/></span><span className="font-bold">air-bo</span></Link><Link href="/" className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-semibold text-ink/65"><ArrowLeft size={16}/> Áttekintés</Link></header><section className="grid-paper mx-auto max-w-[1440px] px-6 pb-12 pt-8 lg:px-10"><div className="mb-5 inline-flex items-center gap-2 rounded-full bg-mint/30 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-ink/70"><Sparkles size={14}/> Személyes energiafolyam</div>{assessment ? <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"><div><h1 className="text-4xl font-semibold tracking-[-.05em] sm:text-6xl">A mai energia-insightod és a következő lépéseid.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-ink/60">A tartalmakat a persona, az ajánlási tagek és a programkategória alapján rendeztük neked.</p></div><div className="rounded-4xl bg-ink p-6 text-white shadow-soft"><div className="text-sm text-white/55">Mai energiaperszóna</div><div className="mt-2 text-3xl font-semibold">{personaLabels[assessment.persona] ?? assessment.persona}</div><div className="mt-3 max-w-xs text-sm leading-6 text-white/55">{assessment.explanation}</div><div className="mt-5 flex items-center gap-2 text-xs text-mint"><ShieldCheck size={15}/> Csak személyes ajánlások</div></div></div> : <div className="rounded-4xl bg-white p-8 shadow-soft"><h1 className="text-4xl font-semibold tracking-[-.05em]">Még nincs személyes ajánlásod.</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-ink/60">Töltsd ki az energiafelmérést, és az eredményed alapján összeállítjuk a következő lépéseidet.</p><Link href="/assessment" className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-bold text-white">Felmérés indítása</Link></div>}</section><section className="mx-auto max-w-[1440px] px-6 pb-20 lg:px-10"><RecommendedContentGrid programs={featured.programs} videos={featured.videos} content={featured.content}/></section></main>;
}
