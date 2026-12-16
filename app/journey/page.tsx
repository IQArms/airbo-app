"use client";

import Link from "next/link";
import { ArrowLeft, Leaf, ShieldCheck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CategoryRadar } from "@/components/journey/CategoryRadar";
import { EnergyTrendChart } from "@/components/journey/EnergyTrendChart";
import { JourneySummary } from "@/components/journey/JourneySummary";
import { PersonaTimeline } from "@/components/journey/PersonaTimeline";
import { filterHistoryByWindow, loadAssessmentHistory, sampleHistory, type AssessmentSnapshot, type JourneyWindow } from "@/lib/journey";
import { getParticipationSummary, loadProgramCompletions, type ProgramCompletion } from "@/lib/completions";
import { ProgramHistoryCard } from "@/components/completion/ProgramHistoryCard";
import { ProgramStreakCard } from "@/components/completion/ProgramStreakCard";
import { WeeklyParticipationChart } from "@/components/completion/WeeklyParticipationChart";
import { getRecentActivity, type ActivityEvent } from "@/src/lib/activity";
import { RecentActivityFeed } from "@/components/activity/RecentActivityFeed";

const windows: JourneyWindow[] = [7, 30, 90];

export default function JourneyPage() {
  const [history, setHistory] = useState<AssessmentSnapshot[]>(sampleHistory);
  const [completions, setCompletions] = useState<ProgramCompletion[]>([]);
  const [windowDays, setWindowDays] = useState<JourneyWindow>(30);
  const [activity, setActivity] = useState<ActivityEvent[]>([]);
  useEffect(() => { const stored = loadAssessmentHistory(); if (stored.length > 0) setHistory(stored); setActivity(getRecentActivity()); const refresh = () => { setCompletions(loadProgramCompletions()); setActivity(getRecentActivity()); }; setCompletions(loadProgramCompletions()); window.addEventListener("airbo:completion-updated", refresh); return () => window.removeEventListener("airbo:completion-updated", refresh); }, []);
  const visibleHistory = useMemo(() => filterHistoryByWindow(history, windowDays), [history, windowDays]);
  const current = visibleHistory[visibleHistory.length - 1];
  const previous = visibleHistory[visibleHistory.length - 2] ?? current;
  const participation = getParticipationSummary(completions);
  if (!current || !previous) return null;
  return <main className="min-h-screen bg-mist"><header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-10"><Link href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-mint"><Leaf size={21} /></span><span><span className="block text-lg font-bold">air-bo</span><span className="block text-[10px] font-semibold uppercase tracking-[.22em] text-ink/45">energia platform</span></span></Link><Link href="/" className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-semibold text-ink/65"><ArrowLeft size={16} /> Áttekintés</Link></header><section className="grid-paper mx-auto max-w-[1440px] px-6 pb-10 pt-8 lg:px-10"><div className="max-w-3xl"><div className="text-xs font-bold uppercase tracking-[.16em] text-coral">Személyes energiaút</div><h1 className="mt-3 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Lásd, hogyan változik a munkanapod ritmusa.</h1><p className="mt-5 text-lg leading-8 text-ink/60">Az energiaindex és az energiaperszónád alakulása egy helyen. Minden adat helyben, a böngésződben marad.</p></div><div className="mt-8 flex flex-wrap items-center justify-between gap-4"><div className="flex rounded-full border border-ink/10 bg-white p-1">{windows.map((days) => <button key={days} onClick={() => setWindowDays(days)} className={`rounded-full px-4 py-2 text-sm font-semibold ${windowDays === days ? "bg-ink text-white" : "text-ink/55"}`}>{days} nap</button>)}</div><div className="flex items-center gap-2 text-xs text-ink/50"><ShieldCheck size={16} className="text-mint" /> Helyi, személyes előzmények</div></div></section><section className="mx-auto max-w-[1440px] space-y-6 px-6 pb-20 lg:px-10"><JourneySummary current={current} previous={previous} /><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-3xl bg-white p-5 shadow-sm"><div className="text-sm text-ink/50">Befejezett programok</div><div className="mt-3 text-3xl font-semibold">{participation.totalProgramsCompleted}</div></div><ProgramStreakCard streak={participation.currentStreak} /><div className="rounded-3xl bg-coral/15 p-5"><div className="text-sm text-ink/55">Befektetett percek</div><div className="mt-3 text-3xl font-semibold">{participation.minutesInvested}</div><div className="mt-2 text-sm text-ink/50">helyi programelőzmények</div></div></div><div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]"><div className="rounded-4xl bg-white p-6 shadow-soft sm:p-8"><div className="mb-5"><h2 className="text-2xl font-semibold">Energiaindex-trend</h2><p className="mt-1 text-sm text-ink/50">Az energiaindex változása a kiválasztott időszakban</p></div><EnergyTrendChart history={visibleHistory} /></div><div className="rounded-4xl bg-white p-6 shadow-soft sm:p-8"><div className="mb-5"><h2 className="text-2xl font-semibold">Kategóriák alakulása</h2><p className="mt-1 text-sm text-ink/50">A legutóbbi energiaképed kategóriái</p></div><CategoryRadar scores={current.categoryScores} /></div></div><div className="rounded-4xl bg-white p-6 shadow-soft sm:p-8"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-2xl font-semibold">Heti részvétel</h2><p className="mt-1 text-sm text-ink/50">Az elmúlt hét programaktivitása</p></div></div><WeeklyParticipationChart activity={participation.weeklyActivity} /></div><div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><div className="rounded-4xl bg-white p-6 shadow-soft sm:p-8"><h2 className="mb-6 text-2xl font-semibold">Energiaperszóna idővonala</h2><PersonaTimeline history={visibleHistory} /></div><div className="rounded-4xl bg-sage/50 p-6 sm:p-8"><h2 className="text-2xl font-semibold">Programelőzmények</h2><div className="mt-5 space-y-3">{completions.length > 0 ? completions.slice(0, 4).map((completion) => <ProgramHistoryCard key={completion.id} completion={completion} />) : <div className="rounded-3xl bg-white/70 p-5 text-sm leading-6 text-ink/60">Még nincs befejezett programod. A Videótár bármelyik programjánál elmentheted a teljesítést.</div>}</div></div></div></section></main>;
}
