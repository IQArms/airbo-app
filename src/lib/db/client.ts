import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as { airboPrisma?: PrismaClient };
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = globalForPrisma.airboPrisma ?? new PrismaClient({ adapter: new PrismaPg(pool) });
if (process.env.NODE_ENV !== "production") globalForPrisma.airboPrisma = db;
