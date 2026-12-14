import { describe, expect, it } from "vitest";
import { hasFeature, normalizePlan } from "../plans";

describe("access plan configuration", () => {
  it("keeps default access centralized by plan", () => {
    expect(hasFeature("free", "assessment")).toBe(true);
    expect(hasFeature("free", "organization_dashboard")).toBe(false);
    expect(hasFeature("enterprise", "organization_dashboard")).toBe(true);
  });

  it("supports explicit feature overrides", () => {
    expect(hasFeature("free", "energy_journey", ["energy_journey"])).toBe(true);
  });

  it("normalizes unknown plans to free", () => {
    expect(normalizePlan("unknown")).toBe("free");
    expect(normalizePlan("professional")).toBe("professional");
  });
});
