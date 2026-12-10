import type { AssessmentOutput, Recommendation } from "./types";
import type { DailyProgram } from "./types";
import { localStorageAccess } from "../../src/lib/persistence/local-storage-adapter";

export const ASSESSMENT_HANDOFF_KEY = "airbo:assessment-handoff:v1";
export interface AssessmentHandoff { completedAt: string; assessmentResult: AssessmentOutput; recommendations: Recommendation[]; dailyProgram: DailyProgram; }

export function saveAssessmentHandoff(result: AssessmentOutput): AssessmentHandoff | null {
  if (typeof window === "undefined") return null;
  const handoff: AssessmentHandoff = { completedAt: new Date().toISOString(), assessmentResult: result, recommendations: result.recommendations, dailyProgram: result.dailyProgram };
  localStorageAccess.set(ASSESSMENT_HANDOFF_KEY, JSON.stringify(handoff));
  return handoff;
}
export function loadAssessmentHandoff(): AssessmentHandoff | null {
  if (typeof window === "undefined") return null;
  try { const raw = localStorageAccess.get(ASSESSMENT_HANDOFF_KEY); return raw ? JSON.parse(raw) as AssessmentHandoff : null; } catch { return null; }
}
export function clearAssessmentHandoff() { if (typeof window !== "undefined") localStorageAccess.remove(ASSESSMENT_HANDOFF_KEY); }
