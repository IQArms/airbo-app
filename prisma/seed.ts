import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() { await prisma.program.upsert({ where: { id: "breath-reset-02" }, update: {}, create: { id: "breath-reset-02", title: "2 perces légzéses reset", description: "Rövid vezetett ritmusváltás.", category: "Breathing", durationMinutes: 2, tags: ["breathing", "focus"], targetPersonas: ["Focus Builder"] } }); }
main().finally(() => prisma.$disconnect());
