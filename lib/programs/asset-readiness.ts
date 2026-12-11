import { existsSync } from "node:fs";
import path from "node:path";
import { validateProgramForPublish } from "./content-validation";
import type { Program } from "./types";

export interface ProgramAssetReadiness {
  program: Program;
  thumbnailPath: string;
  videoPath: string;
  thumbnailReady: boolean;
  videoReady: boolean;
  scriptReady: boolean;
  publicationReady: boolean;
  missing: string[];
}

export function getProgramAssetReadiness(program: Program): ProgramAssetReadiness {
  const slug = program.assetSlug ?? program.id;
  const thumbnailPath = `/images/airbo/${slug}.png`;
  const activationVideoNumber = { "posture-reset": 11, "meeting-recovery": 12, "focus-breath": 13, "context-switching-reset": 14, "screen-fatigue-recovery": 15, "overload-recovery": 16 }[slug];
  const videoPath = activationVideoNumber ? `/videos/airbo-short-${String(activationVideoNumber).padStart(2, "0")}.mp4` : program.video.videoPath;
  const thumbnailReady = existsSync(path.join(process.cwd(), "public", thumbnailPath.slice(1)));
  const videoReady = existsSync(path.join(process.cwd(), "public", videoPath.slice(1)));
  const scriptReady = program.scriptStatus === "script-ready" || program.scriptStatus === "recorded" || program.scriptStatus === "published";
  const missing = [!thumbnailReady ? "Missing Thumbnail" : null, !videoReady ? "Missing Video" : null, !scriptReady ? "Missing Script" : null].filter((value): value is string => Boolean(value));
  const candidate = { ...program, thumbnail: thumbnailPath, videoUrl: videoPath, contentStatus: "ready" as const, scriptStatus: scriptReady ? "published" as const : program.scriptStatus };
  const publicationReady = thumbnailReady && videoReady && validateProgramForPublish(candidate).valid;
  return { program: publicationReady ? candidate : program, thumbnailPath, videoPath, thumbnailReady, videoReady, scriptReady, publicationReady, missing };
}

export function resolveProgramPublication(program: Program): Program {
  const readiness = getProgramAssetReadiness(program);
  return readiness.publicationReady ? readiness.program : program;
}
