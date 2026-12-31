# Technical debt

Confirmed engineering compromises and unresolved engineering issues. Future features, open product decisions, and checks not yet run do not belong here (see [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md)). The temporary M1 playground is an intentional placeholder, not debt.

None of the entries below was approved as a deliberate compromise. They were found in the M1 quality review on 2026-12-31.

Priority: **High** breaks something users see now. **Medium** will affect users once the landing page is built or deployed. **Low** is minor or narrow.

| ID | Priority | Target | Status |
| --- | --- | --- | --- |
| TD-001 | Medium | Before M2 | Resolved 2026-12-31 |
| TD-002 | Medium | M2 | **Open**: real browser zoom not tested; name does not enlarge with zoom |
| TD-003 | Medium | M2 | Resolved 2026-12-31 (checked in Chromium only) |
| TD-004 | Low | M2 | **Awaiting verification** in Safari and Firefox |
| TD-005 | Medium | M2 | Resolved 2026-12-31 for the tested fallbacks, with a stated limit |
| TD-006 | Medium | Before first deployment | Resolved 2026-12-31 |

"Proposed resolution" records what was planned. "Resolution" and "Verification" record what happened.

M8 audit (2026-12-31): TD-002 and TD-004 were not re-tested (no real browser zoom, Safari, or Firefox) and keep their status.

## TD-001: Global display size tuned to a temporary word

- **Description:** `--text-display` was changed from `clamp(4rem, 1rem + 16vw, 14rem)` to `clamp(3.5rem, 0.5rem + 15vw, 14rem)`.
- **Reason:** The playground heading "FOUNDATION" split mid-word at 320px. A global token was changed for a local, temporary string.
- **Impact:** Display type is smaller at most widths below about 1400px (for example 123px instead of 139px at 768px). `YASHASVI` and `SHUKLA.` are shorter words and did not need it.
- **Proposed resolution:** Restore the earlier value and limit the size of the playground heading locally.
- **Resolution:** Restored the earlier value. The playground headings are now limited locally with `min(var(--text-display), 21cqi)`.
- **Verification:** "Foundation" stays on one line at 320, 375, 768, and 1440px.

## TD-002: Large type barely grows under browser zoom

- **Description:** Fluid steps mix `rem` with a large `vw` share. Zooming shrinks the viewport, which cancels much of the zoom.
- **Reason:** The scale was chosen for fluid sizing and was not checked against zoom.
- **Impact:** From a 1440px window at 200% zoom (emulated as 720px), effective enlargement is `md` 1.89x, `lg` 1.64x, `xl` 1.47x, `2xl` 1.28x, `display` 1.04x. This puts WCAG 1.4.4 (resize text to 200%) at risk for the larger steps.
- **Proposed resolution:** Narrow the min-to-max range or raise the `rem` share for text steps, then re-measure. Decide the display size with the real landing rows.
- **Investigation:** Browser zoom can reach 500%. A `clamp()` step whose maximum is at most 2.5 times its minimum can therefore always be doubled. `md` (1.13), `lg` (1.4), `xl` (1.71), and `2xl` (2.2) meet this; `display` (3.5) does not. The earlier figures describe 200% zoom only, so they overstated the problem for the text steps.
- **Change so far:** The rule is recorded in `tokens.css`; the text steps are unchanged. A separate overflow with enlarged text (the playground spacing list) was fixed.
- **Verification:** With the root font size set to 200%, there is no horizontal overflow at the four widths above. That simulates a larger default font size, not zoom. Real browser zoom has not been tested, and the 500% rule is calculated, not observed.
- **Remaining:** At 1440px, `display` can reach only about 1.4x its size. Options: lower its maximum to 10rem (smaller on desktop), or accept it for very large decorative type. Nothing in production uses it yet.
- **Revisited in M2:** The landing rows are sized from the container width (`cqi`), not from `--text-display`, which was removed as unused. The name therefore stays at about the same physical size at any zoom level: it already fills the page width, but it cannot be made larger. It is very large text (about 100px or more at 320px), so the practical effect is expected to be small; this is a judgement, not a WCAG conformance result.
- **M2 verification:** With the root font size at 200%, no horizontal overflow at 320, 375, 767, 768, and 1440px (a header overflow of 36px at 320px was found and fixed). Real browser zoom is still not tested.

## TD-003: Focus ring can be invisible on filled controls

- **Description:** The focus outline uses `currentColor`, the control's own text colour, but is drawn outside the control on the parent surface.
- **Reason:** It was assumed that text colour always contrasts with the surrounding surface.
- **Impact:** A carbon button with paper text on the paper page gets a paper ring on paper. No such control exists yet.
- **Proposed resolution:** Use a focus colour token that each surface sets, independent of the control's text colour.
- **Resolution:** A surface-independent ring replaced the proposed per-surface token: a carbon outline between two paper bands, so no component has to set anything.
- **Verification:** Real keyboard focus checked on the playground links and on a paper button on carbon. The same styles were applied to all 16 combinations of the four colours as control and surface, and each ring was visible. Safari, Firefox, and forced-colours mode were not tested. A parent with `overflow: hidden` could clip the ring.

## TD-004: Text selection is invisible on orange surfaces

- **Description:** The selection background is signal orange, the same as an orange surface.
- **Reason:** One global selection style, not checked on each palette surface.
- **Impact:** Selected text on orange shows no highlight.
- **Proposed resolution:** Override `::selection` on orange surfaces (carbon background, paper text).
- **Resolution:** Filled areas take `data-surface`, which sets a selection colour that contrasts with the fill. Paper and carbon use orange; orange and acid green use carbon.
- **Verification:** All 16 combinations showed visible selection in Chromium. It relies on custom properties resolving inside `::selection`, which is not confirmed in Safari or Firefox. A filled element without `data-surface` still gets the default orange.

## TD-005: Headings split mid-word instead of overflowing

- **Description:** `overflow-wrap: break-word` is set globally on headings and paragraphs. A word too wide for its line is split, and a horizontal overflow check still passes. The fallback fonts for Anton are wider than Anton.
- **Reason:** Added as a general overflow guard.
- **Impact:** At 320px, "FOUNDATION" takes two lines in the fallback font, so it can split while Anton loads or if Anton fails. The same guard could split the name on the landing page.
- **Proposed resolution:** Do not allow the landing name rows to break, check line counts as well as overflow, and size the rows against the fallback too.
- **Resolution:** Headings no longer use `overflow-wrap: break-word`. Two `@font-face` fallbacks use `size-adjust` to make local fonts no wider than Anton.
- **Verification:** No split headings or overflow at the four widths, at 100% and 200% root font size, with Anton and with the adjusted fallbacks. Tested with Arial Narrow and Arial on macOS; Roboto and Liberation Sans were not available.
- **Limit:** On a device with none of the listed local fonts, the generic `sans-serif` is much wider and large headings overflow sideways instead of splitting. M2 must size the name rows with this in mind.
- **M2:** The rows are sized from Anton's measured widths. With either named fallback they fit on one line and fill about 94% of the width. The generic `sans-serif` limit above still applies: on such a device, if Anton also failed to load, the name would overflow sideways.

## TD-006: Font licence text is not shipped

- **Description:** All four fonts are under the SIL Open Font License 1.1, which requires the copyright notice and licence to accompany redistributed copies. The built font files carry copyright notices but no licence record, and the build output contains no licence text.
- **Reason:** The Fontsource CSS imports bundle the font files only.
- **Impact:** A deployed build would distribute the fonts without their licence text. Nothing is deployed yet.
- **Proposed resolution:** Add the four licence files to the published output, for example under `public/licenses/`.
- **Resolution:** Added the four font licences to `public/licenses/`. The React, React DOM, and Scheduler MIT notice was also missing from the bundle and was added there.
- **Verification:** The font licence files in `dist/` match the package originals, and one was fetched from the dev server. Update these copies when packages change. This is an engineering check, not legal advice.
