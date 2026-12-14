import { Buffer } from "node:buffer";

const tokenUrl = "https://oauth2.googleapis.com/token";
const gmailBase = "https://gmail.googleapis.com/gmail/v1/users/me";

function decodeBody(data?: string) {
  if (!data) return "";
  return Buffer.from(data.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
}

function findPlainText(part?: { mimeType?: string; body?: { data?: string }; parts?: unknown[] }): string {
  if (!part) return "";
  if (part.mimeType === "text/plain" && part.body?.data) return decodeBody(part.body.data);
  for (const child of (part.parts ?? []) as { mimeType?: string; body?: { data?: string }; parts?: unknown[] }[]) {
    const body = findPlainText(child);
    if (body) return body;
  }
  return part.mimeType === "text/html" ? decodeBody(part.body?.data) : "";
}

export function gmailConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GMAIL_REFRESH_TOKEN);
}

/** RFC 2047 encoded-word for UTF-8 mail headers such as Subject. */
export function encodeMimeHeader(value: string) {
  return `=?UTF-8?B?${Buffer.from(value, "utf8").toString("base64")}?=`;
}

async function accessToken() {
  if (!gmailConfigured()) throw new Error("GMAIL_NOT_CONFIGURED");
  const response = await fetch(tokenUrl, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID!, client_secret: process.env.GOOGLE_CLIENT_SECRET!, refresh_token: process.env.GMAIL_REFRESH_TOKEN!, grant_type: "refresh_token" }) });
  if (!response.ok) throw new Error("GMAIL_TOKEN_FAILED");
  return (await response.json()).access_token as string;
}

export async function listInboxMessages() {
  const token = await accessToken();
  const response = await fetch(`${gmailBase}/messages?maxResults=25&labelIds=INBOX`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) throw new Error("GMAIL_LIST_FAILED");
  const data = await response.json() as { messages?: { id: string; threadId: string }[] };
  return Promise.all((data.messages ?? []).map(async (message) => {
    const detail = await fetch(`${gmailBase}/messages/${message.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    const item = await detail.json() as { id: string; threadId: string; snippet?: string; payload?: { headers?: { name: string; value: string }[] } };
    const headers = Object.fromEntries((item.payload?.headers ?? []).map((header) => [header.name.toLowerCase(), header.value]));
    return { id: item.id, threadId: item.threadId, subject: headers.subject ?? "(Nincs tárgy)", from: headers.from ?? "Ismeretlen feladó", date: headers.date ?? "", snippet: item.snippet ?? "" };
  }));
}

export async function getInboxMessage(id: string) {
  const token = await accessToken();
  const response = await fetch(`${gmailBase}/messages/${encodeURIComponent(id)}?format=full`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) throw new Error("GMAIL_MESSAGE_FAILED");
  const item = await response.json() as { id: string; payload?: { mimeType?: string; body?: { data?: string }; parts?: unknown[] } };
  return { id: item.id, body: findPlainText(item.payload) };
}

export async function sendGmailMessage(to: string, subject: string, body: string) {
  const token = await accessToken();
  const raw = [`From: ${process.env.GMAIL_ADDRESS}`, `To: ${to}`, `Subject: ${encodeMimeHeader(subject)}`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: 8bit", "", body].join("\\r\\n");
  const response = await fetch(`${gmailBase}/messages/send`, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ raw: Buffer.from(raw).toString("base64url") }) });
  if (!response.ok) throw new Error("GMAIL_SEND_FAILED");
  return response.json();
}
