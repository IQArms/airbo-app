import { programs } from "../programs";
import type { Program } from "../programs/types";
import type { WorkplaceReflectionResult } from "./workplace-reflection";

export interface ReflectionPractice { program: Program; reason: string; priority: "now" | "next"; }
export interface ReflectionProgramPlan { title: string; summary: string; practices: ReflectionPractice[]; }

export function createReflectionProgramPlan(result: WorkplaceReflectionResult): ReflectionProgramPlan {
  const signals: Array<{ category: keyof WorkplaceReflectionResult["categoryScores"]; weight: number; reason: string; }> = [
    { category: "energy", weight: 100 - result.categoryScores.energy, reason: "Rövid, munka közben is elvégezhető lendületváltás." },
    { category: "focus", weight: 100 - result.categoryScores.focus, reason: "A következő fontos lépés és a figyelmi visszatérés támogatása." },
    { category: "recovery", weight: 100 - result.categoryScores.recovery, reason: "Tudatos lezárás és munkablokkok közötti ritmusváltás." },
    { category: "movement", weight: 100 - result.categoryScores.movement, reason: "Rövid, eszköz nélküli testhelyzet-váltás a munkanapban." },
    { category: "workload", weight: 100 - result.categoryScores.workload, reason: "Prioritásváltás és szünetjelzés egyszerűbbé tétele." },
  ].sort((a, b) => b.weight - a.weight);
  const byCategory: Record<string, Program["category"]> = { energy: "Movement", focus: "Focus", recovery: "Recovery", movement: "Movement", workload: "Breathing" };
  const practices = signals.slice(0, 3).map((signal, index) => {
    const program = programs.find((item) => item.category === byCategory[signal.category]) ?? programs[0];
    return { program, reason: signal.reason, priority: index === 0 ? "now" as const : "next" as const };
  });
  return { title: "A következő munkanapi ritmusod", summary: "Három rövid program a saját válaszaidban látható legfontosabb mintákhoz.", practices };
}
