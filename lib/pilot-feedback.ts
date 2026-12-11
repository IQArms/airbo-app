import { localStorageAccess } from "@/src/lib/persistence/local-storage-adapter";
export interface ProgramFeedback { id: string; programId: string; relevance: 1 | 2 | 3 | 4 | 5; useful: "yes" | "partly" | "no"; note?: string; createdAt: string; }
const KEY = "airbo:pilot-feedback:v1";
export function loadProgramFeedback(): ProgramFeedback[] { if (typeof window === "undefined") return []; try { const raw = localStorageAccess.get(KEY); return raw ? JSON.parse(raw) as ProgramFeedback[] : []; } catch { return []; } }
export function saveProgramFeedback(input: Omit<ProgramFeedback, "id" | "createdAt">): ProgramFeedback { const feedback = { ...input, id: `feedback-${crypto.randomUUID()}`, createdAt: new Date().toISOString() }; localStorageAccess.set(KEY, JSON.stringify([...loadProgramFeedback(), feedback])); return feedback; }
