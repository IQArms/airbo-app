import type { AssessmentOutput, Recommendation } from "./types";
import type { DailyProgram } from "./types";

export const ASSESSMENT_HANDOFF_KEY = "airbo:assessment-handoff:v1";
export interface AssessmentHandoff { completedAt: string; assessmentResult: AssessmentOutput; recommendations: Recommendation[]; dailyProgram: DailyProgram; }

export function saveAssessmentHandoff(result: AssessmentOutput): AssessmentHandoff | null {
  if (typeof window === "undefined") return null;
  const handoff: AssessmentHandoff = { completedAt: new Date().toISOString(), assessmentResult: result, recommendations: result.recommendations, dailyProgram: result.dailyProgram };
  window.localStorage.setItem(ASSESSMENT_HANDOFF_KEY, JSON.stringify(handoff));
  return handoff;
}
export function loadAssessmentHandoff(): AssessmentHandoff | null {
  if (typeof window === "undefined") return null;
  try { const raw = window.localStorage.getItem(ASSESSMENT_HANDOFF_KEY); return raw ? JSON.parse(raw) as AssessmentHandoff : null; } catch { return null; }
}
export function clearAssessmentHandoff() { if (typeof window !== "undefined") window.localStorage.removeItem(ASSESSMENT_HANDOFF_KEY); }
