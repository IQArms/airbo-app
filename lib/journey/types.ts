import type { CategoryScores, Persona } from "@/lib/assessment/types";

export type EnergyPersona = Persona;

export interface AssessmentSnapshot {
  id: string;
  completedAt: Date;
  energyIndex: number;
  categoryScores: CategoryScores;
  persona: EnergyPersona;
}

export interface AssessmentHistory {
  snapshots: AssessmentSnapshot[];
}

export type JourneyWindow = 7 | 30 | 90;
