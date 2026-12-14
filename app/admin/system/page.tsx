import { db } from "@/src/lib/db/client";
import { requireSession } from "@/src/lib/auth/session";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function SystemPage() {
  await requireSession();
  const [database, registrations, migration] = await Promise.all([
    db.$queryRaw<Array<{ ok: number }>>`SELECT 1 AS ok`.then(() => "Connected").catch(() => "Unavailable"),
    db.user.findMany({ select: { id: true, email: true, createdAt: true }, orderBy: { createdAt: "desc" }, take: 10 }).catch(() => []),
    db.$queryRaw<Array<{ migration_name: string; finished_at: Date | null }>>`SELECT migration_name, finished_at FROM _prisma_migrations ORDER BY finished_at DESC LIMIT 1`.catch(() => []),
  ]);
  return <main className="min-h-screen bg-mist p-6 lg:p-10"><div className="mx-auto max-w-5xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-coral">Admin diagnostics</p><h1 className="mt-3 text-4xl font-semibold">Air-Bo system status</h1><div className="mt-8 grid gap-4 md:grid-cols-3"><Status title="Database" value={database}/><Status title="Migration" value={migration[0]?.finished_at ? "Applied" : "Unknown"}/><Status title="Auth" value={process.env.AUTH_SECRET ? "Configured" : "Missing secret"}/></div><section className="mt-8 rounded-3xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold">Environment</h2><dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="text-ink/50">Node environment</dt><dd>{process.env.NODE_ENV}</dd></div><div><dt className="text-ink/50">Database provider</dt><dd>PostgreSQL / Prisma 7</dd></div><div><dt className="text-ink/50">Latest migration</dt><dd>{migration[0]?.migration_name ?? "None detected"}</dd></div></dl></section><section className="mt-6 rounded-3xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold">Latest registrations</h2><div className="mt-4 space-y-3">{registrations.map((user: { id: string; email: string; createdAt: Date })=><div key={user.id} className="flex justify-between border-b border-ink/10 pb-3 text-sm"><span>{user.email}</span><time>{user.createdAt.toLocaleString("hu-HU")}</time></div>)}{registrations.length===0&&<p className="text-sm text-ink/55">Nincs regisztráció.</p>}</div></section></div></main>;
}
function Status({title,value}:{title:string;value:string}) { return <div className="rounded-3xl bg-white p-5 shadow-soft"><div className="text-sm text-ink/50">{title}</div><div className="mt-2 text-xl font-semibold">{value}</div></div>; }
