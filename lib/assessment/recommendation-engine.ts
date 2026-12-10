import type { CategoryScores, Recommendation } from "./types";

const catalog: Recommendation[] = [
  { id: "breathing-reset", title: "Légzéses reset", description: "Két perc lassú légzés a figyelemváltás támogatására.", durationMinutes: 2, tags: ["breathing", "focus"] },
  { id: "desk-mobility", title: "Asztal melletti átmozgatás", description: "Rövid mobilizáló mozdulatsor, hogy könnyebb legyen újra lendületbe kerülni.", durationMinutes: 6, tags: ["movement", "activation"] },
  { id: "focus-start", title: "Fókuszindító blokk", description: "Egy rövid rituálé a következő fontos feladat tiszta elkezdéséhez.", durationMinutes: 5, tags: ["focus", "rhythm"] },
  { id: "recovery-pause", title: "Regeneráló szünet", description: "Képernyőmentes szünet, amely segít lezárni az előző feladatot.", durationMinutes: 10, tags: ["recovery", "awareness"] },
  { id: "energy-activation", title: "Energiaaktiváló blokk", description: "Rövid, álló gyakorlatok a napközbeni lendület visszahozásához.", durationMinutes: 7, tags: ["activation", "movement"] },
  { id: "priority-reset", title: "Prioritás-reset", description: "Három kérdés, amely segít csökkenteni a figyelmi szétszórtságot.", durationMinutes: 4, tags: ["focus", "breathing"] },
];

export function getRecommendations(scores: CategoryScores, limit = 3): Recommendation[] {
  const needs = [
    { tag: "activation", weight: 100 - scores.energy },
    { tag: "focus", weight: 100 - scores.focus },
    { tag: "recovery", weight: 100 - scores.recovery },
    { tag: "movement", weight: 100 - scores.movement },
    { tag: "breathing", weight: scores.stressLoad < 60 ? 100 - scores.stressLoad : 20 },
  ];
  return [...catalog].sort((a, b) => score(b) - score(a)).slice(0, limit);
  function score(item: Recommendation) { return item.tags.reduce((sum, tag) => sum + (needs.find((need) => need.tag === tag)?.weight ?? 0), 0); }
}
