import { NextResponse } from "next/server";
import { db } from "@/src/lib/db/client";
export const dynamic = "force-dynamic";
export async function GET() { const started = Date.now(); try { await db.$queryRaw`SELECT 1`; return NextResponse.json({ status: "ok", database: "ok", latencyMs: Date.now() - started, environment: process.env.NODE_ENV }, { status: 200 }); } catch { return NextResponse.json({ status: "degraded", database: "unavailable", environment: process.env.NODE_ENV }, { status: 503 }); } }
