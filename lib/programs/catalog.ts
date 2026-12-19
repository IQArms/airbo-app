import type { Program, ProgramPersona, ReflectionDimension } from "./types";

let videoSequence = 0;
let plannedVideoSequence = 12;
const video = (id: string, label: string, durationMinutes = 2, category: Program["category"] = "Breathing") => {
  const index = ++videoSequence;
  const videoUrl = `/videos/airbo-short-${String(index).padStart(2, "0")}.mp4`;
  const specificThumbnail: Record<string, string> = {
    "breath-reset-02": "focus-breath", "breath-start-day": "breathing-pause", "breath-transition": "meeting-recovery",
    "focus-deep-start": "focus-breath", "focus-distraction-reset": "context-switching-reset", "focus-close-loop": "checkin-energy-reflection",
    "movement-desk-reset": "posture-reset", "movement-midday": "movement-reset", "movement-shoulder-flow": "screen-fatigue-recovery",
    "recovery-screen-break": "screen-fatigue-recovery", "recovery-end-day": "overload-recovery", "recovery-micro-pause": "meeting-recovery",
  };
  const categoryThumbnail = category === "Movement" ? "movement-reset" : category === "Focus" ? "checkin-energy-reflection" : category === "Recovery" ? "habit-building" : "breathing-pause";
  return { videoPath: videoUrl, thumbnail: `/images/airbo/${specificThumbnail[id] ?? categoryThumbnail}.png`, provider: "local" as const, accessibilityLabel: label, durationSeconds: durationMinutes * 60, videoUrl };
};

export const programs: Program[] = [
  { id: "breath-reset-02", title: "2 perces légzéses reset", description: "Rövid vezetett ritmusváltás, amikor új feladatra készülsz vagy túl sok minden versenyez a figyelmedért.", durationMinutes: 2, tags: ["breathing", "focus", "reset"], targetPersonas: ["Focus Builder", "Growth Mode", "Stable Performer"], category: "Breathing", video: video("breath-reset-02", "Lassú, vezetett légzéses reset ülő munkakörnyezetben", 2, "Breathing") },
  { id: "breath-start-day", title: "Reggeli energiaindító", description: "Csendes kezdés a munkanaphoz: légzés és figyelemhangolás egyetlen rövid blokkban.", durationMinutes: 5, tags: ["breathing", "activation", "start"], targetPersonas: ["Energy Rebuilder", "Growth Mode", "Stable Performer"], category: "Breathing", video: video("breath-start-day", "Reggeli energiaindító légzés és figyelemhangolás") },
  { id: "breath-transition", title: "Meeting utáni váltás", description: "Segít lezárni az előző beszélgetést és tisztábban belépni a következő feladatba.", durationMinutes: 3, tags: ["breathing", "transition", "focus"], targetPersonas: ["Focus Builder", "Stable Performer", "Peak Performer"], category: "Breathing", video: video("breath-transition", "Meeting utáni figyelemváltó gyakorlat") },
  { id: "focus-deep-start", title: "Deep focus indítás", description: "Öt perc, amely segít kijelölni a következő fontos lépést és elindítani a fókuszblokkot.", durationMinutes: 5, tags: ["focus", "planning", "deep-work"], targetPersonas: ["Focus Builder", "Growth Mode", "Peak Performer"], category: "Focus", video: video("focus-deep-start", "Fókuszblokk indítása és prioritás kijelölése") },
  { id: "focus-distraction-reset", title: "Figyelem-reset", description: "Rövid gyakorlat a megszakítások után, hogy könnyebb legyen visszatérni a feladathoz.", durationMinutes: 4, tags: ["focus", "reset", "transition"], targetPersonas: ["Focus Builder", "Stable Performer"], category: "Focus", video: video("focus-distraction-reset", "Figyelem-reset megszakítás után") },
  { id: "focus-close-loop", title: "Napközi lezárás", description: "Rendezd a nyitott szálakat, hogy a következő munkablokk tiszta lappal indulhasson.", durationMinutes: 6, tags: ["focus", "planning", "recovery"], targetPersonas: ["Stable Performer", "Peak Performer", "Growth Mode"], category: "Focus", video: video("focus-close-loop", "Nyitott munkaszálak lezárása") },
  { id: "movement-desk-reset", title: "Asztal melletti átmozgatás", description: "Kíméletes, eszköz nélküli mozgásblokk a munkaritmus felfrissítésére.", durationMinutes: 6, tags: ["movement", "activation", "desk"], targetPersonas: ["Energy Rebuilder", "Recovery Needed", "Growth Mode"], category: "Movement", video: video("movement-desk-reset", "Asztal melletti, eszköz nélküli átmozgatás") },
  { id: "movement-midday", title: "Déli lendület", description: "Rövid álló mozgássor, amely segít újra felvenni a nap ritmusát ebéd után.", durationMinutes: 8, tags: ["movement", "activation", "midday"], targetPersonas: ["Energy Rebuilder", "Stable Performer", "Peak Performer"], category: "Movement", video: video("movement-midday", "Déli lendületet adó álló mozgássor") },
  { id: "movement-shoulder-flow", title: "Váll- és nyakflow", description: "Lassú mobilizáló mozdulatok a képernyős munkanap közbeni testhelyzetváltáshoz.", durationMinutes: 7, tags: ["movement", "desk", "recovery"], targetPersonas: ["Recovery Needed", "Energy Rebuilder", "Growth Mode"], category: "Movement", video: video("movement-shoulder-flow", "Váll- és nyakmobilizáló mozgásblokk") },
  { id: "recovery-screen-break", title: "Képernyőmentes szünet", description: "Tíz perc tudatos eltávolodás a képernyőtől, hogy lezárd az előző blokkot.", durationMinutes: 10, tags: ["recovery", "screen-break", "transition"], targetPersonas: ["Recovery Needed", "Stable Performer", "Peak Performer"], category: "Recovery", video: video("recovery-screen-break", "Képernyőmentes, vezetett regeneráló szünet") },
  { id: "recovery-end-day", title: "Munkanap-záró átállás", description: "Rövid vezetett rutin a munkanap lezárásához és a figyelem másik ritmusba állításához.", durationMinutes: 8, tags: ["recovery", "transition", "end-of-day"], targetPersonas: ["Recovery Needed", "Focus Builder", "Growth Mode"], category: "Recovery", video: video("recovery-end-day", "Munkanap-záró figyelemváltó rutin") },
  { id: "recovery-micro-pause", title: "Mikroszünet-rutin", description: "Egyszerű, ismételhető szünetstruktúra két intenzív munkablokk között.", durationMinutes: 3, tags: ["recovery", "rhythm", "reset"], targetPersonas: ["Energy Rebuilder", "Stable Performer", "Peak Performer"], category: "Recovery", video: video("recovery-micro-pause", "Két munkablokk közötti mikroszünet-rutin") },
];

const plannedVideo = (id: string, title: string, category: Program["category"], durationMinutes: number): Program["video"] => ({
  videoPath: `/videos/airbo-short-${String(++plannedVideoSequence).padStart(2, "0")}.mp4`,
  thumbnail: `/images/airbo/${category === "Movement" ? "movement-reset" : category === "Breathing" ? "breathing-pause" : category === "Focus" ? "checkin-energy-reflection" : "habit-building"}.png`,
  provider: "local",
  accessibilityLabel: `${title} – tervezett Air-Bo program`,
  durationSeconds: durationMinutes * 60,
  videoUrl: `/videos/airbo-short-${String(plannedVideoSequence).padStart(2, "0")}.mp4`,
});

const planned = (id: string, title: string, description: string, category: Program["category"], durationMinutes: number, tags: string[], recommendedWhen: string[], expectedBenefit: string, personas: ProgramPersona[], recommendationMapping: ReflectionDimension[] = [category === "Movement" ? "Movement" : category === "Breathing" ? "Recovery" : category]): Program => {
  const programVideo = plannedVideo(id, title, category, durationMinutes);
  return {
  id, title, description, durationMinutes, tags, targetPersonas: personas, category,
  video: programVideo,
  durationSeconds: durationMinutes * 60,
  thumbnail: `/images/airbo/${category === "Movement" ? "movement-reset" : category === "Breathing" ? "breathing-pause" : category === "Focus" ? "checkin-energy-reflection" : "habit-building"}.png`,
  videoUrl: programVideo.videoUrl, personaTags: personas, energyTags: tags,
  purpose: description, programPurpose: description, recommendedWhen,
  expectedBenefit: [expectedBenefit], safetyNotes: "Ez a program általános munkahelyi jólléti és energiamenedzsment célokat szolgál. Nem egészségügyi kezelés, rehabilitáció vagy terápia. Ha fájdalmat, szédülést vagy rosszullétet tapasztalsz, szakítsd meg a gyakorlatot.",
  evidenceTag: "Content review pending", contentStatus: "ready", intensity: "LOW",
  scriptStatus: "published",
  productionNotes: ["Egyszereplős iroda vagy home office jelenet", "Magyar, nyugodt voiceover", "Videó és alap thumbnail integrálva"],
  recommendationMapping,
  };
};

// Content-ready placeholders keep the catalog and recommendation model extensible while new recordings are produced.
programs.push(
  planned("movement-neck-reset", "Neck Reset", "Kétperces, lassú nyak- és vállmozgás képernyős munkanap közben.", "Movement", 2, ["movement", "desk", "neck"], ["Hosszú ülés után", "Képernyőváltáskor"], "Könnyebb testhelyzetváltás és frissebb munkaritmus.", ["Recovery Needed", "Energy Rebuilder"]),
  planned("movement-thoracic-rotation", "Thoracic Rotation", "Álló, könnyű törzsrotáció a munkanapi mozgásritmus megtörésére.", "Movement", 3, ["movement", "mobility", "desk"], ["Délutáni energiaeséskor", "Ülőblokk után"], "Aktívabb átmenet két munkablokk között.", ["Energy Rebuilder", "Growth Mode"]),
  planned("movement-wrist-relief", "Wrist Relief", "Rövid csukló- és alkarátmozgatás billentyűzetes munkához.", "Movement", 2, ["movement", "desk", "hands"], ["Intenzív gépelés után", "Szünetben"], "Tudatosabb szünet a kézhasználatban.", ["Recovery Needed", "Stable Performer"]),
  planned("movement-hip-opener", "Hip Opener", "Kíméletes álló mobilitási blokk, amely segít kiszakadni az ülő helyzetből.", "Movement", 3, ["movement", "desk", "standing"], ["Hosszú ülőblokk után"], "Több változatosság a munkanapi mozgásban.", ["Energy Rebuilder", "Recovery Needed"]),
  planned("movement-standing-flow", "Standing Mobility Flow", "Ötperces, alacsony intenzitású álló mozgássor a munkanap közepére.", "Movement", 5, ["movement", "standing", "reset"], ["Ebéd után", "Délutáni újraindításkor"], "Frissebb átmenet a nap következő szakaszába.", ["Growth Mode", "Peak Performer"]),
  planned("breath-physiological-sigh", "Physiological Sigh", "Rövid, könnyen követhető légzési szünet egy intenzív munkablokk után.", "Breathing", 2, ["breathing", "reset", "transition"], ["Meeting után", "Feszített munkablokk lezárásakor"], "Tudatosabb váltás a következő feladatra.", ["Recovery Needed", "Focus Builder"]),
  planned("breath-box-breathing", "Box Breathing", "Egyenletes, egyszerű ritmus a figyelem visszahozásához.", "Breathing", 3, ["breathing", "focus", "rhythm"], ["Fókuszvesztéskor", "Fontos feladat előtt"], "Nyugodtabb belépés a következő munkablokkba.", ["Focus Builder", "Stable Performer"]),
  planned("breath-four-six", "4–6 Breathing", "Lassú légzési ritmus rövid munkanapi szünethez.", "Breathing", 3, ["breathing", "recovery", "pause"], ["Délutáni fáradtságkor", "Képernyőszünetben"], "Tudatosabb ritmusváltás és megérkezés.", ["Recovery Needed", "Energy Rebuilder"]),
  planned("breath-calm-reset", "Calm Reset", "Kétperces vezetett figyelem- és légzésszünet a zajos nap közepén.", "Breathing", 2, ["breathing", "calm", "reset"], ["Túl sok megszakítás után", "Új feladat előtt"], "Egyszerűbb visszatérés az aktuális feladathoz.", ["Focus Builder", "Recovery Needed"]),
  planned("breath-stress-interrupt", "Stress Interrupt", "Egy rövid, önkéntes szünet a terheltebb munkapercek megszakítására.", "Breathing", 2, ["breathing", "pause", "workload"], ["Sűrű munkanapon", "Feladatváltás előtt"], "Több választási lehetőség a munkaritmusban.", ["Recovery Needed", "Energy Rebuilder"]),
  planned("focus-deep-work-ritual", "Deep Work Start Ritual", "Ötperces indító rutin a következő fókuszblokk tiszta megkezdéséhez.", "Focus", 5, ["focus", "deep-work", "planning"], ["Fontos feladat előtt"], "Konkrétabb következő lépés és kevesebb indulási súrlódás.", ["Focus Builder", "Growth Mode"]),
  planned("focus-context-switch-reset", "Context Switching Reset", "Rövid lezáró és újranyitó rutin gyakori feladatváltásokhoz.", "Focus", 3, ["focus", "transition", "reset"], ["Megszakítás után"], "Könnyebb visszatérés az aktuális prioritáshoz.", ["Focus Builder", "Stable Performer"]),
  planned("focus-email-reset", "Email Reset", "Egyszerű keret a levelezésből való kilépéshez és a következő blokk kijelöléséhez.", "Focus", 4, ["focus", "email", "boundaries"], ["Email-blokk után"], "Tudatosabb átmenet a kommunikációból a fókuszmunkába.", ["Focus Builder", "Peak Performer"]),
  planned("focus-afternoon-recovery", "Afternoon Focus Recovery", "Rövid fókusz-újratervezés a nap második felére.", "Focus", 4, ["focus", "afternoon", "recovery"], ["Délutáni energiaeséskor"], "Reálisabb következő feladat és fókuszáltabb lezárás.", ["Energy Rebuilder", "Growth Mode"]),
  planned("recovery-afternoon-recharge", "Afternoon Recharge", "Kétperces vezetett szünet a nap második felének újraindításához.", "Recovery", 2, ["recovery", "afternoon", "reset"], ["Délutáni energiaeséskor"], "Kisebb, elvégezhető újrakezdés.", ["Energy Rebuilder", "Recovery Needed"]),
  planned("recovery-screen-fatigue", "Screen Fatigue Recovery", "Képernyőmentes, alacsony intenzitású szünet a digitális munkablokkok között.", "Recovery", 3, ["recovery", "screen-break", "pause"], ["Hosszú képernyőidő után"], "Változatosabb munkanapi ritmus.", ["Recovery Needed", "Energy Rebuilder"]),
  planned("recovery-energy-dip", "Energy Dip Recovery", "Egyszerű döntési pontokkal vezetett mikroszünet a nap közepén.", "Recovery", 3, ["recovery", "energy", "midday"], ["Energiaeséskor", "Ebéd után"], "Kisebb következő lépés és könnyebb újraindulás.", ["Energy Rebuilder", "Growth Mode"]),
  planned("recovery-overload-reset", "Overload Recovery", "Ötperces munkaritmus-reset, amikor túl sok szál fut párhuzamosan.", "Recovery", 5, ["recovery", "workload", "reset"], ["Túlterhelt napokon", "Sok párhuzamos feladatnál"], "Átláthatóbb következő lépés.", ["Recovery Needed", "Focus Builder"]),
);

const defaultInstructions: Record<Program["category"], string[]> = {
  Breathing: ["Ülj kényelmesen, és tedd le a kezed a billentyűzetről.", "Kövesd a videó lassú légzési ritmusát, erőltetés nélkül.", "A végén vegyél egy természetes levegőt, majd térj vissza a feladatodhoz."],
  Focus: ["Zárd be a felesleges ablakokat, és jelöld ki az egyetlen következő feladatot.", "Kövesd a videó lépéseit nyugodt tempóban.", "A végén kezdd el a kijelölt munkablokkot megszakítás nélkül."],
  Movement: ["Állj fel, és hagyj magad körül annyi helyet, hogy kényelmesen mozoghass.", "Végezd el a videó mozdulatait lassan, csak kellemes tartományban.", "Ha fájdalmat, szédülést vagy rosszullétet érzel, azonnal állj meg."],
  Recovery: ["Tedd félre rövid időre a képernyőt és a telefonodat.", "Kövesd a videó egyszerű lépéseit, a saját tempódban.", "A végén figyeld meg, mire van szükséged a következő munkablokkhoz."]
};

for (const program of programs) {
  program.instructions ??= defaultInstructions[program.category];
  program.scriptStatus ??= "published";
  if (!program.recommendationMapping) {
    program.recommendationMapping = [program.category === "Movement" ? "Movement" : program.category === "Breathing" ? "Recovery" : program.category];
  }
}

const activationAssetSlugs: Record<string, string> = {
  "movement-neck-reset": "posture-reset",
  "breath-physiological-sigh": "meeting-recovery",
  "breath-box-breathing": "focus-breath",
  "focus-context-switch-reset": "context-switching-reset",
  "recovery-screen-fatigue": "screen-fatigue-recovery",
  "recovery-overload-reset": "overload-recovery",
};

const HungarianProgramTitles: Record<string, string> = {
  "movement-neck-reset": "Nyak- és vállreset", "movement-thoracic-rotation": "Törzsátmozgatás", "movement-wrist-relief": "Csukló- és alkarreset", "movement-hip-opener": "Csípőátmozgatás", "movement-standing-flow": "Álló átmozgató rutin",
  "breath-physiological-sigh": "Megkönnyebbülést segítő légzés", "breath-box-breathing": "Dobozlégzés", "breath-four-six": "4–6-os légzés", "breath-calm-reset": "Nyugodt újraindítás", "breath-stress-interrupt": "Stresszmegszakító szünet",
  "focus-deep-work-ritual": "Mélymunka-indító rutin", "focus-context-switch-reset": "Feladatváltó reset", "focus-email-reset": "E-mail utáni fókuszváltás", "focus-afternoon-recovery": "Délutáni fókusz-visszaállítás",
  "recovery-afternoon-recharge": "Délutáni feltöltődés", "recovery-screen-fatigue": "Képernyőfáradtság utáni szünet", "recovery-energy-dip": "Energiaesés utáni újraindítás", "recovery-overload-reset": "Túlterheltség utáni helyreállítás"
};
for (const program of programs) program.title = HungarianProgramTitles[program.id] ?? program.title;
export function getProgramById(id: string) { return programs.find((program) => program.id === id); }
