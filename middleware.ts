export { auth as middleware } from "@/src/lib/auth/auth";
export const config = { matcher: ["/app/:path*", "/journey/:path*", "/activity/:path*", "/programs/:path*", "/recommendations/:path*", "/profile/:path*"] };
