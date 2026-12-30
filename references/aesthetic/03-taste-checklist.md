---
topic: aesthetic
role: reference
scope: taste-checklist
audience: ui-designer
---

# Taste Checklist: Pre-Ship Audit

Run this on a finished draft. Each row is a question, how to verify it, and the severity when it fails without a stated reason.

## How to Run This

- **Two evidence classes.** Every Verify cell opens with `[code]` (answerable from source) or `[browser]` (needs a rendered page). Report a cell with both markers in halves. A static preview covers only the widths and states actually viewed. An interaction, a focus path or a recovery flow needs a run of that behaviour in the implementation. Mark missing evidence `NOT ASSESSED` with the precise gap, even if a different state rendered. Report the results you do have alongside it.
- **The browser pass** walks every page, modal and empty, error and loading state across the display range and layout breakpoints. Include 320, 390, 768, 900, 1440, 1920 and 2560px by default, one landscape phone (844x390) and 400% zoom. Evaluate `scripts/measure_substance.js` for section 1b. Section 3b cannot be answered from a single desktop window.
- **Severity.** CRITICAL blocks ship, HIGH blocks launch, MEDIUM is a taste improvement, LOW depends on context. On an existing product only what the change introduced or worsened blocks; what was already there goes in a short separate list.
- The smell tests in section 9 come last. They catch the page whose parts all pass and whose whole still reads as generated.

## 1. Color Audit (8)

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 1.1 | New colors in OKLCH, or in the format the product's token system already uses? | [code] `grep -r "#[0-9a-fA-F]\{3,8\}" src/` finds no literal outside the token block | CRITICAL |
| 1.2 | Grounds derived rather than pure black (`#000`) or pure white (`#fff`)? | [code] Read the root background tokens: a dark ground carries the brand hue, a light one is a warm or cool paper | HIGH |
| 1.3 | Accent color is NOT default Tailwind (`indigo-500`, `purple-500`, `teal-500`, `blue-500`)? | [code] Compute the accent's OKLCH hue and chroma. Hue 255-325 at chroma >= 0.15 is the AI purple family (catalogue C3) regardless of the name on the swatch; hue ~182 at chroma >= 0.1 is teal-500 (C4). Tailwind class names `indigo-*`, `violet-*`, `purple-*`, `fuchsia-*`, `blue-500`/`blue-600` and `teal-*` are hits by name | HIGH |
| 1.4 | Contrast clears BOTH the APCA size/weight ladder and the WCAG floor? | [code] Compute each independently. **APCA Lc** magnitude must reach `90` for small regular body, `75` for larger or bold body, `60` for headlines and large UI text, `45` for icons, borders and focus rings. **WCAG 2.x** requires `4.5:1` for text and `3:1` for large text (24px regular / 18.66px bold and above) and non-text UI. Either failure fails the row. If one calculation is unavailable, record the other result and leave the missing check NOT ASSESSED. See `references/design/01-color-oklch.md` §6 | CRITICAL (a11y) |
| 1.5 | Is each neutral tuned to the surface it sits on? | [code] Greys on a dark card differ from greys on a light one, and raised surfaces derive from the base | MEDIUM |
| 1.6 | Does dark mode follow the OS and resolve in one place? | [code] `light-dark()` under `color-scheme: light dark`, with any manual override layered on top (design/01 §5, design/05 §8) | MEDIUM (catalogue §13) when the OS setting is ignored; LOW when colors are duplicated per theme |
| 1.7 | One or two accents on a screen, doing real work? | [code] Count distinct accents outside semantic green, red and yellow. More than two is palette drift. An accent missing from the primary action or the current state fails substance check S1 | HIGH |
| 1.8 | Destructive color distinct from warning color? | [code] Saturated red against amber or honey, not two reds | MEDIUM |

## 1b. Substance Audit (7)

Every other section fails a design for excess. This one fails it for having too little. Answer checks S1 to S7 of `references/aesthetic/06-substance-floor.md` § 1, which holds the questions, thresholds, severities and exemptions, and report each by its number: accent presence, accent chroma, surface levels, edges and containment, focal visual, imagery and icons, hierarchy channels and identity colour. The `[browser]` halves quote `scripts/measure_substance.js` (`accentRoles`, `accentArea`, `surfaceLevels`, `firstViewportVisual`, `imagesPerSection`, `textOnlySections`, `hueCount`, `weightCount`).

## 2. Typography Audit (10)

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 2.1 | Is the primary font a deliberate choice rather than an unconsidered Inter, Roboto, Helvetica or Arial? | [code] Check the `font-family` token. The platform system stack counts when weight and optical size do the work, with Poppins or the brand's own face for display; so does any sans or serif with a voice the brand defines | CRITICAL |
| 2.2 | Variable font with multiple weight stops in use? | [code] Only `400` and `700` in use leaves the axis idle | MEDIUM |
| 2.3 | Does the type scale follow a ratio (1.2, 1.25, 1.333, 1.5)? | [code] Read the tokens. Sizes with no relation between them are a tell | HIGH |
| 2.4 | Is display tracking tuned? | [code] Large headlines sit around `-0.02em` to `-0.04em`; `0` on a 64px headline is untuned. Tighter than `-0.07em` (`-0.09em` at 40px and up) is the crushed-tracking defect, filed under T16 at MEDIUM | HIGH (T8 per catalogue §18) |
| 2.5 | Body text uses optical sizing where the font supports it? | [code] Check `font-optical-sizing: auto;` on body or specific sizes for `opsz` axis | LOW |
| 2.6 | Tabular nums (`font-feature-settings: 'tnum'`) on tables and money? | [code] Inspect any table with numbers. Numerals should align by column | HIGH |
| 2.7 | `text-wrap: balance` on headlines? | [code] Inspect h1 and h2 | LOW |
| 2.8 | Is any all-caps tracked label a decision? | [code] Search for `text-transform: uppercase` and `tracking-widest`; one deliberate label is fine, one above every heading is the reflex | MEDIUM |
| 2.9 | Mono only on code, logs and literal identifiers? | [code] Search `font-family` for mono faces on headings, body, labels, stats, prices or timestamps. Digits align through `tabular-nums` on the sans | CRITICAL (T13 per catalogue §18) |
| 2.10 | Three weights or optical sizes in use, and a display face distinct from the sans? | [code] The checkable type rule in `references/design/02-typography.md` § 2 | MEDIUM |

## 3. Layout Audit (7)

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 3.1 | Is the composition a decision? | [code] Alignment, emphasis and empty space follow what matters on the page, rather than everything centred in equal columns | HIGH (marketing), MEDIUM (product) |
| 3.2 | Do components that change with their parent's width query the container (`@container`)? | [code] Search for `@container` and for `@media` inside components | MEDIUM |
| 3.3 | Logical properties (`padding-inline`, `margin-block`) in flow content? | [code] Search for `padding-left`, `margin-right` | HIGH (i18n) |
| 3.4 | Spacing on a scale (4-8-12-16-24-32-48)? | [code] Search for one-off values such as `padding: 17px` | MEDIUM |
| 3.5 | Does a bento grid fit its content? | [code] The data has natural rectangular chunks of varying importance | MEDIUM (L3 bento-as-default per catalogue §18) |
| 3.6 | Does a row of three equal feature cards on marketing earn its equality? | [code] Look for `grid-cols-3`. Equal columns say the three matter equally | HIGH (marketing) |
| 3.7 | Section padding varies with content density? | [code] Editorial sections breathe (96px+), functional ones compress (32px); one `py-24` everywhere is a tell | MEDIUM |

## 3b. Responsive and Adaptive Audit (11)

Sections 1 to 3 can all pass on a design that is unusable on a phone, unreadable at 400% zoom
and dead space on a 2560px display. Techniques: `references/responsive/01-fluid-and-intrinsic-sizing.md`,
`references/responsive/02-breakpoints-vs-container-queries.md`,
`references/responsive/03-zoom-orientation-and-adaptive.md`.

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 3b.1 | Renders at 320px CSS width with no horizontal overflow of primary content? | [browser] Resize to 320px. `document.documentElement.scrollWidth <= document.documentElement.clientWidth` on every page and modal. A deliberate horizontally-scrolled data table is exempt only if it has a visible affordance and its controls stay reachable | CRITICAL |
| 3b.2 | Reflows at 400% zoom without loss of content or function (WCAG 2.2 1.4.10)? | [browser] 1280px viewport at 400% zoom equals 320 CSS px. Nothing may require scrolling in two directions, nothing may be clipped, and every control that exists at 100% must still be reachable | CRITICAL (a11y) |
| 3b.3 | Interactive targets meet the platform minimum? | [browser] Measure the smallest tap target. Web: 24x24 CSS px is the WCAG 2.2 2.5.8 floor and 44x44 is the touch recommendation. iOS: 44x44pt. Android: 48x48dp. Spacing counts toward the floor only where 2.5.8's exception applies | HIGH (a11y) |
| 3b.4 | Type scale is fluid, not a fixed step ladder? | [code] Every display and heading step is `clamp(min, rem-intercept + vw-slope, max)` with the viewport pair recorded, or carries a written reason for being fixed. Per-breakpoint `md:text-5xl` overrides are the stepped anti-pattern. `grep -rn "clamp(" src/` must hit the type scale | HIGH for the verbatim Strongest-10 #9 triplet, MEDIUM otherwise (T14 per catalogue §18) |
| 3b.5 | No fixed px widths on layout containers? | [code] `grep -rEn "width:\s*[0-9]+px\|w-\[[0-9]+px\]" src/`. Layout containers use `minmax(min(100%, 20rem), 1fr)`, `fit-content`, `min()`/`max()`, or a capped measure (`max-inline-size: 68ch`). Fixed px is correct only for icon boxes, hairlines, and control heights | HIGH |
| 3b.6 | No component styled by viewport when it lives in a variable container? | [code] Any component that can appear in a sidebar, a modal, and a full-width section queries `@container` with `cqi` thresholds. Global `sm:/md:/lg:` on a portable card couples it to the page instead of its slot | MEDIUM |
| 3b.7 | Tables, nav, and sidebars have a defined narrow-viewport restructure? | [code] At 360px each one must have a real answer (stacked cards, a disclosure, a drawer), not `overflow-x: auto` standing in for a design decision | HIGH |
| 3b.8 | Full-height surfaces use `svh`/`dvh` and edge-anchored bars use `env(safe-area-inset-*)`? | [code] `grep -rn "100vh" src/` returns zero. [browser] Check the bottom bar on a notched phone in both orientations | MEDIUM |
| 3b.9 | Landscape phone and open keyboard survive the vertical budget? | [browser] At 844x390, fixed chrome (header plus bottom bar plus safe areas) must leave usable content height; with the keyboard open the budget drops to roughly 180 to 200px. Modals and sheets scroll internally rather than pushing the primary action off-screen | HIGH |
| 3b.10 | Does the main column gain from a wide display? | [browser] Measure the focal element at 1440, 1920 and 2560: it is wider at the widest than at 1440, or the design says why not. Then measure content width as a share of the viewport: 75% or more on a control, content, reference or dashboard surface, spent on columns, a pane or a wider table, with the reading measure on the prose block (`references/usability/05-app-shells-and-content-layout.md` § 3b). Two 500px gutters waste what one 1000px gutter did | HIGH under 60% with no reason (`references/review/05-density-and-economy.md`); MEDIUM at 60-75%, or when the focal element gains nothing |
| 3b.11 | Orientation unlocked, and orientation-sensitive layout keyed to aspect ratio? | [code] No `screen.orientation.lock()` or manifest lock unless essential (WCAG 1.3.4); `@media (orientation: landscape)` or an aspect-ratio query rather than a width, which cannot tell a landscape phone from a small tablet | MEDIUM |

## 4. Component Audit (12)

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 4.1 | Kit parts carry this design's tokens, radius, type, icons and borders? | [code] A `Card`, `Button`, `Input` or `Dialog` that looks like the shadcn demo fails | CRITICAL |
| 4.2 | One icon family, chosen on purpose? | [code] Check imports. `lucide-react` alone is the default: replace the whole set with a chosen family or keep it with `anti-slop-allow: <reason>`; one family per hierarchy level (aesthetic/04 §5, catalogue §14) | CRITICAL (S4 per catalogue §18) |
| 4.3 | Every button says what it does ("Save changes", "Send invite")? | [code] Walk every button for "Button", "Submit", "Click" | CRITICAL |
| 4.4 | Form fields have visible labels? | [code] A label above the input, the placeholder for an example or format. A persistent floating label clears accessibility and is still catalogue S6, so keeping it takes `anti-slop-allow` | HIGH (a11y) |
| 4.5 | Keyboard focus shows a custom `:focus-visible` ring (2px+, brand-tuned, 2px offset)? | [browser] Tab through the page | CRITICAL (a11y, U3 per catalogue §18) |
| 4.5b | Pointer focus does not paint the keyboard ring? | [browser] Click a button | MEDIUM (U4, taste) |
| 4.6 | Hover states are functional (not decoration)? | [browser] Hover every card/button. Hover should communicate affordance change, not be decorative scale-up | MEDIUM |
| 4.7 | Loading state has context label (not just spinner)? | [browser] Trigger every loading state. "Loading invoices..." not just a spinning circle | CRITICAL (U8 per catalogue §18) |
| 4.8 | Empty states designed? | [code] Each has specific copy and an action ("No invoices yet. Send your first one") rather than "No data" or a blank page | HIGH (missing empty/error states, catalogue §12 and §18) |
| 4.9 | Error states have actionable next steps? | [code] Trigger every error. Should explain what failed AND what the user can do. "Network error" is a fail; "Couldn't load. [Retry]" is a pass | HIGH |
| 4.10 | Skeletons only where the wait is long enough to need one? | [browser] Throttle and time the loads; one that flashes for under 300ms adds perceived latency | LOW (S10 per catalogue §18) |
| 4.11 | Browser-drawn surfaces themed from the palette? | [code] `::selection`, `caret-color`, `accent-color` on native controls, `scrollbar-color` (theme the native bar and keep its drag target, catalogue S8), a designed `:focus-visible` ring (4.5), `text-underline-offset` and `text-decoration-thickness` on links, `font-variant-numeric: tabular-nums` on changing numbers | MEDIUM when none is themed; LOW for a single gap |

## 5. Motion Audit (5)

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 5.1 | All decorative motion respects `prefers-reduced-motion: reduce`? | [browser] Set OS to reduce motion. Walk the page. All decorative animations should disable cleanly | CRITICAL (a11y) |
| 5.2 | Only `transform`, `opacity`, `filter` animated in hot paths (scroll, drag, hover)? | [browser] DevTools Performance tab while scrolling and dragging. Layout-triggering animations (`width`, `height`, `top`, `left`) cause jank | HIGH (perf) |
| 5.3 | Do tactile interactions (toggles, drag, snap) feel physical where the POV calls for it? | [code] Compare with the motion tier (aesthetic/04 §6); an instant toggle is right for a dense operator tool | MEDIUM |
| 5.4 | Are serious confirms (delete, payment, sign-out) calm? | [code] Trigger them and look for bounce | MEDIUM |
| 5.5 | Page transitions <400ms (and use View Transitions API where supported)? | [code] Time page transitions. Over 400ms feels broken | LOW (M3 per catalogue §18) |

## 6. Copy Audit (9)

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 6.1 | No `lorem ipsum`, "Welcome back!", "Get started today!", "Your future, today"? | [code] `grep -ri "lorem ipsum\|welcome back\|get started today\|the future of" src/` -- any hit blocks ship | CRITICAL |
| 6.2 | No SaaS-speak ("seamless", "leverage", "supercharge", "unlock the power", "streamline")? | [code] `grep -ri "seamless\|leverage\|supercharge\|unlock the power\|unlock the potential\|streamline\|cutting-edge" src/`. Read each hit in context: marketing filler in product chrome is HIGH (W5); an exact product verb ("Unlock account") is not a hit | HIGH |
| 6.3 | Dates have explicit format (not ambiguous `1/2/26`)? | [code] Inspect every date display. Should be `Jan 2, 2026`, `2026-01-02`, or relative (`2 days ago`) | MEDIUM |
| 6.4 | Plurals handled correctly (not "1 items" or "0 item")? | [code] Trigger 0, 1, 2, many counts. Use `Intl.PluralRules` | MEDIUM (U12 per catalogue section 18) |
| 6.5 | Does every label, sub-line, badge and note earn its place? | [code] Apply the test in `references/design/08-ux-writing.md` § 4b to component text as well as paragraphs. What repeats its heading or its value, or what a first-time visitor would not miss, goes | MEDIUM |
| 6.6 | Does the product lead, with prose above it inside the lede budget? | [code] For each screen or region, count running prose before its first `table`, `form`, entity list, chart root or non-nav control. Apply its own budget of 25 words on product and marketing surfaces, 40 on content and reference pages, no ceiling on articles (`references/design/12-copy-placement-and-volume.md` § 3). A hero holds one line of subtext on marketing and none elsewhere | HIGH (W11 per catalogue §18) |
| 6.7 | Does every paragraph sit in a headed section at a 45-75ch measure? | [code] Walk each `p` of running prose to its nearest `section`, `article` or `aside`: that ancestor has a heading or an `aria-labelledby`, its siblings are prose rather than a grid, table, form or chart, and the measure is on the prose block | MEDIUM (W12 per catalogue §18) |
| 6.8 | Fewer than three text-only sections in a row, and something other than text in the first viewport? | [code] Count each `section`'s non-text children and flag a run of three with none; fix it with a device that carries meaning or by cutting prose. [browser] The first viewport carries the focal visual, except on an article template or a single-message page (substance S5) | MEDIUM (L14 per catalogue §18) |
| 6.9 | Copy tests set ceilings, not floors? | [code] A minimum word, heading or paragraph count turns every cut red (`references/design/12-copy-placement-and-volume.md` § 3) | MEDIUM |

## 7. Accessibility Audit (5 critical baseline)

The must-pass items for taste sign-off; the full floor is `references/accessibility/01-wcag-2-2.md` § 4.

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 7.1 | Tab through entire page reaches every interactive element in logical order? | [browser] Keyboard-only walkthrough. No traps, no skipped elements, no stranded focus | CRITICAL (a11y) |
| 7.2 | Every interactive non-text element has accessible name? | [code] Inspect icon buttons, links. Should have `aria-label` or visually-hidden text | CRITICAL (a11y) |
| 7.3 | Modal traps focus and returns it on close? | [browser] Open modal, tab through, close. Focus should return to the trigger element | CRITICAL (a11y) |
| 7.4 | Dynamic content announced via `aria-live` (toasts, errors, status)? | [browser] Trigger a toast. Screen reader should announce it | HIGH (a11y) |
| 7.5 | Color is not the only signal of meaning? | [code] Walk error/success/warning states. They should differ in icon, copy, or texture too | HIGH (a11y, C14/U9 per catalogue §18) |

## 8. Performance Audit (5 must-pass)

The items a reader sees; the rest is in `references/performance/01-core-web-vitals.md`.

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 8.1 | LCP image has explicit `width`/`height` and `fetchpriority="high"`? | [code] Inspect hero / above-fold image. Lighthouse will flag missing dimensions | HIGH (perf) |
| 8.2 | No layout shift (CLS) on font-load, image-load, lazy components? | [browser] Lighthouse run. CLS should be <0.1. Use `font-display: swap` with `size-adjust` matching | HIGH (perf) |
| 8.3 | Images are WebP/AVIF, not PNG/JPG, where applicable? | [browser] Network tab. PNG/JPG fallback only for transparency/photos | MEDIUM (perf) |
| 8.4 | `<Image>` (Next.js) or `loading="lazy"` on below-fold images? | [code] Inspect img tags below fold. Should lazy-load | MEDIUM (perf) |
| 8.5 | Critical fonts preloaded with `<link rel="preload" as="font" crossorigin>`? | [code] Inspect `<head>`. Custom fonts should be preloaded to avoid FOUT | LOW |

## 8b. Flow Audit (9)

Sections 1 to 8 audit screens. This one audits whether a person can finish what they came to do:
walk the primary task end to end, then break it on purpose. Method:
`references/usability/01-task-flows-and-journeys.md`,
`references/usability/02-forms-and-error-recovery.md`,
`references/usability/03-navigation-and-information-architecture.md`.

| # | Question | Verify | Severity if failed |
|---|----------|--------|--------------------|
| 8b.1 | Can the primary task be completed end to end with no external instructions? | [browser] Do it, as a first-time user, without reading docs and without asking the designer. Note every point where you had to guess | CRITICAL |
| 8b.2 | Does every step preserve typed input across validation failure and back-navigation? | [browser] Fill a form, force a server error, press back, return. Anything the user typed and did not choose to discard must still be there | CRITICAL |
| 8b.3 | Does every state have an exit? | [browser] From every modal, error, empty state, permission wall, and success screen: is there a visible way forward and a way back? A screen whose only exit is the browser back button is a dead end | CRITICAL |
| 8b.4 | Is every destructive action either proportionally confirmed or undoable? | [browser] Delete, archive, cancel, sign out, overwrite. Cheap and reversible actions get undo, not a dialog; expensive and irreversible ones get a confirmation that names what is lost. A dialog on every action trains people to dismiss it | CRITICAL |
| 8b.5 | Is the user's current location always visible? | [browser] On every screen, can you tell where you are in the product and in the flow (step 2 of 4, which project, which account)? Deep-link into the middle of the flow and check again | HIGH |
| 8b.6 | Does a first-run user know their next action from the empty state? | [browser] Trigger every empty state with a fresh account. Each one names the next action and offers the control that performs it | HIGH |
| 8b.7 | Is every async action acknowledged inside 100ms, with the right indicator for its latency tier? | [browser] Throttle and time each action. `<100ms`: the result is the feedback. `100ms to 1s`: pressed state, disabled control or optimistic update. `1 to 10s`: progress or copy naming what is loading. `>10s`: progress, an estimate, cancel, and a way to leave without losing the work | HIGH |
| 8b.8 | Do optimistic updates roll back visibly and safely? | [browser] Force a failure behind an optimistic update. The UI must revert the exact item, say what failed, and offer retry without the user re-entering anything | HIGH |
| 8b.9 | Are errors recoverable in place? | [browser] Every error offers the next action on the same surface (retry, fix the field, choose another option). Sending the user back to the start to redo work is a failure, not a recovery path | HIGH |

## 9. The Smell Tests (Final Pass)

Whole-page questions for when the parts are right and the page still reads as generated.

| # | Smell test | Failure means |
|---|------------|---------------|
| 9.1 | Could a Vercel template have shipped this? | It converged to the template. Return to the POV |
| 9.2 | Does it look like every other AI-generated SaaS landing? | Audit the strongest ten (catalogue file 01 § 17) and replace each one that was not a documented choice |
| 9.3 | Is there one component someone would screenshot and share? | Nothing carries the page. One component has to be exceptional so the rest can be quiet; a utility screen may say that nothing earns it |
| 9.4 | With the logo removed, would users know which product this is? | The POV is too weak (file 01 worksheet) |
| 9.5 | Can one paragraph describe its point of view? | Nobody can build the next screen coherently. Define the POV first |
| 9.6 | Would a designer at the reference product approve it as it is? | Name the component that misses the bar and rebuild it |
| 9.7 | Is any strongest-ten tell visible that we did not choose to keep? | Fix it or document the exception |
| 9.8 | Are the empty, error and loading states designed too? | Only the happy path exists |
| 9.9 | The mirror pass: is there one accessory to remove without losing meaning, and one device to add or strengthen? | Name both and do both. A pass that only removes is the reflex 9.10 catches. The removal half: take the device away, and if nobody would notice, it was the accessory |
| 9.10 | Subtraction-only: can the system be described as a list of things it does not do (one hairline, no frames, no badges, no elevation, colour only for status)? | FAIL: that list is the flat default. Name what the design adds and what each removed device was replaced with; a removal with no replacement is an open question for the owner |
| 9.11 | The stranger's word, on a render only: what is the first word someone with no context says, or you after a minute away? | The failing words and the numeric proxy are in `references/aesthetic/06-substance-floor.md` § 3 |
| 9.12 | Is there a paragraph above the product? | The page leads with prose. Keep one lede within budget and move the rest below, behind a `details` that names its content, or onto its own route (`references/design/12-copy-placement-and-volume.md` § 2) |
| 9.13 | The squint and skeleton pair: blurred, do the primary element, the secondary element and the major groups read in that order? With the copy stripped from one section, does the design still say what the section is? | Hierarchy is carried by words (substance S7). Fix the structure, not the copy |
| 9.14 | The neighbour swap: put the nearest competitor's name in every headline, the lede and the signature moment. Does anything become false? | If nothing does, the copy (W2, W5) or the moment is generic |

## Cross-References

| Need | File |
|------|------|
| The catalog of AI tells (referenced by every audit item) | `references/catalogue/01-ai-tells.md` |
| The APCA and WCAG contrast tables item 1.4 mirrors (source of truth) | `references/design/01-color-oklch.md` §6 |
| Fluid type and intrinsic sizing technique behind 3b.4 and 3b.5 | `references/responsive/01-fluid-and-intrinsic-sizing.md` |
| The container-query decision rule behind 3b.6 | `references/responsive/02-breakpoints-vs-container-queries.md` |
| Zoom, reflow, orientation and adaptive postures behind 3b.2, 3b.9 and 3b.11 | `references/responsive/03-zoom-orientation-and-adaptive.md` |
| Task flows, recovery and wayfinding behind section 8b | `references/usability/01-task-flows-and-journeys.md`, `02-forms-and-error-recovery.md`, `03-navigation-and-information-architecture.md` |
| How to set the POV that the audit is checking against | `references/aesthetic/01-point-of-view.md` |
| Distinctive systems to compare against (smell test 9.6) | `references/aesthetic/02-distinctive-systems.md` |
| Code-level review checklist + component-fingerprint catalog | `references/catalogue/01-ai-tells.md` (component fingerprints) and `references/catalogue/02-empirical-evidence.md` (cited-vs-cleared data) |
