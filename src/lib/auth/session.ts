import { auth } from "./auth";
export async function requireSession() { const session = await auth(); if (!session?.user?.id) throw new Error("AUTH_REQUIRED"); return session; }
