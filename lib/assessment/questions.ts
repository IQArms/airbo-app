import type { AssessmentQuestion } from "./types";

export const assessmentQuestions: AssessmentQuestion[] = [
  { id: "energy-1", category: "energy", prompt: "Mennyire érzed magad energikusnak a munkanap elején?", weight: 1, recommendationTags: ["activation"] },
  { id: "energy-2", category: "energy", prompt: "Mennyire tudod egyenletesen fenntartani az energiádat a nap során?", weight: 1, recommendationTags: ["rhythm"] },
  { id: "energy-3", category: "energy", prompt: "Mennyire érzed, hogy van tartalékod a fontos feladatokra?", weight: 1, recommendationTags: ["activation", "recovery"] },
  { id: "energy-4", category: "energy", prompt: "Mennyire könnyű visszanyerned a lendületed egy szünet után?", weight: 1, recommendationTags: ["recovery"] },
  { id: "focus-1", category: "focus", prompt: "Mennyire tudsz zavartalanul figyelni egy feladatra?", weight: 1, recommendationTags: ["focus"] },
  { id: "focus-2", category: "focus", prompt: "Mennyire könnyű visszatérned egy megszakított feladathoz?", weight: 1, recommendationTags: ["focus", "rhythm"] },
  { id: "focus-3", category: "focus", prompt: "Mennyire tudod megvédeni a fókuszidődet a nap folyamán?", weight: 1, recommendationTags: ["focus"] },
  { id: "focus-4", category: "focus", prompt: "Mennyire érzed tisztának a gondolkodásodat ma?", weight: 1, recommendationTags: ["focus", "breathing"] },
  { id: "recovery-1", category: "recovery", prompt: "Mennyire érzed frissítőnek a munka közbeni szüneteidet?", weight: 1, recommendationTags: ["recovery"] },
  { id: "recovery-2", category: "recovery", prompt: "Mennyire tudsz munka után mentálisan váltani?", weight: 1, recommendationTags: ["recovery", "rhythm"] },
  { id: "recovery-3", category: "recovery", prompt: "Mennyire érzed, hogy a pihenésed támogatja a következő napot?", weight: 1, recommendationTags: ["recovery"] },
  { id: "recovery-4", category: "recovery", prompt: "Mennyire tudsz időben észrevenni egy energiaszünetet igénylő pillanatot?", weight: 1, recommendationTags: ["awareness"] },
  { id: "movement-1", category: "movement", prompt: "Mennyire mozogsz át a munkanap alatt?", weight: 1, recommendationTags: ["movement"] },
  { id: "movement-2", category: "movement", prompt: "Mennyire könnyű beiktatnod rövid mozgásszüneteket?", weight: 1, recommendationTags: ["movement", "rhythm"] },
  { id: "movement-3", category: "movement", prompt: "Mennyire változtatod a testhelyzetedet munka közben?", weight: 1, recommendationTags: ["movement"] },
  { id: "movement-4", category: "movement", prompt: "Mennyire segít a mozgás abban, hogy újra lendületbe kerülj?", weight: 1, recommendationTags: ["movement", "activation"] },
  { id: "stress-1", category: "stressLoad", prompt: "Mennyire érzed sűrűnek és megszakításokkal telinek a munkanapodat?", weight: 1, reverseScored: true, recommendationTags: ["breathing"] },
  { id: "stress-2", category: "stressLoad", prompt: "Mennyire nehéz elengedned a feladatokat a nap végén?", weight: 1, reverseScored: true, recommendationTags: ["recovery"] },
  { id: "stress-3", category: "stressLoad", prompt: "Mennyire érzed, hogy egyszerre túl sok dolog versenyez a figyelmedért?", weight: 1, reverseScored: true, recommendationTags: ["focus", "breathing"] },
  { id: "stress-4", category: "stressLoad", prompt: "Mennyire tudsz nyugodt maradni, amikor változik a prioritás?", weight: 1, reverseScored: true, recommendationTags: ["breathing", "awareness"] },
];
