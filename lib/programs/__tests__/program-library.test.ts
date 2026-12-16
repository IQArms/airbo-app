import { describe, expect, it } from "vitest";
import { programs } from "../catalog";
import { recommendPrograms } from "../recommendation-service";
import { createDailyProgram } from "../../assessment/daily-program-engine";

describe("Video Program Library v1", () => {
  it("contains a 30-program catalog across all four categories", () => {
    expect(programs).toHaveLength(30);
    expect(new Set(programs.map((program) => program.category))).toEqual(new Set(["Breathing", "Focus", "Movement", "Recovery"]));
  });

  it("stores complete video metadata for every program", () => {
    for (const program of programs) {
      expect(program.title.length).toBeGreaterThan(0);
      expect(program.description.length).toBeGreaterThan(0);
      expect(program.durationMinutes).toBeGreaterThan(0);
      expect(program.tags.length).toBeGreaterThan(0);
      expect(program.targetPersonas.length).toBeGreaterThan(0);
      expect(program.video.thumbnail.length).toBeGreaterThan(0);
      expect(program.video.videoPath).toContain("/videos/");
    }
  });

  it("prioritizes programs for the current persona and energy signals", () => {
    const result = recommendPrograms("Focus Builder", { energy: 70, focus: 25, recovery: 70, movement: 70, stressLoad: 75 });
    expect(result).toHaveLength(3);
    expect(result.some((program) => program.category === "Focus")).toBe(true);
    expect(result.every((program) => program.video.videoPath.length > 0)).toBe(true);
  });

  it("returns actual program entities from the daily program engine", () => {
    const daily = createDailyProgram("Recovery Needed", { energy: 40, focus: 60, recovery: 25, movement: 45, stressLoad: 50 });
    expect(daily.steps).toHaveLength(3);
    expect(daily.steps.every((step) => step.program.id === step.programId)).toBe(true);
    expect(daily.steps.every((step) => step.program.video.videoPath)).toBe(true);
  });

  it("keeps Program Catalog v1 normalized", () => {
    expect(programs).toHaveLength(30);
    expect(new Set(programs.map((program) => program.id)).size).toBe(30);
    expect(programs.filter((program) => program.contentStatus === "planned")).toHaveLength(0);
    expect(programs.filter((program) => program.contentStatus !== "planned")).toHaveLength(30);
    expect(programs.every((program) => program.scriptStatus === "published")).toBe(true);
    expect(programs.every((program) => (program.recommendationMapping?.length ?? 0) > 0)).toBe(true);
    expect(programs.every((program) => program.video.videoPath.endsWith(".mp4"))).toBe(true);
    expect(programs.every((program) => program.targetPersonas.length > 0)).toBe(true);
  });

  it("uses catalog recommendation mappings when ranking programs", () => {
    const result = recommendPrograms("Recovery Needed", { energy: 55, focus: 70, recovery: 20, movement: 60, stressLoad: 80 });
    expect(result.length).toBe(3);
    expect(result.some((program) => program.recommendationMapping?.includes("Recovery"))).toBe(true);
  });

  it("returns deterministic recommendations with a rationale", () => {
    const scores = { energy: 55, focus: 70, recovery: 20, movement: 60, stressLoad: 80 };
    const first = recommendPrograms("Recovery Needed", scores).map((program) => program.id);
    const second = recommendPrograms("Recovery Needed", scores).map((program) => program.id);
    expect(second).toEqual(first);
    expect(recommendPrograms("Recovery Needed", scores).every((program) => program.recommendationRationale?.length)).toBe(true);
  });

  it("treats a high stress-load need as a low stress-load score", () => {
    const highLoad = recommendPrograms("Recovery Needed", { energy: 70, focus: 70, recovery: 70, movement: 70, stressLoad: 10 });
    const lowLoad = recommendPrograms("Recovery Needed", { energy: 70, focus: 70, recovery: 70, movement: 70, stressLoad: 90 });
    expect(highLoad[0]?.recommendationMapping).not.toEqual(lowLoad[0]?.recommendationMapping);
  });
});
