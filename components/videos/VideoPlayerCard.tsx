"use client";
import { useRef, useState } from "react";
import { Clock3, Play } from "lucide-react";
import type { Program } from "@/lib/programs/types";
import { VideoSafetyGate } from "@/components/trust/VideoSafetyGate";
import { PracticeCompletionButton } from "@/components/reflection/PracticeCompletionButton";
import { trackEvent } from "@/lib/analytics/local-events";
const categoryLabels: Record<string, string> = { Breathing: "Légzés", Focus: "Fókusz", Movement: "Mozgás", Recovery: "Regeneráció" };
export function VideoPlayerCard({ program }: { program: Program }) {
  const ref = useRef<HTMLVideoElement>(null); const [started, setStarted] = useState(false); const [playRequested, setPlayRequested] = useState(false); const recommendationId = `recommendation-${program.id}`;
  function startVideo() {
    const video = ref.current;
    if (!video) return;
    setPlayRequested(true);
    if (video.readyState >= 2) void video.play().catch(() => undefined);
  }
  async function track(type: "VIDEO_STARTED" | "VIDEO_COMPLETED") { trackEvent(type, { programId: program.id, recommendationId }, { programId: program.id, recommendationId }); await fetch("/api/activity", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type, title: program.title, description: type === "VIDEO_STARTED" ? "Videó elindítva" : "Videó befejezve", metadata: { programId: program.id, recommendationId, videoUrl: program.video.videoPath } }) }).catch(() => undefined); }
  return <VideoSafetyGate><div className="overflow-hidden rounded-3xl bg-white shadow-soft"><div className="relative aspect-video bg-ink"><video ref={ref} controls preload="metadata" aria-label={program.video.accessibilityLabel} poster={program.thumbnail} className="h-full w-full" onCanPlay={() => { if (playRequested) void ref.current?.play().catch(() => undefined); }} onPlay={() => { if (!started) { setStarted(true); void track("VIDEO_STARTED"); } }} onEnded={() => void track("VIDEO_COMPLETED")}><source src={program.video.videoPath} type="video/mp4" />{program.video.captionsUrl && <track kind="captions" src={program.video.captionsUrl} srcLang="hu" label="Magyar felirat" default />}</video>{!started && <button type="button" aria-label={`${program.title} lejátszása`} onClick={startVideo} className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 items-center justify-center rounded-full bg-white text-ink shadow-lg"><Play size={22} fill="currentColor" /></span></button>}</div><div className="p-5"><div className="flex items-center justify-between"><div><div className="text-xs font-bold uppercase tracking-[.14em] text-coral">{categoryLabels[program.category] ?? program.category}</div><h3 className="mt-1 text-lg font-semibold">{program.title}</h3></div><span className="text-sm font-semibold text-ink/55"><Clock3 size={14} className="mr-1 inline" />Program hossza: {program.durationMinutes} perc</span></div>{program.video.transcript && <details className="mt-4 rounded-2xl bg-mist p-4 text-sm"><summary className="cursor-pointer font-semibold">Narráció szövege</summary><p className="mt-3 whitespace-pre-line leading-6 text-ink/60">{program.video.transcript}</p></details>}<PracticeCompletionButton programId={program.id} title={program.title} /></div></div></VideoSafetyGate>;
}
