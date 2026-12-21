# ui-craft Usage Guide

A walkthrough of each skill: what to type, what happens, and what you get back. For the
agent/reference file map, see [`README.md`](README.md) and [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Quickstart

1. **Install**: see [Installation](README.md#installation) in the README (`ui-craft-public`
   marketplace, or this repo's own single-plugin marketplace manifest).
2. **Pick the skill**: `review-ui` for a quick targeted check, `improve-ui` when the question
   is "is this actually good" (it is the one that runs every applicable specialist, the
   verifier, and the per-dimension verdict table), `design-ui` to build something new,
   `optimize-ui` for performance alone. The comparison table is
   [Which skill?](README.md#which-skill) in the README.
3. **First invocation**: from any project with UI code, run:
   ```
   /ui-craft:review-ui
   ```
   With no argument, this reviews your uncommitted + staged changes filtered to UI-relevant
   files. Pass a path, a screenshot, `staged`, `pr`, or `all` to target something else.
4. **What to expect**: every dispatched agent runs on the model the session chooses and never
   modifies files itself; the invoking session applies findings or
   generated code only after you explicitly approve (asking `design-ui` to build, apply or ship
   the design is that approval). The exception to read-only is the plugin's own state, all of it under
   `.claude/ui-craft/` in the reviewed repo and all of it announced in one line: the three review
   skills write `last-review.json` on every run without asking (it is what makes the second
   run a delta instead of a cold re-listing), `review-ui` and `improve-ui` also write the run's
   evidence under `runs/<timestamp>/evidence/` (the scanner output on every run, the captures on
   a browser run), and a full `improve-ui` pass also writes
   `runs/<timestamp>/merged-report.md`, because a seven-specialist report exceeds the ~60KB at
   which a subagent's reply truncates. `design-ui` writes its run directory under
   `runs/<timestamp>/` before you approve anything: the architect's drafts and emitted files and
   the preview on every run, and the screenshots, the two measurement reports and the stranger's
   word on a run with a browser tool. Add `.claude/ui-craft/` to `.gitignore` if your repo runs
   a clean-tree check, but do not ignore `.claude/` wholesale: gate artifacts under
   `.claude/ui-craft-artifacts/` are meant to be committed.
5. **Strongest first run**: a code-only run has no geometry data, so every unmeasured spatial
   claim (alignment, spacing, target size, overflow) comes back marked
   `[unverified: geometry measurement needed]` and capped at MEDIUM, however bad it looks.
   Provide Playwright MCP on web, or a running app with an accessibility-tree snapshot on
   native, and those findings arrive at their real severity. On a
   TypeScript project, `"ts7": "npm:typescript@~7.0.2"` in devDependencies is what makes the
   typecheck gate run for real instead of falling back or reporting a skip.

## Walkthrough: `/ui-craft:design-ui`: design new UI

**You type:**
```
/ui-craft:design-ui a settings page for a developer tool: dark theme, dense, keyboard-first
```

**What happens:**

1. The skill parses the brief: what to design (a settings page), stated constraints (dark
   theme, dense, keyboard-first), any stated framework (here, none, so it checks the repo), the
   visual reference the owner approved (a screenshot, a named product, or the repo's own
   identity; asked for once when missing, after which the architect grounds the look in the
   subject itself and marks the direction proposed), the surface type for the copy budgets
   (control, content, marketing or article), and the display range the design must survive
   (default 320 / 390 / 900 / 1440 / 1920 / 2560).
2. If an existing repo is present, it reads `package.json` (framework, React/Tailwind
   versions), the token system (`globals.css` / `tailwind.config.*`: color format, whether
   shadcn defaults are still in place), existing `components/ui/*` primitives, the workspace
   root, the owner's recorded vetoes and must-haves (`design/POV.md`, the repo's UI rules), and
   the icons and imagery already on hand. A greenfield project has no recorded vetoes; the
   operator's standing preferences travel as rebuttable house defaults.
3. It pulls up to three advisory seeds from the internal style taxonomy: a style family, a
   domain convention row, and a font pairing. Seeds are raw material for the architect's
   point-of-view, never a substitute for it, and the anti-AI-tells catalogue wins on conflict.
4. It builds a self-contained prompt (the architect has zero conversation context) and
   dispatches `ui-craft:ui-craft-architect`.
5. The architect reads the aesthetic, design, usability, responsive, accessibility and
   architecture references (catalogue/01 as the hard floor, aesthetic/06 as the substance floor
   under it) before writing anything, grounds the design in the subject's own world, drafts a
   compact plan (named colours with roles, type roles, an ASCII wireframe per screen, the
   opening) and runs the twin test on it, writes the task flow down before any token exists,
   commits to a point-of-view, builds the full OKLCH token system with the accent over the
   chroma floor and three measured surface levels, designs each requested component in
   production-grade code, states a substance contract and a copy map per screen, emits a
   self-contained `preview.html`, then runs the taste-checklist audit against its own output
   before returning.
6. The skill writes the architect's files and its preview into the run directory
   (`.claude/ui-craft/runs/<timestamp>/`), where the scanner and the reviewers read them. When a
   browser tool is in the session, it serves the preview locally, renders it at 390, 1440, 1920
   and the widest width in the display range, looks at it (the stranger's word test: if the
   first word is grey, flat or template, it goes back), and runs the density and substance
   measurement scripts.
7. Generated code is code, so it gets reviewed before you see it: the skill dispatches
   `ui-craft:ui-visual-reviewer`, `ui-craft:ui-anti-slop-auditor`,
   `ui-craft:ui-responsive-reviewer` and `ui-craft:ui-accessibility-reviewer` in parallel over
   the fresh output and the screenshots, read-only. Any CRITICAL or HIGH finding, and any
   recommended removal with no named replacement, goes back to the architect in the one
   re-dispatch allowed.

**You get:**

```
## UI Design

### Point of view
A dense, keyboard-first control surface for people who live in it eight hours a day, not a
marketing-site settings page. [...full 3-4 sentence POV statement naming the visual reference
and the subject-world device it carries, including what it explicitly does NOT do.]

### Design plan
[subject, audience, job; the five things from the subject's world; palette as names plus roles;
type roles; an ASCII wireframe per screen with alignment and the focal element; the opening;
principles; the twin-test paragraph beginning "Changed"]

### Token system
```css
@theme {
  --color-accent: oklch(0.62 0.14 250);
  --color-accent-hover: oklch(from var(--color-accent) calc(l + 0.05) c h);
  ...
}
```

### Components
`components/settings/settings-nav.tsx`
```tsx
[full component code, no elided bodies]
```
[one file block per requested component]

### Composition example
```tsx
[a full page assembling the components above]
```

### Substance contract
| Screen | Accent roles (S1) | Chroma (S2) | Surface levels (S3) | Containment (S4) | Focal visual (S5) | Imagery (S6) | Channels (S7) |
|---|---|---|---|---|---|---|---|
| Settings | primary action (fill), current nav item (fill), focus ring | 0.14 | base, raised, overlay: 1.22:1, 1.27:1 | 1px edge 1.4:1 plus top rim | the settings form with section icons | section icons, the account avatar | weight, size, colour, containment |

### Copy map
| Paragraph | Section and heading | Position | Words | Measure | Why |
|---|---|---|---|---|---|
| Lede | Page header | above, the only prose above | 18 | 45ch | says what the page is |

### Preview
[`preview.html`: one self-contained file, tokens inlined, both schemes, no build]

### Taste audit
| Section | Result |
|---|---|
| Color has a POV | PASS |
| Typography is distinctive | PASS |
| ... | ... |

### Open questions
- Should the danger-zone actions (reset, delete) get a confirmation modal or inline expand?
```

The skill gates this output against twelve mechanical acceptance criteria before showing it to
you: POV present and naming what the design does NOT do, every color value `oklch(...)`, no
elided component bodies, at least one full composition, taste audit table present, zero hits for
tells like `#6366f1`, `lorem`, `"Get started"`, a four-part responsive floor (a stated
behavior at every width in the display range with no horizontal overflow at the narrowest, no
fixed pixel sizing on layout containers, no `100vh`/`h-screen` on full-height surfaces, and
`@container` rather than `sm:`/`md:`/`lg:` on portable components), the design plan with its
twin test, a six-part substance floor (a visible accent over the chroma floor, three measured
surface levels, containment on every data panel, a focal visual per screen, imagery and icons,
hierarchy in three channels), the copy map (nothing above the product beyond the lede, no
orphan paragraphs, no text-only runs), the preview, and zero template-chrome strings or vetoed
devices. The screenshots, the stranger's word, the measurement numbers and the pre-ship audit
findings print below the design under a `## Pre-ship audit` heading. Then it asks what to apply:

```
Apply this design to the project? Options:
- "apply all": write every component + token file
- "apply tokens only": just the @theme / globals.css changes
- "apply settings-nav": specific components
- "revise typography": adjust POV/colors/typography/layout/sizing
- "skip": take the output and apply yourself
Applying also writes design/POV.md and design/notes.md, the record the next pass starts from; say "no design notes" to leave them out.
```

Nothing outside `.claude/ui-craft/` is written until you pick one. A request that already asked
for the design to be built, applied or shipped skips the prompt. The orchestrating session
applies the files itself with `Edit`/`Write`, and the architect agent writes only its scanner
drafts, into the run directory. After applying, the skill runs the typecheck gate, lint, and (on
Tailwind v4) an `@theme` token resolution check on the paths it touched, then reports any
breakage with the fix. Code that does not compile is not applied work.

## Walkthrough: `/ui-craft:review-ui`: standard review

**You type:**
```
/ui-craft:review-ui src/components/CheckoutForm.tsx
```

**What happens:**

1. The skill resolves the scope to that one file and detects the platform from surrounding
   project files (`package.json` with react/vue/svelte/next → Web; `*.swift` with
   `import SwiftUI` → iOS/Apple; `build.gradle` or Compose `*.kt` → Android; screenshots only →
   screenshot-only mode).
2. It maps the flows the scope sits in before reviewing any of it: entry points, the 1-3
   primary tasks in the user's language ("complete a checkout"), and each task's ordered steps
   with the file that owns each one. A defect like "input lost on the step-2 back button" lives
   between files and is invisible to a per-file pass. A single leaf component with no task says
   so and skips the step.
3. It gathers project context in parallel: for web, the framework, `tailwind.config.*` or
   `globals.css` token system, and `tsconfig.json` strictness. It then establishes the evidence
   level explicitly rather than assuming one: code + browser, code-only, or screenshot-only.
   It also audits the repo's own doctrine (UI rules in `CLAUDE.md`, `design/*.md`, theme
   READMEs, lint rules and tests that pin visual values or word counts) for anything that
   enforces flatness or text volume, reporting each as a `Doctrine:` finding for you to keep or
   retire, and distils the owner's recorded vetoes into a block every specialist receives.
4. It decides which 3-5 specialists to dispatch, by rank. A web component always gets
   `ui-craft:ui-visual-reviewer` and `ui-craft:ui-accessibility-reviewer`; web also defaults in
   `ui-craft:ui-responsive-reviewer` on any adaptive platform. `ui-craft:ui-anti-slop-auditor` runs on
   any aesthetic-bearing surface, `ui-craft:ui-motion-reviewer` joins if animation is in scope,
   `ui-craft:ui-perf-engineer` if performance is a stated concern or a runtime is measurable, and
   `ui-craft:ui-typescript-engineer` on TS projects (five agents on this checkout form).
5. If a browser and a URL are both available, the skill captures the viewport matrix itself
   (one screenshot plus one geometry dump per width, 1920 always included) before dispatching,
   runs the density and substance measurement scripts at 1920 and the widest width, and hands
   those files and numbers to every specialist as read-only evidence. Specialists share one
   browser, so letting them each resize would invalidate each other's measurements.
6. All chosen specialists run in parallel, each reading its own reference files (the universal
   rubric, the internal catalogue where relevant, the evidence pipeline, plus the platform
   overlay for scope) before reviewing.
7. There is no dedicated verifier agent in this standard path; the coordinator applies the
   verifier's rules directly during the merge: deduplicate using the grouping rules in
   `references/review/04-verdicts-and-verification.md`, validate severities (taste never at
   HIGH/CRITICAL; accessibility blockers never below HIGH), mark every unmeasured spatial claim
   `[unverified: geometry measurement needed]` and cap it at MEDIUM, set the blocker flags, then
   re-rank and number the findings.
8. The scanner is held back until that merge. Before dispatching, the skill runs
   `scripts/scan_tells.mjs` over the files in scope and writes its output to
   `.claude/ui-craft/runs/<timestamp>/evidence/scan_tells.json`, but keeps it out of every
   specialist prompt: the auditor and the visual reviewer form their own read first, because
   detector output anchors judgment even when it is right. At the merge the coordinator folds
   the scanner's findings in by `references/review/04-verdicts-and-verification.md`
   § Scanner merge and writes the four merge lines on the report's Merge notes line. The
   measurement scripts work the same way: their numbers reach the specialists, their findings
   wait for the merge.

**You get:**

```
## UI Quality Review

**Scope:** src/components/CheckoutForm.tsx
**Platform:** Web
**Specialists:** ui-visual-reviewer, ui-accessibility-reviewer, ui-responsive-reviewer, ui-anti-slop-auditor, ui-typescript-engineer
**Dimensions not reviewed:** motion (no animation in scope), runtime (no performance concern and no measurable runtime)
**Evidence level:** code-only
**Product context:** none found
**Widths viewed:** none: code-only
**Not exercised:** touch drag, keyboard-only path, 200% zoom, reduced motion, offline
**Surface:** control
**Flows reviewed:** complete a checkout (3 steps)
**Substance:** NOT ASSESSED: code-only run

### Dimension Verdicts

| Dimension | Verdict | Blockers | Key finding |
|---|---|---|---|
| Visual quality | ADEQUATE | 0 | CTA priority unclear against the secondary action |
| Accessibility | GAPS | 1 | Submit button has no accessible name |
| Responsive quality | ADEQUATE | 0 | Summary column drops to one line at 375px |
| Anti-AI aesthetic | ADEQUATE | 0 | Default shadcn radius scale left on the form card |
| TypeScript safety | SOUND | 0 | One `as` cast could be a type guard (TASTE) |

**Blocker flags set:** accessibility_blocker (finding 1)

**Findings:** 0 CRITICAL, 1 HIGH, 2 MEDIUM, 1 LOW, 1 TASTE
**Verdict:** fix the HIGH before shipping

1. [HIGH] [Hard defect] Accessibility -- submit button has no accessible name
Surface: checkout form, submit button
Location: src/components/CheckoutForm.tsx:88
Issue: <button><IconArrow /></button> with no aria-label or visible text
Why it matters: screen reader users hear "button" with no indication of what it does
Evidence: rendered markup has no accessible name in the code path
Recommended change: add aria-label="Place order" or visible button text
...

**Merge notes:** Scanner-confirmed: 1. Scanner-only kept: none. Scanner false positive: none. Scanner candidate not confirmed: none.
```

Every finding carries a severity tag, one of the four canonical confidence classes, the
affected surface, why it matters, the evidence behind it, and a recommended fix. The verdict
table gets a row per dispatched dimension only, and the header names every dimension that went
unreviewed and why, so a clean report never hides a dimension nobody looked at. If you pick
findings to apply ("all HIGH", "finding 1 and 3"), the orchestrating session applies them
with `Edit`/`Write`: the reviewer agents themselves never touch the filesystem.

**Second run, same scope:** if `.claude/ui-craft/last-review.json` already holds a prior run
for `src/components/CheckoutForm.tsx`, the report opens with a delta section before the full
findings list:

```
### Delta since 2026-07-05T14:02:11Z
NEW: 1 -- [HIGH] Accessibility -- submit button has no accessible name
RESOLVED: 2 -- both LOW spacing findings from the prior run, re-verified as fixed
STILL OPEN: 1 -- [MEDIUM] Color -- CTA priority unclear vs secondary action
REGRESSED: 0
IMPROVED: 1 -- prior HIGH contrast finding now MEDIUM
Carried forward: 2 -- motion findings, dimension not reviewed this run
```

RESOLVED means re-verified as actually fixed, not merely unreported. A prior finding whose
dimension this run did not cover is carried forward untouched rather than silently resolved,
so a narrow review can never erase a wider one.

A missing or unreadable ledger is silent: the report just runs cold, as above. The ledger is
refreshed with this run's findings either way, so the next run has something to diff against.

`review-ui` does not offer to write a CI gate artifact. The gate schema requires six verdicts
(visual, responsive, motion, accessibility, runtime, anti-AI aesthetic) and this pass dispatched
five specialists, so any artifact it wrote would either be missing required keys or carry
invented verdicts for dimensions nobody reviewed. When the reviewed repo has a
`.claude/ui-craft-artifacts/` directory or the gate script wired in, the report says so and
points at `/ui-craft:improve-ui`, which runs the full set and offers the write. See **CI gate**
and **Review ledger** in [README.md](README.md#toolkit) for the artifact and ledger schemas.

## Walkthrough: `/ui-craft:improve-ui`: full team pass

**You type:**
```
/ui-craft:improve-ui all
```

**What happens:**

1. Same scope resolution as `review-ui`, but `all` reviews the entire project (excluding
   `node_modules`, `dist`, `.build`, `Pods`, `DerivedData`). Above 100 files the skill warns
   that this will take several minutes before proceeding.
2. Pre-flight context gathering is comprehensive: every dependency, every `tsconfig` strictness
   flag, the full token system, component/page counts, font and icon usage, existing perf
   tooling, plus the doctrine audit (repo rules, lints and tests that enforce flatness or text
   volume, each reported for you to keep or retire) and the owner's recorded vetoes, which the
   team lead forwards to every specialist.
3. Instead of dispatching specialists directly, the skill dispatches the team lead (`ui-team-lead`).
   Because the team lead needs the Agent tool (§ How this agent is dispatched, at the top of
   `agents/ui-team-lead.md`), this happens via
   `subagent_type: "general-purpose"` with the team lead's full agent body inlined as the
   prompt prefix, where every `${CLAUDE_PLUGIN_ROOT}` occurrence in that body is substituted with
   the resolved absolute plugin root before dispatch, never routed through the plugin
   namespace directly.
4. The team lead dispatches every applicable specialist in parallel, up to 7 of them (visual
   and usability, anti-slop, accessibility, motion, responsive, perf, typescript, whichever apply
   to the platform and evidence level), waits for all of them, then runs `ui-craft:ui-verifier`
   last, always last, never in parallel: evidence sufficiency, false-positive filtering,
   deduplication, severity re-validation. It deliberately skips inapplicable specialists rather
   than dispatching them for completeness, because an undispatched dimension is an honest gap
   while a speculative verdict row manufactures confidence the run never earned. The team
   lead runs `scripts/scan_tells.mjs` itself in its first phase and hands the output to the
   verifier with the specialist reports, never to a specialist; the verifier merges the two by
   `references/review/04-verdicts-and-verification.md` § Scanner merge and records the four
   `Scanner-` lines in Verification Notes.
5. The team lead merges everything into one report with a per-dimension verdict table, so an
   accessibility gap can never get buried under an otherwise-strong visual score, and every
   recommended removal names the device that replaces it (a plan that only strips frames, badges
   and elevation is rejected as the flat 2026 default), and writes it
   to `.claude/ui-craft/runs/<timestamp>/merged-report.md` before returning. That file, not the
   returned message, is the deliverable: a seven-specialist report with code extracts routinely
   exceeds the ~60KB at which a subagent's reply truncates.

**You get:**

```
## UI Quality + Improvement Report

**Scope:** entire project (142 files)
**Platform:** Web
**Specialists dispatched:** visual + usability, anti-slop, accessibility, responsive, motion, perf, typescript (7 of 7) + Verifier
**Dimensions not reviewed:** none
**Evidence level:** code + browser
**Product context:** PRODUCT.md, DESIGN.md read
**Widths exercised:** 320, 390, 900, 1440, 1920, 2560
**Widths viewed:** 390, 1440, 1920, 2560
**Not exercised:** touch drag, offline
**Surface:** marketing (landing), control (checkout, team settings)
**Flows reviewed:** complete a checkout (4 steps), invite a teammate (3 steps)
**Token system:** shadcn default
**Substance:** at 1920: accent chroma 0.11, 3 surface levels, focal visual present, 0.4 images per section; utilisation 64%, 18 words before the primary action
**Primary font:** Inter, FAIL
**CWV:** LCP 2.3s / INP 180ms / CLS 0.04, measured with Lighthouse (mobile)
**TS strictness:** partial
**POV:** none detected

### Delta since 2026-07-19T09:41:02Z
- **NEW** (4)
- **RESOLVED** (6), re-verified
- **STILL OPEN** (7), same severity
- **REGRESSED** (1), higher severity now
- **IMPROVED** (2), lower severity now
- **Carried forward** (0), dimension not reviewed this run

### Dimension Verdicts

| Dimension | Verdict | Blockers | Key finding |
|---|---|---|---|
| Visual quality | ADEQUATE | 0 | Inconsistent card radii across 3 components |
| Anti-AI aesthetic | GENERIC | 1 | Default shadcn token fingerprint shipped untouched in globals.css |
| Accessibility | GAPS | 2 | Two icon-only buttons have no accessible name |
| Motion quality | ADEQUATE | 0 | Modal transition ignores prefers-reduced-motion |
| Responsive quality | FRAGILE | 1 | Checkout summary clips the pay button below 430px |
| Runtime smoothness | ACCEPTABLE | 0 | Hero image not responsive-sized |
| TypeScript safety | SOUND | 0 | -- |

**Blocker flags:** accessibility_blocker=set by #2, responsive_blocker=set by #3, core_task_blocker=not set, runtime_instability=not set

### Summary

**Findings:** 1 CRITICAL, 3 HIGH, 5 MEDIUM, 4 LOW, 2 TASTE
**Verdict:** fix blockers before shipping

### All Findings
[numbered list, CRITICAL first, TASTE last, each retaining its dimension tag]

### Verification Notes
[findings the verifier removed, downgraded, capped, reclassed, upgraded, or merged, each with a
one-line reason, then the scanner merge: Scanner-confirmed, Scanner-only kept, Scanner false
positive and Scanner candidate not confirmed. Never omitted: "none" when there were none]

## Improvement plan (ordered by impact)

### Quick wins (under 30 min each)
### Flow pass (task completion, recovery, navigation)
### Design pass (requires creative decisions)
### Performance pass (measurement needed)
### Type safety pass (mechanical)
[passes with zero findings are omitted]
```

Use `improve-ui` for pre-launch quality gates, a full-project audit, or any time the honest
question is "is this good": it is the only path that runs every applicable specialist, the only
one with a dedicated verifier, and the only one that can produce a gate-valid CI artifact (it
offers the write after the report, and refuses to write a partial one if a base dimension was
skipped). Use `review-ui` for a quick, targeted check where the team lead's extra coordination
overhead isn't worth it. If you only wanted an audit (no changes), the skill stops after
presenting; otherwise it prompts for which findings to apply, then runs the typecheck gate and
lint after applying.

**After the fixes:** the skill recaptures the same widths and states into
`runs/<timestamp>/evidence/after/` and dispatches `ui-verifier` in FINISH MODE with a fresh
context, so the session that applied the fixes never scores its own work. The return opens with
one of four words:

```
disposition: fix
verdict
| Finding | Score | After evidence |
|---|---|---|
| #2 icon-only buttons have no accessible name | resolved | both buttons carry an aria-label in the after snapshot |
| #3 checkout summary clips the pay button below 430px | partial | evidence/after/390.png: the button fits, the total still clips |
| #1 default shadcn token fingerprint in globals.css | unresolved | the tokens in the diff are unchanged |
regressions: none
remaining: #1, #3
```

`fix` means one more batch inside the two-round cap, `recapture` means the after evidence was
invalid, `rebuild` means the finding needs a redesign rather than a patch, and `ship` covers the
scored fixes, not the whole surface (`references/review/04-verdicts-and-verification.md`
§ Finish pass).

## Walkthrough: `/ui-craft:optimize-ui`: performance audit

**You type:**
```
/ui-craft:optimize-ui src/app/page.tsx
```

**What happens:**

1. Same scope resolution as `review-ui`, performance-only.
2. Pre-flight context: framework, bundler, `tsconfig` strictness, existing perf tooling
   (`lighthouserc.*`, `web-vitals`, `@next/bundle-analyzer`).
3. The skill dispatches a single agent, `ui-craft:ui-perf-engineer`: no orchestrator, no
   verifier. On web this agent owns both load/delivery performance (Core Web Vitals, bundle
   size, font/image loading, hydration) and runtime/rendering stability (jank, dropped frames,
   unnecessary re-renders); on native platforms it also covers SwiftUI body-recomputation and
   Compose recomposition-scope issues.
4. It measures first, rather than guessing at impact: the typecheck gate
   (TypeScript 7 resolved by version: the first of `node_modules/ts7/bin/tsc`,
   `node_modules/@typescript/native/bin/tsc`, `node_modules/typescript/bin/tsc` whose `--version`
   prints `Version 7.`; never bare `tsc`, since with two compilers installed the link is arbitrary), the project's build, and Lighthouse when
   the project has it configured. The real TS7 gate needs a TypeScript 7 compiler installed (the fleet's
   `"ts7": "npm:typescript@~7.0.2"` alias or Microsoft's `@typescript/native` layout) (`references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck
   gate); without it the tooling line below reads as a fallback or a skip, never a silent pass.

**You get:**

```
## Performance Review

**Scope:** src/app/page.tsx, http://localhost:3000/
**Platform:** Web
**Evidence level:** code + browser
**Likely LCP element:** hero <img> (no priority hint, no explicit width/height)
**Tooling:** TS7 gate OK, build OK, Lighthouse ran on the URL (mobile profile)
**Runtime smoothness:** UNSTABLE
**runtime_instability:** set by #1 (LCP 3.3s measured against the 2.5s budget)

**Findings:** 1 CRITICAL, 2 HIGH, 1 MEDIUM, 0 LOW, 0 TASTE
**Verdict:** fix the CRITICAL before shipping

1. [CRITICAL] [Hard defect] Runtime smoothness -- LCP: hero image not marked as the LCP candidate
Surface: home page, first viewport
Location: src/app/page.tsx:22
Issue: the hero is a bare <img> with no priority hint and no intrinsic size
Why it matters: the largest element in the first viewport starts loading late and shifts the layout when it lands
Evidence: Lighthouse reports this image as the LCP element at 3.3s; references/performance/01-core-web-vitals.md
Impact: about -800ms LCP expected with a priority hint and explicit size (cited from the reference)
Recommended change: replace `<img src="/hero.jpg" alt="Product hero" />` with `<Image src="/hero.jpg" alt="Product hero" priority width={1600} height={900} />` from next/image
...

### Perf budget check
| Metric | Budget | Measured | Status |
|---|---|---|---|
| LCP | < 2.5s | 3.3s (Lighthouse) | FAIL |
| JS bundle | < 300KB | 142KB | PASS |
```

Every finding carries a quantified impact line ("+800ms LCP", "+120KB JS"), measured when
tooling is available, cited from the reference when it isn't; the tooling section states
plainly what ran and what didn't, never a silent skip. After applying any fix, the skill
re-runs the typecheck gate and build to confirm the change compiles, then re-measures when a
URL is available. A perf fix with no after-number is an assertion.

This pass refreshes the same ledger the other review skills use, recording `performance` as the
only dimension it covered and carrying every other dimension's prior findings through untouched.
A second `optimize-ui` run on the same scope therefore opens with a perf delta, and a later
`review-ui` pass does not erase the perf history. Like `review-ui`, it never writes a CI gate
artifact: a single-dimension pass cannot fill six required verdicts.

## Charts, dashboards and stat tiles

Data visualization is a first-class dimension, not an afterthought, and it is the one place
the plugin ships a runnable check instead of a judgement. Nothing extra to type: a brief or a
scope containing charts pulls in `references/dataviz/01-choosing-a-form.md` through
`04-anti-patterns.md` automatically.

**Designing one.** A brief that mentions charts routes the architect through the dataviz
references before it picks a form:

```
/ui-craft:design-ui an ops dashboard: 8 service health tiles, a 7-day latency trend,
and a per-region error breakdown. Dark, dense, glanceable at 3 feet.
```

The architect chooses the form from the data's job rather than from a chart-type menu (a
7-day trend is a line, a per-region breakdown with 6+ regions is a sorted bar, not a pie),
assigns color by job in fixed slot order (identity, magnitude, polarity, status), ships a
legend for anything with 2+ series and a table view twin, and returns the palette as concrete
hex values so the next step can check them.

**Validating the palette.** The six checks live in
`references/dataviz/02-color-jobs-and-validation.md`. Four of the six are computable from hex
values alone, and the script measures those four plus a normal-vision separation floor. Zero
dependencies, Node 18 or later, no install. Run it on the palette the design returned:

```bash
node scripts/validate_palette.js "#2a78d6,#008300,#e87ba4,#eda100,#1baf7a" --mode light
```

```
Palette (light, surface #fcfcfb, categorical): 5 slots
  [PASS] Lightness band         all 5 inside L 0.43-0.77
  [PASS] Chroma floor           all 5 >= 0.1
  [PASS] CVD separation         worst adjacent #1baf7a↔#eda100 ΔE 9.1 (protan) · tritan 5.8
  [PASS] Normal-vision floor    worst adjacent #eda100↔#e87ba4 ΔE 19.6 (normal)
  [WARN] Contrast vs surface    below 3:1 -- relief required (visible labels or table view): [["#e87ba4",2.62],["#eda100",2.11],["#1baf7a",2.74]]

  → ALL COMPUTABLE CHECKS PASS  (CVD in the 6-8 floor band is legal ONLY with secondary encoding: direct labels, gaps, or texture)
  not evaluated: check 1 (fixed hue order) and check 6 (values come from the documented palette).
```

Exit code is 0 unless a check hard-fails, so it drops straight into a pre-commit hook or a CI
step. WARN bands do not fail the run: they are legal only with the secondary encoding the line
names. Checks 1 and 6 (fixed hue order, values drawn from the documented palette) are structural
and unmeasurable from hex alone, which is why the report says so on every run: a PASS line means
the computable checks passed, never that the palette is approved. Pass
`--mode dark --surface "#1a1a19"` for a dark chart surface, `--ordinal` for a discrete ordered ramp (funnel stages, tiers) whose palest step must still read as a mark; a continuous sequential ramp is not run through the validator (check lightness monotonicity instead, `references/dataviz/02` section 3),
and `--pairs all` for scatter, bubble and map palettes where any two slots can end up adjacent.

**Reviewing one.** Chart defects come back in the data-visualization dimension of a normal
`review-ui` or `improve-ui` pass, in the same finding shape as everything else:

```
4. [HIGH] [Hard defect] Data visualization -- second y-axis makes an invented correlation
Surface: src/components/LatencyPanel.tsx:61
Issue: latency (ms) on the left axis and error rate (%) on the right, independently scaled
Why it matters: the crossing point is an artifact of two arbitrary scales, not a relationship
  in the data; rescaling either axis moves it anywhere you like
Evidence: <YAxis yAxisId="right" orientation="right" domain={[0, 5]} /> alongside the default
  left axis with domain={[0, 400]}
Recommended change: split into two stacked panels sharing the x-axis, or plot the error rate
  as a shaded band behind the latency line with one axis and a direct label
Reference: references/dataviz/04-anti-patterns.md
```

The rest of the catalogue behind that dimension is dual axes, rainbow or cycled hues,
recolor-on-filter, value ramps on nominal categories, a number printed on every point,
tooltip-gated values, pies comparing close values, missing table views, and eyeballed
colorblind-safety.

## Design hook (opt-in)

The hook ships with the plugin and does nothing until a project asks for it. To turn it on,
create `.claude/ui-craft/hook.json` in the project:

```json
{ "enabled": true, "surface": "control" }
```

| Key | Default | Meaning |
|---|---|---|
| `enabled` | none | Must be `true`; a missing or unparseable file, or any other value, keeps the hook silent |
| `surface` | `content` | `control`, `content`, `marketing` or `article`: the surface class the scanner reads the copy rules against (`references/design/12-copy-placement-and-volume.md` § 3) |
| `perEdit` | `true` | `false` prints nothing per edit and keeps recording the edited files for the stop pass |
| `stop` | `true` | `false` turns the stop pass off |
| `quiet` | `false` | `true` drops the one clean acknowledgement and the pause notice; findings still print |
| `ignore` | `[]` | Globs relative to the project root (`**`, `*`, `?`); a trailing `/` covers a directory, and a glob without a slash matches at the root only, so use `**/name` for any depth |
| `log` | `false` | `true` appends one NDJSON line per invocation to `hook-log.ndjson` in the hook's state directory, for measuring its noise |

Unknown keys are ignored. Committing `hook.json` turns the hook on for everyone who works in
the repo; keep it untracked to keep the setting to yourself. `UI_CRAFT_HOOK=off` in the
environment silences the hook in every project.

What it reads: `.html`, `.htm`, `.css`, `.jsx`, `.tsx`, `.vue` and `.svelte` files on every edit,
plus `.js`, `.ts`, `.mjs` and `.cjs` files that carry markup or styles at the stop pass. It
skips `node_modules`, `dist`, `build`, `out`, `coverage`, `.next`, `.nuxt`, `.svelte-kit`,
`.git`, `.claude` and `vendor`, minified, generated and `.d.ts` files, any file over 128 KB or
with a line longer than 20,000 characters, and markdown and prose. After a file's eighth edit in
one session its per-edit checks pause, and the stop pass still covers it.

What the agent sees after writing a page with an unlabelled image and gradient heading text:
the per-edit rules catch the image at once,

```
[ui-craft hook] src/hero.html: 1 design finding(s) from the per-edit rules
- L4 [CRITICAL] WCAG 1.1.1 <img> with no alt, or a placeholder alt value. Fix: write what the image conveys; `alt=""` only when it is decorative.
Triage each finding and say in your reply what you fixed and what you waived. Real problem: fix it and keep keyboard, contrast, responsive and reduced-motion behaviour; leave the surface no flatter. Confident false positive or a choice the brief or owner made: `anti-slop-allow: <who decided: evidence>` on or above the line, disclosed. Ignore globs and turning the hook off are the user's call. Unsure: ask in one line.
```

and the stop pass, which runs every rule, lists the Pattern smells the edit introduced, marked
`new`, and names the per-edit finding that is still open:

```
[ui-craft hook] deep pass over 1 file(s) edited this session: 2 finding(s) to triage
- src/hero.html:L3 [HIGH] [new] C5 Banned default gradient (purple/indigo to pink, blue or teal). Fix: use one committed brand hue with depth -- a photograph, a product shot or a subject artefact behind it -- or a rare...
- src/hero.html:L3 [HIGH] [new] V5 Gradient text on heading words. Fix: carry the emphasis in the typography -- size contrast, weight contrast across the whole headline, or a serif/sans...
Still open from the per-edit pass: src/hero.html:WCAG 1.1.1.
Triage: fix real problems; waive only with an anti-slop-allow reason you disclose; unsure, ask in one line.
```

The agent triages each finding by `references/review/07-surgical-visual-upgrade.md` § 8: a real
problem is fixed, a confident false positive or a device the brief names takes a disclosed
`anti-slop-allow: <who decided: evidence>` on its line, and anything wider (an `ignore` entry,
turning the hook off) is your decision. A finding that was in the file before this session's
first edit is counted on one line and not listed, per edit and at the stop pass, and one whose
count grew is marked `grew`; a file the hook could not verify a baseline for marks its findings
`attribution unknown`. The hook never blocks a tool call or a stop, and
it fires at most one stop continuation per finding per session.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| `improve-ui` seems to hang or never dispatches its specialists | The team lead lacks Agent access or remaining nesting depth, or it was dispatched through the plugin namespace instead of as general-purpose | Dispatch via `subagent_type: "general-purpose"` with the team lead's full agent body inlined, substituting `${CLAUDE_PLUGIN_ROOT}` for the resolved plugin root (see § How this agent is dispatched at the top of `agents/ui-team-lead.md`), or have the session run the team lead's process itself and dispatch the specialists directly (`skills/improve-ui/SKILL.md` § Execution mode) |
| A finding carries `[unverified: geometry measurement needed]` and sits at MEDIUM when it looks worse than that | No DOM bounding-box or layout-bounds data was available for that spatial claim, so the geometry evidence rule in `references/review/02-evidence-pipeline.md` capped it | Provide Playwright MCP (web) or a running app with an accessibility-tree snapshot so the specialist measures instead of estimating. Taking the measurement removes the modifier and restores the finding's natural severity |
| "Screenshot-only review covers visual quality and estimated accessibility..." message, fewer specialists than expected | Only screenshot files matched scope -- no code, no running app | Expected behavior. Point the skill at source files or a running app to unlock responsive, motion, and runtime review |
| Report is missing a dimension you expected (for example no motion findings on a static page) | `review-ui` dispatches 3-5 specialists by rank (visual, accessibility and responsive always; anti-slop on aesthetic-bearing scope; motion, perf and TypeScript by condition); anything else is conditional on scope. This is never silent: the report header carries a **Dimensions not reviewed** line naming each one and why | Ask for that dimension explicitly, or use `improve-ui`, which runs every applicable specialist plus the verifier |
| Findings cite a reference file that seems out of date | Cache split-brain: the plugin cache was not re-synced after a source edit | Re-sync the plugin cache from source and start a fresh session (directory-source plugins do not auto-refresh on edits) |
| `improve-ui` returns a truncated report, or the tail of a long pass is missing | A subagent final message truncates around 60KB and a seven-specialist pass exceeds it | Read `.claude/ui-craft/runs/<timestamp>/merged-report.md` in the reviewed repo. That file is the deliverable; the returned message is the pointer |
| The CI gate fails on a run whose report looked GREEN | The gate needs a schema-valid artifact bound to the reviewed sha, six verdicts with none RED, an empty `blocker_findings`, and no CRITICAL or HIGH finding in any array. A YELLOW passes only with its MEDIUM, LOW and TASTE findings recorded in `evidence.open_findings` (any YELLOW fails under `UI_CRAFT_GATE_POLICY=strict`), and `review-ui` never writes an artifact at all | Run `/ui-craft:improve-ui`, accept the artifact write, commit the artifact, and read `ci/README.md` for the full policy |
| "Entire project" (`all`) scope times out or reviews too much | No path filter applied; large repos exceed the file-count warning threshold | Scope to a directory or `diff`/`staged`/`pr` instead of `all` on large repos |
