import { describe, expect, it } from "vitest";
import { programs } from "../catalog";
import { validateProgramForPublish } from "../content-validation";

describe("program content validation", () => {
  it("rejects planned content before production is complete", () => {
    const planned = programs.find((program) => program.contentStatus === "planned");
    expect(planned).toBeDefined();
    const result = validateProgramForPublish(planned!);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Hiányzik a végleges videó URL.");
  });

  it("accepts a complete publishable program", () => {
    const published = {
      ...programs[0],
      programPurpose: "Rövid munkanapi energia- és fókuszváltás.",
      recommendedWhen: ["Feladatváltáskor"],
      expectedBenefit: ["Tisztább következő lépés"],
      safetyNotes: "Maradj a kényelmes tartományban.",
      recommendationMapping: ["Focus" as const],
      thumbnail: "/images/programs/complete.webp",
      videoUrl: "/videos/complete.mp4",
      scriptStatus: "recorded" as const,
    };
    expect(validateProgramForPublish(published)).toEqual({ valid: true, errors: [] });
  });
});
