# Engineering standards

Permanent engineering principles for `byeyashasvi`. They apply to every contributor, human or AI, in every session.

This is a real product that its developer owns and is accountable for, not a disposable portfolio or an AI-generated demonstration. Working code alone is not enough: the implementation must be understandable, maintainable, reliable, and appropriate for the product.

## Proportionality

This rule governs how every standard below is applied. The product is a personal portfolio website ([PROJECT_CONTEXT.md](PROJECT_CONTEXT.md)), so effort matches the size and risk of the change.

- Verify what changed. Do not repeat checks that are still valid or re-inspect unrelated files.
- Audit only when the developer asks.
- Keep documentation and reports short.
- Add abstractions and tests only when they clearly pay for themselves.

## Engineering ownership

- Treat the product as something we are responsible for maintaining.
- Understand requirements and the underlying problem before implementation.
- Consider related functionality and downstream consequences.
- Identify risks, assumptions, and limitations proactively.
- Never misrepresent verification results or implementation completeness.
- Prefer long-term maintainability over short-term convenience.
- Exercise engineering judgement proportional to the project's scale.

## Code quality

- Write clear, readable, and maintainable code.
- Use meaningful names and consistent conventions.
- Keep functions and components appropriately scoped.
- Separate business logic, mathematical logic, rendering, and presentation where appropriate.
- Avoid unnecessary duplication, premature abstractions, and speculative features.
- Prefer explicit behaviour over hidden or surprising behaviour.
- Maintain TypeScript type safety.
- Do not suppress type errors, lint warnings, or compiler checks merely to make verification pass.
- Comments explain non-obvious reasoning rather than restate code.
- Remove obsolete code and unused assets once confirmed unnecessary.

## Root-cause problem solving

- Investigate the underlying cause of a defect before applying a fix.
- Do not mask bugs with arbitrary delays, excessive CSS overrides, hardcoded dimensions, ignored errors, or other fragile workarounds.
- Do not silently introduce temporary fixes.
- A temporary compromise needs an explicit rationale, an impact assessment, developer approval, and an entry in [TECHNICAL_DEBT.md](TECHNICAL_DEBT.md).
- Intentional development placeholders are permitted when clearly scoped and tracked for replacement.
- Do not claim a problem is resolved without appropriate verification.

## Architecture and dependencies

- Prefer the simplest architecture that satisfies current requirements.
- Respect established module boundaries and approved technology decisions.
- Avoid unnecessary dependencies.
- Evaluate a new dependency for purpose, maintenance, security, licensing, performance, and alternatives.
- Obtain approval before adding a dependency or making a significant architectural change.
- Do not overengineer a static personal website into an enterprise application.

## Product and design quality

- Preserve the approved creative direction and design system.
- Prefer reusable design tokens over arbitrary repeated values.
- Consider responsive layout, typography, content hierarchy, and usability.
- Do not sacrifice accessibility for visual effects.
- Use semantic HTML and accessible interaction patterns.
- Consider keyboard navigation, focus visibility, contrast, and reduced-motion preferences.
- Avoid generic AI-generated design patterns.
- Do not invent personal information, accomplishments, professional experience, or metrics.

## Reliability and verification

- Define acceptance criteria before substantial feature implementation.
- Verify actual behaviour, not only that the code compiles.
- Consider relevant edge cases, failure states, and regressions.
- Run the appropriate build, lint, typecheck, and test commands.
- Use browser-based verification for visual or interactive features.
- Add automated tests where they give meaningful confidence, especially for mathematical logic, algorithms, and complex interactions.
- Do not add testing infrastructure for appearance or coverage targets.
- Clearly distinguish verified behaviour from untested assumptions.
- Report failed, skipped, or unavailable checks honestly.

## Security and privacy

- Never commit credentials, secrets, or sensitive configuration.
- Treat external input and content as potentially untrusted.
- Avoid unsafe HTML injection and unnecessary execution of external scripts.
- Evaluate the security implications of dependencies and integrations.
- Minimise data collection.
- Respect asset and dependency licences.
- Do not expose personal information without approval.

## Performance

- Consider runtime performance, bundle size, and asset loading.
- Avoid unnecessary rendering, expensive animations, and memory leaks.
- Clean up event listeners, animation frames, and other resources.
- Optimise based on meaningful evidence, not premature assumptions.
- Mathematical visualisations stay responsive and respect device capabilities.

## Git and release discipline

- Inspect Git status before significant changes.
- Keep changes focused and reviewable.
- Do not overwrite or revert unrelated developer changes.
- Use meaningful commit messages.
- Do not commit, push, or deploy without explicit developer approval.
- Do not modify Git identity or history without approval.
- Review the diff before declaring a milestone complete.

## Development workflow

For meaningful changes:

1. Understand requirements and acceptance criteria.
2. Inspect the relevant existing implementation.
3. Evaluate the approach and important trade-offs.
4. Implement the approved scope.
5. Verify behaviour and relevant regressions.
6. Review the changes.
7. Update relevant documentation.
8. Report results and wait for developer approval before committing.

Scale the process to the size and risk of the change.

## Definition of Done

A feature is complete only when:

- Its acceptance criteria are satisfied.
- The implementation is maintainable and appropriately scoped.
- Relevant edge cases and regressions have been considered.
- Applicable verification checks pass.
- Accessibility, security, and performance implications have been considered.
- Documentation is updated where necessary.
- Known limitations and technical debt are disclosed.
- The developer has reviewed and approved the result before it is committed.

Mark a genuinely inapplicable check as such, with the reason.
