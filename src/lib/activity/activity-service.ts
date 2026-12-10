import { createActivity } from "./activity-engine"; import { loadActivity, saveActivity } from "./activity-storage"; import type { ActivityEvent, ActivityType } from "./types";
export function recordActivity(type: ActivityType, metadata?: Record<string, unknown>) { return saveActivity(createActivity(type, metadata)); }
export function getRecentActivity(limit = 5) { return loadActivity().slice(0, limit); }
export function groupActivity(events = loadActivity()) { const now = new Date(); const today = now.toDateString(); const yesterday = new Date(now.getTime()-86400000).toDateString(); return { Today: events.filter(e => new Date(e.timestamp).toDateString() === today), Yesterday: events.filter(e => new Date(e.timestamp).toDateString() === yesterday), Earlier: events.filter(e => ![today,yesterday].includes(new Date(e.timestamp).toDateString())) }; }
export type { ActivityEvent, ActivityType } from "./types";
