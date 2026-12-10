import Link from "next/link";
import { ArrowUpRight, FileText, Image as ImageIcon } from "lucide-react";
import type { ContentAsset } from "@/src/data/content";

export function ContentCard({ asset }: { asset: ContentAsset }) {
  const Icon = asset.type === "article" ? FileText : ImageIcon;
  return <Link href={asset.path} className="group rounded-3xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage text-ink"><Icon size={20} /></span><ArrowUpRight size={17} className="text-coral transition group-hover:translate-x-0.5" /></div><div className="mt-5 text-xs font-bold uppercase tracking-[.14em] text-coral">{asset.type === "article" ? "Guide" : "Visual"}</div><h3 className="mt-2 text-lg font-semibold tracking-tight">{asset.title}</h3><p className="mt-2 text-sm leading-6 text-ink/55">{asset.description}</p></Link>;
}
