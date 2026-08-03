import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { isLiveMode } from "../../../lib/mode";
import { sanitizeAppHtml } from "../../../lib/sandbox";

export const runtime = "nodejs";
const timeoutMs = 120_000;
const maxAttempts = 3;
const instruction = `Return ONLY one complete, self-contained HTML document beginning with <!doctype html> and ending with </html>. Use semantic HTML, inline CSS and inline JavaScript. Make it responsive, polished and interactive. Never use external URLs, CDN libraries, imports, remote images, SVG, iframes, forms, event-handler attributes, or network calls.`;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function textOf(value: { text?: string }) { return value.text?.replace(/^```html\s*/i, "").replace(/```\s*$/i, "").trim() ?? ""; }
function retryable(error: unknown) { const record = error as { status?: number; message?: string }; return record?.status === 503 || /timeout|unavailable|503/i.test(record?.message ?? ""); }
async function generate(ai: GoogleGenAI, prompt: string) {
  let lastError: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const response = await Promise.race([
        ai.models.generateContent({ model: process.env.GEMINI_MODEL || "gemini-2.5-flash", contents: prompt, config: { temperature: 0.55, maxOutputTokens: 16000 } }),
        new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("Generation timed out.")), timeoutMs); })
      ]);
      return textOf(response);
    } catch (error) { lastError = error; if (!retryable(error) || attempt === maxAttempts - 1) break; await sleep(700 * 2 ** attempt); }
    finally { if (timer) clearTimeout(timer); }
  }
  throw lastError instanceof Error ? lastError : new Error("Gemini is temporarily unavailable.");
}

export async function POST(request: Request) {
  if (!isLiveMode()) return NextResponse.json({ error: "Live AI is unavailable. Use a bundled demo or configure Gemini." }, { status: 403 });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "Missing GEMINI_API_KEY." }, { status: 500 });
  const { spec, currentHtml } = await request.json() as { spec?: string; currentHtml?: string };
  if (!spec?.trim()) return NextResponse.json({ error: "Please enter an app description." }, { status: 400 });
  if (spec.length > 4000 || (currentHtml?.length ?? 0) > 120_000) return NextResponse.json({ error: "Please provide a shorter request." }, { status: 400 });
  try {
    const ai = new GoogleGenAI({ apiKey: key });
    const edit = currentHtml ? `\n\nCurrent application:\n${currentHtml}\n\nApply ONLY this requested change while preserving existing working functionality: ${spec}` : `\n\nApp request: ${spec}`;
    let html = await generate(ai, `${instruction}${edit}`);
    for (let continuation = 0; continuation < 2 && !/<\/html>\s*$/i.test(html); continuation += 1) {
      const addition = await generate(ai, `Continue exactly where this HTML output stopped. Do not repeat any existing text. Return only the remaining suffix through </html>.\n\n${html}`);
      html += addition.replace(/^<!doctype html>/i, "");
    }
    return NextResponse.json({ html: sanitizeAppHtml(html) });
  } catch (error) {
    const message = error instanceof Error && /timed out/i.test(error.message) ? "Generation took too long after several retries. Please try again." : "Gemini is temporarily unavailable. Please retry, check your API key, or use a bundled demo.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
