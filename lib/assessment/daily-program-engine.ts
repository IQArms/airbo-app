import type { CategoryScores, DailyProgram, Persona } from "./types";
import { recommendPrograms } from "../programs";

export function createDailyProgram(persona: Persona, scores: CategoryScores): DailyProgram {
  const selected = recommendPrograms(persona, scores, 3);
  return { id: "daily-energy-reset", title: "A mai energia-programod", description: "Három rövid, személyre szabott videóprogram a tisztább munkaritmusért.", durationMinutes: selected.reduce((sum, item) => sum + item.durationMinutes, 0), steps: selected.map((program) => ({ programId: program.id, program, title: program.title, minutes: program.durationMinutes, description: program.description })) };
}
