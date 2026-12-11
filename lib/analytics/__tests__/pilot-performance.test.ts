import { describe, expect, it } from "vitest";
import { aggregateProgramPerformance, calculateReflectionOutcome, toCsv } from "../pilot-performance";

const programs = [{ id: "p1", title: "Focus", category: "Focus", contentStatus: "ready" }, { id: "p2", title: "Planned", category: "Recovery", contentStatus: "planned" }] as never[];
const events = [{ name: "recommendation_generated", createdAt: "2026-01-01", metadata: { programId: "p1" } }, { name: "VIDEO_STARTED", createdAt: "2026-01-01", metadata: { programId: "p1" } }, { name: "VIDEO_COMPLETED", createdAt: "2026-01-01", metadata: { programId: "p1" } }, { name: "PRACTICE_COMPLETED", createdAt: "2026-01-01", metadata: { programId: "p1" } }] as never[];

describe("pilot performance", () => {
  it("aggregates published program funnel metrics", () => { expect(aggregateProgramPerformance(events, programs)).toEqual([{ programId: "p1", title: "Focus", category: "Focus", recommendationsGenerated: 1, recommended: 1, starts: 1, completions: 1, practices: 1, recommendationAcceptanceRate: 100, completionRate: 100, practiceCompletionRate: 100 }]); });
  it("returns zero acceptance when no recommendations were generated", () => { const result = aggregateProgramPerformance([], programs); expect(result[0].recommendationAcceptanceRate).toBe(0); });
  it("derives actionable content insights", async () => { const { derivePilotInsights } = await import("../pilot-performance"); expect(derivePilotInsights([{ programId: "p1", title: "Focus", category: "Focus", recommendationsGenerated: 30, recommended: 30, starts: 3, completions: 1, practices: 1, recommendationAcceptanceRate: 10, completionRate: 33, practiceCompletionRate: 33 }])).toMatchObject([{ kind: "low-acceptance" }]); });
  it("calculates reflection baseline and delta", () => { const history = [{ reflectionIndex: 50, categoryScores: { energy: 50, focus: 50, recovery: 50, movement: 50, workload: 50 } }, { reflectionIndex: 62, categoryScores: { energy: 60, focus: 55, recovery: 65, movement: 52, workload: 44 } }] as never[]; expect(calculateReflectionOutcome(history)).toMatchObject({ baseline: 50, latest: 62, delta: 12, categoryDeltas: { energy: 10, focus: 5, recovery: 15, movement: 2, workload: -6 } }); });
  it("exports rows as CSV", () => { expect(toCsv([{ title: "Focus", starts: 2 }])).toBe('title,starts\n"Focus",2'); });
});
