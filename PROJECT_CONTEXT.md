# Project context

Primary source of truth for `byeyashasvi`. Update this file when an approved decision changes.

Status and chronology live in [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md). Assistant workflow lives in [AGENTS.md](AGENTS.md).

## Vision

Personal website of Yashasvi Shukla, a software developer interested in software engineering, backend systems, artificial intelligence, machine learning, mathematics, and technology.

The site should be more than a conventional developer portfolio. It should be an evolving personal corner of the internet that communicates technical capabilities, curiosity, personality, and independent thinking.

Central philosophy: **Under construction. Permanently.**

Supporting concepts, used as creative references rather than mandatory copy:

- Undefined.
- No Manual.
- No final version exists.
- Engineer. Among other things.

The repository name is `byeyashasvi`. The final public-facing brand identity remains open.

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

Proposed tokens. Paper and carbon dominate. Orange is for industrial interruption and emphasis. Acid green is sparse, for terminal and experimental elements. Values may be refined in the visual foundation milestone.

| Token | Value | Role |
| --- | --- | --- |
| Paper | `#E8E5DC` | Dominant surface |
| Carbon | `#111110` | Dominant ink / dark surface |
| Signal orange | `#FF531C` | Emphasis and interruption |
| Acid green | `#C1F85A` | Terminal and experimental accents |

### Typography and layout

Use oversized, confident display type, monospaced technical annotations, and occasional editorial serif where it earns its place.

Explore asymmetrical compositions, strong grids, whitespace, sharp edges, subtle textures, and contrasting sections.

Avoid generic card grids, excessive rounded corners, gradients, glassmorphism, and standard generated landing-page patterns. The site should feel deliberately designed.

Exact fonts and layouts are decided during development.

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

Version one implements one manageable experiment. The Lorenz attractor is the leading candidate, not a locked choice until that milestone is approved.

ASCII may also be a rendering medium for mathematical artwork.

## Version-one scope

- Typography-driven landing page
- Personal introduction
- Original ASCII self-portrait
- Selected engineering projects
- Professional experience
- Research and publications
- The Lab, with one computational experiment
- A lightweight interactive terminal
- Personal interests
- Contact information and resume access
- Responsive layouts
- Accessible interactions
- Restrained animations
- Distinctive footer

Section order, navigation, and copy are refined during development. All project content must be factual.

## After version one

Not in scope until explicitly pulled in:

- Project archive
- Detailed engineering case studies
- Technical notebook
- Further mathematical experiments and interactive algorithms
- Digital garden and knowledge graphs
- Expanded interests and recommendations
- Website changelog
- Additional terminal commands and Easter eggs

## Technology

Core: React, TypeScript, Vite, custom CSS.

Introduce only when a milestone requires them:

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
| M6 | Personality and details: terminal, interests, micro-interactions, footer, Easter eggs |
| M7 | Production readiness: responsive testing, accessibility, performance, SEO, deployment |

## Repository

- Remote: https://github.com/shukla-yashasvi/byeyashasvi.git
- Branch: `main`
- Local environment at setup: macOS, Node.js v24.22.0, npm 11.19.1, Git 2.39.5

Current progress is recorded in [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md).
