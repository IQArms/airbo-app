import type { WorkplaceReflectionResult } from "./workplace-reflection";
import { localStorageAccess } from "@/src/lib/persistence/local-storage-adapter";
const KEY = "airbo:workplace-reflection-history:v1";
export interface ReflectionSnapshot extends WorkplaceReflectionResult { assessmentId: string; previousAssessmentId?: string; completedAt: string; }
export function loadReflectionHistory(): ReflectionSnapshot[] { if (typeof window === "undefined") return []; try { const raw = localStorageAccess.get(KEY); return raw ? JSON.parse(raw) as ReflectionSnapshot[] : []; } catch { return []; } }
export function saveReflectionSnapshot(result: WorkplaceReflectionResult): ReflectionSnapshot { const history = loadReflectionHistory(); const snapshot = { ...result, assessmentId: typeof crypto !== "undefined" && crypto.randomUUID ? `assessment-${crypto.randomUUID()}` : `assessment-${Date.now()}`, previousAssessmentId: history.at(-1)?.assessmentId, completedAt: new Date().toISOString() }; localStorageAccess.set(KEY, JSON.stringify([...history, snapshot])); return snapshot; }
