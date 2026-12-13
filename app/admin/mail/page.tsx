import Link from "next/link";
import { requireSession } from "@/src/lib/auth/session";
import { gmailConfigured } from "@/src/lib/email/gmail";
import MailInbox from "./mail-inbox";

export default async function AdminMailPage() {
  await requireSession();
  const configured = gmailConfigured();
  return <main className="min-h-screen bg-mist p-6 lg:p-10"><div className="mx-auto max-w-6xl"><Link href="/admin/system" className="text-sm font-bold text-ink/60">← Admin rendszerállapot</Link><p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-coral">Admin levelezés</p><h1 className="mt-3 text-4xl font-semibold">Air-Bo Gmail postafiók</h1><p className="mt-4 max-w-2xl leading-7 text-ink/60">A levelek olvasását és a válaszokat kizárólag admin felhasználó végezheti.</p><section className="mt-8 rounded-3xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold">Kapcsolat állapota</h2><p className="mt-3 text-sm text-ink/60">{configured ? "A Gmail kapcsolat konfigurálva van." : "A Gmail kapcsolat még nincs teljesen konfigurálva."}</p><p className="mt-4 text-xs text-ink/45">Szükséges: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GMAIL_REFRESH_TOKEN, GMAIL_ADDRESS.</p></section><MailInbox enabled={configured} /></div></main>;
}
