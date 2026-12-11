import { describe, expect, it } from "vitest";
import { isPrivacySafeEvent, purgeAttributionData, sanitizeMetadata } from "../attribution";

describe("attribution privacy", () => {
  it("removes personal and device fields from metadata", () => {
    expect(sanitizeMetadata({ programId: "focus", email: "hidden@example.com", deviceId: "device" })).toEqual({ programId: "focus" });
  });
  it("accepts internal identifiers and rejects personal data", () => {
    expect(isPrivacySafeEvent({ name: "VIDEO_STARTED", createdAt: new Date().toISOString(), attribution: { userId: "user-1", programId: "focus" } })).toBe(true);
    expect(isPrivacySafeEvent({ name: "VIDEO_STARTED", createdAt: new Date().toISOString(), metadata: { email: "hidden@example.com" } })).toBe(false);
  });
  it("exposes retention purge safely outside the browser", () => { expect(purgeAttributionData(new Date())).toBe(0); });
});
