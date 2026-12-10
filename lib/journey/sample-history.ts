import type { AssessmentSnapshot } from "./types";

const daysAgo = (days: number) => { const date = new Date(); date.setHours(9, 0, 0, 0); date.setDate(date.getDate() - days); return date; };

export const sampleHistory: AssessmentSnapshot[] = [
  { id: "sample-90", completedAt: daysAgo(84), energyIndex: 54, categoryScores: { energy: 48, focus: 52, recovery: 45, movement: 58, stressLoad: 67 }, persona: "Growth Mode" },
  { id: "sample-60", completedAt: daysAgo(60), energyIndex: 59, categoryScores: { energy: 55, focus: 57, recovery: 48, movement: 61, stressLoad: 74 }, persona: "Growth Mode" },
  { id: "sample-45", completedAt: daysAgo(45), energyIndex: 63, categoryScores: { energy: 62, focus: 60, recovery: 55, movement: 64, stressLoad: 74 }, persona: "Stable Performer" },
  { id: "sample-30", completedAt: daysAgo(30), energyIndex: 61, categoryScores: { energy: 60, focus: 56, recovery: 53, movement: 68, stressLoad: 68 }, persona: "Focus Builder" },
  { id: "sample-21", completedAt: daysAgo(21), energyIndex: 67, categoryScores: { energy: 65, focus: 62, recovery: 59, movement: 70, stressLoad: 79 }, persona: "Stable Performer" },
  { id: "sample-14", completedAt: daysAgo(14), energyIndex: 70, categoryScores: { energy: 71, focus: 64, recovery: 62, movement: 73, stressLoad: 80 }, persona: "Stable Performer" },
  { id: "sample-7", completedAt: daysAgo(7), energyIndex: 68, categoryScores: { energy: 69, focus: 60, recovery: 66, movement: 75, stressLoad: 70 }, persona: "Focus Builder" },
  { id: "sample-0", completedAt: daysAgo(1), energyIndex: 74, categoryScores: { energy: 76, focus: 70, recovery: 68, movement: 77, stressLoad: 79 }, persona: "Stable Performer" },
];
