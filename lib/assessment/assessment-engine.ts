import { assessmentQuestions } from "./questions";
import { calculateCategoryScores, calculateEnergyIndex } from "./scoring";
import { createDailyProgram } from "./daily-program-engine";
import { explainPersona, resolvePersona } from "./persona-engine";
import { recommendPrograms } from "../programs/recommendation-service";
import type { AssessmentInput, AssessmentOutput } from "./types";

export function runAssessment(input: AssessmentInput): AssessmentOutput {
  const validIds = new Set(assessmentQuestions.map((question) => question.id));
  const responses = input.responses
    .filter((response) => validIds.has(response.questionId) && isAssessmentAnswer(response.answer))
    .filter((response, index, all) => all.findIndex((item) => item.questionId === response.questionId) === index);
  const categoryScores = calculateCategoryScores(responses);
  const energyIndex = calculateEnergyIndex(categoryScores);
  const persona = resolvePersona(categoryScores, energyIndex);
  const recommendations = recommendPrograms(persona, categoryScores, 3).map((program) => ({ id: program.id, title: program.title, description: program.description, durationMinutes: program.durationMinutes, tags: program.tags, rationale: program.recommendationRationale }));
  const progress = { answered: responses.length, total: assessmentQuestions.length, completionPercent: Math.round((responses.length / assessmentQuestions.length) * 100), isComplete: responses.length === assessmentQuestions.length };
  return { energyIndex, categoryScores, persona, explanation: explainPersona(persona, categoryScores), recommendations, dailyProgram: createDailyProgram(persona, categoryScores), progress };
}

function isAssessmentAnswer(value: unknown): value is 1 | 2 | 3 | 4 | 5 {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}
