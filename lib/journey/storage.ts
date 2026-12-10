import type { AssessmentSnapshot, JourneyWindow } from "./types";
import { localStorageAccess } from "../../src/lib/persistence/local-storage-adapter";

export const JOURNEY_STORAGE_KEY = "airbo:assessment-history:v1";

export function loadAssessmentHistory(): AssessmentSnapshot[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorageAccess.get(JOURNEY_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSnapshot).map((snapshot) => ({ ...snapshot, completedAt: new Date(snapshot.completedAt) })).sort((a, b) => a.completedAt.getTime() - b.completedAt.getTime());
  } catch { return []; }
}

export function saveAssessmentSnapshot(snapshot: AssessmentSnapshot): AssessmentSnapshot[] {
  const history = [...loadAssessmentHistory().filter((item) => item.id !== snapshot.id), snapshot].sort((a, b) => a.completedAt.getTime() - b.completedAt.getTime());
  if (typeof window !== "undefined") localStorageAccess.set(JOURNEY_STORAGE_KEY, JSON.stringify(history));
  return history;
}

export function filterHistoryByWindow(history: AssessmentSnapshot[], windowDays: JourneyWindow): AssessmentSnapshot[] {
  const cutoff = Date.now() - windowDays * 24 * 60 * 60 * 1000;
  const filtered = history.filter((snapshot) => snapshot.completedAt.getTime() >= cutoff);
  return filtered.length >= 2 ? filtered : history.slice(-2);
}

function isSnapshot(value: unknown): value is AssessmentSnapshot {
  if (!value || typeof value !== "object") return false;
  const snapshot = value as Partial<AssessmentSnapshot>;
  return typeof snapshot.id === "string" && typeof snapshot.completedAt === "string" && typeof snapshot.energyIndex === "number" && typeof snapshot.persona === "string" && !!snapshot.categoryScores;
}
