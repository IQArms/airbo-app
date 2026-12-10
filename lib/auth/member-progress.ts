import type { AssessmentHandoff } from "@/lib/assessment/handoff-storage";
import { saveAssessmentSnapshot } from "@/lib/journey/storage";
import { clearAssessmentHandoff } from "@/lib/assessment/handoff-storage";
import { trackEvent } from "@/lib/analytics/local-events";
import { localStorageAccess } from "../../src/lib/persistence/local-storage-adapter";

export const IMPORTED_ASSESSMENT_KEY = "airbo:imported-assessment:v1";
export const RECOMMENDATION_HISTORY_KEY = "airbo:recommendation-history:v1";
export interface ImportedAssessment { importedAt: string; completedAt: string; source: "anonymous-assessment"; assessmentResult: AssessmentHandoff["assessmentResult"]; }
export function importAssessmentHandoff(handoff: AssessmentHandoff): ImportedAssessment | null {
  if (typeof window === "undefined") return null;
  const existing = localStorageAccess.get(IMPORTED_ASSESSMENT_KEY);
  if (existing) { clearAssessmentHandoff(); return JSON.parse(existing) as ImportedAssessment; }
  const imported: ImportedAssessment = { importedAt: new Date().toISOString(), completedAt: handoff.completedAt, source: "anonymous-assessment", assessmentResult: handoff.assessmentResult };
  localStorageAccess.set(IMPORTED_ASSESSMENT_KEY, JSON.stringify(imported));
  saveAssessmentSnapshot({ id: `assessment-${handoff.completedAt}`, completedAt: new Date(handoff.completedAt), energyIndex: handoff.assessmentResult.energyIndex, categoryScores: handoff.assessmentResult.categoryScores, persona: handoff.assessmentResult.persona });
  localStorageAccess.set(RECOMMENDATION_HISTORY_KEY, JSON.stringify([{ createdAt: imported.importedAt, recommendations: handoff.recommendations, dailyProgram: handoff.dailyProgram }]));
  clearAssessmentHandoff();
  trackEvent("handoff_imported", { persona: handoff.assessmentResult.persona, energyIndex: handoff.assessmentResult.energyIndex });
  return imported;
}
export function loadImportedAssessment(): ImportedAssessment | null { if (typeof window === "undefined") return null; try { const raw = localStorageAccess.get(IMPORTED_ASSESSMENT_KEY); return raw ? JSON.parse(raw) as ImportedAssessment : null; } catch { return null; } }
