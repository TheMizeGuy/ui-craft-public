---
name: review-ui
description: |-
  Review any UI (web, iOS, Android, desktop, URL, or screenshot) for visual quality, usability/flow, responsive layout, motion, accessibility, and AI-default tells. Sends one to five specialists by what the change can affect and merges with inline verifier rules; use improve-ui when a pull request needs the CI verdict artifact, or a whole surface should get up to seven specialists with a separate verifier.
argument-hint: '[path | file | directory | url | screenshot | "diff" | "staged" | "pr" | "all"]'
allowed-tools: Bash, Read, Grep, Glob, Edit, Write, Agent, Artifact
---

# Review UI

Coordinate a UI quality review: size it to what could have changed for the user, gather context, dispatch specialists, and present one merged report.

**Read-only by default.** Unasked, this skill writes only the review ledger (Step 8) and the run evidence under `.claude/ui-craft/runs/<timestamp>/evidence/` (Step 6), and says so in one line. Fixes are applied in Step 11: after the user picks findings, or at once for what the session's own change introduced or worsened.

## Execution mode

Specialists are dispatched as subagents by default, in parallel, each with a fresh context. For a small scope, or where no Agent tool exists, the session may run a specialist's process itself and say so in the report header. The dispatches in this skill set no model or effort; the session may choose a model per dispatch, and effort is never set.

The finding format, severity scale and confidence classes are `${CLAUDE_PLUGIN_ROOT}/references/review/01-universal-rubric.md`. Staffing, cause, verdict tokens, blocker flags and the verifier's rules are `${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md`. Neither is restated here. A finding's `id` is `<dimension>-<kebab-slug of the title>`, which is what makes run-over-run matching exact.

## Step 1: Determine scope

Resolve the argument to a concrete file, URL, or evidence list with the scope table and file rules in `${CLAUDE_PLUGIN_ROOT}/references/review/02-evidence-pipeline.md` § Run setup, and load the prior ledger as that section describes. If the scope holds more than 50 files, say so; ask whether to narrow it only when nothing fixes it, as a pull request's gate does.

On a diff, then write the one line that sizes the review: what could a user perceive differently because of it? Nothing, words, an existing component's look, an interaction, or a new or restructured surface.

## Step 2: Detect platform

| Signal | Platform |
|---|---|
| `package.json` with react/vue/svelte/next | Web |
| `*.swift` with `import SwiftUI` | iOS/Apple |
| `build.gradle` or `*.kt` with `@Composable` | Android |
| `*.html` / `*.css` only | Web (static) |
| URL scope | Web (live), unless the page is a native app's web view |
| Screenshot files only | Screenshot-only mode |

## Step 2.5: Map the flows in scope

The defects users actually hit live between files: input lost on a step transition, a back button that abandons progress, step 3 asking for what step 1 already collected. A reviewer sees them only with the flow in hand, so every specialist gets this block verbatim.

Find the entry points (web routes or the router config, `NavigationStack` / `NavigationSplitView` roots, `NavHost` destinations, the routes reachable from a URL; on screenshots, ask which screens these are and in what order). Name the 1-3 primary tasks in the user's language, and each task's ordered steps with the file that owns it.

```
FLOWS IN SCOPE:
- Task: <what the user is trying to finish>
  Entry: <route / screen / URL>
  Steps: 1. <step> (<file>) -> 2. <step> (<file>) -> 3. <step> (<file>)
  Success: <what the user sees when it works>
  Surface: <control | content | marketing | article> (${CLAUDE_PLUGIN_ROOT}/references/design/12-copy-placement-and-volume.md § 3; classify the screen, not the product)
(or "single component, no multi-step flow in scope")
```

## Step 3: Gather context

Gather what the dimensions in play will use: on web the framework, design libraries, token system (`globals.css` / `tailwind.config.*`), `tsconfig.json` strictness and design lint rules; on iOS the asset catalog, the SwiftUI and UIKit mix, orientations and scenes; on Android min SDK, Material version, `themes.xml` / `colors.xml` and the Compose and XML split. Read PRODUCT.md and DESIGN.md per `${CLAUDE_PLUGIN_ROOT}/references/review/02-evidence-pipeline.md` § Product context files and pass the excerpt under a PRODUCT CONTEXT heading.

Quote the request or complaint that started the work, with each screenshot or screen it points at, as a `USER'S WORDS` block.

### Step 3a: Establish the evidence level (do not guess it)

Determine the level by § Run setup of the same reference, renders made elsewhere (CI frames, a device run) included. It decides which dimensions are reviewable. Pass it into every specialist prompt and print it in the report header.

### Step 3b: Doctrine audit (the reviewed repo's own rules are evidence)

A repo's own rules, pin tests and word-count floors can revert a correct fix. Find the ones that would.

On an audit of a whole surface, run `node ${CLAUDE_PLUGIN_ROOT}/scripts/audit_doctrine.mjs <repo-root> --format json`. Its hits are candidates: keep one only when the cited line is a rule in force, about the UI, that applies to the paths in scope; release notes, audit logs and superseded decisions are history. On a diff, skip the script. Either way read what a grep cannot see: the UI sections of `CLAUDE.md` and `AGENTS.md`, `design/*.md`, the theme README, and the tests and lint rules beside the files in scope that pin a visual value or a minimum amount of text.

On a diff, keep only the rules that touch a changed file or would revert a fix you propose. On an audit of a whole surface, each kept rule that enforces **flatness** (it forbids edges, badges, elevation or accent use) or **text volume** (a word-count or heading-count floor) is also a finding: `id` `visual-doctrine-<slug>`, `dimension` `visual`, title beginning `Doctrine: `, MEDIUM, located at the rule, with keep-or-retire put to the owner as the recommended change.

```
DOCTRINE CONSTRAINTS:
- <rule, one line> (<file:line>) -- enforces <flatness | text volume>; a fix that <does X> gets reverted by it
(or "none found")
```

### Step 3c: Source the OWNER VETOES block

Standing decisions about this product. Take them from the reviewed repo's `design/POV.md` (its banned and must-be-present lists, whatever their form); the UI section of its `CLAUDE.md` or `AGENTS.md`, with any dated owner rule or decision record that governs the screens in scope; DESIGN.md's Do's and Don'ts and PRODUCT.md's brand commitments, quoted; and `.claude/ui-craft/vetoes.md`. In a conflict the owner's own dated words beat a line without them, a newer date beats an older one, and only then does this order decide. What the user says in this request outranks all of them.

```
OWNER VETOES (standing decisions, not taste; a finding does not re-litigate them):
- banned: <device, in the owner's words> (<source>)
- required: <device or limit, in the owner's words> (<source>)
- severity: <defect> is <severity>, with <the measurement it needs> (<source>)
Check the change itself against this list first: a breach with no recorded exception is a finding
that quotes the rule. Then check every Recommended change: one that lands on a veto is replaced with
another device from the same tell's row in references/aesthetic/06-substance-floor.md section 6, or
filed as an open question naming the conflict.
(or "none recorded")
```

## Step 4: Decide which specialists to dispatch

On a diff, staff by `${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` § Staff by effect: often one reviewer, and only the specialists whose dimension the diff can move. On a whole surface, take them in this order, up to five:

| Rank | Specialist | Dispatch when |
|---|---|---|
| 1 | `ui-craft:ui-visual-reviewer` | Any surface: visual quality, task flow, affordance, state completeness |
| 2 | `ui-craft:ui-accessibility-reviewer` | Any surface |
| 3 | `ui-craft:ui-responsive-reviewer` | Any platform with adaptive layout |
| 4 | `ui-craft:ui-anti-slop-auditor` | Any aesthetic-bearing surface, whether or not the user asked "does this look AI" |
| 5 | `ui-craft:ui-motion-reviewer` | Animation or transition present, or motion is the ask |
| 6 | `ui-craft:ui-perf-engineer` | Performance concern raised, or a measurable runtime is available |
| 7 | `ui-craft:ui-typescript-engineer` | TypeScript project |

A dimension the change can affect that nobody examined is reported as not assessed, with `improve-ui` named as the pass that covers it.

**Screenshots only** (no code, no running app, no URL): visual, accessibility (contrast, target size and semantics as estimates) and anti-slop can be reviewed. Tell the user that responsive behaviour, motion, runtime performance, type safety, task flow, navigation and error recovery need code or a running application and are not assessed.

## Step 5: Construct prompts

**Scope and sampling on large inputs.** Above about 40 UI files, read the screens in FLOWS IN SCOPE first, then the shell and token files, then the files with the most changed lines; say which files were read and mark the rest NOT ASSESSED. An undisclosed sample reported as a verdict is itself a finding against the review. Every specialist prompt carries this rule.

Each prompt is self-contained and carries:

- The absolute file paths, base URL or screenshot paths, and on a diff that the subject is what the change introduces or worsens
- The platform and project context the dimension uses
- The `USER'S WORDS`, `OWNER VETOES`, `FLOWS IN SCOPE`, `DOCTRINE CONSTRAINTS` and PRODUCT CONTEXT blocks, verbatim. The change is checked against the first two before any recommendation is
- The evidence level, the paths of the captures, which frame shows the changed element (or that none does), and the metric fields of the measurement reports without their `findings` arrays (Step 6)
- The dimensions this specialist carries. On the last two rows of § Staff by effect, add for one outside its specialty the path of that specialist's file in `${CLAUDE_PLUGIN_ROOT}/agents/`. On the first two rows that section's dimension table, copied into the prompt, is the brief for the extra dimensions, and the reviewer opens another file only for a question the diff raises
- The output: the rubric's finding format with `id`, `dimension`, `file`, `line` and, on a diff, `Origin:`, under a summary block whose `**Verdict:**` line is a token from the dimension's family (write its four words into the prompt; the verdicts reference is for you and the verifier)

Check each report before merging. It has the summary block and token; every finding has severity, one of the four confidence classes, `file:line` (or `Surface:`), evidence and a concrete rework; a removed visual device has a named successor (`${CLAUDE_PLUGIN_ROOT}/references/aesthetic/06-substance-floor.md` § 6), while deleting something that does no job needs none; substance and placement findings carry their numbers.

A report that fails, or comes back empty or refused, is sent back once naming what is missing. If it fails again, merge what there is, flagged. A dimension with no report is `not assessed`, and stays out of the ledger's `dimensions` so Step 8 carries its earlier entries forward. No report is not the same as no findings.

## Step 6: Capture browser evidence once, then dispatch in parallel

**Deterministic pre-pass, held until the merge.** Run `node ${CLAUDE_PLUGIN_ROOT}/scripts/scan_tells.mjs <the UI files in scope> --format json --fail-on none --surface <the class from Step 2.5>` (one run per class when the scope mixes them) into `.claude/ui-craft/runs/<ISO timestamp>/evidence/scan_tells.json`. Keep it out of every specialist prompt: a reviewer handed a detector's list confirms the list. A screen with no class stated runs as `content` in this and in `measureDensity`, and the header says `surface: assumed content`.

**Browser evidence has exactly one owner per run: you.** Specialists share a single browser, and one agent's resize silently invalidates another's geometry.

1. Use renders that already exist for this commit, such as CI frames, opened at full size. Otherwise, with a browser and a URL, capture before dispatching: on a diff, the widths and states that show the changed element; on a whole surface, the default set in `${CLAUDE_PLUGIN_ROOT}/references/review/03-viewport-matrix.md`, always with 1920, the width the density thresholds are calibrated at. One screenshot plus one geometry dump per width goes into the evidence folder. Pass the paths as read-only evidence and tell specialists not to drive the browser.
2. When the change can move layout, density, colour or copy volume, evaluate `${CLAUDE_PLUGIN_ROOT}/scripts/measure_density.js` and `${CLAUDE_PLUGIN_ROOT}/scripts/measure_substance.js` at 1920 and at the widest width you opened, and call `measureDensity({ surface: '<class>' })` and `measureSubstance()` (usage in each header). Write both outputs beside the captures, pass their metric fields to the specialists, and hold the `findings` arrays and `verdict` lines for Step 7. Without the numbers, a substance finding is TASTE and a density finding is capped.
3. Dispatch the chosen specialists in one message (one Agent call each, subagent_type `ui-craft:<agent>`). One that needs live interaction the captures cannot supply goes in a second wave with the browser to itself.

## Step 7: Merge and present report

There is no verifier agent here, so you apply `${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md`: scanner merge first, its four lines on the report's Merge notes line; then deduplication, evidence sufficiency, false-positive filters, cause, severity, blocker flags and the verdict derivation. Derive the tokens; do not copy a specialist's proposal. Read each recommended change as if you were applying it, and correct one that would break something. File a defect you can cite that no specialist filed. A session that wrote the change sends a finding it would drop, lower or call already there to `ui-craft:ui-verifier`.

### Delta semantics (canonical)

Match a prior finding to a current one on `id` + `file`. Then:

| Bucket | Condition |
|---|---|
| **NEW** | `id`+`file` absent from the prior ledger |
| **RESOLVED** | Present in the prior ledger, absent now, and re-verified as actually fixed rather than merely unreported |
| **STILL OPEN** | Present in both at the same severity |
| **REGRESSED** | Present in both at a higher severity now |
| **IMPROVED** | Present in both at a lower severity now |
| **SUBSTANCE REGRESSED** | The prior ledger carries `measurements` for a width this run also measured, and this run's `accentChroma`, `accentRoles`, `surfaceLevels` or `imagesPerSection` is lower, or its `wordsBeforePrimary`, `orphanParagraphs` or `textOnlySections` is higher, or `utilisation` fell below 60%. Reported with both numbers and filed as a `visual` finding titled `Substance: regressed since <prior timestamp>` at HIGH |
| **Carried forward** | A prior entry this run did not re-check, because its dimension or its file was out of scope: neither RESOLVED nor STILL OPEN |

```
## UI Quality Review

[if a prior ledger loaded] ### Delta since <prior timestamp>
<each bucket above with its count>

**Scope:** <files, count, and the URL verbatim when one was supplied>
**What a user could notice:** <the size line, or "whole surface">
**Platform:** <detected platform>
**Specialists:** <which were dispatched, or the session itself>
**Evidence level:** <level>
**Product context:** <PRODUCT.md, DESIGN.md read | none found>
**Widths viewed:** <the renders someone opened, each with its width | "none: code-only">
**Not exercised:** <input methods and states this run did not drive | none> (`${CLAUDE_PLUGIN_ROOT}/references/review/02-evidence-pipeline.md` § Evidence rules for findings)
**Surface:** <the class of each screen from Step 2.5 | `surface: assumed content`>
**Flows reviewed:** <task names from Step 2.5 | "single component, no flow" | "not assessed (screenshot-only)">
**Substance:** <accent chroma, surface levels, focal visual, image count | "unaffected" | "NOT ASSESSED: <why>">

### Dimension Verdicts

| Dimension | Verdict | Blockers | Key finding |
|---|---|---|---|
| <each dimension: its token, "<best token> (unaffected)", or "not assessed (<why>)"> | | N | <worst issue, or the reason it is unaffected> |

**Blocker flags:** <all four, each with the finding that set it, or not set>
**Findings:** N CRITICAL, N HIGH, N MEDIUM, N LOW, N TASTE
**Verdict:** <one line, below the table, never replacing it>

[findings, numbered, CRITICAL first, TASTE last]

### Already there
[on a diff: what predates the change, worst first, repeats marked, or "none"]

**Merge notes:** <the four scanner lines, and every finding dropped or lowered with its reason>
```

When a doctrine constraint would revert a recommended fix, add this below the findings:

```
### Doctrine constraints

| Rule | Where | What it enforces | Which finding it would revert | Keep or retire |
|---|---|---|---|---|
| <rule, one line> | <file:line> | <flatness | text volume> | <finding N> | <owner's choice> |
```

When the user asked for the review itself, show its numbered findings; when the pass is one step of other work, say where they are recorded. Either way tell the user in plain words what was already wrong before the change and what waits on their decision, worst first.

## Step 8: Refresh the ledger

After presenting the report, write (or overwrite) `.claude/ui-craft/last-review.json` in the reviewed repo:

```json
{"schemaVersion": 3, "timestamp": "<ISO 8601>", "scope": "<resolved scope, URL verbatim if supplied>",
 "commit": "<git sha if available>",
 "dimensions": ["<each dimension actually reviewed this run>"],
 "findings": [{"id": "<dimension>-<kebab-slug>", "dimension": "...", "severity": "...",
               "confidence": "...", "file": "...", "line": 1, "title": "...", "status": "open"}],
 "measurements": {"1920": {"utilisation": "78%", "accentChroma": 0.14, "accentRoles": 3, "surfaceLevels": 3,
                            "imagesPerSection": 0.6, "wordsBeforePrimary": 22, "orphanParagraphs": 0, "textOnlySections": 0}}}
```

`findings` holds the already-there ones too, so a later run can recognise a repeat. `measurements` is optional and keyed by width: the numbers the two scripts printed, copied verbatim, with no estimates; a width not measured again keeps its earlier numbers. It is what lets the next run report **SUBSTANCE REGRESSED**.

Carry forward, unchanged, every prior entry this run did not re-check (its dimension is absent from `dimensions`, or its file was not read), whether or not Step 1 loaded the ledger as a baseline, so a narrow review never erases a wider one. On a diff, an earlier finding is resolved only when this change touched and fixed it.

## Step 9: Optional shareable artifact

When the harness has an Artifact tool, offer the report as a shareable page.

## Step 10: The CI verdict artifact is not written here

`improve-ui` is its only producer: the artifact needs a token, examined or unaffected, for every required dimension and a verifier behind them. When the reviewed repo has a `ci/ui-craft-gate.sh` gate or a `.claude/ui-craft-artifacts/` directory, point at `/ui-craft:improve-ui`.

## Step 11: Apply if requested

If the user picks findings ("all CRITICAL", "finding 3 and 7", "everything in <filename>"), apply them yourself with Edit/Write in the codebase's own files and patterns: blocked tasks and missing states before looks, and restyling leaves logic alone (`${CLAUDE_PLUGIN_ROOT}/references/review/07-surgical-visual-upgrade.md` is the method only for lifting the look of a whole unthemed surface). When the review was of the session's own change, apply what that change introduced or worsened without asking, unless the user wanted only an audit. This is the only step that modifies the reviewed project.

- Apply those findings and nothing adjacent. The report is not a sweep.
- A visual device whose replacement the user has not seen is shown to them before it goes, or left open, unless the project's rules leave interface decisions to the session: then choose, and say what replaced it.
- A device the `OWNER VETOES` block bans is not applied even when the report proposed it: use another from the same row of `${CLAUDE_PLUGIN_ROOT}/references/aesthetic/06-substance-floor.md` § 6, or leave it open. The finished diff is read against `USER'S WORDS` too.
- A fix that rests on an `[unverified: ...]` claim starts with the check that settles it.

After applying:

- Re-run `scan_tells.mjs` on the touched files and compare with `evidence/scan_tells.json`: findings the change added or grew are triaged by `${CLAUDE_PLUGIN_ROOT}/references/review/07-surgical-visual-upgrade.md` § 8; older ones are not fixed unasked.
- Run the TypeScript 7 gate on a TypeScript project (`${CLAUDE_PLUGIN_ROOT}/references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck gate) and the project's lint. An error the change introduced is fixed, or reported with that finding counted as not applied; older errors are reported as pre-existing.
- When the batch fixed a CRITICAL or HIGH or restructured a surface, recapture the before set's widths and states into `<run dir>/evidence/after/` under the same file names when a browser is available, dispatch `ui-craft:ui-verifier` in FINISH MODE (`${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` § Finish pass) and report its disposition word. Smaller batches get no re-review.
- Save a non-obvious pattern to the goodmem Learnings space, if goodmem is configured in this session.
