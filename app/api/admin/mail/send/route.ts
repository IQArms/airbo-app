import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/src/lib/auth/auth";
import { sendGmailMessage } from "@/src/lib/email/gmail";
import { db } from "@/src/lib/db/client";
const schema = z.object({ to: z.string().email(), subject: z.string().min(1).max(200), body: z.string().min(1).max(10000) });
function isAdmin(email?: string | null) { return Boolean(email && (process.env.ADMIN_EMAILS ?? "").split(",").map((item) => item.trim().toLowerCase()).includes(email.toLowerCase())); }
export async function POST(request: Request) { const session = await auth(); if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 }); const parsed = schema.safeParse(await request.json()); if (!parsed.success || /(^|[._-])no[-_]?reply([@._-]|$)/i.test(parsed.success ? parsed.data.to : "")) return NextResponse.json({ error: "INVALID_MESSAGE" }, { status: 400 }); try { await sendGmailMessage(parsed.data.to, parsed.data.subject, parsed.data.body); await db.mailContact.upsert({ where: { email: parsed.data.to.toLowerCase() }, update: { source: "sent" }, create: { email: parsed.data.to.toLowerCase(), source: "sent" } }); return NextResponse.json({ sent: true }); } catch { return NextResponse.json({ error: "GMAIL_UNAVAILABLE" }, { status: 502 }); } }
