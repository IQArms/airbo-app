import { NextResponse } from "next/server";
import { auth } from "@/src/lib/auth/auth";
import { ActivityRepository } from "@/src/lib/repositories";
import { z } from "zod";

const schema = z.object({ type: z.enum(["VIDEO_STARTED", "VIDEO_COMPLETED", "PRACTICE_COMPLETED"]), title: z.string().max(120), description: z.string().max(300), metadata: z.record(z.string(), z.unknown()).optional() });
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "AUTH_REQUIRED" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "INVALID_ACTIVITY" }, { status: 400 });
  const event = await ActivityRepository.create({ id: `${parsed.data.type.toLowerCase()}-${session.user.id}-${Date.now()}`, userId: session.user.id, ...parsed.data });
  return NextResponse.json(event, { status: 201 });
}
