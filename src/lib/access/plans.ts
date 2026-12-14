export type AccessPlan = "free" | "pilot" | "professional" | "enterprise";

export type AccessFeature =
  | "assessment"
  | "program_library"
  | "personal_recommendations"
  | "energy_journey"
  | "activity_history"
  | "reflection_retest"
  | "advanced_insights"
  | "organization_dashboard"
  | "admin_tools";

export const planLabels: Record<AccessPlan, string> = {
  free: "Free",
  pilot: "Pilot",
  professional: "Professional",
  enterprise: "Enterprise",
};

/** Default access map. It is intentionally centralized so pilot packaging can change without page rewrites. */
export const planFeatures: Record<AccessPlan, readonly AccessFeature[]> = {
  free: ["assessment", "program_library", "personal_recommendations"],
  pilot: ["assessment", "program_library", "personal_recommendations", "energy_journey", "activity_history", "reflection_retest"],
  professional: ["assessment", "program_library", "personal_recommendations", "energy_journey", "activity_history", "reflection_retest", "advanced_insights"],
  enterprise: ["assessment", "program_library", "personal_recommendations", "energy_journey", "activity_history", "reflection_retest", "advanced_insights", "organization_dashboard", "admin_tools"],
};

export function hasFeature(plan: AccessPlan, feature: AccessFeature, overrides?: unknown) {
  const custom = Array.isArray(overrides) ? overrides.filter((item): item is AccessFeature => typeof item === "string") : [];
  return custom.includes(feature) || planFeatures[plan].includes(feature);
}

export function normalizePlan(value: string | null | undefined): AccessPlan {
  return value === "pilot" || value === "professional" || value === "enterprise" ? value : "free";
}
