"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { WeeklyParticipation } from "@/lib/completions";

export function WeeklyParticipationChart({ activity }: { activity: WeeklyParticipation[] }) { return <div className="h-60 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={activity} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}><CartesianGrid stroke="#12252a" strokeOpacity={0.08} vertical={false} /><XAxis dataKey="day" tick={{ fill: "#12252a", fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis allowDecimals={false} tick={{ fill: "#12252a", fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ borderRadius: 16, border: "none" }} formatter={(value) => [`${value}`, "Programok"]} /><Bar dataKey="completed" fill="#9ad8b7" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>; }
