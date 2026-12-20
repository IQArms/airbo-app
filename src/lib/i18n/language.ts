export type AppLanguage = "hu" | "en";

export const languageCookie = "airbo-language";

export const uiCopy = {
  hu: {
    nav: { home: "Kezdőlap", assessment: "Felmérés", programs: "Programok", videos: "Videótár", recommendations: "Ajánlások", journey: "Fejlődési út", activity: "Aktivitás", profile: "Profil", admin: "Admin", permissions: "Jogosultságok", dashboard: "Irányítópult", login: "Belépés", logout: "Kijelentkezés" },
    program: { instructions: "Mit csinálj?", purpose: "Célja", duration: "Időtartam", intensity: "Intenzitás", low: "Alacsony", start: "Program indítása", relevance: "Segített ez a program?" },
    categories: { Breathing: "Légzés", Focus: "Fókusz", Movement: "Mozgás", Recovery: "Regeneráció" },
  },
  en: {
    nav: { home: "Home", assessment: "Assessment", programs: "Programs", videos: "Video library", recommendations: "Recommendations", journey: "Journey", activity: "Activity", profile: "Profile", admin: "Admin", permissions: "Permissions", dashboard: "Dashboard", login: "Log in", logout: "Log out" },
    program: { instructions: "What to do", purpose: "Purpose", duration: "Duration", intensity: "Intensity", low: "Low", start: "Start program", relevance: "Did this program help?" },
    categories: { Breathing: "Breathing", Focus: "Focus", Movement: "Movement", Recovery: "Recovery" },
  },
} as const;

export function getLanguage(value?: string | null): AppLanguage {
  return value === "en" ? "en" : "hu";
}
