import { beforeEach, describe, expect, it } from "vitest";
import { clearAssessmentHandoff, loadAssessmentHandoff, saveAssessmentHandoff } from "../handoff-storage";
import { sampleAssessment, runAssessment } from "..";

const result = runAssessment(sampleAssessment);
beforeEach(() => {
  const store = new Map<string, string>();
  Object.defineProperty(globalThis, "window", { configurable: true, value: { localStorage: { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => store.set(key, value), removeItem: (key: string) => store.delete(key) } } });
});
describe("assessment handoff storage", () => {
  it("persists and clears an anonymous result", () => {
    saveAssessmentHandoff(result);
    expect(loadAssessmentHandoff()?.assessmentResult.persona).toBe(result.persona);
    clearAssessmentHandoff();
    expect(loadAssessmentHandoff()).toBeNull();
  });
});
