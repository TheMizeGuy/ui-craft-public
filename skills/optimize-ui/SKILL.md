---
name: optimize-ui
description: Audit UI performance, including Core Web Vitals, bundle size, images, hydration, rendering and native scroll jank. Measure first and verify approved optimizations.
argument-hint: '[path | file | directory | url | trace | "staged" | "diff" | "pr" | "all"]'
allowed-tools: Bash Read Grep Glob Edit Write Agent
---

# Optimize UI

First read the [runtime guide](../../RUNTIME.md) relative to this `SKILL.md`, following any symlink. Its directory is `<kit>`. Use the role files and evidence rules there in every execution mode. If the link is missing, use the full kit supplied with the request or ask for the complete installation.

Coordinate a performance review of UI code: gather context, dispatch the perf engineer, and present actionable results. For a multi-dimension review use `review-ui`; for a verified pass use `improve-ui`.

**The project's source is not edited until the user picks.** Measuring is part of the review: where they are available and the project's and the machine's rules allow it, the typecheck gate, the project's own build and Lighthouse run the way the project runs them and leave their usual output (a build directory, a report, a log). The only file this skill itself writes unasked is the review ledger (Step 6).

## Scope of the perf engineer

`ui-perf-engineer` owns two adjacent dimensions in one agent: (1) load and delivery performance, meaning Core Web Vitals, bundle size, font/image loading, hydration; and (2) runtime and rendering stability, meaning jank, dropped frames, layout thrash, unnecessary re-renders. On web this is the full CWV + bundle + rendering picture. On native, it also covers rendering stability: SwiftUI body re-computation and `@State`/`@Observable` churn, Compose recomposition scope and `remember`/`derivedStateOf` misuse. Include those angles in the prompt when the platform is Apple/Android.

Both halves report under one dimension, `Runtime smoothness`, whose verdict family is RESPONSIVE / ACCEPTABLE / SLUGGISH / UNSTABLE. The CI artifact key for it is `runtime`; the finding `dimension` value is `performance`.

## Execution mode

Use `agents/ui-perf-engineer.md` with the Step 3 brief, in a worker or directly in this session. Name the mode in the report.

## Finding vocabulary

The finding template, the severity scale, and the confidence classes live in `references/review/01-universal-rubric.md`. An unmeasured runtime claim carries `[unverified: runtime measurement needed]` on its `Evidence:` line and is capped at MEDIUM until it is measured, which is why this skill measures first. On a diff, each finding says on its `Origin:` line whether the change introduced or worsened it or it was there before, and only the first two set the verdict (`references/review/04-verdicts-and-verification.md` § Cause).

For a source review every finding carries `id` (`performance-<kebab-slug>`), `dimension` (`performance`), `file`, and `line`.

## Step 1: Determine scope

Resolve the argument with `references/review/02-evidence-pipeline.md` § Run setup, excluding screenshots. Accept a readable performance trace or profile on its own, including a native recording. With source, include build and framework configs (next.config, vite.config, tailwind.config, package.json). Without source, skip the ledger and project checks. Use actual runtime or recorded measurements for LCP, INP and CLS. Source alone cannot establish their values.

### Check for a prior ledger

Check for the prior ledger as § Run setup describes. When one loads, its `performance`-dimension findings are this run's baseline, and Step 5 reports the delta.

## Step 2: Pre-flight context

Gather what the Step 3 `PROJECT CONTEXT` block asks for: framework, React version and bundler (webpack / Vite / Turbopack); the perf-relevant config (images, fonts, experimental flags); tsconfig strict flags, target and module; existing perf tooling (Lighthouse CI, `web-vitals`, `@vercel/analytics`); and whether a bundle analyzer is installed. For native targets, note the SwiftUI vs UIKit or Compose vs XML split and whether Instruments or a profiler trace is available.

### Step 2a: Establish the evidence level

Determine the level by § Run setup. For a performance pass the levels permit:

| Result | Evidence level | What it permits |
|---|---|---|
| Page opened in a browser tool + source | `code + browser` | Only the metrics actually captured, separating field and lab readings |
| Source, plus a trace, profile or Lighthouse run made elsewhere | `code + captures` | What those readings cover, at natural severity; the rest as `code-only` |
| Source only | `code-only` | Static analysis and cited reference impacts; every runtime claim carries the unverified modifier |
| Page opened or trace examined without source | `runtime-only` | Findings limited to observed behavior. Name the URL or recording and conditions in place of file and line. Leave code fixes and project files pending source. |
| No usable source or readings | Insufficient evidence | Ask for a reachable URL, trace or build |

Pass the level into the agent prompt and print it in the report header. Never claim measured numbers on a `code-only` run.

## Step 3: Construct the agent prompt

```
UI CRAFT ROOT: <absolute kit path>
SCOPE: <pinned snapshot and path mapping, URL or recording and conditions, plus base and introduced or worsened behaviour on a diff>

PLATFORM: <web / iOS / Android>
EVIDENCE LEVEL: <code + browser / code + captures / code-only / runtime-only>

PROJECT CONTEXT (omit unavailable fields):
- Root: <absolute path>
- Framework: <react/next/vite/remix/astro; or SwiftUI/Compose>
- React version: <version>
- Bundler: <webpack/vite/turbopack>
- Tailwind: <v3/v4/none>
- Image optimization: <next/image / manual / none>
- Font loading: <next/font / manual preload / Google Fonts CDN / none>
- Perf tooling installed: <web-vitals / vercel-analytics / lighthouse-ci / none>
- Bundle analyzer: <available / not installed>
- Results covering the reviewed files and revision, including local edits: <type gate, build, Lighthouse, field data or native profile | none>

PRIOR PERFORMANCE FINDINGS: <performance-dimension entries from the ledger, or "none">

USER'S WORDS: <the request or complaint that started the work, quoted, or "none">

KIT REFERENCES: references/performance/: the ones this scope can use, and
references/design/05-tailwind-v4.md when the project uses Tailwind v4. The role file names the
finding format.

TASK:
1. Examine the recordings, page and source in scope. Skip project checks without source.
2. Use matching results, including failures. On TypeScript projects resolve the gate through
   references/typescript/01-ts6-essentials.md § The TypeScript 7 typecheck gate.
   Run missing checks (type gate, project build, web Lighthouse) only where applicable, available
   and allowed for an agent by both project and machine rules. Name any command still owed.
3. Identify the likely LCP element per page (web) or the most re-render-prone view (native).
4. Review all perf angles from the role file, load/delivery AND runtime/rendering stability.
5. State impact for each finding. Separate lab observations, field metrics and estimates.
6. Use the canonical finding format and the role's severity scale. Include `Origin:` on a diff.
   With source include `id`/`dimension`/`file`/`line`. Otherwise give the observed `Surface:`.
7. End with the applicable budget check table and available tooling output.

ACCEPTANCE CRITERIA (report is rejected if any fails):
1. Summary block present: scope, evidence level, likely LCP element / hottest view, tooling
   status, budget check, finding counts, and a `**Verdict:**` line whose value is one of
   RESPONSIVE / ACCEPTABLE / SLUGGISH / UNSTABLE. A canonical token, not prose.
2. Every finding has an impact line with a measurement, a labelled and sourced estimate,
   a user-visible consequence or the unverified risk and check owed. A measured delta needs
   comparable readings. A lab result alone cannot establish a field CWV failure.
3. With source, every finding has current code, a verbatim-applicable fix and machine fields. For runtime-only evidence, cite the observation and next diagnostic instead.
4. Tooling section states what ran and what was unavailable. No silent skips.
5. The `runtime_instability` blocker flag is proposed, or explicitly stated as not proposed.
```

## Step 4: Run the performance review

Run `ui-perf-engineer` on the Step 3 brief and collect the full report before applying the acceptance criteria.

## Step 5: Present results

1. Gate the report against the ACCEPTANCE CRITERIA from Step 3. Any failure means one re-dispatch naming the failed criterion; a second failure means present it flagged. A dispatch that returns nothing, an error or a refusal is re-dispatched once before the gate applies; if it fails again, run the measurement-first process in this session (Execution mode) and say in the header which path ran.
2. Check the findings against the evidence and derive the final token and flag by `references/review/04-verdicts-and-verification.md` § Verdict derivation. Show the report under a header carrying the scope, evidence level, the `Runtime smoothness` verdict token and the `runtime_instability` flag state. Explain any correction.
3. If a prior ledger was loaded, prepend the performance delta by `references/review/08-shared-review-steps.md` § Delta semantics.
4. Refresh the ledger now (Step 6). Reconcile after approved edits, closing only confirmed fixes and recording regressions. Without a writable project or source identifiers report that it was not saved.
5. For an audit-only, read-only or runtime-only review, stop with the report. Otherwise ask which optimizations to apply if the user has not specified them.
   ```
   Apply any of these optimizations? Tell me which:
   - "all CRITICAL" / "all CRITICAL and HIGH"
   - "finding 3 and 7"
   - "everything in <filename>"
   - "skip"
   ```
6. Apply approved fixes with the available editing tools and source. Verify the changed revision where the project and machine permit.
   - On TypeScript projects run the gate resolved in Step 3. Run the project's build when available.
   - Repeat the applicable measurement on the same route or native view under comparable conditions. Report bundle and runtime deltas only for matched readings. Mark missing checks and unverified improvements explicitly.

## Step 6: Refresh the ledger

With source identifiers and permission to write, refresh `.claude/ui-craft/last-review.json` in the reviewed project. Skip it for an explicit read-only request.

- Follow the preservation and verification rules in `references/review/08-shared-review-steps.md` § Refresh the ledger. Write `"schemaVersion": 3` (the shape in `references/review/08-shared-review-steps.md` § Refresh the ledger) and emit this run's `performance`-dimension findings in the canonical shape, each with `"status": "open"`. Carry forward the prior ledger's `measurements` block unchanged; this pass does not re-measure substance.
- Set `"dimensions": ["performance"]` for this run.
- **Carry forward, unchanged, every prior entry this run did not re-check**: every other dimension, and performance entries on files outside this scope. The ledger is a union across runs, not a snapshot of the last one.

Say whether the ledger was refreshed.

## Step 7: No CI verdict artifact here

`improve-ui` is the only producer of the CI gate artifact, which needs a token for every required dimension. If the repo has `ci/ui-craft-gate.sh` or a `.claude/ui-craft-artifacts/` directory, point at `improve-ui`.
