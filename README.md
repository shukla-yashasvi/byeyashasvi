# byeyashasvi

Personal website of Yashasvi Shukla, a software developer interested in software engineering, backend systems, artificial intelligence, machine learning, mathematics, and technology.

This is meant to be more than a conventional portfolio: an evolving personal corner of the internet that shows technical capability, curiosity, personality, and independent thinking.

**Under construction. Permanently.**

Supporting ideas — undefined, no manual, no final version, engineer among other things — are creative references, not required website copy. The repository name is `byeyashasvi`. The public-facing brand is still open.

## Stack

- React, TypeScript, Vite, and custom CSS
- Git, GitHub, and Vercel
- Native Canvas and SVG when a milestone needs them; GSAP, React Router, or any other package only with explicit approval

Tailwind CSS, UI component libraries, Next.js, Three.js, a backend, a database, and authentication are out of scope unless explicitly approved.

## Development

```bash
npm install       # install dependencies
npm run dev       # local dev server
npm run build     # typecheck and production build
npm run lint      # oxlint
npm test          # Lorenz integration and portrait disturbance checks
npm run preview   # serve the production build
```

Adding a package needs the developer's approval.

Node.js 24 is expected (`engines` in `package.json`).

## Deployment

Live at <https://byeyashasvi.vercel.app>.

A static Vite site on Vercel, with no server code or environment variables. `vercel.json` sets `npm ci`, `npm run build`, and the `dist` output directory. If the address changes, update `index.html`. The link preview image is `public/og.png`, generated from `scripts/og-image.html`.

### ASCII portrait

`src/assets/portrait-full.txt` is generated offline from a photograph that is kept out of Git. The first command cuts out the figure and needs macOS 14 or later; it is only needed again if the photograph changes. Any tool that writes a greyscale mask of the same size works too.

```bash
swift scripts/subject_mask.swift assets/source/portrait_event.jpg assets/source/portrait_event_mask.png
```

```bash
python3 scripts/ascii_portrait.py
```

The second needs Python 3 with [Pillow](https://pypi.org/project/pillow/). The site build needs neither. `--columns` and `--gamma` adjust detail and tone. The head area in the script is traced for the current photograph.

## Status

The visual foundation is in place: palette, typefaces, type and spacing tokens, global styles, the landing page, the introduction section with its ASCII portrait, the professional sections, The Lab, the index overlay, and contact. Contact details are edited in `src/data/contact.ts`. Professional content is edited in `src/data/professional.ts`.

Version 1.0 is complete (M0–M8) and active development is closed. Open items are in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) and [TECHNICAL_DEBT.md](TECHNICAL_DEBT.md).

Planning target for the initial release: about 15–20 focused hours. That is a guide, not a deadline.

## Documentation

| File | Role |
| --- | --- |
| [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) | Source of truth for vision, scope, and decisions |
| [ENGINEERING_STANDARDS.md](ENGINEERING_STANDARDS.md) | Permanent engineering standards |
| [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) | What is done, what is pending, and the current milestone |
| [TECHNICAL_DEBT.md](TECHNICAL_DEBT.md) | Known engineering compromises and unresolved issues |
| [AGENTS.md](AGENTS.md) | Working rules for AI coding assistants |

Third-party licence notices that ship with the site are in `public/licenses/`.

Project content must stay factual. Do not invent accomplishments, metrics, skills, experience, or project descriptions.
