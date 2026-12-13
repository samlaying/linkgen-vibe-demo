# LinkGen Vibe browser demo

Static browser-only preview for the 2026 Vibe event. This repository contains only the generated `vibe/dist` files and the GitHub Pages workflow. Application source stays in the separate LinkGen source repository.

All demo identity, investment, listing and uploaded preview state lives in the browser page memory and disappears when the page is refreshed. This build does not call the event backend or persist user submissions.

To refresh this publication, build `vibe/` with `npm run build:demo` on the `codex/browser-only-demo` source branch, then replace these static files with the new `dist/` output and push to this repository's `main` branch.
