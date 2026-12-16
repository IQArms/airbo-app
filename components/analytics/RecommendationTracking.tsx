"use client";
import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics/local-events";
import type { Program } from "@/lib/programs";
export function RecommendationTracking({ programs }: { programs: Program[] }) { const tracked = useRef(new Set<string>()); useEffect(() => { programs.forEach((program) => { if (tracked.current.has(program.id)) return; tracked.current.add(program.id); const recommendationId = `recommendation-${program.id}`; trackEvent("recommendation_generated", { programId: program.id, recommendationId }, { recommendationId, programId: program.id }); }); }, [programs]); return null; }
