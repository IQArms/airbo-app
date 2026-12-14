"use client";

import Link from "next/link";
import { Leaf, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";

const items = [
  { href: "/", label: "Kezdőlap", exact: true },
  { href: "/assessment", label: "Felmérés" },
  { href: "/programs", label: "Programok" },
  { href: "/videos", label: "Videótár" },
  { href: "/recommendations", label: "Ajánlások" },
  { href: "/journey", label: "Fejlődési út" },
  { href: "/activity", label: "Aktivitás" },
  { href: "/profile", label: "Profil" },
];

export function MainNavigation({ initialEmail, initialRole, initialPlan }: { initialEmail?: string | null; initialRole?: string | null; initialPlan?: string | null }) {
  const pathname = usePathname();
  const [email, setEmail] = useState<string | null>(initialEmail ?? null);
  const [role, setRole] = useState<string | null>(initialRole ?? null);
  const [plan] = useState<string | null>(initialPlan ?? null);

  useEffect(() => {
    fetch("/api/auth/session", { credentials: "include" })
      .then((response) => response.ok ? response.json() : null)
      .then((session) => { setEmail(session?.user?.email ?? null); setRole(session?.user?.role ?? null); })
      .catch(() => { setEmail(null); setRole(null); });
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-mist/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center gap-5 px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" aria-label="Air-Bo kezdőlap" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-mint"><Leaf size={18} /></span>
          <span className="hidden text-base font-bold tracking-tight sm:block">air-bo</span>
        </Link>
        <nav aria-label="Fő navigáció" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-0.5">
          {items.map((item) => {
            const active = item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`shrink-0 rounded-full px-3 py-2 text-sm font-semibold transition ${active ? "bg-ink text-white" : "text-ink/60 hover:bg-white hover:text-ink"}`}>{item.label}</Link>;
          })}
          {role === "admin" && <><Link href="/admin/system" aria-current={pathname.startsWith("/admin") ? "page" : undefined} className={`shrink-0 rounded-full px-3 py-2 text-sm font-semibold transition ${pathname.startsWith("/admin") ? "bg-coral text-white" : "text-coral hover:bg-white"}`}>Admin</Link><Link href="/admin/users" className="shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-coral hover:bg-white">Jogosultságok</Link></>}
        </nav>
        {email ? <div className="flex shrink-0 items-center gap-2"><span className="hidden rounded-full bg-mint/50 px-3 py-1 text-xs font-bold capitalize text-ink/70 lg:block">{plan ?? "free"}</span><span className="hidden max-w-[180px] truncate text-xs text-ink/45 xl:block" title={email}>{email}</span>{pathname !== "/app" && <Link href="/app" className="hidden rounded-full bg-ink px-4 py-2 text-sm font-bold text-white sm:block">Irányítópult</Link>}<button type="button" aria-label="Kijelentkezés" title="Kijelentkezés" onClick={() => signOut({ callbackUrl: "/" })} className="rounded-full border border-ink/10 bg-white p-2 text-ink/70"><LogOut size={17} /></button></div> : <Link href="/login" className="hidden shrink-0 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-bold text-ink/70 sm:block">Belépés</Link>}
      </div>
    </header>
  );
}
