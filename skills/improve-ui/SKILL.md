---
name: improve-ui
description: |-
  Verified UI review plus fix plan, sized to the change: one reviewer for a wording or tiny visual change, the full specialist team (visual/usability, anti-AI aesthetics, accessibility, responsive, motion, performance, TypeScript) for a new or restructured surface or a whole-project audit. The only skill that writes the CI verdict artifact.
argument-hint: '[path | file | directory | url | screenshot | "staged" | "diff" | "pr" | "all"]'
allowed-tools: Bash, Read, Grep, Glob, Edit, Write, Agent, Artifact
---

# Improve UI

Run a verified UI review at the size the change deserves, present it, apply what is to be fixed, and write the CI verdict artifact when the repo uses the gate. When the user only wants an audit, present the report and stop there.

**When the pass reviews the session's own change**, applying what that change introduced or worsened is part of the work already asked for. Anywhere else nothing in the project is edited until the user picks, or has already asked for the findings to be fixed. Unasked, this skill writes only the run directory and the ledger under `.claude/ui-craft/`, and says so in one line.

## Execution mode

By default the session runs the process in `${CLAUDE_PLUGIN_ROOT}/agents/ui-team-lead.md` itself and dispatches the reviewers and the verifier directly. It hands that process to a nested agent (Step 4) only to keep its own context for other work. Where no Agent tool exists, it runs each process in turn, the verifier's last. The report header says which path ran. The dispatches in this skill set no model or effort; the session may choose a model per dispatch, and effort is never set.

## Step 1: Scope and size

Resolve the argument, the file rules and the prior ledger with `${CLAUDE_PLUGIN_ROOT}/references/review/02-evidence-pipeline.md` § Run setup. Above 100 files, say how many; ask whether to narrow the scope only when nothing fixes it, as a pull request's gate does.

**Then size the pass, before gathering context or dispatching anyone.** On a diff, read it and write one line: what could a user perceive differently because of it? Nothing, words, an existing component's look, an interaction, or a new or restructured surface. Staff to that answer by `${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` § Staff by effect. A wording or tiny visual change is one reader's work. The six verdicts the CI artifact needs never mean six agents: a dimension the diff cannot move gets its passing token with a one-line reason. A page, directory or URL with no diff is a whole surface.

## Step 2: Context

Gather what the dimensions in play will use and nothing more: platform and evidence level (§ Run setup), root and commit sha, framework and versions, token system, and, where a reviewer needs them, tsconfig strictness, linter, font and icon sources, perf tooling and the route inventory. PRODUCT.md and DESIGN.md are read by § Product context files of the same reference.

### Step 2a: The user's words

Quote the request or complaint that started the work, from this conversation and from the issue or pull request it answers, with each screenshot or screen it points at:

```
USER'S WORDS (the change is checked against these before anything else):
- "<quoted>" (<screenshot, screen or issue>): <the shape asked for, or complained about>
(or "only asked for a review")
```

The block reaches every reviewer, the verifier and whoever writes the fixes. A fix must not bring back a shape the user complained about.

### Step 2b: Flows in scope

Build the `FLOWS IN SCOPE` block by `${CLAUDE_PLUGIN_ROOT}/skills/review-ui/SKILL.md` Step 2.5. Defects that live between two files are visible only to a reviewer who has it.

### Step 2c: Doctrine constraints and owner vetoes

Build both blocks by Steps 3b and 3c of the same skill.

## Step 3: The brief

This is what the process works from, whichever path runs it. Reviewers get the blocks verbatim.

```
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

Create the run directory, then follow the phases of `${CLAUDE_PLUGIN_ROOT}/agents/ui-team-lead.md` with the brief.

To hand the process over instead, dispatch `subagent_type: "ui-craft:ui-team-lead"` with the brief as its prompt.

## Step 5: Present results

1. After a handed-over pass, read `<RUN DIRECTORY>/merged-report.md` from disk: the returned message truncates. A missing or near-empty file is a failed run.
2. Check the report against § Before you return of the lead's process. A failure goes back once, naming what is missing. If it still fails, finish it yourself by the rules of `${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` and present it flagged. An unverified report is never presented.
3. When the user asked for the review itself, show its numbered findings. When the pass is one step of other work, name the report file instead. Either way tell the user in plain words, one line each and at most five, worst first: what was already wrong before this change, repeats named as repeats, and any finding that waits on their decision. Say what a visitor sees and what you would do. Name any possible blocker still owed a measurement nobody could take.
4. Refresh `.claude/ui-craft/last-review.json` by `${CLAUDE_PLUGIN_ROOT}/skills/review-ui/SKILL.md` Step 8. A dimension that was unaffected or not assessed stays out of `dimensions`.
5. When the harness has an Artifact tool, offer the report as a shareable page.
6. When the pass reviews the session's own change, go on to Step 6 with everything that change introduced or worsened, unless the user wanted only an audit. Otherwise ask what to apply, unless the request already said, and offer "all CRITICAL and HIGH", "quick wins", a named pass, finding numbers, "everything in <filename>", or "skip".

## Step 6: Apply and close

Apply what Step 5 settled, each finding with its stated replacement and nothing adjacent: the report is not a sweep. Fix in the codebase's own files and patterns: a token before a component when the value recurs, blocked tasks and missing states before looks, and restyling leaves logic alone. `${CLAUDE_PLUGIN_ROOT}/references/review/07-surgical-visual-upgrade.md` is the method only when the ask is to lift the look of a whole unthemed surface.

Before building:

- A fix that rests on an `[unverified: ...]` claim starts with the check that would settle it, and is dropped if the check refutes it. When the code alone proves the defect, go ahead.
- Whoever writes the fixes has `USER'S WORDS` and `OWNER VETOES`, and the finished diff is read against both. A vetoed device is replaced from the same tell's row in `${CLAUDE_PLUGIN_ROOT}/references/aesthetic/06-substance-floor.md` § 6 or left open. A visual device whose replacement the user has not seen is shown to them before it goes, unless the project's rules leave interface decisions to the session: then choose, and say what replaced it.
- A live repo rule that would revert the fix (a pin test, a word-count floor, a doctrine line) is retired in the same change, with the user's say-so when the rule is theirs, or the fix is held and the rule named.

**Blockers first.** A batch that fixes a CRITICAL or HIGH, or restructures a surface, ends with the finish pass: `ui-craft:ui-verifier` in FINISH MODE with a fresh context and the packet `${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` § Finish pass lists. Report its disposition word and act on it.

**Then one closing batch, with no re-review,** for the remaining real findings the change introduced or worsened. Fold them into the blocker batch when there is one. The one exception: logic in it that is new since the first review is read once. What is still open after it is named to the user with its reason and recorded, not chased. A proven CRITICAL or HIGH keeps getting rounds until it is fixed.

After a batch, run once, where the project runs them, the tests and lint for the files it touched, the type gate (`${CLAUDE_PLUGIN_ROOT}/references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck gate) and `scan_tells.mjs` on those files against the first run; only findings the batch added or grew are yours to triage (`${CLAUDE_PLUGIN_ROOT}/references/review/07-surgical-visual-upgrade.md` § 8). A batch that gets the finish pass also has the same widths and states recaptured into `<RUN DIRECTORY>/evidence/after/`, with the before and after numbers side by side: a fix meant to add substance that moved no number did not land. The closing batch is not recaptured.

Save a non-obvious pattern to the goodmem Learnings space when goodmem is configured.

## Step 7: The CI verdict artifact

This skill is its only producer. When the repo has `ci/ui-craft-gate.sh` or `.claude/ui-craft-artifacts/`, write `.claude/ui-craft-artifacts/<PR_NUMBER-or-reviewed-short-sha>.json`, last, for the reviewed sha: the last commit that touched a UI path (`${CLAUDE_PLUGIN_ROOT}/ci/README.md`), which is the closing batch's only when that batch touched one. When the user asked only for an audit, offer it instead. `${CLAUDE_PLUGIN_ROOT}/ci/verdict-artifact-schema.json` is the shape, and that README shows a filled one, the key mapping and the policy. Build it from the verifier's `verified.json`, when there is one, as it then stands: take out the findings the closing batch resolved and re-derive those tokens from the table first.

- **Six tokens, none invented.** `visual`, `responsive`, `motion`, `accessibility`, `runtime` and `antiAiAesthetic` each carry the verifier's token, examined or unaffected, mapped by § Tokens at the CI gate of the verdicts reference. `typescriptSafety` is left out of a project without TypeScript, and `usability` always. A required dimension that is not assessed has no token: have it examined, and write no artifact until then.
- **Findings.** `evidence.open_findings` holds the introduced and worsened findings still open. The gate reads nothing else inside `evidence`, so the already-there list and the unaffected reasons go beside it, as `already_there` and `unaffected`, where the next review can find them.
- **A moved commit is not a new change.** When a merge or rebase moves the reviewed commit, the scope's own diff keeps the same `git patch-id --stable`, and the base left alone the files in scope, what they import, and the layouts, tokens and global styles above them, no agent runs: once the type gate and tests pass on the new head, rewrite `sha`, the timestamp and any shifted lines, and name the source sha in `scope`. If the base changed one of those files, one verifier reads only that.
