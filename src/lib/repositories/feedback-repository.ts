import { db } from "../db/client";
export const FeedbackRepository = { create: (data: { id: string; userId: string; programId: string; relevance: number; useful: string; note?: string }) => db.programFeedback.create({ data }), list: (limit = 200) => db.programFeedback.findMany({ orderBy: { createdAt: "desc" }, take: limit }) };
