import Link from "next/link";
import { ArrowUpRight, Clock3, Play } from "lucide-react";
import type { ContentAsset } from "@/src/data/content";

export function VideoCard({ asset }: { asset: ContentAsset }) {
  return <Link href={asset.path} className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"><div className="relative flex h-36 items-end bg-mint p-4"><div className="absolute -right-7 -top-8 h-32 w-32 rounded-full bg-white/25" /><span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-white text-ink shadow-sm"><Play size={18} fill="currentColor" /></span>{asset.duration && <span className="relative ml-auto rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-ink/70"><Clock3 size={12} className="mr-1 inline" />{asset.duration} perc</span>}</div><div className="p-5"><div className="flex items-center justify-between text-xs font-bold uppercase tracking-[.14em] text-coral"><span>Video</span><ArrowUpRight size={15} /></div><h3 className="mt-2 text-lg font-semibold">{asset.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/55">{asset.description}</p></div></Link>;
}
