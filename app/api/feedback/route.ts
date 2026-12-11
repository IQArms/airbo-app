import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/src/lib/auth/auth";
import { FeedbackRepository } from "@/src/lib/repositories";
import { aggregateProgramFeedback } from "@/lib/pilot-feedback-analytics";
const schema = z.object({ programId: z.string().min(1).max(120), relevance: z.number().int().min(1).max(5), useful: z.enum(["yes", "partly", "no"]), note: z.string().trim().max(500).optional() });
export async function POST(request: Request) { const session = await auth(); if (!session?.user?.id) return NextResponse.json({ error: "AUTH_REQUIRED" }, { status: 401 }); const parsed = schema.safeParse(await request.json()); if (!parsed.success) return NextResponse.json({ error: "INVALID_FEEDBACK" }, { status: 400 }); const feedback = await FeedbackRepository.create({ id: `feedback-${session.user.id}-${parsed.data.programId}-${Date.now()}`, userId: session.user.id, ...parsed.data }); return NextResponse.json(feedback, { status: 201 }); }
export async function GET() { const session = await auth(); if (!session?.user?.id) return NextResponse.json({ error: "AUTH_REQUIRED" }, { status: 401 }); const rows = await FeedbackRepository.listForAggregation(); const summaries = aggregateProgramFeedback(rows.map((row, index) => ({ id: `summary-${index}`, programId: row.programId, relevance: row.relevance as 1 | 2 | 3 | 4 | 5, useful: row.useful as "yes" | "partly" | "no", createdAt: "" }))); return NextResponse.json({ summaries }); }
