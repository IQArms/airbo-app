import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { airboPrisma?: PrismaClient };
export const db = globalForPrisma.airboPrisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.airboPrisma = db;
