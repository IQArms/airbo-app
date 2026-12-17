import { auth } from "./auth";

export async function requireSession() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("AUTH_REQUIRED");
  return session;
}

export async function requireAdmin() {
  const session = await requireSession();
  if ((session.user as typeof session.user & { role?: string }).role !== "admin") throw new Error("ADMIN_REQUIRED");
  return session;
}
