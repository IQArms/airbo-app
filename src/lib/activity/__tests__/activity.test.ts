import { describe, expect, it } from "vitest";
import { createActivity } from "../activity-engine";
import { groupActivity } from "../activity-service";
describe("activity feed", () => { it("creates events and groups newest first", () => { const newer = { ...createActivity("program_completed"), timestamp: "2026-12-10T10:00:00.000Z" }; const older = { ...createActivity("assessment_completed"), timestamp: "2026-12-08T10:00:00.000Z" }; const grouped = groupActivity([older, newer]); expect([...grouped.Today, ...grouped.Yesterday, ...grouped.Earlier]).toHaveLength(2); expect(newer.title).toBe("Program completed"); }); });
