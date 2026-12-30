# ui-craft Usage Guide

A walkthrough of each skill: what to type, what happens, and what you get back. The sample reports
show the format; the projects and findings in them are made up. Findings from real runs are in
[`tests/corpus/`](tests/corpus/blind-2026-12-21-run1.json).

## Quickstart

1. **Install** a [standalone skill or the full kit](README.md#installation).
   For the Claude Code plugin, select `ui-craft@ui-craft-public`.
2. **Pick the skill**: `review-ui` for a quick targeted check, `improve-ui` when the question
   is "is this actually good" or the repo's CI gate needs a verdict (it is sized to the change
   and has a verifier behind it), `design-ui` to build something new, `optimize-ui` for
   performance alone. The comparison table is [Which skill?](README.md#which-skill) in the README.
3. **Try a review.** In a project with UI code, ask your agent for this.
   ```
   Use review-ui on my uncommitted changes.
   ```
   With no argument the review covers net UI changes from HEAD through your working files, including relevant untracked files. `staged` reads the index even when a file has later edits. `pr` compares the PR head with its actual target from their merge base. You can also pass a path, a screenshot or `all`.
4. **What to expect**: reviewers never modify files; the invoking session applies findings or
   generated code only after you approve (asking `design-ui` to build, apply or ship the design is
   that approval, and a review of the session's own change goes on to fix what it introduced or
   worsened unless you asked for an audit only). All hosts share the review data under `.claude/ui-craft/` in
   the reviewed repo and announced in one line: the ledger `last-review.json`, which makes the
   second run a delta, and a run directory `runs/<timestamp>/` with the evidence, the merged
   report or the design draft. Add `.claude/ui-craft/` to `.gitignore` if your repo runs a
   clean-tree check, but do not ignore `.claude/` wholesale: gate artifacts under
   `.claude/ui-craft-artifacts/` are meant to be committed.
5. **Strongest first run**: give the reviewers something to look at. With a browser tool, a running
   app, or full-size captures your CI renders, spatial findings arrive at their real severity;
   from source alone, one nobody has measured is marked `[unverified: geometry measurement needed]`
   and capped at MEDIUM. For TypeScript, the reviewer identifies the installed compiler by its version and checks the configurations covering the reviewed files.

## Running the examples

The examples are ordinary prompts. A host with a skill picker can invoke the named skill
directly. In Claude Code the equivalent of the first review is `/ui-craft:review-ui`.
Without a picker, supply the full path of the chosen `SKILL.md`. The checkout and standalone
installations have different directory layouts, so follow the runtime link in that file.

On a solo run the agent reads the same role files and records its findings before looking at
scanner results. When independent verification is needed, a separate session can take over.
Give that reader the kit, original request, scope, base and current files, findings and evidence.
For example, after a blocker fix you can use this prompt.

```text
Use the UI Craft verifier at <kit>/agents/ui-verifier.md in FINISH MODE.
Check the supplied fix packet against the actual diff and before and after evidence.
Return the scores, regressions and disposition. Leave the project untouched.
```

An incomplete check stays visible. A solo pass cannot certify its own fixes.
Ask for a read-only run to keep even the report and ledger out of your working tree.

## Optional integrations

- **Command hints.** The Claude Code plugin shows a brief prompt for `design-ui` and the accepted scopes for the three review commands. Use the standalone archive for loaders that require only standard skill metadata.
- **GoodMem.** With an authorized GoodMem learning writer enabled, `review-ui` and `improve-ui` automatically save a reusable lesson after applying and verifying a non-obvious fix. The coordinator saves only a general symptom, cause, fix and check. Read-only reviews, audits and local-only projects skip this step. Say “skip memory” to opt out for a run.
- **Web accessibility.** The browser owner uses an existing scan or a project copy of axe-core first. If neither is available, the skill can load a pinned copy from jsDelivr in the test page when policy allows. The browser checks the file against its expected hash. An authenticated or private page needs explicit authorization for this download. Say “local axe only” to disable it. If automation is unavailable, the review reports the limitation and continues with manual checks.

## Design new UI with `design-ui`

**You type:**
```
Use design-ui to draft a dense, keyboard-first settings page for a developer tool with a dark theme.
```

**What happens:**

1. The skill parses the brief: what to design, stated constraints, the visual reference (asked for
   once when missing), the surface type for the copy budgets (control, content, marketing or
   article), and the display range (default 320 / 390 / 768 / 900 / 1440 / 1920 / 2560 plus breakpoints).
2. In an existing repo it reads the framework, the token system, the primitives to reuse, the
   owner's recorded vetoes and must-haves, and the imagery on hand.
3. It gives `ui-craft-architect` a self-contained brief with those facts. The architect grounds the design in the subject's own world, weighs a different structure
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
**Captures:** 320, 390, 768, 900, 1440, 1920 and 2560, layout breakpoints and a landscape phone, both schemes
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

## Review a change with `review-ui`

**You type:**
```
Use review-ui on src/components/CheckoutForm.tsx
```

**What happens:**

1. The skill resolves the scope and the platform. A file or page with no diff is reviewed whole; on
   a diff it first states what a user could notice about the change.
2. It maps the flows: the 1-3 primary tasks in the user's language ("complete a checkout") and each
   task's ordered steps with the file that owns each one, because a defect like "input lost on the
   step-2 back button" lives between files.
3. It gathers the project context, the evidence level (code + browser, code + captures, code-only,
   runtime-only or screenshot-only), your own words when a complaint started the work, the owner's recorded
   vetoes, and any repo rule that would revert a fix.
4. It chooses the specialists. On a diff, only those whose dimension the change can move, often one.
   On a whole surface, up to five by rank: `ui-visual-reviewer`,
   `ui-accessibility-reviewer`, `ui-responsive-reviewer`,
   `ui-anti-slop-auditor`, then `ui-motion-reviewer`, `ui-perf-engineer`
   and `ui-typescript-engineer` where they apply (five agents on this checkout form).
5. It gathers the evidence once: existing renders, or the captures and measurements it takes itself,
   because specialists share one browser and a resize by one would invalidate another's geometry.
   The scanner's report waits for the merge. One class uses `evidence/scan_tells.json`. A mixed pass saves `evidence/scan_tells-<class>.json` per class and checks each region against its own copy budget.
6. The specialists use the same evidence in parallel or in sequence.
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
session applies the selected fixes with the editing tools it has.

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

RESOLVED requires a check that proves the fix. Open findings survive narrower reviews, even when an intervening run examined a different file. Compare measurements only for matching screens, states, regions and capture conditions. On writable runs with source identifiers, the skill updates the ledger after the report and reconciles it after approved fixes. An unreadable or unsupported ledger stays untouched.

Only `improve-ui` writes a CI verdict. See **CI gate** and **Review ledger** in [README.md](README.md#toolkit).

## Verify and improve with `improve-ui`

**You type:**
```
Use improve-ui on the whole project.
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
4. The coordinator follows `ui-team-lead` and runs the selected roles. The last reader follows
   `ui-verifier` to check evidence, cause, duplicates and severity, file any missed defects
   and test each proposed change against the task.
5. On writable runs the whole report goes to `.claude/ui-craft/runs/<timestamp>/merged-report.md`.

**You get:**

```
## UI Quality + Improvement Report

**Scope:** entire project (142 files)
**Platform:** Web
**What a user could notice:** whole surface
**Reviewed by:** all seven specialists, then ui-verifier
**Evidence level:** code + browser
**Product context:** PRODUCT.md, DESIGN.md read
**Widths exercised:** 320, 390, 768, 900, 1440, 1920, 2560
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

An audit stops with the report. An explicit selection limits the fixes to those items and regressions caused by the edits. Otherwise a session reviewing its own change fixes what it introduced or worsened. The skill withholds a CI verdict for incomplete coverage, uncommitted changes in scope or an outstanding independent check. It writes an eligible artifact last, using the gate's filename and actual policy.

After a blocker fix or a structural change, the skill recaptures the relevant widths and states and seeks a fresh verifier. A solo check stays provisional until an independent reader confirms it. Smaller selected fixes go in one closing batch.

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

## Audit performance with `optimize-ui`

**You type:**
```
Use optimize-ui on src/app/page.tsx
```

**What happens:**

1. Supply source, a URL or a readable performance trace. With a trace alone, the skill reports the observed behavior and the next diagnostic. Source changes and project checks need source files.
2. Pre-flight context: framework, bundler, `tsconfig` strictness, existing perf tooling
   (`lighthouserc.*`, `web-vitals`, `@next/bundle-analyzer`).
3. The single role is `ui-perf-engineer`. On web it covers both load/delivery performance (Core Web Vitals, bundle
   size, font/image loading, hydration) and runtime/rendering stability (jank, dropped frames,
   unnecessary re-renders); on native platforms it also covers SwiftUI body-recomputation and
   Compose recomposition-scope issues.
4. It measures first, rather than guessing at impact: the typecheck gate
   (TypeScript 7 resolved by version: the first of `node_modules/ts7/bin/tsc`,
   `node_modules/@typescript/native/bin/tsc`, `node_modules/typescript/bin/tsc` whose `--version`
   prints `Version 7.`; never bare `tsc`, since with two compilers installed the link is arbitrary), the project's build, and Lighthouse when
   the project has it configured. Each runs only where your project's and machine's rules let an
   agent run it; otherwise the report names the command still owed. The real TS7 gate needs a TypeScript 7 compiler installed (a
   `ts7` alias of the current `typescript@7` release or Microsoft's `@typescript/native` layout) (`references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck
   gate); without it the tooling line below reads as a fallback or a skip, never a silent pass.

**You get:**

```
## Performance Review

**Scope:** src/app/page.tsx, http://localhost:3000/
**Platform:** Web
**Evidence level:** code + browser
**LCP element in the trace:** home page hero image
**Tooling:** TypeScript 7 and build passed. Lighthouse mobile profile, cold cache.
**Runtime smoothness:** SLUGGISH
**runtime_instability:** clear. No field distribution or verified jank.

1. [HIGH] [Quality defect] Runtime smoothness -- hero request starts late
Surface: home page, first viewport
Location: src/app/page.tsx:22
Issue: the hero loads lazily despite being visible on entry
Evidence: the mobile trace identifies this image as the largest contentful paint at 3.3s
Impact: LCP exceeded the project's lab budget by 0.8s. The size of any improvement is unknown.
Recommended change: remove lazy loading for this image, then compare its request start and LCP under the same conditions.

### Perf budget check
| Metric | Project budget | Measured | Status |
|---|---|---|---|
| Lab LCP | <= 2.5s | 3.3s (Lighthouse) | FAIL |
| JS bundle | < 300KB | 142KB | PASS |
```

Impact can be a measurement, a sourced estimate with assumptions, or a risk and the check that would settle it. A lab budget overrun alone cannot establish a field Core Web Vitals breach. After approved edits the skill runs applicable build and type checks where permitted, then compares matched readings. `optimize-ui` writes no CI verdict artifact.

## Design hook (opt-in)

The checks work without edit events. For a manual scan in any host, run this from your
project after replacing `<kit>` with the directory containing `RUNTIME.md`. Give the report to
the coordinator after the reviewers finish their own pass.

```sh
node "<kit>/scripts/scan_tells.mjs" src/components/CheckoutForm.tsx --surface control --format json --fail-on none
```

The native plugin declares edit and stop events. If your host supports and enables those hooks, opt in by creating `.claude/ui-craft/hook.json` in the project.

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
one session its per-edit checks pause. The stop pass checks up to 20 files. Queued files go first at the next stop, followed by recent edits. Run `review-ui` to cover every file immediately. A finding omitted for space remains eligible for a later message.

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
first edit is excluded. The hook checks individual occurrences so replacing one defect with another can produce a new message even if the count stays constant. A larger count is marked `grew`. Files without a verified baseline show
`attribution unknown`. The hook never blocks a tool call or a stop, and
it fires at most one stop continuation per finding per session.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| `improve-ui` seems to hang or never dispatches its specialists | The lead cannot delegate at its current depth | Let the session run it itself (`skills/improve-ui/SKILL.md` § Execution mode) |
| A finding carries `[unverified: geometry measurement needed]` and sits at MEDIUM when it looks worse than that | Nobody measured that spatial claim, so the geometry evidence rule in `references/review/02-evidence-pipeline.md` capped it | Provide a browser tool, a running app, or full-size captures from CI. Taking the measurement removes the modifier and restores the finding's natural severity |
| Fewer specialists than expected on screenshots | Only screenshot files matched scope: no code, no running app | Point the skill at source files or a running app to unlock responsive, motion, and runtime review |
| A dimension reads `unaffected` or `not assessed` | `unaffected`: the change cannot move it, and the reason is beside it. `not assessed`: it can, and nobody examined it | Ask for that dimension explicitly, or use `improve-ui` |
| Findings cite a reference file that is missing or out of date | The installed copy is older than the text that cites it | Refresh the entire [installation](README.md#installation) and reopen the skill |
| `improve-ui` returns a truncated report | The host truncated the reply | Read `.claude/ui-craft/runs/<timestamp>/merged-report.md` in the reviewed repo |
| The CI gate fails on a run whose report looked GREEN | Strict mode rejects open MEDIUM and LOW findings. Both modes need a schema-valid artifact bound to the reviewed sha, six verdicts with none RED, an empty `blocker_findings`, no CRITICAL or HIGH in any finding array it reads, and a non-empty `evidence.open_findings` when any verdict is YELLOW | Run `improve-ui`, commit the artifact it writes, and read `ci/README.md` for the full policy |
| "Entire project" (`all`) scope times out or reviews too much | No path filter applied; large repos exceed the file-count warning threshold | Scope to a directory or `diff`/`staged`/`pr` instead of `all` on large repos |
