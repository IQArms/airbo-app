export type AirBoEventName = "assessment_completed" | "assessment_handoff_created" | "registration_started" | "registration_completed" | "handoff_imported" | "dashboard_first_visit";
export interface AirBoEvent { name: AirBoEventName; createdAt: string; metadata?: Record<string, string | number | boolean>; }
export const ANALYTICS_KEY = "airbo:analytics:v1";
export function trackEvent(name: AirBoEventName, metadata?: AirBoEvent["metadata"]) { if (typeof window === "undefined") return; const current = loadEvents(); current.push({ name, createdAt: new Date().toISOString(), metadata }); window.localStorage.setItem(ANALYTICS_KEY, JSON.stringify(current)); }
export function loadEvents(): AirBoEvent[] { if (typeof window === "undefined") return []; try { const raw = window.localStorage.getItem(ANALYTICS_KEY); return raw ? JSON.parse(raw) as AirBoEvent[] : []; } catch { return []; } }
