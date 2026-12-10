import { beforeEach, describe, expect, it } from "vitest";
import { clearAssessmentHandoff, loadAssessmentHandoff, saveAssessmentHandoff } from "../handoff-storage";
import { sampleAssessment, runAssessment } from "..";

const result = runAssessment(sampleAssessment);
beforeEach(() => { localStorage.clear(); });
describe("assessment handoff storage", () => {
  it("persists and clears an anonymous result", () => {
    saveAssessmentHandoff(result);
    expect(loadAssessmentHandoff()?.assessmentResult.persona).toBe(result.persona);
    clearAssessmentHandoff();
    expect(loadAssessmentHandoff()).toBeNull();
  });
});
