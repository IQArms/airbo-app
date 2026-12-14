import { NextResponse } from "next/server";
import { auth } from "@/src/lib/auth/auth";
import { gmailConfigured, listInboxMessages } from "@/src/lib/email/gmail";
import { db } from "@/src/lib/db/client";

function isAdmin(email?: string | null) { return Boolean(email && (process.env.ADMIN_EMAILS ?? "").split(",").map((item) => item.trim().toLowerCase()).includes(email.toLowerCase())); }
export async function GET() { const session = await auth(); if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 }); if (!gmailConfigured()) return NextResponse.json({ configured: false, messages: [] }); try { const messages = await listInboxMessages(); await Promise.all(messages.map(async (message) => { const match = message.from.match(/<([^>]+)>/); const email = (match?.[1] ?? message.from).trim().toLowerCase(); if (!email || /(^|[._-])no[-_]?reply([@._-]|$)/i.test(email)) return; const name = match ? message.from.replace(match[0], "").trim().replace(/^"|"$/g, "") : undefined; await db.mailContact.upsert({ where: { email }, update: { displayName: name || undefined, source: "inbox" }, create: { email, displayName: name || null, source: "inbox" } }); })); return NextResponse.json({ configured: true, messages }); } catch { return NextResponse.json({ configured: true, messages: [], error: "GMAIL_UNAVAILABLE" }, { status: 502 }); } }
