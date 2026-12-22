---
name: optimize-ui
description: |-
  Audit and optimize UI performance (Core Web Vitals LCP/INP/CLS, bundle size, fonts, images, rendering, React/RSC/hydration, or native SwiftUI/Compose scroll jank). Dispatches ui-craft:ui-perf-engineer to measure first and produce metric-impacted fixes.
argument-hint: '[path | file | directory | url | "staged" | "diff" | "pr" | "all"]'
allowed-tools: Bash, Read, Grep, Glob, Edit, Write, Agent
---

# Optimize UI

Coordinate a performance review of UI code: gather context, dispatch the perf engineer, and present actionable results. For a multi-dimension review use `review-ui`; for a verified pass use `improve-ui`.

**The project's source is not edited until the user picks.** Measuring is part of the review: where they are available, the typecheck gate, the project's own build and Lighthouse run the way the project runs them and leave their usual output (a build directory, a report, a log). The only file this skill itself writes unasked is the review ledger (Step 6).

## Scope of the perf engineer

`ui-craft:ui-perf-engineer` owns two adjacent dimensions in one agent: (1) load and delivery performance, meaning Core Web Vitals, bundle size, font/image loading, hydration; and (2) runtime and rendering stability, meaning jank, dropped frames, layout thrash, unnecessary re-renders. On web this is the full CWV + bundle + rendering picture. On native, it also covers rendering stability: SwiftUI body re-computation and `@State`/`@Observable` churn, Compose recomposition scope and `remember`/`derivedStateOf` misuse. Include those angles in the prompt when the platform is Apple/Android.

Both halves report under one dimension, `Runtime smoothness`, whose verdict family is RESPONSIVE / ACCEPTABLE / SLUGGISH / UNSTABLE. The CI artifact key for it is `runtime`; the finding `dimension` value is `performance`.

## Execution mode

The `ui-perf-engineer` is dispatched as a subagent by default. For a small scope, or where no Agent tool exists, the session may run its measurement-first process itself and say so in the report header. The dispatch in this skill sets no model or effort; the session may choose a model, and effort is never set.

## Finding vocabulary

The finding template, the severity scale, and the confidence classes live in `${CLAUDE_PLUGIN_ROOT}/references/review/01-universal-rubric.md`. An unmeasured runtime claim carries `[unverified: runtime measurement needed]` on its `Evidence:` line and is capped at MEDIUM until it is measured, which is why this skill measures first. On a diff, each finding says on its `Origin:` line whether the change introduced or worsened it or it was there before, and only the first two set the verdict (`${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` § Cause).

Every finding carries `id` (`performance-<kebab-slug>`), `dimension` (`performance`), `file`, and `line`.

## Step 1: Determine scope

Resolve the argument with the scope table and file rules in `${CLAUDE_PLUGIN_ROOT}/references/review/02-evidence-pipeline.md` § Run setup, minus the screenshot row, and also include the build and framework configs (next.config, vite.config, tailwind.config, package.json). A URL is the only scope on which LCP, INP, and CLS can be measured rather than estimated.

### Check for a prior ledger

Check for the prior ledger as § Run setup describes. When one loads, its `performance`-dimension findings are this run's baseline, and Step 5 reports the delta.

## Step 2: Pre-flight context

Gather what the Step 3 `PROJECT CONTEXT` block asks for: framework, React version and bundler (webpack / Vite / Turbopack); the perf-relevant config (images, fonts, experimental flags); tsconfig strict flags, target and module; existing perf tooling (Lighthouse CI, `web-vitals`, `@vercel/analytics`); and whether a bundle analyzer is installed. For native targets, note the SwiftUI vs UIKit or Compose vs XML split and whether Instruments or a profiler trace is available.

### Step 2a: Establish the evidence level

Determine the level by § Run setup. For a performance pass the levels permit:

| Result | Evidence level | What it permits |
|---|---|---|
| Browser tool + URL + source | `code + browser` | Measured CWV, real traces, verified findings at natural severity |
| Source, plus a trace, profile or Lighthouse run made elsewhere | `code + captures` | What those readings cover, at natural severity; the rest as `code-only` |
| Source only | `code-only` | Static analysis and cited reference impacts; every runtime claim carries the unverified modifier |
| Neither | Refuse | Say so and ask for a URL or a build |

Pass the level into the agent prompt and print it in the report header. Never claim measured numbers on a `code-only` run.

## Step 3: Construct the agent prompt

```
SCOPE: review these files for performance (on a diff: what the change introduces or worsens):
<absolute path list, plus the URL when one was supplied>

PLATFORM: <web / iOS / Android>
EVIDENCE LEVEL: <code + browser / code + captures / code-only>

PROJECT CONTEXT:
- Root: <absolute path>
- Framework: <react/next/vite/remix/astro; or SwiftUI/Compose>
- React version: <version>
- Bundler: <webpack/vite/turbopack>
- Tailwind: <v3/v4/none>
- Image optimization: <next/image / manual / none>
- Font loading: <next/font / manual preload / Google Fonts CDN / none>
- Perf tooling installed: <web-vitals / vercel-analytics / lighthouse-ci / none>
- Bundle analyzer: <available / not installed>

PRIOR PERFORMANCE FINDINGS: <performance-dimension entries from the ledger, or "none">

USER'S WORDS: <the request or complaint that started the work, quoted, or "none">

PLUGIN REFERENCES: ${CLAUDE_PLUGIN_ROOT}/references/performance/. Read the ones this scope can use BEFORE reviewing.
Also read: ${CLAUDE_PLUGIN_ROOT}/references/design/05-tailwind-v4.md for Tailwind v4 perf, and
${CLAUDE_PLUGIN_ROOT}/references/review/01-universal-rubric.md for the finding format.

TASK:
1. Read all files in scope.
2. If available: run the TypeScript 7 gate (resolved as
   ${CLAUDE_PLUGIN_ROOT}/references/typescript/01-ts6-essentials.md § The TypeScript 7 typecheck
   gate describes), the build command, and Lighthouse.
3. Identify the likely LCP element per page (web) or the most re-render-prone view (native).
4. Review all perf angles per your system prompt: load/delivery AND runtime/rendering stability.
5. Quantify estimated impact for each finding ("+800ms LCP", "+0.15 CLS", "+120KB JS",
   "dropped frames on scroll").
6. Output in the canonical finding format, with the impact line, plus `id`/`dimension`/`file`/`line`
   and, on a diff, `Origin:`. Severity by your system prompt's scale.
7. End with perf budget check table + raw tooling output.

ACCEPTANCE CRITERIA (report is rejected if any fails):
1. Summary block present: scope, evidence level, likely LCP element / hottest view, tooling
   status, budget check, finding counts, and a `**Verdict:**` line whose value is one of
   RESPONSIVE / ACCEPTABLE / SLUGGISH / UNSTABLE. A canonical token, not prose.
2. Every finding has an impact line: quantified ("+Xms LCP" / "+X KB JS" / "+0.0X CLS" /
   "N dropped frames"), measured or cited from a reference, or, on a loading-choreography
   finding with no metric delta, the user-visible consequence.
3. Every finding: current code + verbatim-applicable fix + reference citation + machine fields.
4. Tooling section states what ran and what was unavailable. No silent skips.
5. The `runtime_instability` blocker flag is proposed, or explicitly stated as not proposed.
```

## Step 4: Dispatch

- `subagent_type`: `"ui-craft:ui-perf-engineer"`
- `prompt`: the prompt from Step 3
- `description`: `"Perf review of N files"`

## Step 5: Present results

1. Gate the report against the ACCEPTANCE CRITERIA from Step 3. Any failure means ONE re-dispatch naming the failed criterion; a second failure means present it flagged. A dispatch that returns nothing, an error or a refusal is re-dispatched once before the gate applies; if it fails again, run the measurement-first process in this session (Execution mode) and say in the header which path ran.
2. Show it verbatim, under a header carrying the scope, evidence level, the `Runtime smoothness` verdict token, and the `runtime_instability` flag state.
3. If a prior ledger was loaded, prepend the performance delta by `${CLAUDE_PLUGIN_ROOT}/skills/review-ui/SKILL.md` § Delta semantics.
4. Refresh the ledger now (Step 6). It is written on every run, whether or not the user picks anything.
5. Prompt:
   ```
   Apply any of these optimizations? Tell me which:
   - "all CRITICAL" / "all CRITICAL and HIGH"
   - "finding 3 and 7"
   - "everything in <filename>"
   - "skip"
   ```
6. If the user picks, apply with Edit/Write. After applying:
   - Run the TypeScript 7 gate (resolved as in Step 3) to verify fixes compile.
   - Run the project's build when it has a build command, and report the bundle size delta against the before number.
   - Re-measure if a URL is available. A perf fix with no after-number is an assertion.

## Step 6: Refresh the ledger

Write (or overwrite) `.claude/ui-craft/last-review.json`:

- Write `"schemaVersion": 3` (the shape `review-ui` Step 8 documents) and emit this run's `performance`-dimension findings in the canonical shape, each with `"status": "open"`. Carry forward the prior ledger's `measurements` block unchanged; this pass does not re-measure substance.
- Set `"dimensions": ["performance"]` for this run.
- **Carry forward, unchanged, every prior entry this run did not re-check**: every other dimension, and performance entries on files outside this scope. The ledger is a union across runs, not a snapshot of the last one.

Note in one line that the ledger was refreshed.

## Step 7: No CI verdict artifact here

`improve-ui` is the only producer of the CI gate artifact, which needs a token for every required dimension. If the repo has `ci/ui-craft-gate.sh` or a `.claude/ui-craft-artifacts/` directory, point at `/ui-craft:improve-ui`.
