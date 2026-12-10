import type { AssessmentInput } from "./types";
import { assessmentQuestions } from "./questions";

export const sampleAssessment: AssessmentInput = { responses: assessmentQuestions.map((question, index) => ({ questionId: question.id, answer: ([4, 4, 3, 4, 4][index % 5]) as 1 | 2 | 3 | 4 | 5 })) };
