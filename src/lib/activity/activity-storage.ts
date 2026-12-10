import type { ActivityEvent } from "./types";
export const ACTIVITY_KEY = "airbo:activity:v1";
export function loadActivity(): ActivityEvent[] { if (typeof window === "undefined") return []; try { const raw = window.localStorage.getItem(ACTIVITY_KEY); const items = raw ? JSON.parse(raw) as ActivityEvent[] : []; return items.sort((a,b) => Date.parse(b.timestamp)-Date.parse(a.timestamp)); } catch { return []; } }
export function saveActivity(event: ActivityEvent): ActivityEvent[] { if (typeof window === "undefined") return []; const next = [event, ...loadActivity().filter((item) => item.id !== event.id)].sort((a,b) => Date.parse(b.timestamp)-Date.parse(a.timestamp)); window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(next)); return next; }
