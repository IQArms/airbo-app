import { db } from "../db/client";
export const RecommendationRepository = { recordView: (userId: string, recommendations: object) => db.recommendationHistory.create({ data: { userId, recommendations } }), list: (userId: string) => db.recommendationHistory.findMany({ where: { userId }, orderBy: { viewedAt: "desc" } }) };
