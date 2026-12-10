import { db } from "../db/client";
export const ActivityRepository = { list: (userId: string, limit = 50) => db.activityEvent.findMany({ where: { userId }, orderBy: { timestamp: "desc" }, take: limit }), create: (data: { id: string; userId: string; type: string; title: string; description: string; metadata?: object }) => db.activityEvent.create({ data }) };
