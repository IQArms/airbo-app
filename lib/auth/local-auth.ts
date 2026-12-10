import type { AirBoMember } from "./types";
import { localStorageAccess } from "../../src/lib/persistence/local-storage-adapter";

export const MEMBER_KEY = "airbo:member:v1";
export const SESSION_KEY = "airbo:session:v1";
export function getMember(): AirBoMember | null { if (typeof window === "undefined") return null; try { const raw = localStorageAccess.get(MEMBER_KEY); return raw ? JSON.parse(raw) as AirBoMember : null; } catch { return null; } }
export function registerMember(name: string, email: string): AirBoMember { const member = { id: crypto.randomUUID(), name: name || "Air-Bo member", email: email.trim().toLowerCase(), createdAt: new Date().toISOString() }; localStorageAccess.set(MEMBER_KEY, JSON.stringify(member)); localStorageAccess.set(SESSION_KEY, member.id); return member; }
export function loginMember(email: string): AirBoMember | null { const member = getMember(); if (!member || member.email !== email.trim().toLowerCase()) return null; localStorageAccess.set(SESSION_KEY, member.id); return member; }
export function logoutMember() { localStorageAccess.remove(SESSION_KEY); }
