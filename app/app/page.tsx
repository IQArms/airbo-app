import Link from "next/link";
import { ArrowRight, BarChart3, Compass, Sparkles } from "lucide-react";
import { requireSession } from "@/src/lib/auth/session";
import { ActivityRepository, AssessmentRepository, JourneyRepository, ProfileRepository } from "@/src/lib/repositories";
import { VideoPlayerCard } from "@/components/videos/VideoPlayerCard";
import { programs } from "@/lib/programs";
import { recommendPrograms } from "@/lib/programs/recommendation-service";
import type { ProgramPersona } from "@/lib/programs/types";
import type { CategoryScores } from "@/lib/assessment/types";

export const dynamic = "force-dynamic";

export default async function MemberAreaPage() {
  const session = await requireSession();
  const userId = session.user?.id;
  if (!userId) throw new Error("AUTH_REQUIRED");
  const [profile, snapshots, journey, activities] = await Promise.all([
    ProfileRepository.getByUserId(userId),
    AssessmentRepository.listSnapshots(userId),
    JourneyRepository.get(userId),
    ActivityRepository.list(userId, 5),
  ]);
  const latest = snapshots.at(-1);
  const todayProgram = latest
    ? recommendPrograms(latest.persona as ProgramPersona, latest.categoryScores as unknown as CategoryScores, 1)[0] ?? programs[0]
    : programs[0];
  return <main className="min-h-screen bg-mist"><section className="grid-paper mx-auto max-w-[1440px] px-6 pb-10 pt-8 lg:px-10"><div className="flex flex-wrap items-end justify-between gap-6"><div><div className="text-xs font-bold uppercase tracking-[.16em] text-coral">{latest ? "Energiaút · 1. nap" : "Tagi irányítópult"}</div><h1 className="mt-3 text-5xl font-semibold tracking-[-.05em]">{latest ? "Üdv újra!" : "A saját energiád, egy helyen."}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-ink/60">Szia, {profile?.user.name ?? session.user?.email}. A következő egyszerű lépés mindig kéznél van.</p></div><div className="rounded-4xl bg-ink p-6 text-white"><div className="text-sm text-white/50">Jelenlegi energiaprofil</div><div className="mt-2 text-2xl font-semibold">{profile?.currentPersona ?? "Még nincs felismerés"}</div><div className="mt-3 text-sm text-mint">Energiaindex · {profile?.latestEnergyIndex ?? "—"}</div></div></div></section><section className="mx-auto max-w-[1440px] space-y-6 px-6 pb-20 lg:px-10"><div className="grid gap-4 sm:grid-cols-4">{[["Felmérések",profile?.assessmentsCompleted ?? 0],["Programok",profile?.programsCompleted ?? 0],["Percek",profile?.minutesInvested ?? 0],["Fejlődési út",journey ? "Aktív" : "Kész"]].map(([label,value])=><div key={String(label)} className="rounded-3xl bg-white p-5 shadow-soft"><div className="text-sm text-ink/50">{label}</div><div className="mt-2 text-3xl font-semibold">{value}</div></div>)}</div><div className="rounded-4xl bg-white p-6 shadow-soft"><div className="mb-5 flex items-center justify-between"><div><div className="text-xs font-bold uppercase tracking-[.14em] text-coral">Mai ajánlott program</div><h2 className="mt-1 text-2xl font-semibold">Egy rövid következő lépés</h2></div><Link href="/videos" className="text-sm font-bold text-coral">Összes videó <ArrowRight size={15} className="inline"/></Link></div><VideoPlayerCard program={todayProgram}/></div><div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><div className="rounded-4xl bg-white p-6 shadow-soft"><div className="mb-5 flex items-center justify-between"><h2 className="text-2xl font-semibold">Legutóbbi aktivitás</h2><Link href="/activity" className="text-sm font-bold text-coral">Összes <ArrowRight size={15} className="inline"/></Link></div>{activities.length ? <div className="space-y-4">{activities.map(event=><div key={event.id}><div className="font-semibold">{event.title}</div><p className="text-sm text-ink/55">{event.description}</p></div>)}</div> : <p className="text-ink/55">Az első aktivitásod itt jelenik meg.</p>}</div><div className="rounded-4xl bg-white p-6 shadow-soft"><div className="flex items-center justify-between"><h2 className="text-2xl font-semibold">Következő lépés</h2><Sparkles className="text-coral"/></div><p className="mt-3 leading-7 text-ink/60">A legutóbbi ajánlásaid várnak rád.</p><Link href="/recommendations" className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white">Ajánlásaim <ArrowRight size={16}/></Link></div></div><div className="grid gap-5 md:grid-cols-3"><DashboardCard href="/assessment" icon={<Compass/>} title="Új felmérés" text="Frissítsd az energiafelismerésedet."/><DashboardCard href="/recommendations" icon={<Sparkles/>} title="Ajánlásaim" text="Személyre szabott programok."/><DashboardCard href="/journey" icon={<BarChart3/>} title="Fejlődési utam" text="Kövesd a fejlődési ívedet."/></div></section></main>;
}
function DashboardCard({href,icon,title,text}:{href:string;icon:React.ReactNode;title:string;text:string}) { return <Link href={href} className="rounded-3xl bg-white p-6 shadow-soft transition hover:-translate-y-1"><div className="text-coral">{icon}</div><h2 className="mt-5 text-xl font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-ink/55">{text}</p></Link>; }
