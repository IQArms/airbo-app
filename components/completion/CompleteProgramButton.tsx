"use client";

import { Check, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { hasCompletedProgram, saveProgramCompletion } from "@/lib/completions";

export function CompleteProgramButton({ programId, durationMinutes }: { programId: string; durationMinutes: number }) {
  const [completed, setCompleted] = useState(false);
  const [started, setStarted] = useState(false);
  useEffect(() => setCompleted(hasCompletedProgram(programId)), [programId]);
  function complete() { saveProgramCompletion({ id: `${programId}-${Date.now()}`, programId, completedAt: new Date(), durationCompleted: durationMinutes, completionRate: 100 }); setCompleted(true); setStarted(false); window.dispatchEvent(new CustomEvent("airbo:completion-updated")); }
  if (completed) return <button disabled className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-mint px-5 py-3.5 text-sm font-bold text-ink"><Check size={17} /> Teljesítve</button>;
  if (started) return <button onClick={complete} className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-coral px-5 py-3.5 text-sm font-bold text-white transition hover:bg-coral/85"><Check size={17} /> Befejezettként jelölöm</button>;
  return <button onClick={() => setStarted(true)} className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-bold text-white transition hover:bg-ink/85"><Play size={16} fill="currentColor" /> Program indítása</button>;
}
