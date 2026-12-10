export interface ProgramCompletion {
  id: string;
  programId: string;
  completedAt: Date;
  durationCompleted: number;
  completionRate: number;
}

export interface WeeklyParticipation { day: string; date: string; completed: number; minutes: number; }
export interface ParticipationSummary { totalProgramsCompleted: number; currentStreak: number; minutesInvested: number; weeklyActivity: WeeklyParticipation[]; }
