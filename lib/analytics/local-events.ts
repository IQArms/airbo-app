export type AirBoEventName = "assessment_completed" | "assessment_handoff_created" | "registration_started" | "registration_completed" | "handoff_imported" | "dashboard_first_visit" | "recommendation_generated" | "retest_completed" | "ENERGY_INDEX_INFO_OPENED" | "RECOMMENDATION_RATIONALE_VIEWED" | "VIDEO_SAFETY_ACKNOWLEDGED" | "VIDEO_STARTED" | "VIDEO_COMPLETED" | "PRACTICE_COMPLETED";
export interface AirBoEvent { name: AirBoEventName; createdAt: string; metadata?: Record<string, string | number | boolean>; }
export const ANALYTICS_KEY = "airbo:analytics:v1";
import { localStorageAccess } from "../../src/lib/persistence/local-storage-adapter";
export function trackEvent(name: AirBoEventName, metadata?: AirBoEvent["metadata"]) { if (typeof window === "undefined") return; const current = loadEvents(); current.push({ name, createdAt: new Date().toISOString(), metadata }); localStorageAccess.set(ANALYTICS_KEY, JSON.stringify(current)); }
export function loadEvents(): AirBoEvent[] { if (typeof window === "undefined") return []; try { const raw = localStorageAccess.get(ANALYTICS_KEY); return raw ? JSON.parse(raw) as AirBoEvent[] : []; } catch { return []; } }
