import type { Milestone } from "./types"; import type { StreakState } from "./streak-engine";
export const MILESTONES_KEY = "airbo:milestones:v1"; export const STREAK_KEY = "airbo:streak:v1";
export function loadMilestones(): Milestone[] { if(typeof window==="undefined")return []; try{return JSON.parse(window.localStorage.getItem(MILESTONES_KEY)||"[]") as Milestone[]}catch{return []} }
export function saveMilestones(items: Milestone[]) { if(typeof window!=="undefined") window.localStorage.setItem(MILESTONES_KEY,JSON.stringify(items)); return items; }
export function loadStreak(): StreakState { if(typeof window==="undefined")return {currentStreak:0,longestStreak:0}; try{return JSON.parse(window.localStorage.getItem(STREAK_KEY)||"{\"currentStreak\":0,\"longestStreak\":0}") as StreakState}catch{return {currentStreak:0,longestStreak:0}} }
export function saveStreak(state: StreakState) { if(typeof window!=="undefined") window.localStorage.setItem(STREAK_KEY,JSON.stringify(state)); return state; }
