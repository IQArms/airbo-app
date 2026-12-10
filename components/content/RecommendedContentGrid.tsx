import type { ContentAsset } from "@/src/data/content";
import { ContentCard } from "./ContentCard";
import { VideoCard } from "./VideoCard";
import { FeaturedProgramCard } from "./FeaturedProgramCard";
import type { Program } from "@/lib/programs";

export function RecommendedContentGrid({ programs, videos, content }: { programs: Program[]; videos: ContentAsset[]; content: ContentAsset[] }) {
  return <div className="space-y-12"><section><div className="mb-5 flex items-center justify-between"><h2 className="text-2xl font-semibold tracking-tight">Recommended Programs</h2><span className="text-sm text-ink/45">{programs.length} program</span></div><div className="grid gap-5 md:grid-cols-3">{programs.map((program) => <FeaturedProgramCard key={program.id} program={program} />)}</div></section><section><div className="mb-5 flex items-center justify-between"><h2 className="text-2xl font-semibold tracking-tight">Recommended Videos</h2><span className="text-sm text-ink/45">{videos.length} video</span></div><div className="grid gap-5 md:grid-cols-3">{videos.map((asset) => <VideoCard key={asset.id} asset={asset} />)}</div></section><section><div className="mb-5 flex items-center justify-between"><h2 className="text-2xl font-semibold tracking-tight">Recommended Content</h2><span className="text-sm text-ink/45">{content.length} resource</span></div><div className="grid gap-5 md:grid-cols-3">{content.map((asset) => <ContentCard key={asset.id} asset={asset} />)}</div></section></div>;
}
