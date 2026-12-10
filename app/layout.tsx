import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Air-Bo Energy Platform",
  description: "Energy intelligence for better workdays, with privacy built in.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="hu"><body>{children}</body></html>;
}
