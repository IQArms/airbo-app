"use client";
import { useEffect, useMemo, useState } from "react";
import { loadEvents, type AirBoEvent } from "@/lib/analytics/local-events";
import { isPrivacySafeEvent } from "@/lib/analytics/attribution";

function percent(value: number, total: number) { return total ? `${Math.round((value / total) * 100)}%` : "0%"; }
export default function AttributionDiagnosticsPage() {
  const [events, setEvents] = useState<AirBoEvent[]>([]);
  useEffect(() => setEvents(loadEvents()), []);
  const metrics = useMemo(() => {
    const attributed = events.filter((event) => Boolean(event.attribution?.userId || event.attribution?.anonymousVisitorId)).length;
    const anonymous = events.filter((event) => Boolean(event.attribution?.anonymousVisitorId)).length;
    const registered = events.filter((event) => Boolean(event.attribution?.userId)).length;
    const retests = events.filter((event) => event.name === "retest_completed");
    const retestAttributed = retests.filter((event) => Boolean(event.attribution?.previousAssessmentId && event.attribution?.assessmentId)).length;
    const unlinked = events.length - attributed;
    const privacySafe = events.filter(isPrivacySafeEvent).length;
    return { attributed, anonymous, registered, unlinked, retests, retestAttributed, privacySafe };
  }, [events]);
  return <main className="min-h-screen bg-mist p-6 lg:p-10"><div className="mx-auto max-w-5xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-coral">Admin diagnostics</p><h1 className="mt-3 text-4xl font-semibold">Analytics attribution health</h1><p className="mt-4 max-w-2xl text-sm leading-6 text-ink/60">Az események belső rendszerazonosítókon keresztül kapcsolódnak. Attribution eventekben nem tárolunk személyes adatot.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{[["Attributed",percent(metrics.attributed,events.length)],["Anonymous",percent(metrics.anonymous,events.length)],["Registered",percent(metrics.registered,events.length)],["Unlinked",percent(metrics.unlinked,events.length)],["Retest linked",percent(metrics.retestAttributed,metrics.retests.length)]].map(([label,value])=><div key={label} className="rounded-3xl bg-white p-5 shadow-soft"><div className="text-sm text-ink/50">{label}</div><div className="mt-2 text-2xl font-semibold">{value}</div></div>)}</div><section className="mt-6 rounded-3xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold">Validation</h2><p className="mt-2 text-sm text-ink/60">{metrics.privacySafe} / {events.length} esemény felel meg a privacy ellenőrzésnek.</p><p className="mt-4 text-xs text-ink/45">Az analytics attribution alapértelmezett megőrzési ideje 18 hónap. Az assessment rekordok ettől függetlenül megmaradnak.</p></section></div></main>;
}
