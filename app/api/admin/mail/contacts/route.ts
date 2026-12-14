import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/src/lib/auth/auth";
import { db } from "@/src/lib/db/client";

function isAdmin(email?: string | null) { return Boolean(email && (process.env.ADMIN_EMAILS ?? "").split(",").map((item) => item.trim().toLowerCase()).includes(email.toLowerCase())); }
function blocked(email: string) { return /(^|[._-])no[-_]?reply([@._-]|$)/i.test(email); }
function address(value: string) { return value.match(/<([^>]+)>/)?.[1]?.trim().toLowerCase() ?? value.trim().toLowerCase(); }
const schema = z.object({ email: z.string().email(), displayName: z.string().trim().max(120).optional() });

export async function GET() {
  const session = await auth();
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const contacts = await db.mailContact.findMany({ orderBy: [{ displayName: "asc" }, { email: "asc" }] });
  return NextResponse.json({ contacts });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success || blocked(parsed.data.email)) return NextResponse.json({ error: "INVALID_CONTACT" }, { status: 400 });
  const contact = await db.mailContact.upsert({ where: { email: parsed.data.email.toLowerCase() }, update: { displayName: parsed.data.displayName || undefined, source: "manual" }, create: { email: parsed.data.email.toLowerCase(), displayName: parsed.data.displayName || null, source: "manual" } });
  return NextResponse.json({ contact });
}

export async function DELETE(request: Request) {
  const session = await auth();
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const email = address(new URL(request.url).searchParams.get("email") ?? "");
  if (!email) return NextResponse.json({ error: "INVALID_CONTACT" }, { status: 400 });
  await db.mailContact.deleteMany({ where: { email } });
  return NextResponse.json({ deleted: true });
}
