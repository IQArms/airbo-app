import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { db } from "@/src/lib/db/client";
import { verifyPassword } from "./password";
const schema = z.object({ email: z.string().email(), password: z.string().min(8) });
export const { handlers, signIn, signOut, auth } = NextAuth({ session: { strategy: "jwt" }, providers: [Credentials({ credentials: { email: {}, password: {} }, async authorize(raw) { const parsed = schema.safeParse(raw); if (!parsed.success) return null; const user = await db.user.findUnique({ where: { email: parsed.data.email.toLowerCase() }, include: { profile: true } }); if (!user?.passwordHash || !(await verifyPassword(parsed.data.password, user.passwordHash))) return null; return { id: user.id, email: user.email, name: user.name, profileId: user.profile?.id }; } })], callbacks: { async jwt({ token, user }) { if (user) { token.userId = user.id; token.profileId = (user as { profileId?: string }).profileId; } return token; }, async session({ session, token }) { if (session.user) { session.user.id = String(token.userId ?? token.sub); (session.user as { profileId?: string }).profileId = token.profileId as string | undefined; } return session; } } });
