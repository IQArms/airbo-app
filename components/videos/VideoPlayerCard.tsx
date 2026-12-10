"use client";
import { useRef, useState } from "react";
import { Clock3, Play } from "lucide-react";
import type { Program } from "@/lib/programs/types";
import { VideoSafetyGate } from "@/components/trust/VideoSafetyGate";
import { trackEvent } from "@/lib/analytics/local-events";

export function VideoPlayerCard({ program }: { program: Program }) {
  const ref = useRef<HTMLVideoElement>(null); const [started, setStarted] = useState(false);
  async function track(type: "VIDEO_STARTED" | "VIDEO_COMPLETED") { trackEvent(type); await fetch("/api/activity", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type, title: program.title, description: type === "VIDEO_STARTED" ? "Program started" : "Program completed", metadata: { programId: program.id, videoUrl: program.video.videoPath } }) }).catch(() => undefined); }
  return <VideoSafetyGate><div className="overflow-hidden rounded-3xl bg-white shadow-soft"><div className="relative aspect-video bg-ink"><video ref={ref} controls preload="metadata" poster={program.thumbnail ?? "/images/airbo/breathing-pause.png"} className="h-full w-full" onPlay={() => { if (!started) { setStarted(true); void track("VIDEO_STARTED"); } }} onEnded={() => void track("VIDEO_COMPLETED")}><source src={program.video.videoPath} type="video/mp4" /></video>{!started && <div className="pointer-events-none absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ink shadow-lg"><Play size={22} fill="currentColor" /></span></div>}</div><div className="flex items-center justify-between p-5"><div><div className="text-xs font-bold uppercase tracking-[.14em] text-coral">{program.category}</div><h3 className="mt-1 text-lg font-semibold">{program.title}</h3></div><span className="text-sm font-semibold text-ink/55"><Clock3 size={14} className="mr-1 inline" />{program.durationMinutes} perc</span></div></div></VideoSafetyGate>;
}
