"use client";
import { Info } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics/local-events";
export function EnergyIndexInfo() { const [open, setOpen] = useState(true); return <section className="mt-5 rounded-3xl border border-ink/10 bg-mist/80 p-4"><button className="flex w-full items-center gap-2 text-left text-sm font-bold" onClick={() => { setOpen((value) => !value); if (!open) trackEvent("ENERGY_INDEX_INFO_OPENED"); }} aria-expanded={open}><Info size={17} className="text-coral"/> Mit jelent ez?</button>{open && <p className="mt-3 text-sm leading-6 text-ink/60">Az Energy Index az Air-Bo önbevallásos kérdőívére adott válaszaidból számított személyes mutató. Az energia, a fókusz, a regeneráló ritmus és a munkanapi szokások mintáira hívja fel a figyelmet. Nem orvosi, diagnosztikai vagy klinikai mérés.</p>}</section>; }
