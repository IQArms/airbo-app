import { Check, Clock3 } from "lucide-react";
import type { ProgramCompletion } from "@/lib/completions";
import { getProgramById } from "@/lib/programs";

export function ProgramHistoryCard({ completion }: { completion: ProgramCompletion }) { const program = getProgramById(completion.programId); return <div className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-mint"><Check size={19} /></span><div className="min-w-0 flex-1"><div className="truncate font-semibold">{program?.title ?? "Completed program"}</div><div className="mt-1 text-xs text-ink/50">{completion.completedAt.toLocaleDateString("hu-HU")} · <Clock3 size={12} className="inline" /> {completion.durationCompleted} perc</div></div><span className="rounded-full bg-sage/60 px-3 py-1 text-xs font-bold">{completion.completionRate}%</span></div>; }
