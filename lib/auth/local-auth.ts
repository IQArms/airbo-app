import type { AirBoMember } from "./types";

export const MEMBER_KEY = "airbo:member:v1";
export const SESSION_KEY = "airbo:session:v1";
export function getMember(): AirBoMember | null { if (typeof window === "undefined") return null; try { const raw = window.localStorage.getItem(MEMBER_KEY); return raw ? JSON.parse(raw) as AirBoMember : null; } catch { return null; } }
export function registerMember(name: string, email: string): AirBoMember { const member = { id: crypto.randomUUID(), name: name || "Air-Bo member", email: email.trim().toLowerCase(), createdAt: new Date().toISOString() }; window.localStorage.setItem(MEMBER_KEY, JSON.stringify(member)); window.localStorage.setItem(SESSION_KEY, member.id); return member; }
export function loginMember(email: string): AirBoMember | null { const member = getMember(); if (!member || member.email !== email.trim().toLowerCase()) return null; window.localStorage.setItem(SESSION_KEY, member.id); return member; }
export function logoutMember() { window.localStorage.removeItem(SESSION_KEY); }
