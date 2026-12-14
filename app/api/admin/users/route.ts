import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/src/lib/auth/auth";
import { db } from "@/src/lib/db/client";

const ownerEmail = () => (process.env.ADMIN_OWNER_EMAIL ?? "knochl@gmail.com").toLowerCase();
async function guard() { const session = await auth(); const email = session?.user?.email?.toLowerCase(); return email && email === ownerEmail() ? session : null; }
const schema = z.object({ userId: z.string().min(1), role: z.enum(["user", "admin"]).optional(), plan: z.enum(["free", "pilot", "professional", "enterprise"]).optional() }).refine((value) => value.role || value.plan, "A szerepkör vagy a csomag kötelező");

export async function GET() { if (!await guard()) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 }); const users = await db.user.findMany({ select: { id: true, email: true, name: true, role: true, plan: true, createdAt: true }, orderBy: { createdAt: "desc" } }); return NextResponse.json({ users: users.map((user) => user.email.toLowerCase() === ownerEmail() ? { ...user, role: "admin", plan: "enterprise" } : user) }); }
export async function PATCH(request: Request) { if (!await guard()) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 }); const parsed = schema.safeParse(await request.json()); if (!parsed.success) return NextResponse.json({ error: "INVALID_ACCESS" }, { status: 400 }); const target = await db.user.findUnique({ where: { id: parsed.data.userId }, select: { email: true } }); if (!target || target.email.toLowerCase() === ownerEmail()) return NextResponse.json({ error: "OWNER_PROTECTED" }, { status: 400 }); const user = await db.user.update({ where: { id: parsed.data.userId }, data: { ...(parsed.data.role ? { role: parsed.data.role } : {}), ...(parsed.data.plan ? { plan: parsed.data.plan } : {}) }, select: { id: true, email: true, role: true, plan: true } }); return NextResponse.json({ user }); }
