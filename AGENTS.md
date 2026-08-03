# Voice-to-App contributor notes

- Keep demo mode key-free and runnable without network calls.
- Every preview must remain `sandbox="allow-scripts"` without `allow-same-origin`, and must retain the restrictive in-frame CSP.
- Generated output is one self-contained HTML file: no external assets, imports, or runtime dependencies.
- Run `npm test`, `npm run typecheck`, and `npm run build` before handing off changes.
