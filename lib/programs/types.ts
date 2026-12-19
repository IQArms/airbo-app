export type ProgramCategory = "Breathing" | "Focus" | "Movement" | "Recovery";
export type ProgramPersona = "Stable Performer" | "Focus Builder" | "Recovery Needed" | "Energy Rebuilder" | "Growth Mode" | "Peak Performer";
export type ReflectionDimension = "Energy" | "Focus" | "Recovery" | "Movement" | "Workload";

export interface VideoMetadata {
  videoPath: string;
  thumbnail: string;
  provider: "local" | "stream";
  accessibilityLabel: string;
  durationSeconds?: number;
  videoUrl?: string;
  captionsUrl?: string;
  transcript?: string;
  recommendationRationale?: string;
  instructions?: string[];
}

export interface Program {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  tags: string[];
  targetPersonas: ProgramPersona[];
  category: ProgramCategory;
  video: VideoMetadata;
  durationSeconds?: number;
  thumbnail?: string;
  videoUrl?: string;
  personaTags?: ProgramPersona[];
  energyTags?: string[];
  purpose?: string;
  programPurpose?: string;
  recommendedWhen?: string[];
  expectedBenefit?: string[];
  safetyNotes?: string;
  evidenceTag?: "Air-Bo editorial" | "Evidence-informed" | "Content review pending";
  contentStatus?: "ready" | "planned";
  scriptStatus?: "not-started" | "script-ready" | "recorded" | "published";
  productionNotes?: string[];
  recommendationMapping?: ReflectionDimension[];
  assetSlug?: string;
  intensity?: "LOW" | "MODERATE";
  transcript?: string;
  recommendationRationale?: string;
  instructions?: string[];
}
