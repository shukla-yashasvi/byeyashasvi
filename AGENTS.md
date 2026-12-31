# Agent instructions

Rules for AI coding assistants working in this repository. Vision, scope, and technical decisions are in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md). Progress is in [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md).

The developer is building this site as a personal project and a learning experience. They should understand an implementation before accepting it. Do not generate the whole website in one operation.

## Engineering standards

[ENGINEERING_STANDARDS.md](ENGINEERING_STANDARDS.md) is mandatory for every AI coding assistant. Read it before implementing or reviewing anything. If a rule here and a standard differ, follow the stricter one and report the difference to the developer.

## Documentation ownership

Each fact has one home. Link to it instead of copying it.

| File | Owns |
| --- | --- |
| [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) | Product vision, requirements, and approved decisions |
| [ENGINEERING_STANDARDS.md](ENGINEERING_STANDARDS.md) | Permanent engineering standards |
| `AGENTS.md` | Shared AI development workflow and approval boundaries |
| [CLAUDE.md](CLAUDE.md) | Short Claude-specific entry point |
| [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) | Implementation history and verification |
| [TECHNICAL_DEBT.md](TECHNICAL_DEBT.md) | Known engineering compromises and unresolved debt |
| [README.md](README.md) | Project introduction and operating instructions |

## Before significant changes

1. Read `PROJECT_CONTEXT.md`, `ENGINEERING_STANDARDS.md`, `TECHNICAL_DEBT.md`, and this file.
2. Inspect Git status.
3. Confirm which single milestone is approved for this session.
4. Stay inside that milestone. Leave later milestones alone.

## How to work

- Explain architectural and implementation choices, including why a simpler option was kept.
- Prefer readable, maintainable code. Skip abstractions and dependencies that the current milestone does not need.
- Explain unfamiliar mathematical or technical ideas in plain language.
- Keep the creative direction: experimental editorial anti-portfolio; typography, composition, contrast, and meaningful interaction over decoration.
- Consider accessibility, responsiveness, and performance as part of the change, not as a later pass only.
- After implementation, run the verification that fits the change and report the result.
- Report changed files, what was verified, and known limitations.
- Suggest a commit message. Do not commit or push unless the developer explicitly asks.
- Commit under the developer's existing Git author identity, with no AI co-author or attribution trailers.
- When an approved decision changes, update `PROJECT_CONTEXT.md` and add a dated note to `DEVELOPMENT_LOG.md`.

## Approval boundaries

Ask before:

- Changing the stack, adding a dependency, or introducing Tailwind, a component library, Next.js, Three.js, a backend, a database, or authentication
- Changing information architecture, navigation, or a major visual direction
- Starting the next milestone
- Inventing or inferring personal facts

Allowed without a new approval, inside the active milestone:

- Implement the approved scope with the confirmed stack (React, TypeScript, Vite, custom CSS)
- Use native Canvas, SVG, and browser APIs where the approved scope needs them

GSAP, React Router, and every other new dependency need explicit approval before installation.
- Refine spacing, type hierarchy, and interaction details that stay inside the approved direction

## Content and design

- Never invent accomplishments, metrics, skills, experience, project descriptions, or biography. Ask for the source material.
- Mathematical visualisations must be accurate and labelled honestly.
- Avoid generic card grids, heavy rounding, gradients, glassmorphism, and stock generated-landing-page patterns.
- Paper (`#E8E5DC`) and carbon (`#111110`) dominate. Signal orange (`#FF531C`) interrupts. Acid green (`#C1F85A`) stays rare. Tokens may move in M1, but the roles stay.

## Verification

Match the check to the change:

- Scaffold or build config: install if that step was requested, then run the project's dev or build command and report whether it succeeded
- UI or layout: check the affected flow in a browser, including a narrow viewport when layout changed
- Computational or Canvas work: confirm the maths is the thing being drawn, and note performance limits
- Docs only: no application verification is required

Do not install dependencies or scaffold the app while the task is documentation only.
