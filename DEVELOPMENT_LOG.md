# Development log

Chronological record for `byeyashasvi`. Decisions in full live in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).

## Current milestone

**M0 — Project foundation**, ready for review.

Documentation, scaffolding, starter cleanup, and build/lint verification are done. The page is a temporary placeholder. M1 has not started.

## 2026-12-26 — Repository and documentation

### Completed

- GitHub repository created and cloned locally: https://github.com/shukla-yashasvi/byeyashasvi.git
- Local branch is `main`. No commits exist yet.
- Environment recorded at setup: macOS, Node.js v24.22.0, npm 11.19.1, Git 2.39.5.
- Creative direction and technology stack approved. See [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).
- Initial documentation added: `README.md`, `PROJECT_CONTEXT.md`, `DEVELOPMENT_LOG.md`, `AGENTS.md`.

### Approved and still open

These are accepted as direction, with the specific choice deferred:

- Public-facing brand identity (repository name stays `byeyashasvi`)
- Exact colour values, fonts, and layouts (M1)
- Section order, navigation, and copy
- Which single mathematical experiment ships in The Lab (Lorenz attractor is the leading candidate)
- Whether GSAP, Canvas, SVG, or React Router are needed; each waits for a concrete requirement

### Pending

- M0 remainder: scaffold the Vite + React + TypeScript app with custom CSS, then verify it runs. Do this only when that work is requested.
- M1 through M7, in order, one approved milestone at a time.

### Explicitly not done

- No dependencies installed
- No application scaffolded
- No commits or pushes

This entry is the state on 26 December. Scaffolding landed afterwards in commit `09c0d21`. The 30 December entry is the current record.

## 2026-12-30 — Clean application foundation

### Completed

- Confirmed the scaffold from commit `09c0d21` (pushed to `main`): React, TypeScript, Vite, Oxlint, custom CSS. No extra UI libraries.
- Removed the starter counter, logos, hero image, template styles, `public/icons.svg`, and the default Vite favicon.
- Replaced `src/App.tsx` with a semantic placeholder: the name `byeyashasvi` and “Under construction. Permanently.”
- Added `src/styles/global.css`: box-sizing reset, zeroed default margins, a temporary system font inherited by form controls, and a visible `:focus-visible` outline. Imported from `src/main.tsx`.
- Set the document title to “Yashasvi Shukla” and a short factual meta description. Kept charset and viewport.
- Confirmed `.gitignore` already excludes `node_modules` and `dist`. Neither is tracked.
- Empty source directories (`components`, `sections`, `data`, `lib`, `assets`) were not created. They wait until a file needs them.
- Restored the project `README.md` (the scaffold had replaced it with the Vite template) and added the real npm scripts.
- `npm run lint` exited 0 with no findings. `npm run build` (`tsc -b` and Vite) exited 0.
- Checked the running dev server: title “Yashasvi Shukla”, placeholder copy only, readable on a narrow viewport. Temporary page colour is white with near-black text so the placeholder stays readable. Those are not the brand tokens.

### Still not done

- No design system, landing page, ASCII portrait, or mathematical experiment.
- No new dependencies.
- These documentation and foundation edits are not committed.
