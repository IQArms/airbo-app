import { auth } from "@/src/lib/auth/auth";
import { db } from "@/src/lib/db/client";
import { hasFeature, normalizePlan, type AccessFeature } from "./plans";

export async function getCurrentAccess() {
  const session = await auth();
  if (!session?.user?.id) return { authenticated: false, plan: "free" as const, entitlements: [] as string[] };
  const user = await db.user.findUnique({ where: { id: session.user.id }, select: { email: true, role: true, plan: true, entitlements: true } });
  if (!user) return { authenticated: false, plan: "free" as const, entitlements: [] as string[] };
  const isOwner = user.email.toLowerCase() === (process.env.ADMIN_OWNER_EMAIL ?? "knochl@gmail.com").toLowerCase();
  return { authenticated: true, plan: isOwner ? "enterprise" as const : normalizePlan(user.plan), role: isOwner ? "admin" : user.role, entitlements: Array.isArray(user.entitlements) ? user.entitlements.filter((item): item is string => typeof item === "string") : [] };
}

export async function canAccess(feature: AccessFeature) {
  const access = await getCurrentAccess();
  return access.authenticated && hasFeature(access.plan, feature, access.entitlements);
}
