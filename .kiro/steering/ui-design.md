---
inclusion: fileMatch
fileMatchPattern: "src/school/**,src/routes/school*"
---

# OrbitIQ School — UI & interactive component guidelines (Sakuga VFX)

Applies to the School site under `/school` only. The parent OrbitIQ Labs site does not use Sakuga.

## Core rule
For **action controls** (form submit, subscribe, quiz/answer submit), checkboxes, tab strips, hint bubbles and toast feedback, use the installed Sakuga VFX web components in `public/sakuga-vfx/*.js`. Never redraw, rewrite or split those files, and never recreate their canvas/spring logic. To make a new anime-style control, follow `.kiro/skills/sakuga-vfx/SKILL.md` and build on its `core.js`.

## How they are wired
- Scripts load once from the school layout: `loadSakuga()` in `src/school/lib/sakuga.ts` (classic script tags, not modules).
- Use the React wrappers in `src/school/components/Sakuga.tsx`: `SakugaButton` (ref `.done()`), `SakugaCheckbox`, `SakugaTabs`, `SakugaHint`. JSX types are in `src/school/sakuga.d.ts`.
- One global toast lives in the layout (`<sakuga-toast id="sc-toast">`); call `sakugaToast(message)`.

## Mapping
- Form submit / Enrol / Subscribe / Submit answer → `SakugaButton type="submit"`. Call `.done()` **only** when the action truly succeeded (never fake success).
- Consent and option checkboxes → `SakugaCheckbox`.
- Tab strips (catalogue, career directions, lesson Overview/Curriculum/Notes) → `Tabs` from `Interactive.tsx` (wraps `<sakuga-tabs>`).
- Term definitions and "draft" explanations → `SakugaHint`.
- Achievement / confirmation feedback → `sakugaToast()`.
- Course or lesson progress (future LMS) → `<sakuga-progress>` with `.set(0–1)` (install with `npx shadcn add finktheartist/sakuga-vfx/progress`).
- Course reviews (future) → `<sakuga-rating>`; quizzes → `<sakuga-radio>`; settings → `<sakuga-toggle>` (≈500 KB, only where needed).

## Site-wide reactions (no element swap needed)
`src/school/lib/fx.ts` calls the shared core (`window.SakugaFX`) directly: `installFx()` adds click reactions to every `.sc-btn`, link, chip, FAQ, menu trigger, carousel/flipbook arrow and card; `react.*` helpers (impact, pop, swish, click, node, pageTurn…) are used by components for scroll moments (ribbon nodes, principle steps, innovation pipeline). `themeFx()` sets the effects palette (paper / gold / ink / vermilion). Use these for new components instead of drawing your own effects.

## Installed and wired
button, checkbox, tabs, toast, tooltip, input (form text fields + newsletter), radio (finder stage), slider (finder duration), progress (reading progress, `Engage.tsx`), rating (page feedback, `Engage.tsx`), toggle (flipbook page sound; loaded lazily). React wrappers render the element empty and set its content imperatively — keep it that way.

## Do NOT use Sakuga for
- Navigation links, CTA links styled as buttons (`Btn`, `ArrowLink`) — these are `<a>` elements and must stay links.
- Mega-menu, carousels, filmstrip, flipbook, timeline, ribbon roadmap — these have their own motion systems.
- Native `<select>` and `<textarea>` fields (no Sakuga equivalent).

## Styling & layout rules
1. Theme with `--sk-*` variables only (see the "Sakuga VFX theme" block in `src/school/styles/visual.css`). Dark sections override ink/card on the element.
2. Never put `overflow: hidden` on the direct parent of `<sakuga-button>`, `<sakuga-progress>` or `<sakuga-rating>` — their bursts render inside the element bounds and get clipped. Wrap buttons in `.sc-sk-wrap`.
3. The effects canvas sits above everything (including the sticky header and modals). Avoid placing Sakuga controls directly under the mega-menu.
4. Reduced motion turns effects off automatically; state changes must still be visible.
5. Before calling a Sakuga change done, look at it frame by frame with `.kiro/skills/sakuga-vfx/look.mjs` and test at 1440px and 390px.

## Inner-page design layer (v4)
- `src/school/styles/upgrade.css` loads after `school.css` and applies to every /school page:
  - bold Manrope headings with a copper-to-gold gradient on the Instrument Serif `<em>`
  - pill eyebrows
  - gridded grounds with a copper glow
  - Sakuga-look buttons: 2.5px ink outline, hard flat offset shadow, inverted impact frame
  - glass tiles, numbered lists with gradient numerals, and copper check marks
  - Prefix rules with `.sc-root`.
- `src/school/lib/motion.ts`:
  - auto-reveals headings and list, tile and grid items
  - adds a pointer spotlight on cards and parallax on `.sc-figure` images
  - runs spring squash on every `.sc-btn`, `.sc-apply`, `.sc-chip` and `.sc-iconbtn`
  - Add `.sc-noar` to opt a block out.
- `PageHero` builds an "on this page" index from `section[id]` plus each section's eyebrow, so give sections ids.
- Page centrepieces live in `components/PageFx.tsx`. Each one is used on one page only; don't reuse them elsewhere:

  | Component | Page |
  | --- | --- |
  | `Orrery` | About |
  | `ResearchLoop` | Research |
  | `DayDial` | Student life |
  | `FlipDeck` | Careers |
  | `LiveClass` | Learning |
  | `Constellation` | Faculty |
  | `Globe` | Conferences |
  | `PanelAccordion` | Division |
  | `WordRiver` | Enterprise |
