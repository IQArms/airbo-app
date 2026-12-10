import Link from "next/link";
import { ArrowUpRight, Clock3, Play } from "lucide-react";
import type { Program } from "@/lib/programs";

export function FeaturedProgramCard({ program }: { program: Program }) {
  return <Link href={`/programs/${program.id}`} className="group overflow-hidden rounded-3xl bg-ink text-white shadow-soft transition hover:-translate-y-1"><div className="flex h-40 items-end bg-sage/80 p-5"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ink"><Play size={19} fill="currentColor" /></span><span className="ml-auto rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-ink/70"><Clock3 size={12} className="mr-1 inline" />{program.durationMinutes} perc</span></div><div className="p-5"><div className="flex items-center justify-between text-xs font-bold uppercase tracking-[.14em] text-mint"><span>{program.category}</span><ArrowUpRight size={15} /></div><h3 className="mt-2 text-xl font-semibold">{program.title}</h3><p className="mt-2 text-sm leading-6 text-white/60">{program.description}</p></div></Link>;
}
