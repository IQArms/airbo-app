"use client";

import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";
import type { CategoryScores } from "@/lib/assessment/types";

const labels = { energy: "Energia", focus: "Fókusz", recovery: "Regeneráció", movement: "Mozgás", stressLoad: "Terhelés" } as const;
export function CategoryRadar({ scores }: { scores: CategoryScores }) {
  const data = Object.entries(scores).map(([key, value]) => ({ category: labels[key as keyof typeof labels], score: value }));
  return <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><RadarChart data={data} outerRadius="68%"><PolarGrid stroke="#12252a" strokeOpacity={0.12} /><PolarAngleAxis dataKey="category" tick={{ fill: "#12252a", fontSize: 11 }} /><PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} /><Radar name="Category development" dataKey="score" stroke="#12252a" fill="#9ad8b7" fillOpacity={0.65} strokeWidth={2} /></RadarChart></ResponsiveContainer></div>;
}
