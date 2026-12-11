export type ReflectionCohort = "high-improvement" | "moderate-improvement" | "stable" | "declining";
export interface ReflectionOutcomeRecord { userId: string; baseline: number; latest: number; categoryDeltas: Record<string, number>; }
export interface ProgramParticipationRecord { userId: string; programId: string; started: boolean; completed: boolean; practiced: boolean; }
export interface ReflectionImpact { programId: string; usersStarted: number; usersCompleted: number; usersPracticed: number; highImprovementUsers: number; moderateImprovementUsers: number; stableUsers: number; decliningUsers: number; highImprovementUsageRate: number; averageCategoryDelta: Record<string, number>; programValueScore: number; }

export function classifyReflectionDelta(delta: number): ReflectionCohort { if (delta >= 5) return "high-improvement"; if (delta >= 2) return "moderate-improvement"; if (delta > -2) return "stable"; return "declining"; }
export function calculateProgramValueScore(acceptanceRate: number, completionRate: number, practiceCompletionRate: number, highImprovementUsageRate: number) { return Math.round((acceptanceRate + completionRate + practiceCompletionRate + highImprovementUsageRate) / 4); }

export function aggregateReflectionImpact(participation: ProgramParticipationRecord[], outcomes: ReflectionOutcomeRecord[], rates: Record<string, { acceptanceRate: number; completionRate: number; practiceCompletionRate: number }> = {}): ReflectionImpact[] {
  const outcomeByUser = new Map(outcomes.map((outcome) => [outcome.userId, outcome]));
  return [...new Set(participation.map((item) => item.programId))].map((programId) => {
    const records = participation.filter((item) => item.programId === programId); const practiced = records.filter((item) => item.practiced); const cohorts = practiced.map((item) => ({ cohort: classifyReflectionDelta((outcomeByUser.get(item.userId)?.latest ?? 0) - (outcomeByUser.get(item.userId)?.baseline ?? 0)), outcome: outcomeByUser.get(item.userId) })).filter((item) => item.outcome);
    const averageCategoryDelta = Object.fromEntries([...new Set(cohorts.flatMap((item) => Object.keys(item.outcome!.categoryDeltas)))].map((key) => { const values = cohorts.map((item) => item.outcome!.categoryDeltas[key]).filter((value) => typeof value === "number"); return [key, values.length ? Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10 : 0]; }));
    const high = cohorts.filter((item) => item.cohort === "high-improvement").length; const rate = rates[programId] ?? { acceptanceRate: 0, completionRate: 0, practiceCompletionRate: 0 };
    return { programId, usersStarted: new Set(records.filter((item) => item.started).map((item) => item.userId)).size, usersCompleted: new Set(records.filter((item) => item.completed).map((item) => item.userId)).size, usersPracticed: new Set(practiced.map((item) => item.userId)).size, highImprovementUsers: high, moderateImprovementUsers: cohorts.filter((item) => item.cohort === "moderate-improvement").length, stableUsers: cohorts.filter((item) => item.cohort === "stable").length, decliningUsers: cohorts.filter((item) => item.cohort === "declining").length, highImprovementUsageRate: practiced.length ? Math.round((high / practiced.length) * 100) : 0, averageCategoryDelta, programValueScore: calculateProgramValueScore(rate.acceptanceRate, rate.completionRate, rate.practiceCompletionRate, practiced.length ? (high / practiced.length) * 100 : 0) };
  });
}

export interface ProgramOutcomeDelta { programId: string; usersPracticed: number; sampleSize: number; sufficientData: boolean; reflectionDelta: number | null; energyDelta: number | null; focusDelta: number | null; recoveryDelta: number | null; movementDelta: number | null; workloadDelta: number | null; }
export interface ProgramComparison extends ProgramOutcomeDelta { nonUsersSampleSize: number; nonUsersReflectionDelta: number | null; reflectionDeltaDifference: number | null; }
export type OutcomeOpportunity = "high-engagement-low-outcome" | "low-engagement-high-outcome";
export interface OutcomeInsight { programId: string; kind: OutcomeOpportunity; message: string; }

const round = (value: number) => Math.round(value * 10) / 10;
const average = (values: number[]) => values.length ? round(values.reduce((sum, value) => sum + value, 0) / values.length) : null;
const deltaFor = (outcome: ReflectionOutcomeRecord, key: string) => key === "reflection" ? outcome.latest - outcome.baseline : outcome.categoryDeltas[key] ?? 0;

export function aggregateProgramOutcomeDeltas(participation: ProgramParticipationRecord[], outcomes: ReflectionOutcomeRecord[], minimumSampleSize = 5): ProgramOutcomeDelta[] {
  const outcomeByUser = new Map(outcomes.map((item) => [item.userId, item]));
  return [...new Set(participation.map((item) => item.programId))].map((programId) => {
    const users = [...new Set(participation.filter((item) => item.programId === programId && item.practiced).map((item) => item.userId))];
    const records = users.map((userId) => outcomeByUser.get(userId)).filter((item): item is ReflectionOutcomeRecord => Boolean(item));
    const metric = (key: string) => average(records.map((record) => deltaFor(record, key)));
    return { programId, usersPracticed: users.length, sampleSize: records.length, sufficientData: records.length >= minimumSampleSize, reflectionDelta: metric("reflection"), energyDelta: metric("energy"), focusDelta: metric("focus"), recoveryDelta: metric("recovery"), movementDelta: metric("movement"), workloadDelta: metric("workload") };
  });
}

export function compareProgramUsersVsNonUsers(participation: ProgramParticipationRecord[], outcomes: ReflectionOutcomeRecord[], minimumSampleSize = 5): ProgramComparison[] {
  const practicedByProgram = new Map<string, Set<string>>();
  participation.forEach((item) => { if (!item.practiced) return; const users = practicedByProgram.get(item.programId) ?? new Set<string>(); users.add(item.userId); practicedByProgram.set(item.programId, users); });
  const outcomeByUser = new Map(outcomes.map((item) => [item.userId, item]));
  const allUsers = new Set(outcomes.map((item) => item.userId));
  return [...new Set(participation.map((item) => item.programId))].map((programId) => {
    const practiced = practicedByProgram.get(programId) ?? new Set<string>();
    const users = [...practiced].map((id) => outcomeByUser.get(id)).filter((item): item is ReflectionOutcomeRecord => Boolean(item));
    const nonUsers = [...allUsers].filter((id) => !practiced.has(id)).map((id) => outcomeByUser.get(id)).filter((item): item is ReflectionOutcomeRecord => Boolean(item));
    const reflectionDelta = average(users.map((item) => deltaFor(item, "reflection"))); const nonUsersReflectionDelta = average(nonUsers.map((item) => deltaFor(item, "reflection")));
    const base = aggregateProgramOutcomeDeltas(participation.filter((item) => item.programId === programId), outcomes, minimumSampleSize)[0] ?? { programId, usersPracticed: practiced.size, sampleSize: users.length, sufficientData: users.length >= minimumSampleSize, reflectionDelta, energyDelta: null, focusDelta: null, recoveryDelta: null, movementDelta: null, workloadDelta: null };
    return { ...base, reflectionDelta, nonUsersSampleSize: nonUsers.length, nonUsersReflectionDelta, reflectionDeltaDifference: reflectionDelta !== null && nonUsersReflectionDelta !== null ? round(reflectionDelta - nonUsersReflectionDelta) : null };
  });
}

export function calculateProgramValueScoreV2(acceptanceRate: number, completionRate: number, practiceCompletionRate: number, highImprovementUsageRate: number, averageReflectionDelta: number | null): number {
  const normalizedDelta = averageReflectionDelta === null ? 0 : Math.max(0, Math.min(100, 50 + averageReflectionDelta * 5));
  return Math.round((acceptanceRate + completionRate + practiceCompletionRate + highImprovementUsageRate + normalizedDelta) / 5);
}

export function detectOutcomeOpportunities(metrics: Array<{ programId: string; acceptanceRate: number; completionRate: number; practiceCompletionRate: number; reflectionDelta: number | null }>): OutcomeInsight[] {
  return metrics.flatMap((metric): OutcomeInsight[] => { const engagement = (metric.acceptanceRate + metric.completionRate + metric.practiceCompletionRate) / 3; if (engagement >= 65 && (metric.reflectionDelta === null || metric.reflectionDelta < 2)) return [{ programId: metric.programId, kind: "high-engagement-low-outcome", message: "A programot sokan használják, de a mért outcome-javulás egyelőre korlátozott." }]; if (engagement < 35 && metric.reflectionDelta !== null && metric.reflectionDelta >= 5) return [{ programId: metric.programId, kind: "low-engagement-high-outcome", message: "Ez a program erős outcome-mintát mutat; érdemes lehet nagyobb láthatóságot adni neki." }]; return []; });
}
