import { describe, expect, it } from "vitest";
import { scoreWorkplaceReflection, workplaceReflectionQuestions } from "../workplace-reflection";
describe("Air-Bo Workplace Energy Reflection", () => {
  it("defines 12 original questions across five workplace categories", () => { expect(workplaceReflectionQuestions).toHaveLength(12); expect(new Set(workplaceReflectionQuestions.map((item) => item.category))).toEqual(new Set(["energy", "focus", "recovery", "movement", "workload"])); });
  it("scores positive responses deterministically", () => { const result = scoreWorkplaceReflection(workplaceReflectionQuestions.map((item) => ({ questionId: item.id, answer: 5 as const }))); expect(result.reflectionIndex).toBe(100); expect(result.completionPercent).toBe(100); });
  it("excludes not applicable responses without treating them as zero", () => { const result = scoreWorkplaceReflection(workplaceReflectionQuestions.map((item, index) => ({ questionId: item.id, answer: index === 0 ? "not_applicable" as const : 5 as const }))); expect(result.categoryScores.energy).toBe(100); expect(result.answered).toBe(11); });
  it("ignores unknown and duplicate response ids", () => { const result = scoreWorkplaceReflection([{ questionId: "reflection-energy-1", answer: 1 }, { questionId: "reflection-energy-1", answer: 5 }, { questionId: "unknown", answer: 1 }]); expect(result.categoryScores.energy).toBe(0); expect(result.answered).toBe(1); });
});
