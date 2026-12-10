import { db } from "../db/client";
export const ProgramRepository = { list: () => db.program.findMany({ orderBy: { title: "asc" } }), get: (id: string) => db.program.findUnique({ where: { id } }), completions: (userId: string) => db.programCompletion.findMany({ where: { userId }, orderBy: { completedAt: "desc" } }) };
