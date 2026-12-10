export type ActivityType = "assessment_completed" | "persona_assigned" | "program_started" | "program_completed" | "recommendation_viewed" | "journey_milestone" | "streak_earned" | "account_created" | "VIDEO_STARTED" | "VIDEO_COMPLETED";
export interface ActivityEvent { id: string; type: ActivityType; timestamp: string; title: string; description: string; metadata?: Record<string, unknown>; }
