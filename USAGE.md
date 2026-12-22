# ui-craft Usage Guide

A walkthrough of each skill: what to type, what happens, and what you get back. For the
agent/reference file map, see [`README.md`](README.md) and [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Quickstart

1. **Install**: see [Installation](README.md#installation) in the README (`ui-craft-public`
   marketplace, or this repo's own single-plugin marketplace manifest).
2. **Pick the skill**: `review-ui` for a quick targeted check, `improve-ui` when the question
   is "is this actually good" or the repo's CI gate needs a verdict (it is sized to the change
   and has a verifier behind it), `design-ui` to build something new, `optimize-ui` for
   performance alone. The comparison table is [Which skill?](README.md#which-skill) in the README.
3. **First invocation**: from any project with UI code, run:
   ```
   /ui-craft:review-ui
   ```
   With no argument, this reviews your uncommitted + staged changes filtered to UI-relevant
   files. Pass a path, a screenshot, `staged`, `pr`, or `all` to target something else.
4. **What to expect**: reviewers never modify files; the invoking session applies findings or
   generated code only after you approve (asking `design-ui` to build, apply or ship the design is
   that approval, and a review of the session's own change goes on to fix what it introduced or
   worsened). The plugin's own state is the exception, all of it under `.claude/ui-craft/` in
   the reviewed repo and announced in one line: the ledger `last-review.json`, which makes the
   second run a delta, and a run directory `runs/<timestamp>/` with the evidence, the merged
   report or the design draft. Add `.claude/ui-craft/` to `.gitignore` if your repo runs a
   clean-tree check, but do not ignore `.claude/` wholesale: gate artifacts under
   `.claude/ui-craft-artifacts/` are meant to be committed.
5. **Strongest first run**: give the reviewers something to look at. With a browser tool, a running
   app, or full-size captures your CI renders, spatial findings arrive at their real severity;
   from source alone, one nobody has measured is marked `[unverified: geometry measurement needed]`
   and capped at MEDIUM. On a TypeScript project, `"ts7": "npm:typescript@~7.0.2"` in
   devDependencies is what makes the typecheck gate run for real.

## Walkthrough: `/ui-craft:design-ui`: design new UI

**You type:**
```
/ui-craft:design-ui a settings page for a developer tool: dark theme, dense, keyboard-first
```

**What happens:**

1. The skill parses the brief: what to design, stated constraints, the visual reference (asked for
   once when missing), the surface type for the copy budgets (control, content, marketing or
   article), and the display range (default 320 / 390 / 900 / 1440 / 1920 / 2560).
2. In an existing repo it reads the framework, the token system, the primitives to reuse, the
   owner's recorded vetoes and must-haves, and the imagery on hand.
3. It dispatches `ui-craft:ui-craft-architect`, which has none of the conversation, with those
   facts. The architect grounds the design in the subject's own world, weighs a different structure
   for each screen, commits to a point of view, and writes the tokens, the components, a
   self-contained `preview.html` and the design record `design.txt` into the run's `draft/` folder.
4. The skill renders the preview, by a local browser or wherever the project allows one, and looks
   at it: if the first word that comes to mind is grey, flat or template, it goes back. It runs the
   density and substance scripts at 1920 and the widest width.
5. Reviewers read the draft and the captures: all four (visual, anti-slop, responsive,
   accessibility) for a new or restructured screen, one or two for a component that joins an
   existing system. A CRITICAL or HIGH the design introduced is fixed or goes back to the architect
   in the one re-dispatch allowed; smaller ones are closed in one batch.

**You get** a short account, with the files beside it:

```
## Design: developer-tool settings page
**Evidence level:** code + browser   **Outcome:** ship

**Point of view:** a dense, keyboard-first control surface for people who live in it eight hours a
day. [the reference, the device it takes from the subject's world, what it refuses]
**Structure:** one page with a section rail. It beat tabs, which hide a setting from in-page search.
**Captures:** 390, 1440, 1920 and 2560, both schemes
**First word:** solid
**Measured at 1920:** accent chroma 0.14, 3 surface levels, 78% of the width used, 18 words above the settings
**Reviews:** visual STRONG, anti-slop DISTINCTIVE, responsive ROBUST, accessibility ADEQUATE
**Fixed:** the focus ring on the section rail now clears 3:1
**Still failing:** none
**Needs your yes:** should reset and delete ask in a dialog or expand inline?
**Files:** .claude/ui-craft/runs/<timestamp>/draft/ (components, tokens, preview.html, design.txt)
```

`design.txt` is the record the reviewers worked from: the plan with its wireframes, the flow map, a
source and computed check per token, the responsive, substance and copy tables, and the taste audit.

The draft has passed the skill's acceptance criteria before you see it, or the account says which one
still fails: the point of view and its source, complete components, colours, the flow map, the copy
map, the scanner, the responsive floor, use of the width, the substance contract, owner vetoes and an
honest taste audit. Then the skill asks what to apply:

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
for the design to be built, applied or shipped skips the prompt. After applying, the skill runs the
typecheck gate, lint and a token check on the paths it touched and reports any breakage with the
fix. Code that does not compile is not applied work.

## Walkthrough: `/ui-craft:review-ui`: standard review

**You type:**
```
/ui-craft:review-ui src/components/CheckoutForm.tsx
```

**What happens:**

1. The skill resolves the scope and the platform. A file or page with no diff is reviewed whole; on
   a diff it first states what a user could notice about the change.
2. It maps the flows: the 1-3 primary tasks in the user's language ("complete a checkout") and each
   task's ordered steps with the file that owns each one, because a defect like "input lost on the
   step-2 back button" lives between files.
3. It gathers the project context, the evidence level (code + browser, code + captures, code-only,
   or screenshot-only), your own words when a complaint started the work, the owner's recorded
   vetoes, and any repo rule that would revert a fix.
4. It chooses the specialists. On a diff, only those whose dimension the change can move, often one.
   On a whole surface, up to five by rank: `ui-craft:ui-visual-reviewer`,
   `ui-craft:ui-accessibility-reviewer`, `ui-craft:ui-responsive-reviewer`,
   `ui-craft:ui-anti-slop-auditor`, then `ui-craft:ui-motion-reviewer`, `ui-craft:ui-perf-engineer`
   and `ui-craft:ui-typescript-engineer` where they apply (five agents on this checkout form).
5. It gathers the evidence once: existing renders, or the captures and measurements it takes itself,
   because specialists share one browser and a resize by one would invalidate another's geometry.
   The scanner runs too, and its output waits for the merge so that nobody starts from its list.
6. The specialists run in parallel.
7. The coordinator merges by `references/review/04-verdicts-and-verification.md`: scanner,
   duplicates, evidence, cause, severity, blocker flags, then the verdict tokens.

**You get:**

```
## UI Quality Review

**Scope:** src/components/CheckoutForm.tsx
**Platform:** Web
**What a user could notice:** whole surface
**Specialists:** ui-visual-reviewer, ui-accessibility-reviewer, ui-responsive-reviewer, ui-anti-slop-auditor, ui-typescript-engineer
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
| Motion quality | FLUID (unaffected) | 0 | No animation in scope |
| Runtime smoothness | not assessed (five-specialist limit; `improve-ui` covers it) | | |

**Blocker flags:** accessibility_blocker=set by #1, responsive_blocker=not set, core_task_blocker=not set, runtime_instability=not set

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

Every finding carries a severity tag, one of the four canonical confidence classes, the affected
surface, why it matters, the evidence behind it, and a recommended fix. On a diff it also says
whether the change introduced or worsened it; what was already there goes in a short list of its own
and does not set a verdict. If you pick findings to apply ("all HIGH", "finding 1 and 3"), the
session applies them with `Edit`/`Write`.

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
Carried forward: 2 -- motion findings, not re-checked this run
```

RESOLVED means re-verified as actually fixed, not merely unreported. A prior finding this run did
not re-check is carried forward untouched, so a narrow review can never erase a wider one. A missing
or unreadable ledger is silent: the report just runs cold. The ledger is refreshed either way.

`review-ui` writes no CI gate artifact, because it has no verifier behind it. When the repo uses the
gate, the report points at `/ui-craft:improve-ui`. See **CI gate** and **Review ledger** in
[README.md](README.md#toolkit).

## Walkthrough: `/ui-craft:improve-ui`: full team pass

**You type:**
```
/ui-craft:improve-ui all
```

**What happens:**

1. Same scope resolution as `review-ui`; `all` reviews the entire project, and above 100 files with
   nothing to fix the scope the skill asks whether to narrow it.
2. It sizes the pass before dispatching anyone. An audit like this one, or a new or restructured
   surface, gets every specialist the platform and evidence allow. A wording or tiny visual change
   gets one reviewer, and logic with no visible effect gets the one or two dimensions it can move.
   A dimension the change cannot move gets its best token with a one-line reason.
3. It gathers the context, your own words, the flows, the owner's vetoes and the repo rules that
   would revert a fix, then takes the captures and measurements once.
4. The session runs the `ui-team-lead` process itself, or dispatches it as `ui-craft:ui-team-lead` when
   it needs its own context for other work. The specialists run in parallel, then
   `ui-craft:ui-verifier` reads last: it checks evidence, cause, duplicates and severity, files a
   defect nobody else did, and tests each recommended change as if applying it.
5. The report goes to `.claude/ui-craft/runs/<timestamp>/merged-report.md`, because a subagent's
   reply truncates around 60KB.

**You get:**

```
## UI Quality + Improvement Report

**Scope:** entire project (142 files)
**Platform:** Web
**What a user could notice:** whole surface
**Reviewed by:** all seven specialists, then ui-verifier
**Evidence level:** code + browser
**Product context:** PRODUCT.md, DESIGN.md read
**Widths exercised:** 320, 390, 900, 1440, 1920, 2560
**Widths viewed:** 390, 1440, 1920, 2560
**Not exercised:** touch drag, offline
**Surface:** marketing (landing), control (checkout, team settings)
**Flows reviewed:** complete a checkout (4 steps), invite a teammate (3 steps)
**Substance:** at 1920: accent chroma 0.11, 3 surface levels, focal visual present, 0.4 images per section; utilisation 64%, 18 words before the primary action

### Delta since 2026-07-19T09:41:02Z
- **NEW** (4)
- **RESOLVED** (6), re-verified
- **STILL OPEN** (7), same severity
- **REGRESSED** (1), higher severity now
- **IMPROVED** (2), lower severity now
- **Carried forward** (0), not re-checked this run

### Dimension Verdicts

| Dimension | Verdict | Blockers | Key finding |
|---|---|---|---|
| Visual quality | ADEQUATE | 0 | Inconsistent card radii across 3 components |
| Anti-AI aesthetic | AI-DEFAULT | 0 | Default shadcn token fingerprint shipped untouched in globals.css |
| Accessibility | GAPS | 2 | Two icon-only buttons have no accessible name |
| Motion quality | ADEQUATE | 0 | Modal transition ignores prefers-reduced-motion |
| Responsive quality | FRAGILE | 1 | Checkout summary clips the pay button below 430px |
| Runtime smoothness | ACCEPTABLE | 0 | Hero image not responsive-sized |
| TypeScript safety | SOUND | 0 | -- |

**Blocker flags:** accessibility_blocker=set by #2, responsive_blocker=set by #3, core_task_blocker=not set, runtime_instability=not set

**Findings:** 1 CRITICAL, 3 HIGH, 5 MEDIUM, 4 LOW, 2 TASTE
**Verdict:** fix blockers before shipping

### Findings
[numbered list, CRITICAL first, TASTE last, each retaining its dimension tag]

### Verification Notes
[what the verifier removed, downgraded, capped, upgraded, merged or corrected, each with a one-line
reason, then the four scanner lines; "none" when there were none]

## Improvement plan (ordered by impact)

### Quick wins (under 30 min each)
### Flow pass (task completion, recovery, navigation)
### Design pass (requires creative decisions)
### Performance pass (measurement needed)
### Type safety pass (mechanical)
[passes with zero findings are omitted]
```

If you only wanted an audit, the skill stops after presenting. When it reviews the session's own
change it fixes what that change introduced or worsened; otherwise it asks which findings to apply. When the repo uses the CI gate it writes the artifact last, and writes none while a
dimension the change can move is still not assessed.

**After the fixes:** when a batch fixed a CRITICAL or HIGH or restructured a surface, the skill
recaptures the same widths and states and dispatches `ui-verifier` in FINISH MODE with a fresh
context, so the session that applied the fixes never scores its own work. The smaller findings are
fixed in one closing batch with no re-review. The return opens with one of four words:

```
disposition: fix
| Finding | Score | After evidence |
|---|---|---|
| #2 [HIGH] icon-only buttons have no accessible name | resolved | both buttons carry an aria-label in the after snapshot |
| #3 [HIGH] checkout summary clips the pay button below 430px | partial | evidence/after/390.png: the button fits, the total still clips |
| #1 [CRITICAL] default shadcn token fingerprint in globals.css | unresolved | the tokens in the diff are unchanged |
regressions: none
remaining: #1, #3
```

`fix` means a CRITICAL or HIGH is still open, or the fixes broke something at MEDIUM or worse;
`recapture` means the after evidence was invalid; `rebuild` means the finding needs a redesign rather
than a patch; and `ship` covers the scored fixes, not the whole surface. A fix whose result no frame
shows is scored `not shown`, with the check that would show it
(`references/review/04-verdicts-and-verification.md` § Finish pass).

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

This pass refreshes the same ledger the other review skills use, recording `performance` as the only
dimension it covered and carrying every other finding through untouched. It writes no CI gate
artifact.

## Charts, dashboards and stat tiles

Nothing extra to type: a brief or a scope containing charts pulls in `references/dataviz/01-choosing-a-form.md` through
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
| `improve-ui` seems to hang or never dispatches its specialists | The process was handed to an agent that lacks Agent access or nesting depth | Let the session run it itself (`skills/improve-ui/SKILL.md` § Execution mode) |
| A finding carries `[unverified: geometry measurement needed]` and sits at MEDIUM when it looks worse than that | Nobody measured that spatial claim, so the geometry evidence rule in `references/review/02-evidence-pipeline.md` capped it | Provide a browser tool, a running app, or full-size captures from CI. Taking the measurement removes the modifier and restores the finding's natural severity |
| Fewer specialists than expected on screenshots | Only screenshot files matched scope: no code, no running app | Point the skill at source files or a running app to unlock responsive, motion, and runtime review |
| A dimension reads `unaffected` or `not assessed` | `unaffected`: the change cannot move it, and the reason is beside it. `not assessed`: it can, and nobody examined it | Ask for that dimension explicitly, or use `improve-ui` |
| Findings cite a reference file that seems out of date | Cache split-brain: the plugin cache was not re-synced after a source edit | Re-sync the plugin cache from source and start a fresh session (directory-source plugins do not auto-refresh on edits) |
| `improve-ui` returns a truncated report | A subagent final message truncates around 60KB | Read `.claude/ui-craft/runs/<timestamp>/merged-report.md` in the reviewed repo |
| The CI gate fails on a run whose report looked GREEN | The gate needs a schema-valid artifact bound to the reviewed sha, six verdicts with none RED, an empty `blocker_findings`, no CRITICAL or HIGH in any finding array it reads, and a non-empty `evidence.open_findings` when any verdict is YELLOW | Run `/ui-craft:improve-ui`, commit the artifact it writes, and read `ci/README.md` for the full policy |
| "Entire project" (`all`) scope times out or reviews too much | No path filter applied; large repos exceed the file-count warning threshold | Scope to a directory or `diff`/`staged`/`pr` instead of `all` on large repos |
