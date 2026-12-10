import { db } from "../db/client";
export const AssessmentRepository = {
  createResult: (userId: string, data: { energyIndex: number; categoryScores: object; persona: string; recommendations: object; dailyProgram: object }) => db.assessmentResult.create({ data: { ...data, user: { connect: { id: userId } } } }),
  listSnapshots: (userId: string) => db.assessmentSnapshot.findMany({ where: { userId }, orderBy: { completedAt: "asc" } }),
  createSnapshot: (data: { id: string; userId: string; energyIndex: number; categoryScores: object; persona: string; completedAt: Date }) => db.assessmentSnapshot.upsert({ where: { id: data.id }, create: data, update: data }),
};
