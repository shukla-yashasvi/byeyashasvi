# Development log

Chronological record for `byeyashasvi`. Decisions in full live in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).

## Current milestone

**M3 — Personal identity and ASCII portrait** is complete, visually approved on 2026-12-31. **M4 — Professional work** is complete, visually approved on 2026-12-31. **M5 — Computational Lab** is complete, visually approved on 2026-12-31. **M6 — Navigation, contact, and final composition** is complete, visually approved on 2026-12-31. **M7 — Interactive ASCII identity** (worked as M7.1) is complete, visually approved on 2026-12-31. **M8 — Production readiness** is complete, approved on 2026-12-31. This closes version 1.0 and active development; remaining launch items are in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md). TD-002 and TD-004 stay open as verification items in [TECHNICAL_DEBT.md](TECHNICAL_DEBT.md).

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

## 2026-12-31 — M2 landing page

### Completed

- Replaced the playground with the landing page: `SiteHeader`, `Hero`, and `SiteFooter` in `src/components/`, styles in `src/styles/landing.css`. Deleted `src/playground/`.
- Removed the unused `--text-display` and `--leading-display` tokens.
- Each name row is sized with CSS container units from its measured Anton width. No JavaScript measuring and no stretching.
- The arrow points diagonally down and, like “Index (+)” and “Scroll to explore”, does nothing yet. There are no links or buttons on the page.

### Verification

- Lint and build (including `tsc -b`) pass.
- Widths 320 to 1920px: each row stays on one line, fills over 99% of the width, and there is no horizontal overflow, also with the root font size at 200%.
- With the fallback fonts, the rows fit at about 94% of the width.
- The heading reads as “Yashasvi Shukla.” in the accessibility tree and its text can be selected.
- Not verified: real browser zoom, Safari, Firefox, physical devices, screen readers.

### Known limitations

- Full-width rows make the page taller than landscape desktop screens: about 1056px at 1440×900, 975px at 1280×720, and 1315px at 1920×1080. The statement and annotations sit below the fold there.
- “Scroll to explore” has no further section to scroll to yet.
- TD-002 remains open.

### Review and refinements

- Developer approved the visual direction, keeping the full-width name and natural scrolling on desktop.
- Removed the extra margin between the name rows.
- Raised `--text-sm`, used by the monospace annotations, from 0.875rem to 0.9375rem.
- Below 48rem the page no longer stretches to the viewport height, so content follows on naturally.
- Lint and build pass. At 320, 375, 1280, 1440, and 1920px there is no horizontal overflow; 375 and 1440px were also checked by screenshot. The 200% text and fallback font checks were not repeated.

## 2026-12-31 — M3 personal identity and ASCII portrait

### Completed

- `scripts/ascii_portrait.py` (Python with Pillow, already installed locally) writes `src/assets/portrait.txt`: 120 columns, grayscale, contrast stretch, sharpening, downsampling for 0.6-wide cells, and brightness-to-character mapping.
- Hand adjustments for this photograph, all in the script: a traced outline removes the background, wall is cut from the hair fringe, the glasses frames are thickened, and the shirt is dimmed.
- Added `Identity` (`src/components/Identity.tsx`, `src/styles/identity.css`). The text file is bundled into the JavaScript, about 11 kB before compression.
- The orange arrow is now a native link to `#about`. One `<main>` now wraps the landing page and the new section.
- `assets/source/` is ignored by Git and is not part of the build.

### Verification

- Lint and build (including `tsc -b`) pass, and `dist/` contains no photograph.
- Built-in browser at 1440, 768, and 375px: layout checked by screenshot, no horizontal overflow, no console errors.
- The arrow works by click, and by Tab and Return, with a visible focus ring.
- At 320px with the root font size at 200%, “Entrepreneurship” overflowed by 19px; fixed and re-measured.
- Not verified: Safari, Firefox, physical devices, screen readers, real browser zoom.

### Known limitations

- On a 375px screen the portrait characters are under 5px, so it reads as an image rather than as characters. A browser with a larger minimum font size setting would distort it.
- A new photograph needs the crop, outline, and adjustment boxes traced again.
- The section follows the landing footer annotations, including “Scroll to explore”.

### Approval

- Developer approved the portrait, colours, layout, and content as they are.
- Recorded an audio introduction as a future enhancement in `PROJECT_CONTEXT.md`.
- Commits now carry no Claude co-author attribution: rule added to `AGENTS.md`, and `attribution.commit` set to empty in the developer's global Claude Code settings.

## 2026-12-31 — M4 professional work

### Completed

- Typed content in `src/data/professional.ts`, taken from the developer’s text.
- Added `Work`, `Experience`, `Research`, `Education`, and `ExternalLink`, styled in `src/styles/professional.css`.
- Moved the section strip into a shared `SectionBar`, also used by the identity section.

### Verification

- Lint and build (including `tsc -b`) pass.
- Built-in browser: screenshots at 1440 and 375px, layout checked at 768px, no horizontal overflow at 320 to 1440px (also with the root font size at 200% on 320px), no console errors.
- The three demo and three repository links returned HTTP 200. What the demos do was not checked.
- Keyboard focus is visible on a project link.
- Not verified: Safari, Firefox, physical devices, screen readers, real browser zoom.

### Approval

- Developer approved the layout, typography, spacing, and content.
- Project links now open in a new tab with `rel="noopener noreferrer"`, and say so to screen readers.
- The ICDCA 2026 publication wording is a pre-launch verification item in `PROJECT_CONTEXT.md`.

## 2026-12-31 — M5 computational lab

### Completed

- Added the Lorenz experiment: `src/lab/`, `src/components/Lab.tsx`, `src/styles/lab.css`.
- Added `npm test`, using Node’s built-in test runner. No dependencies added.

### Verification

- Lint, build, and four tests pass: finite and bounded values, identical output for identical input, zero derivative at the fixed points, and fourth-order error reduction.
- Built-in browser: pause holds the drawing, resume continues, reset clears it, and it holds still off screen. No console errors, and no horizontal overflow at 320 (also with 200% text), 375, or 1440px.
- The preview pane throttles animation frames, so completion, clean-up, and reduced motion were checked by running the player with a simulated clock and preference. No frames are requested after completion, after clean-up, or with reduced motion.
- Not verified: animation smoothness at a normal frame rate, a real reduced-motion setting, Safari, Firefox, physical devices, screen readers.

### Approval

- Developer approved the visual implementation.
- The drawing now takes about 10 seconds instead of 33. Calculations, appearance, and controls are unchanged.
- Recorded future interaction ideas in `PROJECT_CONTEXT.md`; none are implemented.

## 2026-12-31 — M6 navigation, contact, and final composition

### Completed

- Added `SiteIndex`, `Contact`, and `SignOff`, with `src/data/contact.ts`. Sections have ids and can take focus as jump targets.
- Moved the interactive terminal to future enhancements in `PROJECT_CONTEXT.md`.
- The résumé arrived during the work as `public/Yashasvi_Shukla_Resume.pdf`. The LinkedIn and GitHub addresses come from its links, and the contact section offers it as a download. It contains a phone number; the developer approved publishing it unchanged. Updating its old portfolio URL is on the pre-launch list.

### Verification

- Four tests, lint, and build pass.
- Built-in browser: the index opens from the keyboard with focus on Close, Escape returns focus to the Index button, a destination moves to its section and focuses it, and the page does not scroll behind the overlay. Back to top works. No console errors.
- Screenshots at 1440 and 375px. At 320px no horizontal overflow, also with 200% text, on the page and in the overlay. Fixed on the way: that overflow, and blank space below the footer.
- Not verified: Safari, Firefox, physical devices, screen readers, real browser zoom.

## 2026-12-31 — M7.1 interactive ASCII identity

### Completed

- New full-length portrait from `assets/source/portrait_rooftop.jpg` (ignored by Git). Background removed with `scripts/subject_mask.swift` (macOS Vision, no new dependency); `scripts/ascii_portrait.py` rewritten for it.
- `AsciiPortrait` with the pointer disturbance in `src/identity/disturb.ts`, and two tests.
- `src/assets/portrait.txt` was kept as the fallback until approval.

### Verification

- Tests (six, then seven), lint, and build pass. The build contains no photograph.
- Built-in browser: nothing redraws at rest; a mouse move changes a few hundred characters and all return; touch and a stubbed reduced-motion setting do nothing. A disturbed frame took about 1ms (median) to compute and lay out.
- No horizontal overflow at 1440, 768, 375, and 320px, also with 200% text at 320px. No console errors.
- The preview pane was hidden, so the animation was stepped by hand and its look checked from an offline render. Not verified: the effect in motion, a physical touch device, Safari, Firefox.

### M7.1 refinements (same day)

- Fixed a green line across the page: `trimEnd()` had shortened the last artwork row, so a pointer near the feet filled it with "undefined". Rows are now split by `toLines`, with a test on the real artwork.
- Portrait regenerated with a character set without `-` and `=`, 124 columns, and brighter shadows.
- Added the “Move cursor to interact” note, shown only with a mouse or pen and without reduced motion.

### M7 closed (same day)

- Portrait and pointer interaction approved. The fallback `src/assets/portrait.txt` was removed.
- The draggable attractor, ambient background, voice introduction, and terminal are optional post-launch enhancements.
- Roadmap: M7 is the interactive enhancement; production readiness and deployment moved to M8.

## 2026-12-31 — M8 production readiness

### Changed

- Sharing metadata in `index.html`; `favicon.svg`, `favicon.ico`, and `apple-touch-icon.png`.
- `vercel.json`, Node `24.x` in `engines`, and `.env*` and `.vercel` ignored.
- Repository links now use `github.com/shukla-yashasvi` directly. They had relied on a redirect from the old account name.

### Verification

- Clean copy: `npm ci`, seven tests, lint, and build pass. `npm audit` reports no vulnerabilities.
- Output: about 668 kB. JavaScript 257.7 kB (78.3 kB gzip), CSS 15.8 kB (3.7 kB gzip), five fonts 85 kB, résumé 207 kB.
- Production preview in the built-in browser: no horizontal overflow at 1440, 768, 375, and 320px (also 200% text), or after sweeping the pointer over the portrait; index works by keyboard; heading levels in order; no animation frames at the top of the page; no console errors. With reduced motion stubbed, the Lorenz figure is complete and the portrait still.
- Project pages and live demos returned 200. LinkedIn blocks automated requests, so that link was not verified.
- No photographs, secrets, or phone number in tracked text files; the résumé PDF contains the number by decision.
- Not verified: Safari, Firefox, physical devices, screen readers, real browser zoom, a Vercel build, and whether the demos work beyond loading.

### Known and left as is

- IBM Plex Mono has no Greek, so σ, ρ, β, and Δ in the lab use a system monospace font.
- The page content needs JavaScript.

## 2026-12-31 — Post-deployment

- Live at <https://byeyashasvi.vercel.app>. Before this change, the served HTML matched the local build and the résumé matched the file in `public/`.
- Added the canonical link, `og:url`, and a 1200x630 `og.png` for Open Graph and Twitter/X, rendered from `scripts/og-image.html` with headless Chrome. No dependency added.
- Live checks in the built-in browser: index navigation, portrait response to the pointer, Lorenz animation, fonts, favicon, no console messages, no horizontal overflow at 1024 and 375px. Project demos and repositories returned 200; LinkedIn blocks automated requests.


## 2027-01-01 — Playground section

- Added “06 / Playground” with 12 side projects, listed in the index; Contact renumbered to 07.
- Verified: tests, lint, build, and a Chromium check at 1440, 375, and 320px.
- Not verified: the live demo links (this environment blocks those hosts), Safari, Firefox, physical devices.
- Later the same day: the project list moved into a drop-down, closed by default. Checked in Chromium by keyboard.

## 2027-01-01 — New portrait

- Regenerated from `assets/source/portrait_event.jpg` (ignored by Git), at 110 columns. The mask was made on Linux with rembg in a temporary environment; no project dependency.
- Verified: tests, lint, build, and Chromium screenshots at 1440 and 375px.
