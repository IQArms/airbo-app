import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/src/lib/db/client";
import { hashPassword, isValidPassword } from "@/src/lib/auth/password";
const bodySchema = z.object({ name: z.string().trim().min(1).max(80), email: z.string().email(), password: z.string().min(8) });
export async function POST(request: Request) { const parsed = bodySchema.safeParse(await request.json()); if (!parsed.success || !isValidPassword(parsed.data.password)) return NextResponse.json({ error: "Érvényes email és legalább 8 karakteres jelszó szükséges." }, { status: 400 }); const email = parsed.data.email.toLowerCase(); const exists = await db.user.findUnique({ where: { email } }); if (exists) return NextResponse.json({ error: "Ezzel az email címmel már létezik profil." }, { status: 409 }); const user = await db.user.create({ data: { name: parsed.data.name, email, passwordHash: await hashPassword(parsed.data.password), profile: { create: {} }, journey: { create: {} } }, include: { profile: true } }); return NextResponse.json({ id: user.id, email: user.email, profileId: user.profile?.id }, { status: 201 }); }
