import { programs } from "../../../lib/programs/catalog";
import type { ContentAsset } from "./types";
import { imageAssets } from "../image-assets";

const personaForFallback = ["Stable Performer", "Focus Builder", "Recovery Needed", "Energy Rebuilder", "Growth Mode", "Peak Performer"] as const;

const categoryVisual = { Breathing: imageAssets.breathing, Focus: imageAssets.checkin, Movement: imageAssets.movement, Recovery: imageAssets.habits } as const;

export const contentAssets: ContentAsset[] = [
  ...programs.map((program): ContentAsset => ({ id: `video-${program.id}`, type: "video", title: program.title, description: program.description, path: program.video.videoPath, thumbnail: categoryVisual[program.category], duration: program.durationMinutes, tags: program.tags, targetPersonas: program.targetPersonas })),
  { id: "article-energy-rhythm", type: "article", title: "A munkaritmusod nem egyenes vonal", description: "Rövid útmutató arról, hogyan tervezz energia- és fókuszváltásokat a munkanapodba.", path: "/content/energy-rhythm", thumbnail: "/images/content-energy-rhythm.svg", tags: ["rhythm", "energy", "planning"], targetPersonas: [...personaForFallback] },
  { id: "article-focus-boundaries", type: "article", title: "A fókuszidő védelme", description: "Három egyszerű jelzés, amely segít tisztábban kezelni a megszakításokat.", path: "/content/focus-boundaries", thumbnail: "/images/content-focus-boundaries.svg", tags: ["focus", "planning", "reset"], targetPersonas: ["Focus Builder", "Stable Performer", "Peak Performer"] },
  { id: "image-micro-break-map", type: "image", title: "Mikroszünet-térkép", description: "Menthető egyoldalas emlékeztető a munkablokkok közötti váltásokhoz.", path: "/images/micro-break-map.svg", thumbnail: "/images/micro-break-map.svg", tags: ["recovery", "movement", "rhythm"], targetPersonas: [...personaForFallback] },
  { id: "article-onboarding", type: "article", title: "Kezdd az első energia-insightoddal", description: "Ismerd meg, hogyan használja az Air-Bo a válaszaidat személyre szabott programajánlásokhoz.", path: "/content/getting-started", thumbnail: "/images/content-onboarding.svg", tags: ["onboarding", "energy", "start"], targetPersonas: [...personaForFallback] },
];

export function getContentAssetById(id: string) { return contentAssets.find((asset) => asset.id === id); }
