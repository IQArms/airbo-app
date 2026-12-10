import { describe, expect, it } from "vitest";
import { assessmentQuestions } from "../questions";
import { runAssessment } from "../assessment-engine";
import { calculateCategoryScores, calculateEnergyIndex } from "../scoring";

const input = (answer: 1 | 2 | 3 | 4 | 5) => ({ responses: assessmentQuestions.map((question) => ({ questionId: question.id, answer: question.reverseScored ? (6 - answer) as 1 | 2 | 3 | 4 | 5 : answer })) });

describe("Assessment Engine v1", () => {
  it("defines 20 questions across five categories", () => {
    expect(assessmentQuestions).toHaveLength(20);
    expect(new Set(assessmentQuestions.map((question) => question.category))).toEqual(new Set(["energy", "focus", "recovery", "movement", "stressLoad"]));
  });

  it("normalizes a fully positive assessment to 100", () => {
    const output = runAssessment(input(5));
    expect(output.energyIndex).toBe(100);
    expect(output.categoryScores.stressLoad).toBe(100);
    expect(output.persona).toBe("Peak Performer");
  });

  it("reverse scores stress load", () => {
    const low = calculateCategoryScores(assessmentQuestions.map((question) => ({ questionId: question.id, answer: 1 })));
    const high = calculateCategoryScores(assessmentQuestions.map((question) => ({ questionId: question.id, answer: 5 })));
    expect(low.stressLoad).toBe(100);
    expect(high.stressLoad).toBe(0);
    expect(calculateEnergyIndex(high)).toBe(80);
  });

  it("returns three recommendations and a composed daily program", () => {
    const output = runAssessment(input(3));
    expect(output.recommendations).toHaveLength(3);
    expect(output.dailyProgram.steps).toHaveLength(3);
    expect(output.dailyProgram.durationMinutes).toBeGreaterThan(0);
    expect(output.explanation.length).toBeGreaterThan(20);
  });

  it("ignores unknown question ids", () => {
    const output = runAssessment({ responses: [{ questionId: "unknown", answer: 1 }] });
    expect(output.energyIndex).toBe(50);
    expect(output.categoryScores.energy).toBe(50);
  });
});
