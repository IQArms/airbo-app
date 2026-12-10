import { assessmentQuestions } from "./questions";
import { calculateCategoryScores, calculateEnergyIndex } from "./scoring";
import { createDailyProgram } from "./daily-program-engine";
import { explainPersona, resolvePersona } from "./persona-engine";
import { getRecommendations } from "./recommendation-engine";
import type { AssessmentInput, AssessmentOutput } from "./types";

export function runAssessment(input: AssessmentInput): AssessmentOutput {
  const responses = input.responses.filter((response) => assessmentQuestions.some((question) => question.id === response.questionId));
  const categoryScores = calculateCategoryScores(responses);
  const energyIndex = calculateEnergyIndex(categoryScores);
  const persona = resolvePersona(categoryScores, energyIndex);
  const recommendations = getRecommendations(categoryScores, 3);
  return { energyIndex, categoryScores, persona, explanation: explainPersona(persona, categoryScores), recommendations, dailyProgram: createDailyProgram(recommendations) };
}
