import type { NextAuthConfig } from "next-auth";

function isAdminEmail(email?: string | null) {
  if (!email) return false;
  return (process.env.ADMIN_EMAILS ?? "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean).includes(email.toLowerCase());
}

export default { pages: { signIn: "/login" }, session: { strategy: "jwt" }, callbacks: { authorized({ auth, request }) { const pathname = request.nextUrl.pathname; const adminPath = pathname.startsWith("/admin"); const protectedPath = ["/app", "/journey", "/activity", "/programs", "/recommendations", "/profile"].some((path) => pathname.startsWith(path)); if (adminPath) return Boolean(auth?.user && (auth.user as typeof auth.user & { role?: string }).role === "admin"); return !protectedPath || Boolean(auth?.user); }, jwt({ token, user }) { if (user) { token.userId = user.id; token.role = isAdminEmail(user.email) ? "admin" : ((user as { role?: string }).role ?? "user"); } else if (!token.role) token.role = isAdminEmail(token.email) ? "admin" : "user"; return token; }, session({ session, token }) { if (session.user) { session.user.id = String(token.userId ?? token.sub); (session.user as typeof session.user & { role?: string }).role = String(token.role ?? "user"); } return session; } }, providers: [] } satisfies NextAuthConfig;
