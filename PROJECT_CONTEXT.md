# Project context

Primary source of truth for `byeyashasvi`. Update this file when an approved decision changes.

Status and chronology live in [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md). Assistant workflow lives in [AGENTS.md](AGENTS.md). Engineering standards live in [ENGINEERING_STANDARDS.md](ENGINEERING_STANDARDS.md).

## Vision

Personal website of Yashasvi Shukla, a software developer interested in software engineering, backend systems, artificial intelligence, machine learning, mathematics, and technology.

The site should be more than a conventional developer portfolio. It should be an evolving personal corner of the internet that communicates technical capabilities, curiosity, personality, and independent thinking.

Central philosophy: **Under construction. Permanently.**

Supporting concepts, used as creative references rather than mandatory copy (except where the landing page composition below confirms a line):

- Undefined.
- No Manual.
- No final version exists.
- Engineer. Among other things.

The repository name is `byeyashasvi`. The final public-facing brand identity remains open.

## Proportionality

Permanent constraint: this is a personal portfolio website, not an enterprise application. Engineering stays professional, without overengineering, excessive documentation, repeated audits, unnecessary abstractions, or disproportionate testing.

Priorities: personality, originality, professional presentation, maintainability, performance, and efficient delivery.

## Personality

The site should feel raw, bold, independent, curious, intellectual, experimental, slightly rebellious, playful, unapologetic, and human — premium without looking corporate.

Personality should come through design, interaction, and writing. Avoid forced cleverness, arrogance, pretentiousness, and generic motivational language.

## Creative direction

Primary direction: an experimental editorial anti-portfolio.

Secondary influences:

- Industrial brutalism
- Underground internet culture
- Terminal aesthetics
- ASCII artwork
- Computational mathematics
- Swiss typography
- Retro computing

The visual identity must be original. Do not imitate an existing portfolio or an Awwwards site.

Prioritise typography, composition, contrast, and meaningful interactions over decorative complexity.

### Colour

Approved palette. Paper and carbon dominate. Orange is for industrial interruption and emphasis. Acid green is sparse, for terminal and experimental elements.

| Token | Value | Role |
| --- | --- | --- |
| Paper | `#E8E5DC` | Dominant surface |
| Carbon | `#111110` | Dominant ink / dark surface |
| Signal orange | `#FF531C` | Emphasis and interruption |
| Acid green | `#C1F85A` | Terminal and experimental accents |

### Typography

Approved typefaces, bundled locally through Fontsource:

| Typeface | Role | Loaded |
| --- | --- | --- |
| Anton | Display headings | 400 |
| Instrument Serif | Editorial statements | 400 italic |
| Space Grotesk | Body text and navigation | 400, 500 |
| IBM Plex Mono | Technical annotations and terminal interfaces | 400 |

Only the Latin subset is loaded. Add a weight, style, or subset when something needs it.

Tokens for type, spacing, and page gutters are in `src/styles/tokens.css`.

Contrast limits: these pairs are not readable enough as text and background in either direction: paper with acid green, paper with signal orange, and signal orange with acid green. Text on signal orange or acid green is carbon.

Any filled area or control takes `data-surface` (`paper`, `carbon`, `orange`, or `acid`), which keeps text selection visible. The keyboard focus ring is carbon between two paper bands on every surface.

### Layout

Use oversized, confident display type, strong grids, whitespace, and sharp edges. Subtle textures and contrasting sections are allowed where they earn their place.

Avoid generic card grids, excessive rounded corners, gradients, glassmorphism, and standard generated landing-page patterns. The site should feel deliberately designed.

Layouts beyond the landing page are decided during their milestones.

### Landing page composition

Confirmed: the original white editorial concept. "White" means the paper surface, not `#FFFFFF`.

- Paper background (`#E8E5DC`)
- Oversized carbon Anton display type: `YASHASVI` on the first row, `SHUKLA.` on the second, both rows occupying nearly the full available width
- "No final version exists." in Instrument Serif italic
- "ENGINEER. AMONG OTHER THINGS." in IBM Plex Mono
- A signal-orange square with a black directional arrow
- Minimal navigation, sharp edges, and restrained visual elements

Rejected for the landing page, and not to be reintroduced:

- An asymmetrical surname layout
- A hybrid composition
- A terminal-based landing page

The interactive terminal, now a post-launch enhancement, is a separate feature and is not affected.

Decided in M2:

- Header: “byeyashasvi.”, “Independent developer”, “Index (+)”. On narrow screens the middle item moves to its own line.
- The arrow points diagonally downward.
- Footer annotations: “Under construction. Permanently.” and “Scroll to explore”.
- Narrow screens keep the two name rows; the composition grows vertically when needed.

The scroll cue is text only.

### Navigation, contact, and closing

Decided in M6:

- “Index (+)” opens a full-screen carbon overlay, a native modal dialog, listing The Human, Selected Work, Experience, Research, Education, The Lab, Playground, and Contact. It has no transition. Education carries no number.
- The index is reached from the header at the top of the page; it does not follow the scroll.
- “07 / Contact” is a signal-orange section with carbon text. The closing footer continues it, with “BYE.” across the width and a back-to-top link.
- Contact details live in `src/data/contact.ts`. No phone number is shown on the site. The résumé PDF includes one, and the developer approved publishing it as it is (2026-12-31).
- The LinkedIn and GitHub addresses are taken from the links inside the résumé, `public/Yashasvi_Shukla_Resume.pdf`, which the section offers as a download.

### Playground

Added after version one (2027-01-01):

- A paper section, “06 / Playground”, between The Lab and Contact, for side projects and experiments. Selected Work is unchanged. Contact became 07.
- The project list is a drop-down that starts closed on every visit (native `<details>`).
- Projects are grouped as games, apps, and machine learning and research. Content lives in `src/data/playground.ts` and is taken from each repository’s code and README.
- The heading, annotation, introduction, and descriptions are provisional until the developer reviews them.
- Ideas that have no repository are added only from the developer’s own wording.
- `gemini-clone` and `edith-hashing-salting` are left out while their files contain a hard-coded credential.

### Personal identity section

Decided in M3:

- A carbon section directly after the landing page, labelled “01 / The human”. The orange arrow links to it.
- ASCII portrait on the left and text on the right; stacked on narrow screens, portrait first.
- The heading, introduction, and areas of interest are provisional copy, kept as constants at the top of `src/components/Identity.tsx`.
- The portrait is acid green by default, set by `--portrait-color` in `src/styles/identity.css`.
- The portrait is generated offline and stored as text; there is no runtime image processing. The source photograph is never tracked or published.

Changed in M7.1:

- The portrait is a full-length figure from a new photograph, with the background removed. It was approved on 2026-12-31 and replaces the M3 head-and-shoulders portrait, which remains in Git history.
- Replaced on 2027-01-01 with a front-facing full-length figure from another photograph, chosen by the developer. The M7.1 portrait remains in Git history.
- A mouse or pen pointer briefly scatters the characters near it (`src/identity/disturb.ts`). Nothing runs at rest, and it is off for touch and reduced motion.

### Professional work

Decided in M4:

- Four paper sections after the identity section: “02 / Selected work” (“Things I build.”), “03 / Experience”, “04 / Research”, and a compact Education block.
- Editorial numbered rows with dividers; no cards. Signal orange appears as number blocks and link underlines, never as text.
- All content comes from the developer and lives in `src/data/professional.ts`.
- No resume download until the public resume file is provided.

## Pre-launch verification

Must be confirmed before public deployment:

- [ ] Research publication wording: “Presented and published in the proceedings of ICDCA 2026.” The developer needs to confirm it is factually accurate for both papers.

Production URL: <https://byeyashasvi.vercel.app>. The project and brand name stay `byeyashasvi`.

Open after deployment:

- [ ] Résumé: replace the old portfolio URL inside `public/Yashasvi_Shukla_Resume.pdf`, and point its repository links at `github.com/shukla-yashasvi`.
- [ ] Check a link preview in a real messaging or social app.

## Signature visual experiences

### Original ASCII portrait

Generate a portrait from an actual photograph of Yashasvi using character-based rendering.

Possible later interactions: cursor responsiveness, character transitions, and adjustable rendering density. These are not version-one requirements.

### Computational artwork

Artwork must come from real mathematical equations and algorithms, and must be described honestly. Do not present unrelated artwork as a visualisation of the Riemann Hypothesis.

Possible experiments:

- Lorenz attractor
- Riemann zeta function visualisation
- Strange attractors
- Mandelbrot and Julia sets
- Fourier series
- Cellular automata
- Mathematical and knowledge dependency graphs

Version one implements one manageable experiment.

Decided in M5: the experiment is the Lorenz attractor, in a carbon “05 / The lab” section after the professional content.

- Classical parameters (σ = 10, ρ = 28, β = 8/3), fourth-order Runge–Kutta, 10,000 precomputed steps of 0.005 from (1, 1, 1).
- A fixed orthographic projection on native Canvas; line weight and opacity show depth. The line is drawn once, over about 10 seconds, then holds.
- Controls are pause/resume (replay when finished) and reset. It pauses off screen, and with reduced motion it starts complete and still.
- Maths is in `src/lab/lorenz.ts`, projection and drawing in `src/lab/render.ts`, timing in `src/lab/player.ts`.

ASCII may also be a rendering medium for mathematical artwork.

## Version-one scope

- Typography-driven landing page
- Personal introduction
- Original ASCII self-portrait
- Selected engineering projects
- Professional experience
- Research and publications
- The Lab, with one computational experiment
- Personal interests
- Contact information and resume access
- Responsive layouts
- Accessible interactions
- Restrained animations
- Distinctive footer

Section order, navigation, and copy are refined during development. All project content must be factual.

## Optional post-launch enhancements

Recorded ideas. Not in version one, not scheduled, and not technical debt.

- **Draggable Lorenz attractor:** drag to turn the three-dimensional attractor.
- **Ambient computational background:** subtle background movement.
- **Recorded voice introduction:** a short personal introduction in the developer’s actual recorded voice, about 15–25 seconds, possibly including a personal motivational statement. It needs a minimal audio player and a transcript, with no autoplay and no unnecessary dependencies.
- **Interactive terminal:** an optional Easter egg.

## After version one

Not in scope until explicitly pulled in:

- Project archive
- Detailed engineering case studies
- Technical notebook
- Further mathematical experiments and interactive algorithms
- Digital garden and knowledge graphs
- Expanded interests and recommendations
- Website changelog
- Additional Easter eggs

## Technology

Core: React, TypeScript, Vite, custom CSS.

Introduce only when a milestone requires them. New packages need explicit approval before installation; Canvas and SVG are native and do not.

- GSAP for meaningful animation
- Native Canvas API for computational artwork and ASCII rendering
- SVG for scalable graphics and mathematical visualisations
- React Router if separate routes become necessary

Infrastructure: Git, GitHub, Vercel.

Do not introduce Tailwind CSS, a UI component library, Next.js, Three.js, a backend, a database, or authentication without an explicit requirement and approval.

Prefer native browser capabilities and few dependencies.

## Roadmap

Work one approved milestone at a time. Target about 15–20 focused hours for the initial release. That is a planning guide, not a deadline. Avoid scope creep.

| Milestone | Focus |
| --- | --- |
| M0 | Project foundation: repository, documentation, assistant instructions, scaffolding, verification |
| M1 | Visual foundation: type, colour, tokens, spacing, global styles, responsive principles |
| M2 | Landing page: identity, oversized type, navigation, initial interactions |
| M3 | Human behind the machine: introduction and original ASCII portrait |
| M4 | Professional content: selected projects, experience, research, publications |
| M5 | The Lab: first interactive mathematical experiment |
| M6 | Navigation, contact, and final composition |
| M7 | Interactive enhancement: full-length, cursor-responsive ASCII portrait |
| M8 | Production readiness: responsive testing, accessibility, performance, SEO, deployment |

## Repository

- Remote: https://github.com/shukla-yashasvi/byeyashasvi.git
- Branch: `main`
- Local environment at setup: macOS, Node.js v24.22.0, npm 11.19.1, Git 2.39.5

Current progress is recorded in [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md).
