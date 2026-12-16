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
  return programs.filter((program) => program.contentStatus !== "planned").sort((a, b) => score(b) - score(a) || a.durationMinutes - b.durationMinutes || a.id.localeCompare(b.id)).slice(0, limit).map((program) => ({ ...program, recommendationRationale: getRecommendationRationale(program, persona, scores) }));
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
      Workload: 100 - scores.stressLoad,
    }[dimension];
  }
}

export function getRecommendationRationale(program: Program, persona: ProgramPersona, scores: CategoryScores): string {
  const needs = [
    { label: "energia", value: 100 - scores.energy },
    { label: "fókusz", value: 100 - scores.focus },
    { label: "regeneráció", value: 100 - scores.recovery },
    { label: "mozgás", value: 100 - scores.movement },
    { label: "munkaterhelés", value: scores.stressLoad },
  ].sort((a, b) => b.value - a.value);
  const personaText = program.targetPersonas.includes(persona) ? `Illeszkedik a ${persona} energiaperszónádhoz` : "A válaszaid alapján releváns következő lépés";
  return `${personaText}; főként a ${needs[0]?.label ?? "következő lépés"} támogatására választottuk.`;
}
