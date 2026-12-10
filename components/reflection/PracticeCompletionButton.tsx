"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics/local-events";
export function PracticeCompletionButton({ programId, title }: { programId: string; title: string }) { const [done, setDone] = useState(false); async function complete() { setDone(true); trackEvent("PRACTICE_COMPLETED", { programId }); await fetch("/api/activity", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "PRACTICE_COMPLETED", title, description: "Practice completed", metadata: { programId } }) }).catch(() => undefined); } return <button onClick={complete} disabled={done} className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold ${done ? "bg-sage text-ink" : "bg-ink text-white"}`}>{done ? <><Check size={16}/> Megcsináltam</> : "Megcsináltam"}</button>; }
