export type ReflectionCategory = "energy" | "focus" | "recovery" | "movement" | "workload";
export type ReflectionAnswer = 1 | 2 | 3 | 4 | 5 | "not_applicable";
export interface WorkplaceReflectionQuestion { id: string; category: ReflectionCategory; prompt: string; recommendationTags: string[]; }
export interface WorkplaceReflectionResponse { questionId: string; answer: ReflectionAnswer; }
export interface WorkplaceReflectionResult { categoryScores: Record<ReflectionCategory, number>; reflectionIndex: number; answered: number; total: number; completionPercent: number; }

export const workplaceReflectionQuestions: WorkplaceReflectionQuestion[] = [
  { id: "reflection-energy-1", category: "energy", prompt: "Az elmúlt 5 munkanapban könnyen el tudtam kezdeni a fontos munkafeladataimat.", recommendationTags: ["activation"] },
  { id: "reflection-energy-2", category: "energy", prompt: "Az elmúlt 5 munkanapban egyenletesen tudtam beosztani az energiámat a nap során.", recommendationTags: ["rhythm"] },
  { id: "reflection-focus-1", category: "focus", prompt: "Az elmúlt 5 munkanapban megszakítás után vissza tudtam térni a feladatomhoz.", recommendationTags: ["focus"] },
  { id: "reflection-focus-2", category: "focus", prompt: "Az elmúlt 5 munkanapban ki tudtam jelölni a következő fontos lépést.", recommendationTags: ["focus", "planning"] },
  { id: "reflection-recovery-1", category: "recovery", prompt: "Az elmúlt 5 munkanapban tudtam rövid szüneteket tartani, mielőtt teljesen kifáradtam volna.", recommendationTags: ["recovery"] },
  { id: "reflection-recovery-2", category: "recovery", prompt: "Az elmúlt 5 munkanapban a munkanap végén le tudtam zárni a nyitott feladatokat.", recommendationTags: ["recovery", "transition"] },
  { id: "reflection-movement-1", category: "movement", prompt: "Az elmúlt 5 munkanapban változtattam a testhelyzetemen hosszabb ülőmunka közben.", recommendationTags: ["movement"] },
  { id: "reflection-movement-2", category: "movement", prompt: "Az elmúlt 5 munkanapban be tudtam iktatni rövid mozgást vagy sétát.", recommendationTags: ["movement", "activation"] },
  { id: "reflection-workload-1", category: "workload", prompt: "Az elmúlt 5 munkanapban a prioritások változásakor vissza tudtam találni a következő lépéshez.", recommendationTags: ["focus", "awareness"] },
  { id: "reflection-workload-2", category: "workload", prompt: "Az elmúlt 5 munkanapban észre tudtam venni, amikor lassításra vagy szünetre volt szükségem.", recommendationTags: ["awareness", "recovery"] },
  { id: "reflection-rhythm-1", category: "energy", prompt: "Az elmúlt 5 munkanapban a munkaszüneteim segítettek ritmust váltani.", recommendationTags: ["recovery", "rhythm"] },
  { id: "reflection-rhythm-2", category: "workload", prompt: "Az elmúlt 5 munkanapban a munkanapom ritmusa összességében fenntarthatónak érződött.", recommendationTags: ["rhythm", "awareness"] },
];

export function scoreWorkplaceReflection(responses: WorkplaceReflectionResponse[]): WorkplaceReflectionResult {
  const valid = new Map(workplaceReflectionQuestions.map((question) => [question.id, question]));
  const unique = new Map<string, WorkplaceReflectionResponse>();
  for (const response of responses) if (valid.has(response.questionId) && !unique.has(response.questionId)) unique.set(response.questionId, response);
  const categories: ReflectionCategory[] = ["energy", "focus", "recovery", "movement", "workload"];
  const categoryScores = Object.fromEntries(categories.map((category) => {
    const answers = [...unique.values()].filter((response) => valid.get(response.questionId)?.category === category && response.answer !== "not_applicable") as Array<WorkplaceReflectionResponse & { answer: Exclude<ReflectionAnswer, "not_applicable"> }>;
    return [category, answers.length ? Math.round(answers.reduce((sum, item) => sum + (item.answer - 1) * 25, 0) / answers.length) : 50];
  })) as Record<ReflectionCategory, number>;
  const answered = [...unique.values()].filter((response) => response.answer !== "not_applicable").length;
  return { categoryScores, reflectionIndex: Math.round(categories.reduce((sum, category) => sum + categoryScores[category], 0) / categories.length), answered, total: workplaceReflectionQuestions.length, completionPercent: Math.round((answered / workplaceReflectionQuestions.length) * 100) };
}
