import type { CategoryScores, Persona } from "./types";

export function resolvePersona(scores: CategoryScores, energyIndex: number): Persona {
  if (energyIndex >= 85 && Math.min(...Object.values(scores)) >= 70) return "Peak Performer";
  if (scores.energy < 40) return "Energy Rebuilder";
  if (scores.recovery < 40) return "Recovery Needed";
  if (scores.focus < 45) return "Focus Builder";
  if (energyIndex >= 65 && Math.min(...Object.values(scores)) >= 50) return "Stable Performer";
  return "Growth Mode";
}

export function explainPersona(persona: Persona, scores: CategoryScores): string {
  const lowest = (Object.entries(scores).sort(([, a], [, b]) => a - b)[0]?.[0] ?? "energy");
  const labels: Record<string, string> = { energy: "lendület", focus: "figyelem", recovery: "regeneráló ritmus", movement: "átmozgatás", stressLoad: "terheléskezelés" };
  const messages: Record<Persona, string> = {
    "Stable Performer": "Kiegyensúlyozott mintát mutatsz. A következő lépés a jól működő ritmus tudatos megtartása.",
    "Focus Builder": "A figyelmi ritmusod támogatása adhatja most a legnagyobb különbséget.",
    "Recovery Needed": "A munkanapok közötti és közbeni regeneráló ritmus most kiemelt figyelmet érdemel.",
    "Energy Rebuilder": "Kis, következetes lépésekkel építheted vissza a munkanaphoz szükséges lendületet.",
    "Growth Mode": "Van több irány, ahol kis változtatással javíthatod a munkanapod ritmusát.",
    "Peak Performer": "Erős és kiegyensúlyozott mintát mutatsz. A cél a fenntartható teljesítmény megőrzése.",
  };
  return `${messages[persona]} A következő fókuszterület: ${labels[lowest]}.`;
}
