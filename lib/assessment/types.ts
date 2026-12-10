export type AssessmentCategory = "energy" | "focus" | "recovery" | "movement" | "stressLoad";
export type AssessmentAnswer = 1 | 2 | 3 | 4 | 5;

export interface AssessmentQuestion {
  id: string;
  category: AssessmentCategory;
  prompt: string;
  weight: number;
  reverseScored?: boolean;
  recommendationTags: string[];
}

export interface AssessmentResponse { questionId: string; answer: AssessmentAnswer; }
export interface AssessmentInput { responses: AssessmentResponse[]; }
export interface AssessmentProgress { answered: number; total: number; completionPercent: number; isComplete: boolean; }
export interface CategoryScores { energy: number; focus: number; recovery: number; movement: number; stressLoad: number; }
export type Persona = "Stable Performer" | "Focus Builder" | "Recovery Needed" | "Energy Rebuilder" | "Growth Mode" | "Peak Performer";
export interface Recommendation { id: string; title: string; description: string; durationMinutes: number; tags: string[]; rationale?: string; }
import type { Program } from "@/lib/programs/types";
export interface DailyProgram { id: string; title: string; description: string; durationMinutes: number; steps: Array<{ programId: string; program: Program; title: string; minutes: number; description: string }>; }
export interface AssessmentOutput { energyIndex: number; categoryScores: CategoryScores; persona: Persona; explanation: string; recommendations: Recommendation[]; dailyProgram: DailyProgram; progress: AssessmentProgress; }
