import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/src/lib/db/client";
import { hashPassword, isValidPassword } from "@/src/lib/auth/password";
import { sendRegistrationNotification, sendWelcomeEmail } from "@/src/lib/email/resend";

const bodySchema = z.object({ name: z.string().trim().min(1).max(80), email: z.string().email(), password: z.string().min(8) });
type TransactionInput = Parameters<typeof db.$transaction>[0];
type TransactionClient = TransactionInput extends (tx: infer T) => unknown ? T : never;

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success || !isValidPassword(parsed.data.password)) return NextResponse.json({ error: "Érvényes email és legalább 8 karakteres jelszó szükséges." }, { status: 400 });
  const email = parsed.data.email.toLowerCase();
  const exists = await db.user.findUnique({ where: { email } });
  if (exists) return NextResponse.json({ error: "Ezzel az email címmel már létezik profil." }, { status: 409 });
  const handoff = payload.handoff;
  const user = await db.$transaction(async (tx: TransactionClient) => {
    const created = await tx.user.create({ data: { name: parsed.data.name, email, passwordHash: await hashPassword(parsed.data.password), profile: { create: {} }, journey: { create: {} } }, include: { profile: true } });
    if (handoff?.assessmentResult) {
      const result = handoff.assessmentResult;
      const recommendations = handoff.recommendations ?? result.recommendations;
      await tx.assessmentResult.create({ data: { userId: created.id, energyIndex: result.energyIndex, categoryScores: result.categoryScores, persona: result.persona, recommendations, dailyProgram: handoff.dailyProgram ?? result.dailyProgram } });
      await tx.assessmentSnapshot.create({ data: { id: `assessment-${handoff.completedAt}`, userId: created.id, energyIndex: result.energyIndex, categoryScores: result.categoryScores, persona: result.persona, completedAt: new Date(handoff.completedAt) } });
      await tx.recommendationHistory.create({ data: { userId: created.id, recommendations } });
      await tx.profile.update({ where: { userId: created.id }, data: { currentPersona: result.persona, latestEnergyIndex: result.energyIndex, assessmentsCompleted: 1 } });
      await tx.activityEvent.create({ data: { id: `assessment-completed-${created.id}`, userId: created.id, type: "assessment_completed", title: "Felmérés befejezve", description: "Az első energiafelismerésed bekerült a fejlődési utadba." } });
    }
    return created;
  });
  type WelcomeEmailStatus = { sent: boolean; skipped?: boolean; failed?: boolean };
  let emailStatus: WelcomeEmailStatus = { sent: false, skipped: true };
  try {
    emailStatus = await sendWelcomeEmail({ name: user.name ?? "Air-Bo tag", email: user.email });
  } catch (error) {
    console.error("Welcome email could not be sent", error);
    emailStatus = { sent: false, failed: true };
  }
  let notificationStatus: { sent: boolean; skipped?: boolean; failed?: boolean } = { sent: false, skipped: true };
  try {
    notificationStatus = await sendRegistrationNotification({ name: user.name ?? "Air-Bo tag", email: user.email });
  } catch (error) {
    console.error("Registration notification could not be sent", error);
    notificationStatus = { sent: false, failed: true };
  }
  return NextResponse.json({ id: user.id, email: user.email, profileId: user.profile?.id, imported: Boolean(handoff?.assessmentResult), welcomeEmail: emailStatus, registrationNotification: notificationStatus }, { status: 201 });
}
