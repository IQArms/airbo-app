import type { ProgramCompletion, ParticipationSummary, WeeklyParticipation } from "./types";

export function getCurrentStreak(completions: ProgramCompletion[], now = new Date()): number {
  const days = new Set(completions.map((item) => dayKey(item.completedAt)));
  let cursor = new Date(now); cursor.setHours(0, 0, 0, 0);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
  return streak;
}

export function getWeeklyParticipation(completions: ProgramCompletion[], now = new Date()): WeeklyParticipation[] {
  return Array.from({ length: 7 }, (_, index) => { const date = new Date(now); date.setHours(0, 0, 0, 0); date.setDate(date.getDate() - (6 - index)); const key = dayKey(date); const items = completions.filter((item) => dayKey(item.completedAt) === key); return { day: date.toLocaleDateString("hu-HU", { weekday: "short" }), date: date.toLocaleDateString("hu-HU", { month: "short", day: "numeric" }), completed: items.length, minutes: items.reduce((sum, item) => sum + item.durationCompleted, 0) }; });
}

export function getParticipationSummary(completions: ProgramCompletion[], now = new Date()): ParticipationSummary { return { totalProgramsCompleted: completions.length, currentStreak: getCurrentStreak(completions, now), minutesInvested: completions.reduce((sum, item) => sum + item.durationCompleted, 0), weeklyActivity: getWeeklyParticipation(completions, now) }; }
export function dayKey(date: Date) { const year = date.getFullYear(); const month = String(date.getMonth() + 1).padStart(2, "0"); const day = String(date.getDate()).padStart(2, "0"); return `${year}-${month}-${day}`; }
