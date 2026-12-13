import { NextResponse } from "next/server";
import { auth } from "@/src/lib/auth/auth";
import { gmailConfigured, listInboxMessages } from "@/src/lib/email/gmail";

function isAdmin(email?: string | null) { return Boolean(email && (process.env.ADMIN_EMAILS ?? "").split(",").map((item) => item.trim().toLowerCase()).includes(email.toLowerCase())); }
export async function GET() { const session = await auth(); if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 }); if (!gmailConfigured()) return NextResponse.json({ configured: false, messages: [] }); try { return NextResponse.json({ configured: true, messages: await listInboxMessages() }); } catch { return NextResponse.json({ configured: true, messages: [], error: "GMAIL_UNAVAILABLE" }, { status: 502 }); } }
