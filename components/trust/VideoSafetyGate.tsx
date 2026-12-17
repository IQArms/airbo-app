"use client";
import { useEffect, useState } from "react";
import { localStorageAccess } from "@/src/lib/persistence/local-storage-adapter";
import { trackEvent } from "@/lib/analytics/local-events";
const KEY = "airbo:video-safety-ack:v1";
const EVENT = "airbo-video-safety-acknowledged";
let acknowledgedInSession = false;
let gateClaimedInSession = false;

export function VideoSafetyGate({ children }: { children: React.ReactNode }) {
  const [ack, setAck] = useState(() => { if (typeof window === "undefined") return false; acknowledgedInSession = localStorageAccess.get(KEY) === "true"; return acknowledgedInSession; });
  const [ownsGate] = useState(() => { if (ack || acknowledgedInSession || gateClaimedInSession) return false; gateClaimedInSession = true; return true; });
  const [open, setOpen] = useState(ownsGate && !ack);
  useEffect(() => { const onAck = () => { setAck(true); setOpen(false); }; window.addEventListener(EVENT, onAck); return () => window.removeEventListener(EVENT, onAck); }, []);
  const acknowledge = () => { acknowledgedInSession = true; localStorageAccess.set(KEY, "true"); trackEvent("VIDEO_SAFETY_ACKNOWLEDGED"); window.dispatchEvent(new Event(EVENT)); };
  return <>{children}{open && !ack && !acknowledgedInSession && <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-5"><div role="dialog" aria-modal="true" aria-labelledby="video-safety-title" className="max-w-lg rounded-3xl bg-white p-7 shadow-2xl"><h2 id="video-safety-title" className="text-2xl font-semibold">Mielőtt elkezded</h2><p className="mt-4 text-sm leading-6 text-ink/65">Ezek általános workplace wellbeing és energiamenedzsment-gyakorlatok. Nem minősülnek orvosi kezelésnek, rehabilitációnak vagy terápiának. Ha fájdalmat, szédülést vagy kellemetlenséget tapasztalsz, állítsd le a gyakorlatot. Meglévő egészségügyi állapot esetén kérj megfelelő szakmai tanácsot.</p><div className="mt-6 flex justify-end gap-3"><button onClick={() => setOpen(false)} className="rounded-full border border-ink/10 px-5 py-3 text-sm font-bold">Mégsem</button><button onClick={acknowledge} className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white">Folytatás</button></div></div></div>}</>;
}
