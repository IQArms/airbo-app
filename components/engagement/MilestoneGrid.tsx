import type { Milestone } from "@/src/lib/engagement"; import { MilestoneCard } from "./MilestoneCard";
export function MilestoneGrid({ milestones }: { milestones: Milestone[] }) { return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{milestones.map(m => <MilestoneCard key={m.id} milestone={m} />)}</div>; }
