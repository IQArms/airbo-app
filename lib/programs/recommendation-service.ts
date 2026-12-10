import type { CategoryScores } from "../assessment/types";
import type { Program, ProgramPersona } from "./types";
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
    return personaBoost + program.tags.reduce((sum, tag) => sum + (needs.get(tag) ?? 0), 0);
  }
}
