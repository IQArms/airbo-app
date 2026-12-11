import { localStorageAccess } from "../../src/lib/persistence/local-storage-adapter";
import { loadEvents, sanitizeMetadata, type AirBoEvent, type AirBoEventName, type AttributionMetadata } from "./local-events";
export { sanitizeMetadata } from "./local-events";

export const ANONYMOUS_VISITOR_KEY = "airbo:anonymous-visitor-id:v1";
export const ATTRIBUTION_MIGRATION_KEY = "airbo:attribution-migrations:v1";
export const ATTRIBUTION_RETENTION_MONTHS = 18;
type AttributionInput = Omit<AttributionMetadata, "userId" | "anonymousVisitorId"> & Partial<Pick<AttributionMetadata, "userId" | "anonymousVisitorId">>;

export function getAnonymousVisitorId(): string {
  if (typeof window === "undefined") return "server-anonymous";
  const existing = localStorageAccess.get(ANONYMOUS_VISITOR_KEY);
  if (existing) return existing;
  const created = crypto.randomUUID();
  localStorageAccess.set(ANONYMOUS_VISITOR_KEY, created);
  return created;
}

export function createAttribution(input: AttributionInput = {}): AttributionMetadata {
  const result = { ...input };
  if (!result.userId && !result.anonymousVisitorId) result.anonymousVisitorId = getAnonymousVisitorId();
  return result;
}

export function trackAttributedEvent(name: AirBoEventName, input: AttributionInput = {}, metadata?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const events = loadEvents();
  events.push({ name, createdAt: new Date().toISOString(), metadata: sanitizeMetadata(metadata), attribution: createAttribution(input) });
  localStorageAccess.set("airbo:analytics:v1", JSON.stringify(events));
}

export function migrateAnonymousAttribution(userId: string): number {
  if (typeof window === "undefined") return 0;
  const anonymousVisitorId = localStorageAccess.get(ANONYMOUS_VISITOR_KEY);
  if (!anonymousVisitorId || !userId) return 0;
  const events = loadEvents();
  let migrated = 0;
  const updated = events.map((event) => {
    if (event.attribution?.anonymousVisitorId !== anonymousVisitorId) return event;
    migrated += 1;
    return { ...event, attribution: { ...event.attribution, userId, anonymousVisitorId: undefined } };
  });
  if (migrated > 0) {
    localStorageAccess.set("airbo:analytics:v1", JSON.stringify(updated));
    const raw = localStorageAccess.get(ATTRIBUTION_MIGRATION_KEY);
    const records = raw ? JSON.parse(raw) as unknown[] : [];
    records.push({ anonymousVisitorId, userId, migratedAt: new Date().toISOString(), eventCount: migrated });
    localStorageAccess.set(ATTRIBUTION_MIGRATION_KEY, JSON.stringify(records));
  }
  return migrated;
}

export function isPrivacySafeEvent(event: AirBoEvent): boolean {
  const serialized = JSON.stringify(event);
  return !["email", "displayName", "fullName", "ipAddress", "deviceId", "browserFingerprint"].some((key) => serialized.includes(key));
}

export function purgeAttributionData(before: Date): number {
  if (typeof window === "undefined") return 0;
  const events = loadEvents();
  const retained = events.filter((event) => !event.attribution || new Date(event.createdAt) >= before);
  localStorageAccess.set("airbo:analytics:v1", JSON.stringify(retained));
  return events.length - retained.length;
}
