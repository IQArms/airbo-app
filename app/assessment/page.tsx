"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Leaf } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { assessmentQuestions } from "@/lib/assessment/questions";
import { runAssessment } from "@/lib/assessment/assessment-engine";
import { imageAssets } from "@/src/data/image-assets";
import type { AssessmentAnswer } from "@/lib/assessment/types";
import { saveAssessmentHandoff } from "@/lib/assessment/handoff-storage";
import { trackEvent } from "@/lib/analytics/local-events";
import { recordActivity } from "@/src/lib/activity";

export default function AssessmentPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AssessmentAnswer>>({});
  const complete = step >= assessmentQuestions.length;
  const result = useMemo(() => complete ? runAssessment({ responses: assessmentQuestions.map((q) => ({ questionId: q.id, answer: answers[q.id] })) }) : null, [answers, complete]);

  if (complete && result) {
    return <AssessmentResult result={result} />;
  }

  const question = assessmentQuestions[step];
  const answer = answers[question.id];
  const choose = (value: AssessmentAnswer) => { setAnswers((current) => ({ ...current, [question.id]: value })); setTimeout(() => setStep((current) => current + 1), 120); };
  return <main className="min-h-screen bg-mist px-6 py-8 lg:px-10"><div className="mx-auto max-w-4xl"><Link href="/" className="flex items-center gap-3 text-sm font-bold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-mint"><Leaf size={20} /></span> air-bo</Link><div className="mt-12 grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-center"><div><div className="text-sm font-bold text-coral">{String(step + 1).padStart(2, "0")} / {assessmentQuestions.length}</div><h1 className="mt-4 text-4xl font-semibold tracking-[-.05em] sm:text-5xl">Öt perc, hogy jobban lásd a munkanapod ritmusát.</h1><p className="mt-5 leading-7 text-ink/60">Válaszolj az első benyomásod alapján. Nincs jó vagy rossz válasz.</p><div className="mt-8 h-2 rounded-full bg-ink/10"><div className="h-2 rounded-full bg-coral transition-all" style={{ width: `${(step / assessmentQuestions.length) * 100}%` }} /></div></div><div className="rounded-[2.5rem] bg-white p-7 shadow-sm sm:p-10"><div className="relative mb-8 h-40 overflow-hidden rounded-3xl"><Image src={imageAssets.checkin} alt="Rövid energia-reflexió" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div><div className="text-xs font-bold uppercase tracking-[.14em] text-ink/40">{question.category}</div><h2 className="mt-3 text-2xl font-semibold leading-tight">{question.prompt}</h2><div className="mt-7 grid gap-3">{[1, 2, 3, 4, 5].map((value) => <button key={value} onClick={() => choose(value as AssessmentAnswer)} className={`rounded-2xl border p-4 text-left text-sm font-semibold transition hover:border-coral ${answer === value ? "border-coral bg-coral/10" : "border-ink/10 bg-mist/60"}`}><span className="mr-3 text-coral">{value}</span>{value === 1 ? "Egyáltalán nem jellemző" : value === 5 ? "Teljesen jellemző" : ""}</button>)}</div></div></div></div></main>;
}

function AssessmentResult({ result }: { result: ReturnType<typeof runAssessment> }) {
  useEffect(() => { saveAssessmentHandoff(result); recordActivity("assessment_completed", { persona: result.persona, energyIndex: result.energyIndex }); recordActivity("persona_assigned", { persona: result.persona }); trackEvent("assessment_completed", { persona: result.persona, energyIndex: result.energyIndex }); trackEvent("assessment_handoff_created"); }, [result]);
  return <main className="min-h-screen bg-mist px-6 py-8 lg:px-10"><div className="mx-auto max-w-4xl"><Link href="/" className="flex items-center gap-3 text-sm font-bold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-mint"><Leaf size={20} /></span> air-bo</Link><section className="mt-12 grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><div className="relative min-h-[360px] overflow-hidden rounded-[2.5rem] bg-ink"><Image src={imageAssets.checkin} alt="Energia-reflexió egy világos munkahelyen" fill sizes="(max-width: 1024px) 100vw, 35vw" className="object-cover opacity-75" /><div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" /><div className="absolute bottom-7 left-7 text-white"><div className="text-sm text-white/60">A mai energia-insightod</div><div className="mt-2 text-3xl font-semibold">{result.persona}</div></div></div><div className="rounded-[2.5rem] bg-white p-8 shadow-sm"><div className="text-sm font-bold uppercase tracking-[.14em] text-coral">Energy Index · {result.energyIndex}</div><h1 className="mt-3 text-4xl font-semibold tracking-[-.05em]">Egy tisztább következő lépés.</h1><p className="mt-4 leading-7 text-ink/60">{result.explanation}</p><div className="mt-7 space-y-3">{result.recommendations.map((item) => <div key={item.id} className="flex gap-3 rounded-2xl bg-mist p-4"><Check className="mt-0.5 shrink-0 text-coral" size={18} /><div><div className="font-semibold">{item.title}</div><p className="mt-1 text-sm leading-6 text-ink/55">{item.description}</p></div></div>)}</div><div className="mt-8 rounded-3xl bg-sage/45 p-5"><h2 className="font-semibold">Szeretnéd megőrizni az eredményeidet?</h2><p className="mt-2 text-sm leading-6 text-ink/60">Kövesd az Energy Journey fejlődését, mentsd el az eredményeidet és kapj személyre szabott ajánlásokat.</p><div className="mt-4 flex flex-wrap gap-3"><Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white">Regisztráció <ArrowRight size={16} /></Link><Link href="/login" className="rounded-full border border-ink/10 bg-white px-5 py-3 text-sm font-bold">Belépés</Link></div></div></div></section></div></main>;
}
