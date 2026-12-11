"use client";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/local-events";
import type { Program } from "@/lib/programs";
export function RecommendationTracking({ programs }: { programs: Program[] }) { useEffect(() => { programs.forEach((program) => trackEvent("recommendation_generated", { programId: program.id })); }, [programs]); return null; }
