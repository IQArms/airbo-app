import { NextResponse } from "next/server";
import { auth } from "@/src/lib/auth/auth";
import { db } from "@/src/lib/db/client";

type TransactionInput = Parameters<typeof db.$transaction>[0];
type TransactionClient = TransactionInput extends (tx: infer T) => unknown ? T : never;

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "AUTH_REQUIRED" }, { status: 401 });
  const payload = await request.json().catch(() => null) as { handoff?: any } | null;
  const handoff = payload?.handoff;
  if (!handoff?.assessmentResult || typeof handoff.completedAt !== "string") return NextResponse.json({ imported: false, skipped: true });

  const result = handoff.assessmentResult;
  const snapshotId = `assessment-${handoff.completedAt}`;
  const imported = await db.$transaction(async (tx: TransactionClient) => {
    const existing = await tx.assessmentSnapshot.findUnique({ where: { id: snapshotId } });
    if (existing) return false;
    const recommendations = handoff.recommendations ?? result.recommendations ?? [];
    await tx.assessmentResult.create({ data: { userId, energyIndex: result.energyIndex, categoryScores: result.categoryScores, persona: result.persona, recommendations, dailyProgram: handoff.dailyProgram ?? result.dailyProgram } });
    await tx.assessmentSnapshot.create({ data: { id: snapshotId, userId, energyIndex: result.energyIndex, categoryScores: result.categoryScores, persona: result.persona, completedAt: new Date(handoff.completedAt) } });
    await tx.recommendationHistory.create({ data: { userId, recommendations } });
    await tx.profile.update({ where: { userId }, data: { currentPersona: result.persona, latestEnergyIndex: result.energyIndex, assessmentsCompleted: { increment: 1 } } });
    await tx.activityEvent.create({ data: { id: `assessment-completed-${snapshotId}`, userId, type: "assessment_completed", title: "Felmérés befejezve", description: "Az első energiafelismerésed bekerült a fejlődési utadba." } });
    return true;
  });
  return NextResponse.json({ imported, skipped: !imported });
}
