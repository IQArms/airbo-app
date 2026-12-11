import type { AirBoEvent } from "./local-events";
import type { ReflectionSnapshot } from "../assessment/reflection-history";
import type { Program } from "../programs/types";

export interface ProgramPerformance { programId: string; title: string; category: string; recommendationsGenerated: number; recommended: number; starts: number; completions: number; practices: number; recommendationAcceptanceRate: number; completionRate: number; practiceCompletionRate: number; }
export type PilotInsightKind = "high-acceptance-low-completion" | "low-acceptance" | "high-completion" | "insufficient-data";
export interface PilotInsight { kind: PilotInsightKind; programId: string; title: string; message: string; }
export interface ReflectionOutcome { baseline: number; latest: number; delta: number; categoryDeltas: Record<string, number>; }

function programId(event: AirBoEvent) { return String(event.metadata?.programId ?? ""); }

export function aggregateProgramPerformance(events: AirBoEvent[], publishedPrograms: Program[]): ProgramPerformance[] {
  return publishedPrograms.filter((program) => program.contentStatus !== "planned").map((program) => {
    const related = events.filter((event) => programId(event) === program.id);
    const starts = related.filter((event) => event.name === "VIDEO_STARTED").length;
    const recommendationsGenerated = related.filter((event) => event.name === "recommendation_generated").length;
    const completions = related.filter((event) => event.name === "VIDEO_COMPLETED").length;
    const practices = related.filter((event) => event.name === "PRACTICE_COMPLETED").length;
    return { programId: program.id, title: program.title, category: program.category, recommendationsGenerated, recommended: recommendationsGenerated, starts, completions, practices, recommendationAcceptanceRate: recommendationsGenerated ? Math.round((starts / recommendationsGenerated) * 100) : 0, completionRate: starts ? Math.round((completions / starts) * 100) : 0, practiceCompletionRate: starts ? Math.round((practices / starts) * 100) : 0 };
  });
}

export function derivePilotInsights(metrics: ProgramPerformance[]): PilotInsight[] {
  return metrics.flatMap((metric): PilotInsight[] => {
    if (!metric.starts && !metric.recommendationsGenerated) return [{ kind: "insufficient-data" as const, programId: metric.programId, title: metric.title, message: "Még nincs elegendő aktivitási adat." }];
    if (metric.recommendationsGenerated > 20 && metric.recommendationAcceptanceRate < 15) return [{ kind: "low-acceptance" as const, programId: metric.programId, title: metric.title, message: "Sok ajánlásból kevés programindítás lett; érdemes a bemutatást és a kontextust átnézni." }];
    if (metric.starts >= 5 && metric.recommendationAcceptanceRate >= 50 && metric.practiceCompletionRate < 40) return [{ kind: "high-acceptance-low-completion" as const, programId: metric.programId, title: metric.title, message: "A programot sokan elkezdik, de kevesebben jelölik teljesítettnek." }];
    if (metric.starts >= 5 && metric.practiceCompletionRate >= 70) return [{ kind: "high-completion" as const, programId: metric.programId, title: metric.title, message: "A program magas gyakorlati teljesítést hoz; érdemes kiemelt tartalomként kezelni." }];
    return [];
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
