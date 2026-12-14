"use client";

import { FormEvent, useEffect, useState } from "react";

type Message = { id: string; subject: string; from: string; date: string; snippet: string };

export default function MailInbox({ enabled }: { enabled: boolean }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message | null>(null);
  const [status, setStatus] = useState("Betöltés…");
  const [sending, setSending] = useState(false);
  const [messageBody, setMessageBody] = useState("");
  const [loadingBody, setLoadingBody] = useState(false);
  const [contacts, setContacts] = useState<{ email: string; displayName?: string | null }[]>([]);
  const [contactEmail, setContactEmail] = useState("");
  const [contactName, setContactName] = useState("");
  const noReplySelected = Boolean(selected && /no[-_]?reply/i.test(selected.from));

  useEffect(() => { if (!enabled) { setStatus("A Gmail kapcsolat még nincs aktiválva."); return; } Promise.all([fetch("/api/admin/mail"), fetch("/api/admin/mail/contacts")]).then(async ([mailResponse, contactsResponse]) => { const data = await mailResponse.json(); const contactsData = await contactsResponse.json(); if (!mailResponse.ok) throw new Error(data.error); setMessages(data.messages ?? []); setContacts(contactsData.contacts ?? []); setStatus(data.error ? "A levelek most nem érhetők el." : ""); }).catch(() => setStatus("A Gmail inbox nem érhető el. Ellenőrizd a refresh tokent.")); }, [enabled]);

  async function addContact(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const response = await fetch("/api/admin/mail/contacts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: contactEmail, displayName: contactName }) }); if (response.ok) { const data = await response.json(); setContacts((current) => [...current.filter((item) => item.email !== data.contact.email), data.contact].sort((a, b) => a.email.localeCompare(b.email))); setContactEmail(""); setContactName(""); setStatus("A cím mentve a címjegyzékbe."); } else setStatus("Ezt a címet nem lehet menteni."); }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setStatus("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/mail/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ to: form.get("to"), subject: form.get("subject"), body: form.get("body") }) });
    setSending(false); setStatus(response.ok ? "A válasz elküldve." : "A válasz küldése nem sikerült."); if (response.ok) event.currentTarget.reset();
  }

  async function selectMessage(message: Message) {
    setSelected(message); setMessageBody(""); setLoadingBody(true);
    try { const response = await fetch(`/api/admin/mail/${encodeURIComponent(message.id)}`); const data = await response.json(); setMessageBody(response.ok ? data.body : "A levél teljes tartalma nem tölthető be."); } catch { setMessageBody("A levél teljes tartalma nem tölthető be."); }
    setLoadingBody(false);
  }

  return <section className="mt-6 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,380px)]"><div className="min-w-0 overflow-hidden rounded-3xl bg-white p-5 shadow-soft sm:p-6"><div className="flex items-center justify-between gap-3"><h2 className="text-xl font-semibold">Beérkezett levelek</h2><button className="shrink-0 rounded-full border border-ink/15 px-3 py-1 text-sm" onClick={() => location.reload()}>Frissítés</button></div>{status && <p className="mt-4 text-sm text-ink/60">{status}</p>}<div className="mt-4 divide-y divide-ink/10">{messages.map((message) => <button key={message.id} onClick={() => selectMessage(message)} className="block w-full min-w-0 py-4 text-left hover:bg-mist"><p className="truncate font-semibold">{message.subject}</p><p className="mt-1 truncate text-sm text-ink/60">{message.from}</p><p className="mt-1 truncate text-sm text-ink/45">{message.snippet}</p></button>)}{enabled && !messages.length && !status && <p className="py-6 text-sm text-ink/55">Nincs új beérkező levél.</p>}</div>{selected && <article className="mt-6 border-t border-ink/10 pt-5"><h3 className="font-semibold">{selected.subject}</h3><p className="mt-1 text-sm text-ink/55">{selected.from} · {selected.date}</p><div className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-2xl bg-mist p-4 text-sm leading-6 text-ink/75">{loadingBody ? "A levél betöltése…" : messageBody || "Nincs olvasható szövegtörzs."}</div></article>}</div><div className="min-w-0 space-y-6"><div className="rounded-3xl bg-white p-5 shadow-soft sm:p-6"><h2 className="text-xl font-semibold">Címjegyzék</h2><form onSubmit={addContact} className="mt-4 space-y-3"><input value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} required type="email" placeholder="Email cím" className="box-border w-full rounded-xl border border-ink/15 p-3" /><input value={contactName} onChange={(event) => setContactName(event.target.value)} placeholder="Név (opcionális)" className="box-border w-full rounded-xl border border-ink/15 p-3" /><button className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold">Cím mentése</button></form><select className="mt-4 box-border w-full rounded-xl border border-ink/15 p-3" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)}><option value="">Mentett cím kiválasztása</option>{contacts.map((contact) => <option key={contact.email} value={contact.email}>{contact.displayName ? `${contact.displayName} — ` : ""}{contact.email}</option>)}</select></div><div className="rounded-3xl bg-white p-5 shadow-soft sm:p-6"><h2 className="text-xl font-semibold">Válasz küldése</h2>{noReplySelected && <p className="mt-3 rounded-2xl bg-coral/10 p-3 text-sm leading-6 text-coral">Ez egy automatikus no-reply cím. Erre a címre nem küldünk választ.</p>}<form onSubmit={send} className="mt-4 space-y-3"><input name="to" required type="email" value={contactEmail || selected?.from.match(/<([^>]+)>/)?.[1] || ""} onChange={(event) => setContactEmail(event.target.value)} placeholder="Címzett email címe" className="box-border w-full min-w-0 rounded-xl border border-ink/15 p-3" /><input name="subject" required defaultValue={selected ? `Re: ${selected.subject}` : ""} placeholder="Tárgy" className="box-border w-full min-w-0 rounded-xl border border-ink/15 p-3" /><textarea name="body" required placeholder="Üzenet" rows={8} className="box-border w-full min-w-0 resize-y rounded-xl border border-ink/15 p-3" /><button disabled={sending || !enabled || noReplySelected} className="rounded-full bg-ink px-5 py-3 font-semibold text-white disabled:opacity-40">{sending ? "Küldés…" : "Válasz küldése"}</button></form></div></div></section>;
}
