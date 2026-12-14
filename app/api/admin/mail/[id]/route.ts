import { NextResponse } from "next/server";
import { auth } from "@/src/lib/auth/auth";
import { getInboxMessage } from "@/src/lib/email/gmail";

function isAdmin(email?: string | null) { return Boolean(email && (process.env.ADMIN_EMAILS ?? "").split(",").map((item) => item.trim().toLowerCase()).includes(email.toLowerCase())); }

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  try { return NextResponse.json(await getInboxMessage((await context.params).id)); } catch { return NextResponse.json({ error: "GMAIL_MESSAGE_UNAVAILABLE" }, { status: 502 }); }
}
