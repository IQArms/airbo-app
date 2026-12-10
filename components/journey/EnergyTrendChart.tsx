"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { AssessmentSnapshot } from "@/lib/journey";

export function EnergyTrendChart({ history }: { history: AssessmentSnapshot[] }) {
  const data = history.map((snapshot) => ({ date: snapshot.completedAt.toLocaleDateString("hu-HU", { month: "short", day: "numeric" }), energyIndex: snapshot.energyIndex, persona: snapshot.persona }));
  return <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 10, right: 12, left: -20, bottom: 4 }}><CartesianGrid stroke="#12252a" strokeOpacity={0.08} vertical={false} /><XAxis dataKey="date" tick={{ fill: "#12252a", fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis domain={[0, 100]} tick={{ fill: "#12252a", fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ borderRadius: 16, border: "none", boxShadow: "0 12px 35px rgba(18,37,42,.12)" }} formatter={(value) => [`${value}`, "Energy Index"]} /><Line type="monotone" dataKey="energyIndex" stroke="#ed826c" strokeWidth={4} dot={{ r: 5, fill: "#ed826c", strokeWidth: 3, stroke: "#fff" }} activeDot={{ r: 7 }} /></LineChart></ResponsiveContainer></div>;
}
