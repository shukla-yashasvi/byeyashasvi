# Development log

Chronological record for `byeyashasvi`. Decisions in full live in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).

## Current milestone

**M1 — Visual foundation** is complete, approved on 2026-12-31. TD-002 and TD-004 stay open as verification items in [TECHNICAL_DEBT.md](TECHNICAL_DEBT.md). M2 has not started.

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
- These documentation and foundation edits were later committed as `2d66a05`.

## 2026-12-31 — Move to Claude Code, and M1 visual foundation

### Transition

- Development moved from Cursor Agent to Claude Code. Added `CLAUDE.md`, which imports `AGENTS.md` and points to the project documents.
- Onboarding report approved, which closes M0.

### Decisions

- The landing page is the original white editorial composition. Asymmetrical, hybrid, and terminal-based landing pages are rejected. Details are in `PROJECT_CONTEXT.md`.
- Four typefaces approved, adding Space Grotesk for body text and navigation.
- Approved Fontsource so fonts are bundled with the site: `@fontsource/anton`, `@fontsource/instrument-serif`, `@fontsource/space-grotesk`, `@fontsource/ibm-plex-mono`.

### Completed

- Design tokens in `src/styles/tokens.css`: palette, font stacks, fluid type scale, spacing scale, page gutter.
- Global styles: paper and carbon defaults, focus ring, text selection, reduced-motion handling.
- Temporary playground in `src/playground/`, to be deleted when M2 starts.

### Not done

- No landing page.

## 2026-12-31 — Engineering standards and M1 quality review

### Added

- `ENGINEERING_STANDARDS.md` and `TECHNICAL_DEBT.md`. `AGENTS.md` now requires the standards and states what each document owns. `CLAUDE.md` imports them.

### Note on order

M1 was committed at the developer's request before this review. No history was changed.

### Verification

- Lint and build (including `tsc -b`) pass. `npm audit` reports no vulnerabilities.
- In the browser: no horizontal overflow at 320px; keyboard focus visible on the playground links; no console errors.
- Zoom was emulated by halving the viewport width, not by using browser zoom.
- Not verified: reduced-motion behaviour (preference could not be emulated, and nothing animates yet), browsers other than the built-in one, screen readers.

### Result

Six issues recorded in `TECHNICAL_DEBT.md`. No application code changed.

## 2026-12-31 — Technical debt fixes

- Worked through TD-001 to TD-006. Outcomes and verification are in `TECHNICAL_DEBT.md`: four resolved, TD-002 open, TD-004 awaiting Safari and Firefox.
- GSAP, React Router, and all other new dependencies now require explicit approval. Native Canvas, SVG, and browser APIs do not.
- Added `public/licenses/`. No dependencies added.
- Developer approved M1 and added a permanent proportionality constraint.
