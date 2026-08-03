export type AppProject = { id: string; name: string; prompt: string; voiceTranscript?: string; html: string; updatedAt: number; thumbnail?: string };
export type AppSettings = { theme: "light" | "dark"; model: string; voiceLanguage: string; speechRate: number; voiceFeedback: boolean; autoSave: boolean; autoRetry: boolean };
export const defaultSettings: AppSettings = { theme: "dark", model: "gemini-2.5-flash", voiceLanguage: "en-US", speechRate: 1, voiceFeedback: false, autoSave: true, autoRetry: true };
const settingsKey = "voice-to-app-settings";
const projectsKey = "voice-to-app-projects";
export function readSettings(): AppSettings { if (typeof window === "undefined") return defaultSettings; try { return { ...defaultSettings, ...JSON.parse(localStorage.getItem(settingsKey) || "{}") }; } catch { return defaultSettings; } }
export function writeSettings(value: AppSettings) { localStorage.setItem(settingsKey, JSON.stringify(value)); }
export function readProjects(): AppProject[] { if (typeof window === "undefined") return []; try { return JSON.parse(localStorage.getItem(projectsKey) || "[]"); } catch { return []; } }
export function writeProjects(value: AppProject[]) { localStorage.setItem(projectsKey, JSON.stringify(value.slice(0, 30))); }
