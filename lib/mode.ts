export function isLiveMode() { return process.env.DEMO_MODE === "false" && Boolean(process.env.GEMINI_API_KEY); }
