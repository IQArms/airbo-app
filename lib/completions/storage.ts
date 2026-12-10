import type { ProgramCompletion } from "./types";
import { localStorageAccess } from "../../src/lib/persistence/local-storage-adapter";
import { recordActivity } from "@/src/lib/activity";

export const COMPLETIONS_STORAGE_KEY = "airbo:program-completions:v1";

export function loadProgramCompletions(): ProgramCompletion[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorageAccess.get(COMPLETIONS_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCompletion).map((item) => ({ ...item, completedAt: new Date(item.completedAt) })).sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
  } catch { return []; }
}

export function saveProgramCompletion(completion: ProgramCompletion): ProgramCompletion[] {
  const next = [completion, ...loadProgramCompletions().filter((item) => item.id !== completion.id)];
  if (typeof window !== "undefined") localStorageAccess.set(COMPLETIONS_STORAGE_KEY, JSON.stringify(next));
  recordActivity("program_completed", { programId: completion.programId, minutes: completion.durationCompleted });
  return next;
}

export function hasCompletedProgram(programId: string): boolean { return loadProgramCompletions().some((item) => item.programId === programId); }

function isCompletion(value: unknown): value is ProgramCompletion {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<ProgramCompletion>;
  return typeof item.id === "string" && typeof item.programId === "string" && typeof item.completedAt === "string" && typeof item.durationCompleted === "number" && typeof item.completionRate === "number";
}
