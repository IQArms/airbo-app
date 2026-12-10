import type { Program } from "../../../lib/programs/types";
import type { ContentAsset, FeaturedContentQuery, FeaturedContentResult } from "./types";
import { contentAssets } from "./repository";
import { programs } from "../../../lib/programs/catalog";

export function getFeaturedContent(query: FeaturedContentQuery): FeaturedContentResult {
  const limit = query.limit ?? 3;
  const personaMatches = (asset: ContentAsset) => asset.targetPersonas.includes(query.persona);
  const tagScore = (asset: ContentAsset) => (query.recommendationTags ?? []).reduce((score, tag) => score + (asset.tags.includes(tag) ? 3 : 0), 0);
  const rank = (asset: ContentAsset) => (personaMatches(asset) ? 10 : 0) + tagScore(asset) + (asset.tags.includes((query.programCategory ?? "").toLowerCase()) ? 2 : 0);
  const sorted = [...contentAssets].sort((a, b) => rank(b) - rank(a));
  const personaVideos = sorted.filter((asset) => asset.type === "video" && personaMatches(asset));
  const categoryVideos = sorted.filter((asset) => asset.type === "video" && query.programCategory && programs.some((program) => program.category === query.programCategory && program.video.videoPath === asset.path));
  const videos = unique([...personaVideos, ...categoryVideos, ...sorted.filter((asset) => asset.type === "video")]).slice(0, limit);
  const content = unique(sorted.filter((asset) => asset.type !== "video" && personaMatches(asset))).slice(0, limit);
  const fallbackContent = content.length > 0 ? content : unique(sorted.filter((asset) => asset.tags.includes("onboarding"))).slice(0, limit);
  return { programs: recommendPrograms(query, limit), videos, content: fallbackContent, usedFallback: personaVideos.length === 0 || content.length === 0 };
}

function recommendPrograms(query: FeaturedContentQuery, limit: number): Program[] {
  return [...programs].sort((a, b) => programRank(b) - programRank(a)).slice(0, limit);
  function programRank(program: Program) { return (program.targetPersonas.includes(query.persona) ? 10 : 0) + (query.programCategory === program.category ? 5 : 0) + (query.recommendationTags ?? []).filter((tag) => program.tags.includes(tag)).length * 3; }
}

function unique<T extends { id: string }>(items: T[]) { return items.filter((item, index) => items.findIndex((candidate) => candidate.id === item.id) === index); }
