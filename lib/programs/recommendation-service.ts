import type { CategoryScores } from "../assessment/types";
import type { Program, ProgramPersona, ReflectionDimension } from "./types";
import { programs } from "./catalog";

export function recommendPrograms(persona: ProgramPersona, scores: CategoryScores, limit = 3): Program[] {
  const needs = new Map<string, number>([
    ["focus", 100 - scores.focus],
    ["recovery", 100 - scores.recovery],
    ["movement", 100 - scores.movement],
    ["breathing", Math.max(20, 100 - scores.stressLoad)],
    ["activation", 100 - scores.energy],
  ]);
  return programs.filter((program) => program.contentStatus !== "planned").sort((a, b) => score(b) - score(a) || a.durationMinutes - b.durationMinutes).slice(0, limit);
  function score(program: Program) {
    const personaBoost = program.targetPersonas.includes(persona) ? 80 : 0;
    const mappingBoost = (program.recommendationMapping ?? []).reduce((sum, dimension) => sum + dimensionNeed(dimension), 0);
    return personaBoost + mappingBoost + program.tags.reduce((sum, tag) => sum + (needs.get(tag) ?? 0), 0);
  }

  function dimensionNeed(dimension: ReflectionDimension) {
    return {
      Energy: 100 - scores.energy,
      Focus: 100 - scores.focus,
      Recovery: 100 - scores.recovery,
      Movement: 100 - scores.movement,
      Workload: scores.stressLoad,
    }[dimension];
  }
}
