import NextAuth from "next-auth";
import authConfig from "@/src/lib/auth/auth.config";
export const { auth: middleware } = NextAuth(authConfig);
export const config = { matcher: ["/app/:path*", "/journey/:path*", "/activity/:path*", "/programs/:path*", "/recommendations/:path*", "/profile/:path*", "/admin/:path*"] };
