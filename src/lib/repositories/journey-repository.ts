import { db } from "../db/client";
export const JourneyRepository = { get: (userId: string) => db.energyJourney.findUnique({ where: { userId } }), ensure: (userId: string) => db.energyJourney.upsert({ where: { userId }, create: { userId }, update: {} }), snapshots: (userId: string) => db.assessmentSnapshot.findMany({ where: { userId }, orderBy: { completedAt: "asc" } }) };
