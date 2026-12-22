# ui-craft

A UI engineering team for Claude Code. One plugin that designs, reviews, improves, and optimizes UI on any surface: TypeScript/React/Tailwind v4 in depth, with Apple and Android review overlays for cross-platform work. Ten specialist agents, four user-invoked skills, and a reference library that ships inside the plugin. The invoking session orchestrates and chooses the model per dispatch. Findings are advisory: nothing in your source tree is edited until you approve it, except that a review of the session's own change goes on to fix what that change introduced or worsened. The plugin's own state goes under `.claude/ui-craft/` in the reviewed repo, and each run says so (see **Review ledger** below).

Reviews are sized to the change. A wording fix gets one reviewer; a new or restructured surface, or an audit, gets the full team.

Apple/iOS-specific engineering is out of scope: `apple-ui-craft` and `ios-code-review` are the dedicated iOS plugins, and ui-craft's Apple overlay reviews iOS/SwiftUI surfaces from a cross-platform lens.

## Installation

### From GitHub (recommended)

Add this repository as a marketplace, then install the plugin from it. The repo
ships its own single-plugin `.claude-plugin/marketplace.json` with `source: "./"`,
so no separate marketplace index is required:

```
/plugin marketplace add TheMizeGuy/ui-craft-public
/plugin install ui-craft@ui-craft-public
```

### From a local clone

Clone the repo and point the marketplace at your clone's absolute path:

```
git clone https://github.com/TheMizeGuy/ui-craft-public.git
/plugin marketplace add <absolute-path-to-your-clone>
/plugin install ui-craft@ui-craft-public
```

Alternatively, enable it directly in the `enabledPlugins` object of
`~/.claude/settings.json`:

```json
{
  "enabledPlugins": {
    "ui-craft@ui-craft-public": true
  }
}
```

Restart Claude Code. A fresh session is required after any settings change.

### Direct plugin directory (testing, single session)

```bash
claude --plugin-dir <path-to-your-clone-of-ui-craft>
```

### Verify installation

```
/ui-craft:design-ui
/ui-craft:review-ui
/ui-craft:improve-ui
/ui-craft:optimize-ui
```

If these appear in the skill list with their trigger descriptions, the plugin is loaded.

## Quick start

See [USAGE.md](USAGE.md) for worked walkthroughs of each skill: typed input, what happens step by step, and a full sample output block.

### Which skill?

| What you want | Skill | Specialists | Verifier | CI gate artifact |
|---|---|---|---|---|
| New UI built from a brief | `design-ui` | `ui-craft-architect`, then reviewers on its rendered output | no separate agent; acceptance criteria and a pre-ship review | no |
| A quick, targeted check | `review-ui` | on a diff, only those whose dimension the change can move; on a whole surface, up to 5 by rank | no separate agent; the skill applies the verifier's rules inline | no, points at `improve-ui` |
| "Is this actually good?", or a verdict for the CI gate | `improve-ui` | one for words or a tiny visual change, up to all 7 for a new or restructured surface or an audit | yes, `ui-verifier` reads last | yes, when the repo has the gate |
| Performance only: LCP/INP/CLS, bundle, rendering | `optimize-ui` | 1 (`ui-perf-engineer`) | no | no |

Every report has a line for each dimension: a verdict, a one-line reason the change cannot affect it, or `not assessed`.

### Get the strongest first run

Two setup facts change what a review can tell you:

- **Something to look at.** With a browser tool on web, a running app on native, or full-size captures your CI already renders, the reviewers can see and measure the page. With source alone, a spatial claim nobody has measured (alignment, spacing, target size, overflow) carries `[unverified: geometry measurement needed]` and is capped at MEDIUM severity.
- **The TypeScript 7 typecheck gate.** The real gate runs TypeScript 7 by path, resolving the compiler by version (the first of `node_modules/ts7/bin/tsc`, `node_modules/@typescript/native/bin/tsc`, `node_modules/typescript/bin/tsc` whose `--version` prints `Version 7.`), so both the fleet's `"ts7": "npm:typescript@~7.0.2"` alias and Microsoft's documented `@typescript/native` plus `@typescript/typescript6` (`tsc6`) layout pass (see `references/typescript/01-ts6-essentials.md`). Where no compiler prints `Version 7.` the skills fall back to the TypeScript 6 compiler for the review and report the missing TS7 gate; where none exists they report the gate as skipped rather than pretending it passed.

### Design a new UI: `/ui-craft:design-ui`

```
/ui-craft:design-ui a settings page for a developer tool: dark theme, dense, keyboard-first
```

Dispatches `ui-craft-architect`, which grounds the design in the subject's own world, weighs a different structure for each screen, writes the task flow, commits to an aesthetic point of view, and produces a token system, production-grade TS + React + Tailwind v4 code (or the equivalent for the project's stack) and a self-contained preview. The skill then has a local browser, CI or a remote box render the preview at 390, 1440, 1920 and the widest width in the display range, looks at it, measures it, has it reviewed, and gates it against its acceptance criteria before you see it. Generated code is reviewed before it is presented, not after it ships.

### Review existing UI: `/ui-craft:review-ui`

```
/ui-craft:review-ui src/components/
```

Detects scope and platform and states what a user could notice about the change. On a diff it sends only the specialists whose dimension the change can move; on a whole surface it takes up to five by rank: visual and usability, accessibility, responsive, anti-slop, then motion, performance and TypeScript where they apply. It returns merged, deduplicated, severity-tagged findings under a verdict table, checked against the verifier's rules, with defects that were there before the change in a short list of their own.

### Full improvement pass: `/ui-craft:improve-ui`

```
/ui-craft:improve-ui all
```

Runs the same review with a verifier behind it. The session works through the `ui-team-lead` process: it sizes the pass to what the change can affect, from one reviewer up to all seven, gathers the evidence once, and has `ui-verifier` read last. You get a per-dimension verdict table, the findings the change introduced or worsened, what was already there, and a priority-ordered fix plan. After fixes, blockers are re-scored by a fresh verifier and the smaller findings are closed in one batch. It is the only skill that can write a gate-valid CI artifact.

### Optimize performance: `/ui-craft:optimize-ui`

```
/ui-craft:optimize-ui src/app/page.tsx
```

Dispatches `ui-perf-engineer` for a Core Web Vitals + bundle + rendering + hydration audit (web primary path, with SwiftUI/Compose rendering notes for cross-platform runtime concerns). Every finding carries quantified impact ("+800ms LCP", "+120KB JS"). It measures before it claims: the TypeScript 7 gate (the compiler resolved by version, never bare `tsc`), the project build, and Lighthouse when the project has it configured.

The three review skills (`review-ui`, `improve-ui`, `optimize-ui`) accept the same scope argument: empty/`diff` (uncommitted + staged changes), `staged`, `pr` (diff vs main), a specific `<file>` or `<directory>`, or `all`. `review-ui` and `improve-ui` also accept a screenshot; `optimize-ui` needs source. `design-ui` takes a design brief instead: describe what to build, not where to look.

## Agents reference

Neither the agent frontmatter nor the skills' dispatches pin a model or effort. No agent carries `Edit`, and none edits the reviewed project: the invoking session applies generated code after explicit approval, and findings after you pick them or, when the review is of the session's own change, applies what that change introduced or worsened. `ui-team-lead` is the process of an `improve-ui` pass, and carries `Write` for its run directory and `Agent` to dispatch reviewers.

| Agent | Purpose |
|---|---|
| `ui-craft-architect` | Greenfield design: grounds in the subject, commits to a POV, builds the token system against the substance floor, maps every paragraph, produces production-grade code and a static preview |
| `ui-visual-reviewer` | Reads the screen as a first-time visitor, then as a senior designer: clarity, surplus, visual quality, POV, states, substance, density, and usability (task flow, navigation, error recovery, cognitive load) |
| `ui-anti-slop-auditor` | Walks the internal canonical AI-tell catalogue (both catalogue files) for shipped-default detection, including the flat-terminal subtraction-only system and the text-placement tells; every finding names its remediation and the report lists what the surface needs added |
| `ui-accessibility-reviewer` | Semantics, keyboard, focus, contrast, touch targets, WCAG 2.2 + APCA |
| `ui-motion-reviewer` | Animation timing and purpose, interruptibility, reduced motion, compositor-safe properties |
| `ui-responsive-reviewer` | Fluid and intrinsic sizing, breakpoints vs container queries, viewports, overflow and clipping, zoom and reflow, orientation, safe areas |
| `ui-perf-engineer` | Core Web Vitals, bundle size, rendering, hydration (web primary, with cross-platform rendering notes) |
| `ui-typescript-engineer` | TS6/7 strictness verified via the TS7 type gate, component/state typing, branded primitives |
| `ui-verifier` | Reads last: evidence, cause, false positives, duplicates, severity, blocker flags and verdict tokens. Files a defect nobody else did, tests each recommended change as if applying it, and scores applied fixes in a fresh context |
| `ui-team-lead` | The `improve-ui` process: size the pass, gather the evidence once, brief the reviewers, run the verifier, write the report. The session runs it, or dispatches it as this agent |

## Knowledge base

The reference library spans 12 domains, all of it inside the plugin. Every path an agent is told to read resolves under `${CLAUDE_PLUGIN_ROOT}`; no agent reads a machine-local note, a sibling plugin's cache, or any path outside this repo, so a fresh install on a new machine has the same depth as the author's. GoodMem, the `ctx7` CLI and Playwright are optional accelerants covered under **Requirements**, not sources the reference library leans on.

### catalogue/ (2 files): the canonical AI-tell corpus

| File | Covers |
|---|---|
| `01-ai-tells.md` | The single merged AI-tell catalogue: typescript-ui's 88 base tells across 8 categories plus 20 deep cuts and the Strongest-10, ui-review's 10 user-flagged visual tells plus 15 web/10 Apple/10 Android platform-specific tells, and anti-slop's component fingerprints, Strongest-10 fingerprints, logo-swap test, and demo-ware/happy-path patterns, deduped by tell identity, every entry keeping its severity and remediation |
| `02-empirical-evidence.md` | anti-slop's corpus-backed evidence: the 3.2M-post study's cited-vs-cleared clearance rates (bento-grid at 0.1% clearance, mesh-gradient artifact data), plus the drift spot-check and refresh contract tying this file to anti-slop's quarterly rankings refresh |

### review/ (7 files): rubric, evidence, verdicts

| File | Covers |
|---|---|
| `01-universal-rubric.md` | 14 review dimensions (incl. conditional data-visualization), platform overlays, severity scale, confidence classes, finding format |
| `02-evidence-pipeline.md` | Run setup shared by the review skills (scope arguments, prior ledger, evidence level), capture validity, the canonical geometry evidence rule |
| `03-viewport-matrix.md` | Web/iOS/Android viewport families, failure classes, deduplication rules |
| `04-verdicts-and-verification.md` | Who reviews a change, which findings count, the verdict vocabularies and their derivation, the verifier's rules, the finish pass |
| `05-density-and-economy.md` | The waste dimension: viewport utilisation, width distribution, page length, copy length in front of controls, action-to-target distance, with measurement recipes. Paired with `scripts/measure_density.js`, a browser-side measurement that returns percentages and pixel counts, because "this feels empty" gets dismissed as taste and a number does not |
| `06-measurement-traps.md` | Evidence that looks collected and is wrong: the traps that produce confident, plausible, false measurements, and the verification each one needs before a finding leans on it |
| `07-surgical-visual-upgrade.md` | The non-destructive application method: Sacred-vs-Slop classification, audit before prescription, tokens-first surgery in layers, the override-stylesheet strategy with a one-import rollback, framework variants, functionality-before-visuals post-op checks, defect-to-cure table |

### platform/ (3 files): cross-platform overlays

| File | Covers |
|---|---|
| `01-web-overlay.md` | CSS architecture, modern layout, typography, OKLCH color, CWV thresholds, frameworks |
| `02-apple-overlay.md` | Clarity/Deference/Depth, Liquid Glass, SF Symbols, Dynamic Type, haptics, adaptive iPad |
| `03-android-overlay.md` | Window size classes, adaptive layout, Compose accessibility, Material 3 |

### accessibility/ (4 files)

| File | Covers |
|---|---|
| `01-wcag-2-2.md` | 9 new 2.2 criteria, AA conformance checklist, APCA vs WCAG contrast, ARIA patterns, plus the Apple-HIG/Material/WCAG touch-target comparison table |
| `02-keyboard-focus.md` | Focus-visible, focus traps, skip links, roving tabindex |
| `03-motion-reduce.md` | prefers-reduced-motion detection and substitution patterns |
| `04-screen-reader.md` | Semantic HTML, heading hierarchy, landmarks, ARIA states, live regions |

### usability/ (5 files): whether a person can actually get through it

| File | Covers |
|---|---|
| `01-task-flows-and-journeys.md` | The dimension that lives between screens: naming the task, flow maps, step and effort budgets, state that carries forward, dead ends, progressive disclosure, cognitive load with counts rather than vibes, wizards, search and filter, the break tests, severity anchors |
| `02-forms-and-error-recovery.md` | Validation timing, error message content, inline errors vs summaries and where focus goes, required/optional marking, input types and autofill, data-loss prevention, destructive actions (confirm, undo, or both), partial failure, submission state |
| `03-navigation-and-information-architecture.md` | Navigation models and when each fails, depth vs breadth, wayfinding, breadcrumbs, back behaviour, deep links and refresh survival, grouping and labelling, overflow on small viewports |
| `04-states-feedback-and-affordances.md` | The complete state set and why a missing empty or error state is HIGH rather than MEDIUM, skeleton vs spinner vs progress vs nothing, feedback latency budgets, signifiers, disabled-state anti-patterns, optimistic UI and rollback, procedures for forcing every state |
| `05-app-shells-and-content-layout.md` | The shell contract (what a top bar and a left rail each own, and the two-primary-menus defect), choosing and sizing the shell with the published bands and the named disagreements, collapse and the icon-rail penalty, in-page navigation, entity-page anatomy, canonical panes, list vs table vs card, first-viewport contents by page type, reading measures, text-to-control placement (no prose between controls), promo and embed slotting, detection snippets, severity anchors |

### responsive/ (3 files): fluid sizing and adaptive context

| File | Covers |
|---|---|
| `01-fluid-and-intrinsic-sizing.md` | `clamp()` with the actual math, `min()`/`max()` as one-line media queries, intrinsic sizing, grid that reflows with no media query at all, `aspect-ratio`, why `100vh` is wrong on mobile, responsive images as a sizing decision, anti-pattern table |
| `02-breakpoints-vs-container-queries.md` | The decision rule between the two, container query syntax and containment gotchas, container units, when a media query is still right, migrating a viewport-styled component, severity guide, style and scroll-state queries |
| `03-zoom-orientation-and-adaptive.md` | WCAG 1.4.4 resize-to-200% and 1.4.10 Reflow with their real numbers, page vs text-only zoom, orientation as an aspect ratio, multi-window/foldable/split-screen width, density and pixel ratio, the two-part safe-area rule |

### design/ (12 files)

| File | Covers |
|---|---|
| `01-color-oklch.md` | OKLCH syntax, 3-tier token system, semantic hue meanings, dark-mode surface craft, APCA contrast, Display P3 fallbacks |
| `02-typography.md` | Variable fonts, banned defaults, type scales, size-count caps, display tightening, fluid clamp() |
| `03-spacing-rhythm.md` | Modular scale, proximity grouping, grids-as-guidelines, logical properties, container queries, subgrid |
| `04-motion.md` | Spring physics including the physics-derived `linear()` spring palette (snappy/smooth/bouncy) and the three-curve maximum, View Transitions, stagger lanes, reduced motion, the compositor-safe property list, and the anti-pattern severity table |
| `05-tailwind-v4.md` | @theme directive, OKLCH tokens, container queries, migration from v3 |
| `06-shadcn-customization.md` | Default tells to override, token replacement, recomposition |
| `07-depth-and-overlays.md` | Shadow tuning, elevation logic, text-over-image scrims + progressive blur, icon sizing, ghost buttons, padding ratios |
| `08-ux-writing.md` | Voice rules, error/empty-state direction, copy-carries-POV, content formatting, the copy review checklist |
| `09-token-drift-and-retints.md` | Why a palette change ships half-applied: literals that shadow tokens, the drift audit, and keeping a retint coherent end to end |
| `10-hero-and-section-architectures.md` | Six named hero architectures, hero typography/palette/atmosphere specs, the objection sequence, per-type section architectures, and the visual-rhythm rules that prevent the wall-of-same page |
| `11-image-to-code-replication.md` | Seven-layer extraction for screenshot-to-code work: proportional grid measurement, font identification by letterform, color sampling from compressed sources, radius language, atmosphere fidelity, responsive inference, the artistic-asset rule, the replication diff |
| `12-copy-placement-and-volume.md` | Where words go and how many: every paragraph has a headed home at a measure, the product comes first (one lede above it), per-surface budgets for every surface type, text-only runs, slot independence, the copy map, and the three placement tells |

### aesthetic/ (6 files)

| File | Covers |
|---|---|
| `01-point-of-view.md` | POV discovery worksheet with its substance and copy-map fields, the visual-reference rule, the six-look AI-default calibration (including the flat-terminal second face), 4 worked-example templates with complete token sets (never a routing target) |
| `02-distinctive-systems.md` | 12 case studies (Linear, Vercel, Stripe, Apple, Things, Arc, Figma, Notion, Raycast, Bear, Cron, Stripe Press) |
| `03-taste-checklist.md` | The pre-ship taste gate: per-section audit questions (including a responsive and adaptive audit and a flow audit), each row tagged code-checkable or browser-only so a code-only pass can report NOT ASSESSED, plus smell tests |
| `04-style-taxonomy.md` | Seed vocabulary: 10 style families, domain conventions, the eight landing structures, font-pairing seeds, icon discipline, motion intensity ladder, AI-surface patterns |
| `05-brand-direction-and-reference-generation.md` | The two pre-design lanes: implementation-ready reference-image generation (one image per section, composition-anchor variety, negative prompting) and brand-mark direction (symbol from meaning, the reduction ladder, the tests a mark has to pass, the generated-logo defaults, frozen geometry) |
| `06-substance-floor.md` | The floor under every ban: seven measured checks (accent presence and chroma floor, surface ladder with boundary ratios, edges on data panels, a focal visual per screen, imagery and icons, hierarchy in three channels), the severity rule that keeps measured flatness out of TASTE, the stranger's word test, the ornament-versus-substance earning test, the dark-mode rim rule, and the pairing table that names a replacement for every removable tell |

### dataviz/ (4 files + validator script)

| File | Covers |
|---|---|
| `01-choosing-a-form.md` | Is-it-even-a-chart, job-to-type mapping, series-count ladder, the extended form kit, library selection |
| `02-color-jobs-and-validation.md` | The five color jobs, the six checks, the validator workflow, snap-to-passing for any design system, the reference palette instance |
| `03-marks-interaction-figures.md` | Mark specs, surface gap/ring spacers, labels/legend, stat tile/meter/hero figures, texture, tooltips, filters |
| `04-anti-patterns.md` | The chart failure catalog: dual axes, recolor-on-filter, rainbow ramps, tooltip-gated values, and the rest |
| `scripts/validate_palette.js` (repo root) | Runnable validator for the four computable palette checks plus the normal-vision floor (checks 1 and 6 are structural and reported as not evaluated): lightness band, chroma floor, CVD separation (Machado 2009), normal-vision floor, surface contrast; node CLI or in-page module |

### performance/ (7 files)

| File | Covers |
|---|---|
| `01-core-web-vitals.md` | LCP/INP/CLS thresholds, budgets, optimization playbooks, folded-in perf-degrading-design-choices table |
| `02-react-19-perf.md` | React Compiler, RSC vs client, Suspense, useDeferredValue, useOptimistic |
| `03-css-perf.md` | content-visibility, CSS containment, GPU compositing, scroll-driven animations |
| `04-bundle-loading.md` | JS/CSS/font budgets, code splitting, image optimization, bfcache |
| `05-measurement.md` | web-vitals JS, CrUX, Lighthouse CI, INP attribution |
| `06-perceived-performance.md` | How the wait is staged for a person: response-time budget ladder, spinner vs skeleton vs optimistic vs nothing, the sub-100ms flash problem, reveal order for streamed content, scroll and focus restoration, stale-while-revalidate presentation |
| `07-runtime-engine-patterns.md` | One layer below the framework: hidden classes and shape stability, monomorphic vs megamorphic inline caches, allocation pressure in render and scroll paths, closure retention and detached DOM, deoptimization triggers, the honest Web Worker boundary, mapping an engine cause to a measurable symptom |

### typescript/ (4 files)

| File | Covers |
|---|---|
| `01-ts6-essentials.md` | TS6/7 defaults, the TypeScript 7 typecheck gate, strictness ladder |
| `02-component-typing.md` | Function components, compound, polymorphic, slot, ref forwarding, CVA variants |
| `03-state-typing.md` | Discriminated unions for UI state, useReducer patterns, exhaustiveness |
| `04-branded-primitives.md` | Nominal primitives, smart constructors, Zod brand parsing |

### architecture/ (3 files)

| File | Covers |
|---|---|
| `01-component-patterns.md` | Pattern selection matrix, compound, slot/asChild, polymorphic, headless hooks |
| `02-state-architecture.md` | The 4 kinds of UI state, TanStack Query, nuqs, Zustand, derived state |
| `03-styling-architecture.md` | 3-tier token cascade, CVA, CSS Modules, cascade layers |

## Toolkit

The corpus, the scripts and the CI gate validate the plugin's own output. The design hook runs in your sessions, and only in a project that opts in.

### Regression corpus

`tests/corpus/` holds labeled fixtures from anti-slop's MIT-licensed design corpus and authored ones, clean and near-miss controls among them (counts live in `labels.json`), each pairing an HTML, CSS, TS or TSX surface with its ground-truth findings. Scoring is a deliberate two-step loop, not an automatic run: dispatch `ui-anti-slop-auditor` over the comment-stripped copy of the fixtures that `tests/harness/blind-copy.mjs` writes, capture its findings as a canonical JSON array, then run `node tests/harness/score-review.mjs <findings.json>` to compare that array against the labels and compute recall; `tests/harness/merge-findings.mjs` merges it with the scanner for the pipeline number the release gates. The script is a pure comparator; it never opens a fixture or invokes an agent. A run fails below 0.8 recall, below 0.8 precision, or when a clean control exceeds its tolerance. The loop is meant to run on every change to the two catalogue files, the auditor or visual-reviewer bodies, the finding shape, or what a skill sends those agents and how it merges their findings (the canonical trigger list is `tests/harness/README.md` § When to run this); `tests/harness/README.md` § The two-step loop is the runbook. Zero-dependency (Node >=18, no npm packages).

### Measurement scripts

`scripts/` holds zero-dependency scripts, because a number cannot be dismissed as taste:

- `validate_palette.js` (Node CLI) checks chart palettes.
- `measure_density.js` (evaluated in the page) reports viewport utilisation, page economy, copy volume and placement, and the shell rows from the app-shells reference.
- `measure_substance.js` (evaluated in the page) reports the substance floor: accent presence and chroma, surface levels and boundary ratios, the focal visual, imagery per section and hierarchy channels. It lists the colours it could not read and the shadow and rim boundaries that need a pixel read-back.
- `audit_doctrine.mjs` (Node CLI) scans a reviewed repository's docs, lint rules and tests for anything that enforces flatness or text volume. Its hits are candidates for `review-ui` and `improve-ui` to read.
- `scan_tells.mjs` (Node CLI) is the deterministic pass over the catalogue's exact-signature tells and what declared CSS decides: contrast, type floors, side stripes, focus forms, zoom lock and the rest. It reads HTML, Vue, Svelte, Astro, JSX, TSX and other script files, CSS, SCSS and Less with their comments blanked, marks its heuristic candidates as such, lists unreadable paths under `skipped`, and names in `coverage` the rules that did not run. `anti-slop-allow` on a line or the line above waives every rule there; `anti-slop-allow: <rule or code> -- <reason>` waives only the ones it names. It runs at the orchestrator and merges after the reviewers have formed their own read (`references/review/04-verdicts-and-verification.md` § Scanner merge).
- `check_references.mjs` verifies that every citation and section reference in the plugin resolves.

### Design hook (opt-in)

`hooks/hooks.json` registers a two-tier design hook that stays off in every project until `.claude/ui-craft/hook.json` holds `{"enabled": true}`; a project without that file never starts a node process. After each Edit or Write of an `.html`, `.htm`, `.css`, `.jsx`, `.tsx`, `.vue` or `.svelte` file, the per-edit pass runs eleven mechanical scanner rules (U13 and V12 on files that hold markup, L13's viewport meta on HTML documents only, and U3 only where nothing replaces the focus ring) and tells the agent about the findings this session introduced or grew that it has not been shown yet; a finding already in the file before the session's first edit is counted, not listed. When the agent stops, the deep pass runs every rule over the files edited this session and marks each finding `new`, `grew` or `attribution unknown` against the file's content before its first edit this session, so a finding that predates the session is counted but not listed. It never blocks a tool call or a stop, honours `anti-slop-allow` lines, and keeps each message to about 1,000 characters per edit and 2,500 at Stop, six finding lines each. Its session state lives in the plugin data directory (a system temp folder when that is unset), never in your repo, and `UI_CRAFT_HOOK=off` in the environment silences it everywhere. [USAGE.md](USAGE.md) § Design hook has the configuration keys and example messages; the agent triages a hook finding by `references/review/07-surgical-visual-upgrade.md` § 8.

### CI gate

`ci/` ships the artifact schema, `ui-craft-gate.sh`, `selftest.sh`, and an adoption guide. The gate requires a committed JSON verdict before a UI-adjacent change may merge. Only `improve-ui` writes one, to a configurable directory (default `.claude/ui-craft-artifacts/`). It carries six verdicts, which are six answers and not six reviewers: a dimension the change cannot move is GREEN with its reason, and while one it can move is not assessed there is no artifact to write.

`ui-craft-gate.sh` exits non-zero unless the artifact is schema-valid and bound to the last commit that touched a UI-adjacent path, no verdict is RED, `blocker_findings` is empty, no CRITICAL or HIGH finding sits in `blocker_findings`, `high_findings` or `evidence.open_findings`, and `evidence.open_findings` is non-empty when any verdict is YELLOW. That is the default policy; `UI_CRAFT_GATE_POLICY=strict` requires every verdict GREEN. A YELLOW artifact with its findings recorded is a normal way to ship. `ci/README.md` has the full policy, and **Data contracts** in [ARCHITECTURE.md](ARCHITECTURE.md) the artifact shape.

### Review ledger

`.claude/ui-craft/last-review.json`, in the *reviewed* repo, keeps the prior run's findings and the dimensions it covered. `review-ui`, `improve-ui` and `optimize-ui` read and refresh it on every run without asking, and say so in one line; `design-ui` writes none. The next run against the same scope opens with a delta: **NEW**, **RESOLVED** (re-verified as fixed, not merely unreported), **STILL OPEN**, **REGRESSED**, **IMPROVED**, **SUBSTANCE REGRESSED** (a measured number for accent, surface levels or imagery fell, or words above the product rose), and carried forward (not re-checked this run, so a narrow review cannot erase a wider one).

If your repo runs a clean-tree check or a pre-commit hook, add `.claude/ui-craft/` to `.gitignore`. Do not blanket-ignore `.claude/`: gate artifacts under `.claude/ui-craft-artifacts/` are meant to be committed, since `ui-craft-gate.sh` reads them out of the tree it is gating.

## Requirements

- Claude Code with plugin support and a model capable of the design and review work. The session chooses the model per dispatch; nothing in the plugin pins a model or effort.
- The toolkit surfaces (`tests/harness/`, `ci/`, `scripts/`) need Node >= 18; the CI gate additionally needs `bash`, `python3` and `git`. No npm packages, ever. The four skills and ten agents need none of this.
- The opt-in design hook needs `node` on `PATH` and a POSIX shell; the four skills and ten agents do not depend on it.
- Optional: **GoodMem MCP** for cross-run learnings, written to the goodmem Learnings space when goodmem is configured. Without it, agents work entirely from the reference library.
- Optional: the **`ctx7` CLI**, run in Bash, for live library documentation (Tailwind v4, React 19, Motion, TanStack Query) when a finding depends on current API surface.
- Optional: **Playwright MCP** for web evidence capture (screenshots, DOM, accessibility scans, traces) backing the geometry evidence rule.

No agent fails without any of these, and none of them supply knowledge the reference library lacks. Without a browser or captures from elsewhere, unmeasured spatial findings are capped at MEDIUM and flagged `[unverified: geometry measurement needed]`.

## Provenance

ui-craft consolidates earlier plugins by the same author: the design architect, TypeScript engineer, performance depth and base tell catalogue of typescript-ui; the universal rubric, evidence pipeline, platform overlays, verifier and reviewers of ui-review; and the UI-only research of anti-slop. The chart method, the direction-setting guidance and the style, domain and pairing seeds were distilled from external UI skills. `CHANGELOG.md` itemizes what came from where.

## Third-party material

ui-craft 0.7.0 re-expresses methods, thresholds and doctrine from impeccable by Paul Bakaus (https://github.com/pbakaus/impeccable), licensed under the Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0), studied at commit 3671d50f0 (2026-10-26). No impeccable file is copied: each item is rewritten in this plugin's words or code, and the place it lands names its impeccable source.

| ui-craft surface | impeccable source |
|---|---|
| The opt-in design hook and its session attribution (`hooks/hooks.json` and the hook script it runs) | `plugin/hooks/hooks.json`, `crates/hook/src/hook.rs`, `crates/hook/src/stop_baseline.rs`, `skill/reference/hooks.md` |
| Judgment before detector output, `references/review/04-verdicts-and-verification.md` § Scanner merge | `skill/reference/critique.md` |
| The finish pass and its four dispositions, `references/review/04-verdicts-and-verification.md` § Finish pass | `skill/reference/new-work.md` (section 7), `skill/agents/impeccable-finish-reviewer.md` |
| Drift classes and the triage order, `references/review/07-surgical-visual-upgrade.md` § 2 and § 5; the per-control state set, `references/review/01-universal-rubric.md` Layer 1 | `skill/reference/polish.md` |
| Browser-drawn surfaces themed from the palette, `references/aesthetic/03-taste-checklist.md` row 4.11 and `references/design/01-color-oklch.md` § 4; the display ceiling, `references/design/02-typography.md` § 3; secondary text on a coloured surface, `references/design/01-color-oklch.md` § 6 | `skill/reference/craft-floor.md` |
| Interrupted gestures, `references/usability/04-states-feedback-and-affordances.md` § 5b; evidence provenance and capture validity, `references/review/02-evidence-pipeline.md` | `skill/reference/harden.md`, `adapt.md`, `audit.md` |
| The removal, squint and skeleton, and neighbour-swap tests, `references/aesthetic/03-taste-checklist.md` rows 9.9, 9.13 and 9.14 | `skill/reference/layout.md`, `bolder.md`, `overdrive.md`, `delight.md`, `docs/STYLE.md` |
| Reading PRODUCT.md and DESIGN.md, `references/review/02-evidence-pipeline.md` § Product context files | `skill/reference/init.md`, `document.md` |
| Classifying the surface rather than the product, `references/design/12-copy-placement-and-volume.md` § 3 | `skill/SKILL.src.md` (Modes) |
| The triage rule for scanner and hook findings on code just written, `references/review/07-surgical-visual-upgrade.md` § 8 | the hook's directive footer, `crates/hook/src/hook_lib.rs` |
| Controls that name the outcome, whole-sentence messages, and errors that claim only what the system knows, `references/design/08-ux-writing.md` § 1 and § 2 | `skill/reference/clarify.md` |

The deterministic scanner's design-detection rules that follow impeccable's detector re-express its rules the same way, in this plugin's thresholds and words, and the CHANGELOG entry that adds each one names the impeccable rule it follows. The scanner's shared detection module, `scripts/lib/design-detect.mjs`, is vendored byte for byte from the anti-slop plugin (MIT) after a one-line header naming the anti-slop version and commit it was taken from; its own head names the impeccable rules it re-expresses. The scanner rules built on it follow these impeccable detector rules: P16 contrast (`low-contrast`), the V3 side stripe (`side-tab`), the T12 floors (`tiny-text`, `undersized-ui-text`), the T16 reading mechanics (`tight-leading`, `wide-tracking`, `justified-text`, `extreme-negative-tracking`), the M2 bounce candidate (`bounce-easing`), the V11 pulsing dot (`pulsing-dot`), the M4 marquee (`marquee`), the V9 background patterns (`codex-grid-background`, `repeating-stripes-gradient`), the C11 radial halo (`radial-halo`), C7's gray on colour (`gray-on-color`), the P9 skipped heading (`skipped-heading`), the `DESIGN.md` reader with its palette exemption and the section-14 face check (`design-system-font`), and the narrowed C18 glow and Strongest-10 #1 card readings (`dark-glow`, `gpt-thin-border-wide-shadow`).

impeccable's own NOTICE credits ehmo's platform-design-skills (MIT) for its iOS and Android references; ui-craft takes nothing from those two files.

## Troubleshooting

### Skills not appearing

1. Verify the plugin is in the cache: `ls ~/.claude/plugins/cache/<marketplace>/ui-craft/<version>/`
2. Verify it's enabled: `grep ui-craft ~/.claude/settings.json`
3. Restart Claude Code; settings changes require a fresh session.

### Team-lead dispatch fails or the Agent tool is missing mid-run

By default the session runs the team-lead process itself. When it dispatches `ui-craft:ui-team-lead` instead and that agent reports that it lacks `Agent`, the nesting depth is used up: let the session run the process (`skills/improve-ui/SKILL.md` § Execution mode).

### Agent dispatch is slow or hits rate limits

A full pass sends up to seven specialists in parallel, which can hit concurrency limits on constrained plan tiers. Narrow the scope argument (a file or directory instead of `all`); a diff is sized to the change on its own.

### An `improve-ui` report looks truncated

A subagent's final message truncates around 60KB. The full report is on disk at `.claude/ui-craft/runs/<timestamp>/merged-report.md` in the reviewed repo.

### `ctx7` is missing or over its quota

Agents fall back to the plugin's reference files; the CLI is supplementary.

### Findings cite a reference file that doesn't exist in the cache

Reference paths resolve relative to the plugin root at runtime. If the cache copy is stale, pull the current release and restart Claude Code:

```
/plugin marketplace update ui-craft-public
/plugin update ui-craft@ui-craft-public
```

### Empty scope

If no files match the scope filter, the skill reports it and suggests alternatives. Check that the working directory actually contains UI-relevant files (`.tsx`, `.jsx`, `.swift`, `.kt`, `.css`, etc.) for the target platform.

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for the file map, the orchestrator/specialist/verifier pattern, the data contracts and the design decisions.
