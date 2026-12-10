import { describe, expect, it } from "vitest";
import { getCurrentStreak, getParticipationSummary, getWeeklyParticipation } from "../analytics";
import type { ProgramCompletion } from "../types";

const completion = (id: string, day: string, minutes = 5): ProgramCompletion => ({ id, programId: `program-${id}`, completedAt: new Date(`${day}T09:00:00.000Z`), durationCompleted: minutes, completionRate: 100 });

describe("Program completion analytics", () => {
  it("calculates a current consecutive-day streak", () => {
    const now = new Date("2026-12-10T12:00:00.000Z");
    expect(getCurrentStreak([completion("today", "2026-12-10"), completion("yesterday", "2026-12-09"), completion("before", "2026-12-08")], now)).toBe(3);
  });

  it("aggregates weekly participation and invested minutes", () => {
    const now = new Date("2026-12-10T12:00:00.000Z");
    const result = getParticipationSummary([completion("a", "2026-12-10", 8), completion("b", "2026-12-08", 6)], now);
    expect(result.totalProgramsCompleted).toBe(2);
    expect(result.minutesInvested).toBe(14);
    expect(result.weeklyActivity).toHaveLength(7);
    expect(result.weeklyActivity.reduce((sum, day) => sum + day.completed, 0)).toBe(2);
  });

  it("returns seven chart points even when there are no completions", () => {
    expect(getWeeklyParticipation([], new Date("2026-12-10T12:00:00.000Z"))).toHaveLength(7);
  });
});
