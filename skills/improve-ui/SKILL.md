---
name: improve-ui
description: Review a UI change or whole surface, verify findings and plan fixes. Apply authorized improvements and check the result. Use for a complete UI audit or a CI verdict.
argument-hint: '[path | file | directory | url | screenshot | "staged" | "diff" | "pr" | "all"]'
allowed-tools: Bash Read Grep Glob Edit Write Agent Artifact
---

# Improve UI

First read the [runtime guide](../../RUNTIME.md) relative to this `SKILL.md`, following any symlink. Its directory is `<kit>`. Use the role files and evidence rules there in every execution mode. If the link is missing, use the full kit supplied with the request or ask for the complete installation.

Run a verified UI review at the size the change deserves, present it, apply what is to be fixed, and write the CI verdict artifact when the repo uses the gate. When the user only wants an audit, present the report and stop there.

**When the pass reviews the session's own change**, applying what that change introduced or worsened is part of the work already asked for. Anywhere else nothing in the project is edited until the user picks, or has already asked for the findings to be fixed. Unasked, this skill writes only the run directory and the ledger under `.claude/ui-craft/`, and says so in one line.

## Execution mode

Coordinate the phases of `agents/ui-team-lead.md` yourself. Hand off the lead only if it can run the needed roles. Use the same specialist files in sequence when working solo. Run the verifier last. Identify the execution mode and any outstanding independent check in the report.

## Step 1: Scope and size

Resolve the argument, the file rules and the prior ledger with `references/review/02-evidence-pipeline.md` § Run setup. Above 100 files, say how many; ask whether to narrow the scope only when nothing fixes it, as a pull request's gate does.

**Then size the pass, before gathering context or dispatching anyone.** On a diff, read it and write one line: what could a user perceive differently because of it? Nothing, words, an existing component's look, an interaction, or a new or restructured surface. Staff to that answer by `references/review/04-verdicts-and-verification.md` § Staff by effect. A wording or tiny visual change is one reader's work. The six verdicts the CI artifact needs never mean six agents: a dimension the diff cannot move gets its passing token with a one-line reason. A page, directory or URL with no diff is a whole surface.

For an iOS or Apple target use `apple-ui-craft` (`review-ios-ui`) when it is available, unless the user asked for this skill by name or the repo uses the UI Craft CI gate.

## Step 2: Context

Gather what the dimensions in play will use and nothing more: platform and evidence level (§ Run setup), root and commit sha, framework and versions, token system, and, where a reviewer needs them, tsconfig strictness, linter, font and icon sources, perf tooling, the route inventory and any type gate, lint, build or Lighthouse result for this sha. PRODUCT.md and DESIGN.md are read by § Product context files of the same reference.

### Step 2a: The user's words

Quote the request or complaint that started the work, from this conversation and from the issue or pull request it answers, with each screenshot or screen it points at:

```
USER'S WORDS (the change is checked against these before anything else):
- "<quoted>" (<screenshot, screen or issue>): <the shape asked for, or complained about>
(or "only asked for a review")
```

The block reaches every reviewer, the verifier and whoever writes the fixes. A fix must not bring back a shape the user complained about.

### Step 2b: Flows in scope

Build the `FLOWS IN SCOPE` block by `references/review/08-shared-review-steps.md` § Flows in scope. Defects that live between two files are visible only to a reviewer who has it.

### Step 2c: Doctrine constraints and owner vetoes

Build both blocks by § Doctrine audit and § Owner vetoes of that reference.

## Step 3: The brief

This is what the process works from, whichever path runs it. Reviewers get the blocks verbatim.

```
UI CRAFT ROOT: <absolute kit path>
SCOPE: <"what this diff introduces or worsens in" | "the whole surface of"> <absolute paths, URL or screenshots>
SIZE: <the one line from Step 1, and the team it calls for>
PLATFORM: <web / iOS / Android / screenshot-only>
EVIDENCE LEVEL: <as § Run setup names it, and where existing renders or CI results are>
RUN DIRECTORY: <absolute path to .claude/ui-craft/runs/<ISO timestamp>/>

USER'S WORDS: <Step 2a>
OWNER VETOES: <Step 2c>
FLOWS IN SCOPE: <Step 2b>
DOCTRINE CONSTRAINTS: <Step 2c>
PRODUCT CONTEXT: <excerpts | none found>
PROJECT CONTEXT: <what Step 2 gathered>
PRIOR LEDGER: <its path | none>
```

For a redesign the brief also gives the type scale and the page length in numbers, the live page's beside the new one's: a reviewer cannot check "denser" or "calmer".

## Step 4: Run the pass

Prepare the run directory when writable and follow `agents/ui-team-lead.md` with the Step 3 brief. If handing it off, give that same brief to `ui-team-lead`.

## Step 5: Present results

1. Read the full `<RUN DIRECTORY>/merged-report.md`, or the complete inline report when saving was unavailable. An empty or truncated reply cannot stand in for a report.
2. Check the report against § Before you return of the lead's process. A failure goes back once, naming what is missing. If it still fails, finish it yourself by the rules of `references/review/04-verdicts-and-verification.md` and present it flagged. A provisional report names the outstanding checks and never claims independent verification.
3. When the user asked for the review itself, show its numbered findings. When the pass is one step of other work, name the report file instead. Either way tell the user in plain words, one line each and at most five, worst first: what was already wrong before this change, repeats named as repeats, and any finding that waits on their decision. Say what a visitor sees and what you would do. Name any possible blocker still owed a measurement nobody could take.
4. Refresh `.claude/ui-craft/last-review.json` by `references/review/08-shared-review-steps.md` § Refresh the ledger. A dimension that was unaffected or not assessed stays out of `dimensions`.
5. Where supported, offer a report page. Sharing it externally needs permission.
6. On an audit-only request stop with the report. When a CI verdict is eligible, offer it without writing it. For a review of the session's own change, go on to Step 6 with what that change introduced or worsened. Otherwise use the requested selection or ask which findings to apply. Offer "all CRITICAL and HIGH", "quick wins", a named pass, finding numbers, "everything in <filename>", or "skip".

## Step 6: Apply and close

Apply what Step 5 settled, each finding with its stated replacement and nothing adjacent: the report is not a sweep. Fix in the codebase's own files and patterns: a token before a component when the value recurs, blocked tasks and missing states before looks, and restyling leaves logic alone. `references/review/07-surgical-visual-upgrade.md` is the method only when the ask is to lift the look of a whole unthemed surface.

Before building:

- A fix that rests on an `[unverified: ...]` claim starts with the check that would settle it, and is dropped if the check refutes it. When the code alone proves the defect, go ahead.
- Whoever writes the fixes has `USER'S WORDS` and `OWNER VETOES`, and the finished diff is read against both. A vetoed device is replaced from the same tell's row in `references/aesthetic/06-substance-floor.md` § 6 or left open. A visual device whose replacement the user has not seen is shown to them before it goes, unless the project's rules leave interface decisions to the session: then choose, and say what replaced it.
- A live repo rule that would revert the fix (a pin test, a word-count floor, a doctrine line) is retired in the same change, with the user's say-so when the rule is theirs, or the fix is held and the rule named.

**Blockers first.** A batch that fixes a CRITICAL or HIGH, or restructures a surface, ends with the finish pass: `ui-verifier` in FINISH MODE with a fresh context and the packet `references/review/04-verdicts-and-verification.md` § Finish pass lists. Report its disposition word and act on it.

**Then one closing batch, with no re-review,** for the remaining real findings the change introduced or worsened. Fold them into the blocker batch when there is one. The one exception: logic in it that is new since the first review is read once. What is still open after it is named to the user with its reason and recorded, not chased. A proven CRITICAL or HIGH keeps getting rounds until it is fixed.

After a batch, run once, where the project runs them, the tests and lint for the files it touched, the type gate (`references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck gate) and `scan_tells.mjs` on those files against the first run; only findings the batch added or grew are yours to triage (`references/review/07-surgical-visual-upgrade.md` § 8). A batch that gets the finish pass also has the same widths and states recaptured into `<RUN DIRECTORY>/evidence/after/`, with the before and after numbers side by side: a fix meant to add substance that moved no number did not land. The closing batch is not recaptured.

After the fix and its required checks are complete, follow `references/review/08-shared-review-steps.md` § Save a verified learning for optional GoodMem recording.

## Step 7: The CI verdict artifact

Only this skill writes a CI verdict. Check the target's `ci/ui-craft-gate.sh`, CI configuration and artifact directory. Use the gate's `--artifact-dir` or `ARTIFACT_DIR` when configured, otherwise `.claude/ui-craft-artifacts/`. On an audit-only request, offer the artifact instead of writing it.

Use the project gate's actual base, head, UI path rules and exclusions. Compare its complete changed UI path list with the committed diff and evidence reviewed. A partial review, a sample, an uncommitted fix or a different revision cannot certify the pull request. Name any uncovered paths and withhold the artifact until every change is covered. If the gate finds no UI paths it needs no artifact.

After verification write `<artifact directory>/<PR_NUMBER-or-reviewed-short-sha>.json` last. Bind it to the gate's reviewed SHA, the latest commit from its head touching any of those matched paths. Use the kit's `ci/verdict-artifact-schema.json` and `ci/README.md` for the exact shape, mapping and policy. Start from the verifier's `verified.json` (or the checked findings and tokens when the coordinator verified another reader's small pass), remove findings the closing batch resolved and re-derive those tokens. With an outstanding independent check, a required scan missing or an unassessed required dimension, report the gap and withhold the artifact.

- **Six tokens, none invented.** `visual`, `responsive`, `motion`, `accessibility`, `runtime` and `antiAiAesthetic` each carry the verifier's token, examined or unaffected, mapped by § Tokens at the CI gate of the verdicts reference. `typescriptSafety` is left out of a project without TypeScript, and `usability` always. A required dimension that is not assessed has no token: have it examined, and write no artifact until then.
- **Findings.** `evidence.open_findings` holds the introduced and worsened findings still open. The gate reads nothing else inside `evidence`, so the already-there list and the unaffected reasons go beside it, as `already_there` and `unaffected`, where the next review can find them.
- **A moved commit is not a new change.** When a merge or rebase moves the reviewed commit, the scope's own diff keeps the same `git patch-id --stable`, and the base left alone the files in scope, what they import, and the layouts, tokens and global styles above them, no agent runs: once the type gate and tests pass on the new head, rewrite `sha`, the timestamp and any shifted lines, and name the source sha in `scope`. If the base changed one of those files, one verifier reads only that.
