# Voice-to-App

Describe an app and receive a responsive, interactive, single-file web app in an isolated live preview. It is a hybrid product: the polished demo works fully offline with three bundled examples, while optional Gemini-powered generation accepts any natural-language app brief.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To verify the project:

```bash
npm test
npm run typecheck
npm run build
npm run test:e2e
```

## Prerequisites

**Demo mode (default):** no login, API key, or external service. It includes three bundled specs and generated single-file apps.

**Optional live mode:** create `.env.local` and set `DEMO_MODE=false` plus `GEMINI_API_KEY`. `GEMINI_MODEL` is optional and defaults to `gemini-2.5-flash`. The official `@google/genai` SDK is only called in `/api/build`; the key is never sent to the browser. Requests have a 55-second timeout and a safe, user-facing fallback to a bundled demo.

```bash
DEMO_MODE=false
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.5-flash
```

**Web Speech:** voice capture is deliberately a live-mode affordance. A production implementation should feature-detect `SpeechRecognition` / `webkitSpeechRecognition`, as browser support varies and may require a network connection or user permission. The bundled demo uses transcripts "as if spoken" so it works everywhere.

## Deploy to Vercel in five minutes

1. Put this folder in a Git repository and push it to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Leave the detected Next.js settings unchanged and click **Deploy**.
4. The deployed demo works immediately with no environment variables.
5. For optional live mode, add `DEMO_MODE=false`, `GEMINI_API_KEY`, and optionally `GEMINI_MODEL` in Vercel project environment variables, then redeploy.

## Security model

Generated pages render in an iframe with `sandbox="allow-scripts"` and intentionally omit `allow-same-origin`. A CSP injected into the iframe starts with `default-src 'none'`; only inline styles and scripts are enabled. The sanitizer rejects network URLs, frames, embeds, forms, inline event handlers, and external scripts. This keeps app interactions working while preventing generated code from reaching the parent page or network.

## Architecture

- `components/voice-to-app.tsx` — landing page, responsive AI workspace, theme, history and preview controls
- `app/api/mode/route.ts` — server-only live/demo capability detection
- `app/api/build/route.ts` — Gemini generation with validation, timeout and failure handling
- `lib/mode.ts` — shared hybrid-mode rule
- `lib/sandbox.ts` — validation and restrictive CSP injection
- `hooks/use-speech-recognition.ts` — feature-detected browser speech capture with pause, resume, duration, and permission-safe errors
- `lib/local-data.ts` — browser-local settings and saved project data
- `app/settings/page.tsx` — accessible local preference controls

Recent generation history and theme choice are browser-local; no user prompts are stored by the demo server. Heavy source inspection is lazy loaded.

## Voice, editing, and reliability

The microphone uses the browser Web Speech API only after the user presses it. It continuously fills the editable prompt field, shows a listening/pause state and elapsed duration, and safely falls back to typing if the browser or permission is unavailable. It is entirely client-side.

After a live app is built, select **Edit this app** and speak or type a focused change. The current HTML plus that instruction is sent only to the server-side Gemini route, which requests a minimal functional edit rather than a fresh product concept. Optional browser Speech Synthesis feedback announces a successful result; enable it in Settings.

The Gemini route retries timeout/503/unavailable failures up to three times with exponential backoff. If a response lacks `</html>`, it requests up to two continuation chunks and merges them before validation. The UI receives only complete HTML; otherwise it shows a friendly fallback card.

## Local projects

Generated apps can be retained in browser-local history. Settings and saved project primitives are intentionally stored in local storage only, keeping demo usage account-free. Project export remains a portable single HTML download.

## Screenshots

The landing experience includes a pure-CSS app-building illustration and responsive workspace. Run locally to view it; the preview adapts to desktop, tablet, and mobile-sized application layouts.

## Future improvements

- Add Web Speech capture after feature detection and an explicit microphone permission flow.
- Add streaming generation progress from Gemini.
- Add user accounts only if cloud-synced generation history becomes a product requirement.

## How Codex built this

Codex created a mobile-first Next.js App Router interface, bundled the three demo specs in `data/specs.json`, and separated the small security boundary into `lib/sandbox.ts`. It used CodeMirror for source inspection, a Gemini-only server route, local prompt history, Vitest for hybrid-mode/spec/sanitizer behavior, and Playwright to prove a bundled app can be built and interacted with in its isolated frame.

## Project map

- `app/page.tsx` — demo experience, preview, copy and download
- `data/specs.json` — bundled voice-style specs, apps and tweaks
- `lib/sandbox.ts` — validation and iframe CSP injection
- `app/api/build/route.ts` — optional server-only live code generation
