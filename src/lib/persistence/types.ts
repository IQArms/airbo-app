import type { AssessmentSnapshot } from "@/lib/journey/types";
import type { ProgramCompletion } from "@/lib/completions/types";
import type { ActivityEvent } from "@/src/lib/activity";
export interface AssessmentResult { energyIndex: number; categoryScores: Record<string, number>; persona: string; recommendations: unknown[]; dailyProgram: unknown; completedAt: string; }
export interface JourneyEntry extends AssessmentSnapshot { }
export interface UserProfile { id?: string; name: string; email: string; currentPersona?: string; latestEnergyIndex?: number; }
export interface StorageAdapter { getAssessmentHistory(): Promise<AssessmentSnapshot[]>; saveAssessmentResult(result: AssessmentResult): Promise<void>; getJourneyEntries(): Promise<JourneyEntry[]>; saveJourneyEntry(entry: JourneyEntry): Promise<void>; getActivityEvents(): Promise<ActivityEvent[]>; saveActivityEvent(event: ActivityEvent): Promise<void>; getProfile(): Promise<UserProfile|null>; saveProfile(profile: UserProfile): Promise<void>; getProgramCompletions(): Promise<ProgramCompletion[]>; saveProgramCompletion(completion: ProgramCompletion): Promise<void>; getRecommendations(): Promise<unknown[]>; saveRecommendations(recommendations: unknown[]): Promise<void>; }
