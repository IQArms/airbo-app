import { describe, expect, it } from "vitest";
import { aggregateReflectionImpact, calculateProgramValueScore, classifyReflectionDelta } from "../reflection-impact";

describe("reflection impact analytics", () => {
  it("classifies reflection cohorts", () => { expect(classifyReflectionDelta(5)).toBe("high-improvement"); expect(classifyReflectionDelta(3)).toBe("moderate-improvement"); expect(classifyReflectionDelta(0)).toBe("stable"); expect(classifyReflectionDelta(-2)).toBe("declining"); });
  it("aggregates program participation with outcomes", () => { const result = aggregateReflectionImpact([{ userId: "u1", programId: "p1", started: true, completed: true, practiced: true }, { userId: "u2", programId: "p1", started: true, completed: false, practiced: true }], [{ userId: "u1", baseline: 50, latest: 57, categoryDeltas: { focus: 6 } }, { userId: "u2", baseline: 50, latest: 49, categoryDeltas: { focus: -1 } }], { p1: { acceptanceRate: 80, completionRate: 70, practiceCompletionRate: 60 } }); expect(result[0]).toMatchObject({ usersStarted: 2, usersCompleted: 1, usersPracticed: 2, highImprovementUsers: 1, stableUsers: 1, highImprovementUsageRate: 50, programValueScore: 65 }); expect(result[0].averageCategoryDelta.focus).toBe(2.5); });
  it("calculates normalized value score", () => { expect(calculateProgramValueScore(80, 70, 60, 50)).toBe(65); });
});
