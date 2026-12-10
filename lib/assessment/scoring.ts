import { assessmentQuestions } from "./questions";
import type { AssessmentAnswer, AssessmentCategory, AssessmentResponse, CategoryScores } from "./types";

const categories: AssessmentCategory[] = ["energy", "focus", "recovery", "movement", "stressLoad"];
const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));
const normalize = (answer: AssessmentAnswer, reverse = false) => ((reverse ? 6 - answer : answer) - 1) * 25;

export function calculateCategoryScores(responses: AssessmentResponse[]): CategoryScores {
  const result = Object.fromEntries(categories.map((category) => [category, 0])) as CategoryScores;
  for (const category of categories) {
    const questions = assessmentQuestions.filter((question) => question.category === category);
    const answered = questions.map((question) => ({ question, response: responses.find((item) => item.questionId === question.id) })).filter((item) => item.response);
    if (answered.length === 0) { result[category] = 50; continue; }
    const weighted = answered.reduce((sum, item) => sum + normalize(item.response!.answer, item.question.reverseScored) * item.question.weight, 0);
    const totalWeight = answered.reduce((sum, item) => sum + item.question.weight, 0);
    result[category] = Math.round(clamp(weighted / totalWeight));
  }
  return result;
}

export function calculateEnergyIndex(categoryScores: CategoryScores): number {
  const value = (categoryScores.energy + categoryScores.focus + categoryScores.recovery + categoryScores.movement + categoryScores.stressLoad) / 5;
  return Math.round(clamp(value));
}
