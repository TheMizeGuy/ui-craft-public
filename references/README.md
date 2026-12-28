# Reference library

What the agents know, in 12 domains. Nothing an agent is told to read lies outside the plugin, so a fresh install knows as much as the author's. An agent opens the files its part of the change needs, and its own file under [`agents/`](../agents) says which.

## catalogue/ (2 files): the canonical AI-tell corpus

| File | Covers |
|---|---|
| [`01-ai-tells.md`](catalogue/01-ai-tells.md) | The one catalogue every lookup goes to: coded patterns for color, typography, layout, components, copy, motion, images, small details and the three platforms, each with its severity and its remedy; then the component fingerprints, the ten strongest, missing states, dark mode, design-system drift and demo-ware |
| [`02-empirical-evidence.md`](catalogue/02-empirical-evidence.md) | Which of these patterns people really name: the rankings of a study of 3.2 million posts, a check of July 2026 whether they still held, and the contract that keeps this file in step with anti-slop |

## review/ (7 files): rubric, evidence, verdicts

| File | Covers |
|---|---|
| [`01-universal-rubric.md`](review/01-universal-rubric.md) | 14 review dimensions (incl. conditional data-visualization), platform overlays, severity scale, confidence classes, finding format |
| [`02-evidence-pipeline.md`](review/02-evidence-pipeline.md) | Run setup shared by the review skills (scope arguments, prior ledger, evidence level), capture validity, the canonical geometry evidence rule |
| [`03-viewport-matrix.md`](review/03-viewport-matrix.md) | Web/iOS/Android viewport families, failure classes, deduplication rules |
| [`04-verdicts-and-verification.md`](review/04-verdicts-and-verification.md) | Who reviews a change, which findings count, the verdict vocabularies and their derivation, the verifier's rules, the finish pass |
| [`05-density-and-economy.md`](review/05-density-and-economy.md) | The waste dimension: viewport utilisation, width distribution, page length, copy length in front of controls, action-to-target distance, with measurement recipes. Paired with `scripts/measure_density.js`, a browser-side measurement that returns percentages and pixel counts, because "this feels empty" gets dismissed as taste and a number does not |
| [`06-measurement-traps.md`](review/06-measurement-traps.md) | Evidence that looks collected and is wrong: the traps that produce confident, plausible, false measurements, and the verification each one needs before a finding leans on it |
| [`07-surgical-visual-upgrade.md`](review/07-surgical-visual-upgrade.md) | The non-destructive application method: Sacred-vs-Slop classification, audit before prescription, tokens-first surgery in layers, the override-stylesheet strategy with a one-import rollback, framework variants, functionality-before-visuals post-op checks, defect-to-cure table |

## platform/ (3 files): cross-platform overlays

| File | Covers |
|---|---|
| [`01-web-overlay.md`](platform/01-web-overlay.md) | CSS architecture, modern layout, typography, OKLCH color, CWV thresholds, frameworks |
| [`02-apple-overlay.md`](platform/02-apple-overlay.md) | Clarity/Deference/Depth, Liquid Glass, SF Symbols, Dynamic Type, haptics, adaptive iPad |
| [`03-android-overlay.md`](platform/03-android-overlay.md) | Window size classes, adaptive layout, Compose accessibility, Material 3 |

## accessibility/ (4 files)

| File | Covers |
|---|---|
| [`01-wcag-2-2.md`](accessibility/01-wcag-2-2.md) | 9 new 2.2 criteria, AA conformance checklist, APCA vs WCAG contrast, ARIA patterns, plus the Apple-HIG/Material/WCAG touch-target comparison table |
| [`02-keyboard-focus.md`](accessibility/02-keyboard-focus.md) | Focus-visible, focus traps, skip links, roving tabindex |
| [`03-motion-reduce.md`](accessibility/03-motion-reduce.md) | prefers-reduced-motion detection and substitution patterns |
| [`04-screen-reader.md`](accessibility/04-screen-reader.md) | Semantic HTML, heading hierarchy, landmarks, ARIA states, live regions |

## usability/ (5 files): whether a person can actually get through it

| File | Covers |
|---|---|
| [`01-task-flows-and-journeys.md`](usability/01-task-flows-and-journeys.md) | The dimension that lives between screens: naming the task, flow maps, step and effort budgets, state that carries forward, dead ends, progressive disclosure, cognitive load with counts rather than vibes, wizards, search and filter, the break tests, severity anchors |
| [`02-forms-and-error-recovery.md`](usability/02-forms-and-error-recovery.md) | Validation timing, error message content, inline errors vs summaries and where focus goes, required/optional marking, input types and autofill, data-loss prevention, destructive actions (confirm, undo, or both), partial failure, submission state |
| [`03-navigation-and-information-architecture.md`](usability/03-navigation-and-information-architecture.md) | Navigation models and when each fails, depth vs breadth, wayfinding, breadcrumbs, back behaviour, deep links and refresh survival, grouping and labelling, overflow on small viewports |
| [`04-states-feedback-and-affordances.md`](usability/04-states-feedback-and-affordances.md) | The complete state set and why a missing empty or error state is HIGH rather than MEDIUM, skeleton vs spinner vs progress vs nothing, feedback latency budgets, signifiers, disabled-state anti-patterns, optimistic UI and rollback, procedures for forcing every state |
| [`05-app-shells-and-content-layout.md`](usability/05-app-shells-and-content-layout.md) | The shell contract (what a top bar and a left rail each own, and the two-primary-menus defect), choosing and sizing the shell with the published bands and the named disagreements, collapse and the icon-rail penalty, in-page navigation, entity-page anatomy, canonical panes, list vs table vs card, first-viewport contents by page type, reading measures, text-to-control placement (no prose between controls), promo and embed slotting, detection snippets, severity anchors |

## responsive/ (3 files): fluid sizing and adaptive context

| File | Covers |
|---|---|
| [`01-fluid-and-intrinsic-sizing.md`](responsive/01-fluid-and-intrinsic-sizing.md) | `clamp()` with the actual math, `min()`/`max()` as one-line media queries, intrinsic sizing, grid that reflows with no media query at all, `aspect-ratio`, why `100vh` is wrong on mobile, responsive images as a sizing decision, anti-pattern table |
| [`02-breakpoints-vs-container-queries.md`](responsive/02-breakpoints-vs-container-queries.md) | The decision rule between the two, container query syntax and containment gotchas, container units, when a media query is still right, migrating a viewport-styled component, severity guide, style and scroll-state queries |
| [`03-zoom-orientation-and-adaptive.md`](responsive/03-zoom-orientation-and-adaptive.md) | WCAG 1.4.4 resize-to-200% and 1.4.10 Reflow with their real numbers, page vs text-only zoom, orientation as an aspect ratio, multi-window/foldable/split-screen width, density and pixel ratio, the two-part safe-area rule |

## design/ (12 files)

| File | Covers |
|---|---|
| [`01-color-oklch.md`](design/01-color-oklch.md) | OKLCH syntax, 3-tier token system, semantic hue meanings, dark-mode surface craft, APCA contrast, Display P3 fallbacks |
| [`02-typography.md`](design/02-typography.md) | Variable fonts, banned defaults, type scales, size-count caps, display tightening, fluid clamp() |
| [`03-spacing-rhythm.md`](design/03-spacing-rhythm.md) | Modular scale, proximity grouping, grids-as-guidelines, logical properties, container queries, subgrid |
| [`04-motion.md`](design/04-motion.md) | Spring physics including the physics-derived `linear()` spring palette (snappy/smooth/bouncy) and the three-curve maximum, View Transitions, stagger lanes, reduced motion, the compositor-safe property list, and the anti-pattern severity table |
| [`05-tailwind-v4.md`](design/05-tailwind-v4.md) | @theme directive, OKLCH tokens, container queries, migration from v3 |
| [`06-shadcn-customization.md`](design/06-shadcn-customization.md) | Default tells to override, token replacement, recomposition |
| [`07-depth-and-overlays.md`](design/07-depth-and-overlays.md) | Shadow tuning, elevation logic, text-over-image scrims + progressive blur, icon sizing, ghost buttons, padding ratios |
| [`08-ux-writing.md`](design/08-ux-writing.md) | Voice rules, error/empty-state direction, copy-carries-POV, content formatting, the copy review checklist |
| [`09-token-drift-and-retints.md`](design/09-token-drift-and-retints.md) | Why a palette change ships half-applied: literals that shadow tokens, the drift audit, and keeping a retint coherent end to end |
| [`10-hero-and-section-architectures.md`](design/10-hero-and-section-architectures.md) | Six named hero architectures, hero typography/palette/atmosphere specs, the objection sequence, per-type section architectures, and the visual-rhythm rules that prevent the wall-of-same page |
| [`11-image-to-code-replication.md`](design/11-image-to-code-replication.md) | Seven-layer extraction for screenshot-to-code work: proportional grid measurement, font identification by letterform, color sampling from compressed sources, radius language, atmosphere fidelity, responsive inference, the artistic-asset rule, the replication diff |
| [`12-copy-placement-and-volume.md`](design/12-copy-placement-and-volume.md) | Where words go and how many: every paragraph has a headed home at a measure, the product comes first (one lede above it), per-surface budgets for every surface type, text-only runs, slot independence, the copy map, and the three placement tells |

## aesthetic/ (6 files)

| File | Covers |
|---|---|
| [`01-point-of-view.md`](aesthetic/01-point-of-view.md) | POV discovery worksheet with its substance and copy-map fields, the visual-reference rule, the six-look AI-default calibration (including the flat-terminal second face), 4 worked-example templates with complete token sets (never a routing target) |
| [`02-distinctive-systems.md`](aesthetic/02-distinctive-systems.md) | 12 case studies (Linear, Vercel, Stripe, Apple, Things, Arc, Figma, Notion, Raycast, Bear, Cron, Stripe Press) |
| [`03-taste-checklist.md`](aesthetic/03-taste-checklist.md) | The pre-ship taste gate: per-section audit questions (including a responsive and adaptive audit and a flow audit), each row tagged code-checkable or browser-only so a code-only pass can report NOT ASSESSED, plus smell tests |
| [`04-style-taxonomy.md`](aesthetic/04-style-taxonomy.md) | Seed vocabulary: 10 style families, domain conventions, the eight landing structures, font-pairing seeds, icon discipline, motion intensity ladder, AI-surface patterns |
| [`05-brand-direction-and-reference-generation.md`](aesthetic/05-brand-direction-and-reference-generation.md) | The two pre-design lanes: implementation-ready reference-image generation (one image per section, composition-anchor variety, negative prompting) and brand-mark direction (symbol from meaning, the reduction ladder, the tests a mark has to pass, the generated-logo defaults, frozen geometry) |
| [`06-substance-floor.md`](aesthetic/06-substance-floor.md) | The floor under every ban: seven measured checks (accent presence and chroma floor, surface ladder with boundary ratios, edges on data panels, a focal visual per screen, imagery and icons, hierarchy in three channels), the severity rule that keeps measured flatness out of TASTE, the stranger's word test, the ornament-versus-substance earning test, the dark-mode rim rule, and the pairing table that names a replacement for every removable tell |

## dataviz/ (4 files + validator script)

| File | Covers |
|---|---|
| [`01-choosing-a-form.md`](dataviz/01-choosing-a-form.md) | Is-it-even-a-chart, job-to-type mapping, series-count ladder, the extended form kit, library selection |
| [`02-color-jobs-and-validation.md`](dataviz/02-color-jobs-and-validation.md) | The five color jobs, the six checks, the validator workflow, snap-to-passing for any design system, the reference palette instance |
| [`03-marks-interaction-figures.md`](dataviz/03-marks-interaction-figures.md) | Mark specs, surface gap/ring spacers, labels/legend, stat tile/meter/hero figures, texture, tooltips, filters |
| [`04-anti-patterns.md`](dataviz/04-anti-patterns.md) | The chart failure catalog: dual axes, recolor-on-filter, rainbow ramps, tooltip-gated values, and the rest |
| [`scripts/validate_palette.js`](../scripts/validate_palette.js) (repo root) | Runnable validator for the four computable palette checks plus the normal-vision floor (checks 1 and 6 are structural and reported as not evaluated): lightness band, chroma floor, CVD separation (Machado 2009), normal-vision floor, surface contrast; node CLI or in-page module |

## performance/ (7 files)

| File | Covers |
|---|---|
| [`01-core-web-vitals.md`](performance/01-core-web-vitals.md) | LCP/INP/CLS thresholds, budgets, optimization playbooks, folded-in perf-degrading-design-choices table |
| [`02-react-19-perf.md`](performance/02-react-19-perf.md) | React Compiler, RSC vs client, Suspense, useDeferredValue, useOptimistic |
| [`03-css-perf.md`](performance/03-css-perf.md) | content-visibility, CSS containment, GPU compositing, scroll-driven animations |
| [`04-bundle-loading.md`](performance/04-bundle-loading.md) | JS/CSS/font budgets, code splitting, image optimization, bfcache |
| [`05-measurement.md`](performance/05-measurement.md) | web-vitals JS, CrUX, Lighthouse CI, INP attribution |
| [`06-perceived-performance.md`](performance/06-perceived-performance.md) | How the wait is staged for a person: response-time budget ladder, spinner vs skeleton vs optimistic vs nothing, the sub-100ms flash problem, reveal order for streamed content, scroll and focus restoration, stale-while-revalidate presentation |
| [`07-runtime-engine-patterns.md`](performance/07-runtime-engine-patterns.md) | One layer below the framework: hidden classes and shape stability, monomorphic vs megamorphic inline caches, allocation pressure in render and scroll paths, closure retention and detached DOM, deoptimization triggers, the honest Web Worker boundary, mapping an engine cause to a measurable symptom |

## typescript/ (4 files)

| File | Covers |
|---|---|
| [`01-ts6-essentials.md`](typescript/01-ts6-essentials.md) | TS6/7 defaults, the TypeScript 7 typecheck gate, strictness ladder |
| [`02-component-typing.md`](typescript/02-component-typing.md) | Function components, compound, polymorphic, slot, ref forwarding, CVA variants |
| [`03-state-typing.md`](typescript/03-state-typing.md) | Discriminated unions for UI state, useReducer patterns, exhaustiveness |
| [`04-branded-primitives.md`](typescript/04-branded-primitives.md) | Nominal primitives, smart constructors, Zod brand parsing |

## architecture/ (3 files)

| File | Covers |
|---|---|
| [`01-component-patterns.md`](architecture/01-component-patterns.md) | Pattern selection matrix, compound, slot/asChild, polymorphic, headless hooks |
| [`02-state-architecture.md`](architecture/02-state-architecture.md) | The 4 kinds of UI state, TanStack Query, nuqs, Zustand, derived state |
| [`03-styling-architecture.md`](architecture/03-styling-architecture.md) | 3-tier token cascade, CVA, CSS Modules, cascade layers |
