import type { Program } from "./types";

export interface ProgramValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateProgramForPublish(program: Program): ProgramValidationResult {
  const errors: string[] = [];
  if (!program.title.trim()) errors.push("A program címe hiányzik.");
  if (!program.description.trim()) errors.push("A program leírása hiányzik.");
  if (!program.programPurpose?.trim()) errors.push("A program célja hiányzik.");
  if (!program.recommendedWhen?.length) errors.push("Nincs ajánlott használati helyzet.");
  if (!program.expectedBenefit?.length) errors.push("Nincs megadva várt előny.");
  if (!program.safetyNotes?.trim()) errors.push("Hiányzik a biztonsági megjegyzés.");
  if (!program.video.accessibilityLabel?.trim()) errors.push("Hiányzik a videó hozzáférhetőségi címkéje.");
  if (!program.recommendationMapping?.length) errors.push("Hiányzik a recommendation mapping.");
  if (!program.thumbnail?.trim() || program.thumbnail.includes("coming-soon")) errors.push("Hiányzik a végleges thumbnail.");
  if (!program.videoUrl?.trim() || program.videoUrl.includes("coming-soon") || program.video.videoPath.includes("coming-soon") || program.contentStatus === "planned") errors.push("Hiányzik a végleges videó URL.");
  if (program.scriptStatus !== "recorded" && program.scriptStatus !== "published") errors.push("A script még nincs felvéve.");
  return { valid: errors.length === 0, errors };
}
