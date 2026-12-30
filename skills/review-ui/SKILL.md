---
name: review-ui
description: Review a UI diff, page, flow, URL or screenshot for usability, visual quality, accessibility, responsive layout, motion and AI defaults. Return prioritized findings with evidence and fixes. Use improve-ui for a verified CI verdict.
argument-hint: '[path | file | directory | url | screenshot | "diff" | "staged" | "pr" | "all"]'
allowed-tools: Bash Read Grep Glob Edit Write Agent Artifact
---

# Review UI

First read the [runtime guide](../../RUNTIME.md) relative to this `SKILL.md`, following any symlink. Its directory is `<kit>`. Use the role files and evidence rules there in every execution mode. If the link is missing, use the full kit supplied with the request or ask for the complete installation.

Coordinate a UI quality review: size it to what could have changed for the user, gather context, dispatch specialists, and present one merged report.

**Read-only by default.** Unasked, this skill writes only the review ledger (Step 8) and the run evidence under `.claude/ui-craft/runs/<timestamp>/evidence/` (Step 6), and says so in one line. Fixes are applied in Step 11: after the user picks findings, or at once for what the session's own change introduced or worsened unless the request is audit-only.

## Execution mode

Use the selected roles from `agents/` in fresh contexts when available. Otherwise work through the same files in sequence. Name the mode and who checked the findings in the report.

The finding format, severity scale and confidence classes are in `references/review/01-universal-rubric.md`. Staffing, cause, verdict tokens, blocker flags and the verifier's rules are `references/review/04-verdicts-and-verification.md`. Neither is restated here. A finding's `id` is `<dimension>-<kebab-slug of the title>`, which is what makes run-over-run matching exact.

## Step 1: Determine scope

Resolve the argument to a concrete file, URL, or evidence list with the scope table and file rules in `references/review/02-evidence-pipeline.md` § Run setup, and load the prior ledger as that section describes. If the scope holds more than 50 files, say so; ask whether to narrow it only when nothing fixes it, as a pull request's gate does.

On a diff, then write the one line that sizes the review: what could a user perceive differently because of it? Nothing, words, an existing component's look, an interaction, or a new or restructured surface.

## Step 2: Detect platform

| Signal | Platform |
|---|---|
| `package.json` with react/vue/svelte/next | Web |
| Swift or Objective-C with SwiftUI, UIKit or AppKit, or XIBs or storyboards | Apple |
| Android Gradle project, Compose, Views or XML layouts | Android |
| `*.html` / `*.css` only | Web (static) |
| URL scope | Web (live), unless the page is a native app's web view |
| Screenshot files only | Screenshot-only mode |

For an iOS or Apple target use `apple-ui-craft` (`review-ios-ui`) when it is available, unless the user asked for this skill by name or the repo uses the UI Craft CI gate.

## Step 2.5: Map the flows in scope

Build the `FLOWS IN SCOPE` block by `references/review/08-shared-review-steps.md` § Flows in scope, including the surface class for each screen.

## Step 3: Gather context

Gather what the dimensions in play will use: on web the framework, design libraries, token system (`globals.css` / `tailwind.config.*`), `tsconfig.json` strictness and design lint rules; on iOS the asset catalog, the SwiftUI and UIKit mix, orientations and scenes; on Android min SDK, Material version, `themes.xml` / `colors.xml` and the Compose and XML split. Read PRODUCT.md and DESIGN.md per `references/review/02-evidence-pipeline.md` § Product context files and pass the excerpt under a PRODUCT CONTEXT heading.

Quote the request or complaint that started the work, with each screenshot or screen it points at, as a `USER'S WORDS` block.

### Step 3a: Establish the evidence level (do not guess it)

Determine the level by § Run setup of the same reference, renders made elsewhere (CI frames, a device run) included. It decides which dimensions are reviewable. Pass it into every specialist prompt and print it in the report header.

### Step 3b: Project constraints and decisions

Build the `DOCTRINE CONSTRAINTS` and `OWNER VETOES` blocks by `references/review/08-shared-review-steps.md` § Doctrine audit and § Owner vetoes. Check the change and each recommendation against them.

## Step 4: Select the specialist roles

On a diff, staff by `references/review/04-verdicts-and-verification.md` § Staff by effect: often one reviewer, and only the specialists whose dimension the diff can move. On a whole surface, take them in this order, up to five:

| Rank | Specialist | Use when |
|---|---|---|
| 1 | `ui-visual-reviewer` | Any surface: visual quality, task flow, affordance, state completeness |
| 2 | `ui-accessibility-reviewer` | Any surface |
| 3 | `ui-responsive-reviewer` | Any platform with adaptive layout |
| 4 | `ui-anti-slop-auditor` | Any aesthetic-bearing surface, whether or not the user asked "does this look AI" |
| 5 | `ui-motion-reviewer` | Animation or transition present, or motion is the ask |
| 6 | `ui-perf-engineer` | Performance concern raised, or a measurable runtime is available |
| 7 | `ui-typescript-engineer` | TypeScript project |

A dimension the change can affect that nobody examined is reported as not assessed, with `improve-ui` named as the pass that covers it.

**Screenshots only** (no code, no running app, no URL): review visual quality, visible accessibility risks and anti-slop. Name the image and state. A screenshot alone cannot establish semantics, focus, contrast or CSS target size. Tell the user that responsive behaviour, motion, runtime performance, type safety, task flow, navigation and error recovery need code or a running application and are not assessed.

## Step 5: Construct prompts

**Scope and sampling on large inputs.** Above about 40 UI files, read the screens in FLOWS IN SCOPE first, then the shell and token files, then the files with the most changed lines; say which files were read and mark the rest NOT ASSESSED. An undisclosed sample reported as a verdict is itself a finding against the review. Every specialist prompt carries this rule.

Each brief includes the absolute kit location, the role file and the following:

- The pinned snapshot, project-relative path mapping and base revision, absolute file paths, URL or screenshot paths, and on a diff that the subject is what the change introduces or worsens
- The platform and project context the dimension uses, with any type gate, lint, build or Lighthouse result for the exact reviewed files
- The `USER'S WORDS`, `OWNER VETOES`, `FLOWS IN SCOPE`, `DOCTRINE CONSTRAINTS` and PRODUCT CONTEXT blocks, verbatim. The change is checked against the first two before any recommendation is
- The evidence level, the paths of the captures, which frame shows the changed element (or that none does), and the metric fields of the measurement reports without their `findings` arrays (Step 6)
- The dimensions this specialist carries. On the last two rows of § Staff by effect, add for one outside its specialty the path of that specialist's file in `agents/`. On the first two rows that section's dimension table, copied into the prompt, is the brief for the extra dimensions, and the reviewer opens another file only for a question the diff raises
- The output: the rubric's finding format with `id`, `dimension`, `file`, `line` and, on a diff, `Origin:`, under a summary block whose `**Verdict:**` line is a token from the dimension's family (write its four words into the prompt; the verdicts reference is for you and the verifier)

Check each report before merging. It has the summary block and token; every finding has severity, one of the four confidence classes, `file:line` (or `Surface:`), evidence and a concrete rework; a removed visual device has a named successor (`references/aesthetic/06-substance-floor.md` § 6), while deleting something that does no job needs none; substance and placement findings carry their numbers.

A report that fails, or comes back empty or refused, is sent back once naming what is missing. If it fails again, merge what there is, flagged. A dimension with no report is `not assessed`, and stays out of the ledger's `dimensions` so Step 8 carries its earlier entries forward. No report is not the same as no findings.

## Step 6: Capture evidence once, then run the reviewers

**Deterministic pre-pass, held until the merge.** Run `scripts/scan_tells.mjs` on the pinned source by `references/review/04-verdicts-and-verification.md` § Scanner merge. Save `evidence/scan_tells.json` for one class or `evidence/scan_tells-<class>.json` per class. Keep the results for Step 7. Use `content` in both tools when a class is unknown and state `surface: assumed content`.

**Browser evidence has exactly one owner per run: you.** Specialists share a single browser, and one agent's resize silently invalidates another's geometry.

1. Use renders that match the exact reviewed inputs, such as CI frames, opened at full size. Otherwise, with a browser and a URL, capture before dispatching: on a diff, the widths and states that show the changed element; on a whole surface, the default set in `references/review/03-viewport-matrix.md`, always with 1920, the width the density thresholds are calibrated at. One screenshot plus one geometry dump per width goes into the evidence folder. Pass the paths as read-only evidence and tell specialists not to drive the browser.
2. When the change can move layout, density, colour or copy volume, evaluate `scripts/measure_density.js` and `scripts/measure_substance.js` at 1920 and at the widest width you opened, and call `measureDensity({ root, surface })` and `measureSubstance({ root })` for each region. Verify the selector matches exactly one container and use that region's class. On mixed pages measure the whole composition separately for viewport use and first paint. Save reports per screen, region, class, width, state and theme, pass their metric fields to the specialists, and hold the `findings` arrays and `verdict` lines for Step 7. Without the numbers, a substance finding is TASTE and a density finding is capped.
3. Run the selected role files with the Step 5 briefs. Parallel readers share only saved evidence. Give a reviewer needing live interaction exclusive access afterwards.

## Step 7: Merge and present report

You check the specialist findings yourself using `references/review/04-verdicts-and-verification.md`: merge scanner reports first and include the four merge notes. Add delta candidates by `references/review/08-shared-review-steps.md` § Delta semantics before checking deduplication, evidence sufficiency, false-positive filters, cause, severity, blocker flags and the verdict derivation. Derive a separate token for each dimension, including unaffected ones. Keep the source of every catalogue attribution and check unsupported codes by § False-positive filters. Do not copy a specialist’s proposal. Read each recommended change as if you were applying it, and correct one that would break something. File a defect you can cite that no specialist filed. A session that wrote the change sends any finding it would drop, lower or call already there to an independent `ui-verifier`. Until then keep it open.

Report only verified changes as regressions or resolutions. Carry forward unchecked items.

```
## UI Quality Review

[if a prior ledger loaded] ### Delta since <prior timestamp>
<each bucket above with its count>

**Scope:** <files, count, and the URL verbatim when one was supplied>
**What a user could notice:** <the size line, or "whole surface">
**Platform:** <detected platform>
**Specialists:** <roles, mode and any missing independent check>
**Evidence level:** <level>
**Product context:** <PRODUCT.md, DESIGN.md read | none found>
**Widths viewed:** <the renders someone opened, each with its width | "none: code-only">
**Not exercised:** <input methods and states this run did not drive | none> (`references/review/02-evidence-pipeline.md` § Evidence rules for findings)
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

Use `references/review/08-shared-review-steps.md` § Refresh the ledger. Keep findings from any unexamined files or dimensions.

## Step 9: Optional shareable artifact

Where supported, offer a report page. Sharing it externally needs permission.

## Step 10: The CI verdict artifact is not written here

`improve-ui` is its only producer: the artifact needs a token, examined or unaffected, for every required dimension and a verifier behind them. When the reviewed repo has a `ci/ui-craft-gate.sh` gate or a `.claude/ui-craft-artifacts/` directory, point at `improve-ui`.

## Step 11: Apply if requested

If the user picks findings ("all CRITICAL", "finding 3 and 7", "everything in <filename>"), apply them yourself with the available editing tools in the codebase's own files and patterns: blocked tasks and missing states before looks, and restyling leaves logic alone (`references/review/07-surgical-visual-upgrade.md` is the method only for lifting the look of a whole unthemed surface). An explicit selection, audit-only or read-only request takes precedence. Otherwise apply the defects the session's own change introduced or worsened. This is the only step that edits source.

- Pin the selected IDs and recheck the target files against the snapshot. Apply those fixes and correct regressions the edits cause. Record any other findings separately.
- A visual device whose replacement the user has not seen is shown to them before it goes, or left open, unless the project's rules leave interface decisions to the session: then choose, and say what replaced it.
- A device the `OWNER VETOES` block bans is not applied even when the report proposed it: use another from the same row of `references/aesthetic/06-substance-floor.md` § 6, or leave it open. The finished diff is read against `USER'S WORDS` too.
- A fix that rests on an `[unverified: ...]` claim starts with the check that settles it.

After applying:

- Repeat the per-class scans on the touched files. Compare each to its matching Step 6 result by cause and occurrence, including a new defect at an unchanged count. Triage changes by `references/review/07-surgical-visual-upgrade.md` § 8. Keep earlier unselected findings out of the batch.
- Run the TypeScript 7 gate on a TypeScript project (`references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck gate) and the project's lint. An error the change introduced is fixed, or reported with that finding counted as not applied; older errors are reported as pre-existing.
- When the batch fixed a CRITICAL or HIGH or restructured a surface, recapture the before set's widths and states into `<run dir>/evidence/after/` under the same file names when a browser is available, run an independent `ui-verifier` in FINISH MODE (`references/review/04-verdicts-and-verification.md` § Finish pass) and report its disposition word. Smaller batches get no re-review.

Reconcile the ledger against the actual post-fix results by Step 8. After the fix and its required checks are complete, follow `references/review/08-shared-review-steps.md` § Save a verified learning for optional GoodMem recording.
