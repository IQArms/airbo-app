import { requireSession } from "@/src/lib/auth/session";
import Link from "next/link";
import UsersPanel from "./users-panel";

export default async function AdminUsersPage() { await requireSession(); return <main className="min-h-screen bg-mist p-6 lg:p-10"><div className="mx-auto max-w-5xl"><Link href="/admin/system" className="text-sm font-bold text-ink/60">← Admin rendszerállapot</Link><p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-coral">Admin jogosultságok</p><h1 className="mt-3 text-4xl font-semibold">Felhasználók és szerepkörök</h1><p className="mt-4 max-w-2xl leading-7 text-ink/60">A főadminisztrátor admin jogot adhat vagy vehet el. A főadminisztrátor saját jogosultsága nem módosítható.</p><UsersPanel /></div></main>; }
