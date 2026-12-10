import type { DailyProgram, Recommendation } from "./types";

export function createDailyProgram(recommendations: Recommendation[]): DailyProgram {
  const selected = recommendations.slice(0, 3);
  return { id: "daily-energy-reset", title: "A mai energia-programod", description: "Három rövid lépés a tisztább ritmusért — összesen kevesebb mint 20 perc.", durationMinutes: selected.reduce((sum, item) => sum + item.durationMinutes, 0), steps: selected.map((item) => ({ title: item.title, minutes: item.durationMinutes, description: item.description })) };
}
