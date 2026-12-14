"use client";

import type { AssessmentSnapshot } from "@/lib/journey";

const personaLabels: Record<string, string> = { "Stable Performer": "Stabil teljesítő", "Focus Builder": "Fókuszépítő", "Recovery Needed": "Regenerációra figyelő", "Energy Rebuilder": "Energiaépítő", "Growth Mode": "Fejlődési üzemmód", "Peak Performer": "Csúcsteljesítő" };

export function PersonaTimeline({ history }: { history: AssessmentSnapshot[] }) {
  return <div className="space-y-4">{[...history].reverse().map((snapshot, index) => <div key={snapshot.id} className="flex items-start gap-4"><div className="flex flex-col items-center"><span className={`mt-1 h-3 w-3 rounded-full ${index === 0 ? "bg-coral ring-4 ring-coral/15" : "bg-mint"}`} />{index < history.length - 1 && <span className="mt-2 h-10 w-px bg-ink/10" />}</div><div className="-mt-1 flex flex-1 items-start justify-between gap-4"><div><div className="font-semibold">{personaLabels[snapshot.persona] ?? snapshot.persona}</div><div className="mt-1 text-sm text-ink/50">{snapshot.completedAt.toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" })}</div></div><div className="rounded-full bg-sage/60 px-3 py-1 text-sm font-bold text-ink/70">{snapshot.energyIndex}</div></div></div>)}</div>;
}
