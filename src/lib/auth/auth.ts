import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { db } from "@/src/lib/db/client";
import { verifyPassword } from "./password";
import authConfig from "./auth.config";
const schema = z.object({ email: z.string().email(), password: z.string().min(8) });
export const { handlers, signIn, signOut, auth } = NextAuth({ ...authConfig, providers: [Credentials({ credentials: { email: {}, password: {} }, async authorize(raw) { const parsed = schema.safeParse(raw); if (!parsed.success) return null; const user = await db.user.findUnique({ where: { email: parsed.data.email.toLowerCase() }, include: { profile: true } }); if (!user?.passwordHash || !(await verifyPassword(parsed.data.password, user.passwordHash))) return null; return { id: user.id, email: user.email, name: user.name, role: user.role, profileId: user.profile?.id }; } })] });
