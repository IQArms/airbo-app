import Link from "next/link";
import { ArrowRight, BarChart3, Database, Mail, MessageSquare, ShieldCheck, Users } from "lucide-react";
import { db } from "@/src/lib/db/client";
import { requireSession } from "@/src/lib/auth/session";

export const dynamic = "force-dynamic";

const adminLinks = [
  ["/admin/pilot", "Pilot irányítópult", "Regisztrációk, aktivitás és eredménymutatók.", BarChart3],
  ["/admin/pilot-feedback", "Pilot visszajelzések", "Programértékelések és összesített tanulságok.", MessageSquare],
  ["/admin/content-performance", "Tartalom teljesítménye", "Indítások, befejezések és elfogadási arányok.", BarChart3],
  ["/admin/programs", "Programkönyvtár", "Videók, bélyegképek és publikációs állapotok.", ShieldCheck],
  ["/admin/users", "Felhasználók és szerepkörök", "Admin-hozzáférések és jogosultságok.", Users],
  ["/admin/mail", "Admin levelezés", "Beérkező levelek, címtár és válaszok.", Mail],
] as const;

export default async function SystemPage() {
  await requireSession();
  const [database, registrations, migration] = await Promise.all([
    db.$queryRaw`SELECT 1 AS ok`.then(() => "Elérhető").catch(() => "Nem érhető el"),
    db.user.findMany({ select: { id: true, email: true, createdAt: true }, orderBy: { createdAt: "desc" }, take: 10 }).catch(() => []),
    db.$queryRaw<Array<{ migration_name: string; finished_at: Date | null }>>`SELECT migration_name, finished_at FROM _prisma_migrations ORDER BY finished_at DESC LIMIT 1`.catch(() => []),
  ]);
  return <main className="min-h-screen bg-mist p-6 lg:p-10"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-coral">Admin rendszerállapot</p><h1 className="mt-3 text-4xl font-semibold">Air-Bo rendszerállapot</h1><p className="mt-3 max-w-2xl leading-7 text-ink/60">Minden pilot- és üzemeltetési nézet egy helyen.</p><section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{adminLinks.map(([href, title, description, Icon]) => <Link key={href} href={href} className="group rounded-3xl bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"><div className="flex items-center justify-between"><Icon size={20} className="text-coral"/><ArrowRight size={17} className="text-ink/30 transition group-hover:translate-x-1 group-hover:text-ink"/></div><h2 className="mt-5 text-xl font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-ink/60">{description}</p></Link>)}</section><div className="mt-8 grid gap-4 md:grid-cols-3"><Status title="Adatbázis" value={database}/><Status title="Migráció" value={migration[0]?.finished_at ? "Alkalmazva" : "Ismeretlen"}/><Status title="Bejelentkezés" value={process.env.AUTH_SECRET ? "Beállítva" : "Hiányzó titkos kulcs"}/></div><section className="mt-8 rounded-3xl bg-white p-6 shadow-soft"><div className="flex items-center gap-2"><Database size={18} className="text-coral"/><h2 className="text-xl font-semibold">Környezet</h2></div><dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="text-ink/50">Node környezet</dt><dd>{process.env.NODE_ENV}</dd></div><div><dt className="text-ink/50">Adatbázis</dt><dd>PostgreSQL / Prisma 7</dd></div><div><dt className="text-ink/50">Legutóbbi migráció</dt><dd>{migration[0]?.migration_name ?? "Nincs adat"}</dd></div></dl></section><section className="mt-6 rounded-3xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold">Legutóbbi regisztrációk</h2><div className="mt-4 space-y-3">{registrations.map((user: { id: string; email: string; createdAt: Date })=><div key={user.id} className="flex justify-between border-b border-ink/10 pb-3 text-sm"><span>{user.email}</span><time>{user.createdAt.toLocaleString("hu-HU")}</time></div>)}{registrations.length===0&&<p className="text-sm text-ink/55">Nincs regisztráció.</p>}</div></section></div></main>;
}

function Status({ title, value }: { title: string; value: string }) { return <div className="rounded-3xl bg-white p-5 shadow-soft"><div className="text-sm text-ink/50">{title}</div><div className="mt-2 text-xl font-semibold">{value}</div></div>; }
