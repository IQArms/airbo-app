import { describe, expect, it } from "vitest";
import { hasFeature, normalizePlan } from "../plans";

describe("feature access policy", () => {
  it("keeps premium features outside the free plan", () => {
    expect(hasFeature(normalizePlan("free"), "advanced_insights")).toBe(false);
    expect(hasFeature(normalizePlan("professional"), "advanced_insights")).toBe(true);
  });
});
