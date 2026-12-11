import type { AirBoEvent } from "./local-events";
import type { ReflectionSnapshot } from "../assessment/reflection-history";
import type { Program } from "../programs/types";

export interface ProgramPerformance { programId: string; title: string; category: string; recommendationsGenerated: number; recommended: number; starts: number; completions: number; practices: number; recommendationAcceptanceRate: number; completionRate: number; }
export interface ReflectionOutcome { baseline: number; latest: number; delta: number; categoryDeltas: Record<string, number>; }

function programId(event: AirBoEvent) { return String(event.metadata?.programId ?? ""); }

export function aggregateProgramPerformance(events: AirBoEvent[], publishedPrograms: Program[]): ProgramPerformance[] {
  return publishedPrograms.filter((program) => program.contentStatus !== "planned").map((program) => {
    const related = events.filter((event) => programId(event) === program.id);
    const starts = related.filter((event) => event.name === "VIDEO_STARTED").length;
    const recommendationsGenerated = related.filter((event) => event.name === "recommendation_generated").length;
    const completions = related.filter((event) => event.name === "VIDEO_COMPLETED").length;
    const practices = related.filter((event) => event.name === "PRACTICE_COMPLETED").length;
    return { programId: program.id, title: program.title, category: program.category, recommendationsGenerated, recommended: recommendationsGenerated, starts, completions, practices, recommendationAcceptanceRate: recommendationsGenerated ? Math.round((starts / recommendationsGenerated) * 100) : 0, completionRate: starts ? Math.round((completions / starts) * 100) : 0 };
  });
}

export function calculateReflectionOutcome(history: ReflectionSnapshot[]): ReflectionOutcome | null {
  if (!history.length) return null;
  const first = history[0]; const latest = history[history.length - 1];
  const categoryDeltas = Object.fromEntries(Object.keys(latest.categoryScores).map((key) => [key, latest.categoryScores[key as keyof typeof latest.categoryScores] - first.categoryScores[key as keyof typeof first.categoryScores]]));
  return { baseline: first.reflectionIndex, latest: latest.reflectionIndex, delta: latest.reflectionIndex - first.reflectionIndex, categoryDeltas };
}

export function toCsv(rows: Record<string, string | number>[]) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  return [headers.join(","), ...rows.map((row) => headers.map((header) => JSON.stringify(row[header] ?? "")).join(","))].join("\n");
}
