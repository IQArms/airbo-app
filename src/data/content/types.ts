import type { Persona as EnergyPersona } from "../../../lib/assessment/types";

export type { EnergyPersona };

export interface ContentAsset {
  id: string;
  type: "video" | "article" | "image";
  title: string;
  description: string;
  path: string;
  thumbnail?: string;
  duration?: number;
  tags: string[];
  targetPersonas: EnergyPersona[];
}

export interface FeaturedContentQuery {
  persona: EnergyPersona;
  recommendationTags?: string[];
  programCategory?: "Breathing" | "Focus" | "Movement" | "Recovery";
  limit?: number;
}

export interface FeaturedContentResult {
  programs: import("../../../lib/programs/types").Program[];
  videos: ContentAsset[];
  content: ContentAsset[];
  usedFallback: boolean;
}
