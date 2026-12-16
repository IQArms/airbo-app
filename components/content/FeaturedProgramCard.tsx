import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Play } from "lucide-react";
import type { Program } from "@/lib/programs";
import { imageAssets } from "@/src/data/image-assets";

const visuals = { Breathing: imageAssets.breathing, Focus: imageAssets.checkin, Movement: imageAssets.movement, Recovery: imageAssets.habits };
const categoryLabels = { Breathing: "Légzés", Focus: "Fókusz", Movement: "Mozgás", Recovery: "Regeneráció" };

export function FeaturedProgramCard({ program }: { program: Program }) {
  return <Link href={`/programs/${program.id}`} className="group overflow-hidden rounded-3xl bg-ink text-white shadow-soft transition hover:-translate-y-1"><div className="relative flex h-40 items-end overflow-hidden p-5"><Image src={visuals[program.category]} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-75 transition group-hover:scale-105" /><div className="absolute inset-0 bg-ink/25" /><span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white text-ink"><Play size={19} fill="currentColor" /></span><span className="relative ml-auto rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-ink/70"><Clock3 size={12} className="mr-1 inline" />Program hossza: {program.durationMinutes} perc</span></div><div className="p-5"><div className="flex items-center justify-between text-xs font-bold uppercase tracking-[.14em] text-mint"><span>{categoryLabels[program.category]}</span><ArrowUpRight size={15} /></div><h3 className="mt-2 text-xl font-semibold">{program.title}</h3><p className="mt-2 text-sm leading-6 text-white/60">{program.description}</p>{program.recommendationRationale && <p className="mt-4 rounded-2xl bg-white/10 p-3 text-xs leading-5 text-white/75">Miért ezt ajánljuk? {program.recommendationRationale}</p>}{program.recommendationMapping?.length ? <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/45">Illeszkedő dimenzió: {program.recommendationMapping.join(" · ")}</p> : null}</div></Link>;
}
