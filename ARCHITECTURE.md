# ui-craft: Architecture

Internal map of files, responsibilities, data contracts and design decisions. Agents cite § Data
contracts at runtime, so it has to stay true; the rest is for people.

## Mission

Four UI workflows use the same role files on every host. Web work covers TypeScript, React and Tailwind v4 in depth. The review overlays also cover Apple and Android interfaces. Design starts from the product and its audience. Reviews identify defects with evidence, severity and per-dimension verdicts. The coordinator applies approved changes and fixes what its own reviewed change introduced or worsened, unless asked only for an audit.

## Layout

```
ui-craft/
├── RUNTIME.md                  kit paths, role execution, evidence and handoffs
├── .claude-plugin/{plugin.json, marketplace.json}  Claude Code distribution
├── README.md / USAGE.md / ARCHITECTURE.md / CHANGELOG.md
├── hooks/hooks.json           opt-in design hook registration: PostToolUse on Edit|Write and Stop, both behind a shell guard on .claude/ui-craft/hook.json
├── skills/                    4 user-invoked entry points
│   ├── design-ui/SKILL.md     "design a [thing]"
│   ├── review-ui/SKILL.md     "review my UI / check this component"
│   ├── improve-ui/SKILL.md    "improve / full UI pass"
│   └── optimize-ui/SKILL.md   "optimize for Core Web Vitals / fix LCP"
├── agents/                    10 agents: 9 specialists + ui-team-lead, none carrying a model pin
│   ├── ui-craft-architect.md       greenfield design + token systems + code
│   ├── ui-visual-reviewer.md       visual/POV/affordance/state audit + usability and task flow
│   ├── ui-anti-slop-auditor.md     internal AI-tell catalogue walker
│   ├── ui-accessibility-reviewer.md WCAG 2.2 + APCA + keyboard + screen reader
│   ├── ui-motion-reviewer.md       animation timing/purpose/reduced-motion
│   ├── ui-responsive-reviewer.md   viewport/overflow/safe-area/reflow
│   ├── ui-perf-engineer.md         CWV + bundle + rendering + hydration
│   ├── ui-typescript-engineer.md   TS6/7 strictness + TS7 type gate
│   ├── ui-verifier.md              last reader: evidence, cause, dedup, severity, verdict tokens, finish mode
│   └── ui-team-lead.md             the improve-ui process: size, evidence, dispatch, verify, report
├── references/                 self-contained knowledge files, 11 domains; README.md is their index
│   ├── catalogue/{01-ai-tells, 02-empirical-evidence}.md
│   ├── review/{01-universal-rubric, 02-evidence-pipeline, 03-viewport-matrix, 04-verdicts-and-verification, 05-density-and-economy, 06-measurement-traps, 07-surgical-visual-upgrade, 08-shared-review-steps}.md
│   ├── platform/{01-web-overlay, 02-apple-overlay, 03-android-overlay}.md
│   ├── accessibility/{01-wcag-2-2, 02-keyboard-focus, 03-motion-reduce, 04-screen-reader}.md
│   ├── usability/{01-task-flows-and-journeys, 02-forms-and-error-recovery, 03-navigation-and-information-architecture, 04-states-feedback-and-affordances, 05-app-shells-and-content-layout}.md
│   ├── responsive/{01-fluid-and-intrinsic-sizing, 02-breakpoints-vs-container-queries, 03-zoom-orientation-and-adaptive}.md
│   ├── design/{01-color-oklch, 02-typography, 03-spacing-rhythm, 04-motion, 05-tailwind-v4, 06-shadcn-customization, 07-depth-and-overlays, 08-ux-writing, 09-token-drift-and-retints, 10-hero-and-section-architectures, 11-image-to-code-replication, 12-copy-placement-and-volume}.md
│   ├── aesthetic/{01-point-of-view, 02-distinctive-systems, 03-taste-checklist, 04-style-taxonomy, 05-brand-direction-and-reference-generation, 06-substance-floor}.md
│   ├── performance/{01-core-web-vitals, 02-react-19-perf, 03-css-perf, 04-bundle-loading, 05-measurement, 06-perceived-performance, 07-runtime-engine-patterns}.md
│   ├── typescript/{01-ts6-essentials, 02-component-typing, 03-state-typing, 04-branded-primitives}.md
│   └── architecture/{01-component-patterns, 02-state-architecture, 03-styling-architecture}.md
├── scripts/                    zero-dependency tools: Node programs, and the measure_* scripts evaluated in the page
│   ├── export_skills.mjs      exports one complete kit per skill to a new directory
│   ├── measure_accessibility.js  runs a page-local axe-core or a permitted, integrity-checked download
│   ├── measure_density.js      viewport utilisation / width distribution / page length / copy volume and placement
│   ├── measure_substance.js    the substance floor: accent, surface levels, boundaries, focal visual, imagery, hierarchy
│   ├── audit_doctrine.mjs      the reviewed repo's own docs, lints and tests that may enforce flatness or text volume, as candidates for the review to read
│   ├── scan_tells.mjs          deterministic scanner for the catalogue's exact-signature tells and the declared-CSS measurements (contrast, type floors, reading mechanics), ported from anti-slop's design rules and mapped to ui-craft codes; honours anti-slop-allow and its rule-scoped form
│   ├── lib/design-detect.mjs   the shared detection module (parsing, comment blanking, class sets, colour maths, detectors), vendored byte for byte from anti-slop below a one-line header; edited there, never here
│   ├── design_hook.mjs         the opt-in design hook: a per-edit pass over the scanner's mechanical rules and a Stop deep pass with session attribution
│   └── check_references.mjs    every plugin citation and section reference resolves; an unresolved pointer is a silent capability loss
├── tests/                      regression corpus + scoring harness
│   ├── corpus/                 labeled fixtures (anti-slop MIT-corpus and authored, clean and near-miss controls included; counts in labels.json) + ground-truth findings
│   ├── harness/portable.selftest.mjs  loads each skill in isolation and runs its scanner
│   ├── harness/browser.selftest.html  browser measurements on a local HTTP page
│   ├── harness/tooling.selftest.mjs  doctrine and citation commands, including isolated installs
│   ├── harness/score-review.mjs    scores an auditor findings file against the corpus labels, gates recall and precision >= 0.8
│   ├── harness/scan-tells.selftest.mjs  the scanner against the corpus: clean controls at zero, covered labels found, the escape hatch honoured, the vendored module's hash pinned, a probe and its twin for every narrowing
│   ├── harness/measure-colour.selftest.mjs  the substance script's colour parser against every notation Chrome computes (rgb, oklch, oklab, lab, lch, color()), pinned to the values it must produce
│   ├── harness/dogfood.mjs         the plugin's own shipped markdown scanned with scan_tells and audit_doctrine: no finding on prose, doctrine counts under their ceilings
│   ├── harness/design-hook.selftest.mjs  the hook's contract as cases: opt-in, never blocking, dedupe, caps, attribution
│   ├── harness/merge-findings.mjs   the scanner merge applied to an auditor run for scoring, and the judgment-only view
│   ├── harness/blind-copy.mjs       the fixtures copied outside the repo with their comments stripped, for a blind run
│   └── harness/label-contract.mjs  every corpus label's severity agrees with catalogue section 18
└── ci/                          CI gate: artifact schema + ui-craft-gate.sh + selftest.sh + adoption guide
```

When writes are permitted, all hosts share the same paths in the reviewed repository: the review ledger (`.claude/ui-craft/last-review.json`, when there are stable source identifiers); the run directory `.claude/ui-craft/runs/<timestamp>/` (scanner output for supported sources on `review-ui` and `improve-ui` runs, captures and measurement reports when there are any, `verified.json` and `merged-report.md` on `improve-ui`, and `design-ui`'s draft directory (code, `preview.html`, `design.txt`), captures and measurement reports, all before approval); and, in a repo with the gate, the CI gate artifact (default `.claude/ui-craft-artifacts/`).

## Loading the kit

In a checkout or plugin, each skill follows `../../RUNTIME.md` from its own directory. In an exported skill the link is `kit/RUNTIME.md`. The containing directory anchors the roles, references, scripts and CI contract. The target project remains the working directory. The exporter strips native argument hints, tool permissions and role metadata, includes the notices and any license, and takes the references from their index. It copies no project data or hook registrations.

The coordinator can use registered roles, supply the same role bodies to general workers or follow them sequentially. It passes the resolved kit location and permitted outputs in each brief. Roles without write access return complete contents for the coordinator. A single session identifies self-checks and hands off outstanding independent checks to a fresh reader before claiming verification. Explicit read-only requests leave even the ledger alone.

The browser owner runs the optional axe check and shares the result with the accessibility reviewer. The review coordinator alone can save a verified lesson through an authorized GoodMem writer. See `agents/ui-accessibility-reviewer.md` § Run automated checks and `references/review/08-shared-review-steps.md` § Save a verified learning. Each uses only permissions already available.

## Skill to agent mapping

| Skill | Roles | Mode |
|---|---|---|
| `design-ui` | `ui-craft-architect`, then on its rendered output the reviewers the design calls for: visual, anti-slop, responsive and accessibility for a new or restructured screen, one or two for a component | Single, then a review |
| `review-ui` | On a diff, the specialists whose dimension the change can move, often one. On a whole surface, up to five by rank: visual, accessibility, responsive, anti-slop, then motion, perf and TypeScript | The coordinator merges by the verifier’s rules |
| `improve-ui` | Sized the same way: one reviewer for words or a tiny visual change, up to all seven for a new or restructured surface or an audit, and `ui-verifier` last | The session runs the `ui-team-lead` process, or dispatches it as that agent |
| `optimize-ui` | `ui-perf-engineer` | Single |

What each agent reads is listed in its own file, by what the scope contains, and is not copied here.

## The orchestrator / specialist / verifier pattern

- An **orchestrator**, the session running a skill (or, for `improve-ui`, an agent it hands the `ui-team-lead` process to), sizes the pass to what the change can affect, gathers the evidence once and briefs the reviewers.
- **Specialists** each own one review dimension and leave the others' verdicts alone. Usability and task flow ride with `ui-visual-reviewer`, which is why it is briefed with the flow map.
- A **verifier** (`ui-verifier`, or the coordinator applying its rules on `review-ui` and on one-reviewer passes) reads last. Independent verification requires a reader who did not write the finding or the change. A self-check stays provisional.

Who is sent, which findings count, and which token an untouched dimension gets are `references/review/04-verdicts-and-verification.md` § Staff by effect and § Cause. The deterministic scanner runs at the orchestrator and merges after the specialists return (§ Scanner merge in the same file), and `ui-verifier` in a fresh context runs the finish pass after blocker fixes (§ Finish pass).

## Per-dimension verdict vocabularies (summary)

Each dimension gets its own four-point verdict, so a strong visual score cannot bury an accessibility gap. The seven families, the blocker flags and the derivation are in `references/review/04-verdicts-and-verification.md`; the CI artifact keys derive from the family names, so nothing renames them locally.

The report has a row for every dimension: a token someone earned, the best token marked `(unaffected)`, with the reason as its key finding, when the diff cannot move the dimension, or `not assessed` when it can and nobody examined it. The last is never passed.

The defect signals behind each family live in different places: visual, accessibility and the content and density lenses in `references/review/01-universal-rubric.md` Layer 1; responsive in `references/responsive/` plus `references/review/03-viewport-matrix.md` and the Web overlay row of Layer 2; motion in `references/design/04-motion.md`; runtime in `references/performance/`; anti-AI in `references/catalogue/`; type safety in `references/typescript/`.

**`usability` is a finding dimension without a verdict family, deliberately.** `ci/verdict-artifact-schema.json` reserves an optional `usability` key, but no family defines its tokens, so every agent omits the verdict and lets the findings and `core_task_blocker` carry the signal. Adding the family to the canonical file is what turns the key on.

## Evidence pipeline (summary)

A distance, size, ratio or layout shift ships only with a number somebody else can take again: a DOM or native reading, or a distance read off a full-size capture. This **geometry evidence rule**, the evidence levels and capture validity live in `references/review/02-evidence-pipeline.md`. A claim nobody has measured carries `[unverified: ...]` and sits at MEDIUM.

## Data contracts

Three schemas, shared across the harness, the ledger, and the CI gate so a finding never needs reshaping as it crosses from one surface to another.

**Finding (canonical: harness output, ledger entries, `verified.json`, CI artifact arrays):**

```json
{
  "id": "<dimension>-<kebab-slug>",
  "dimension": "visual|anti-ai|accessibility|motion|responsive|performance|typescript|usability",
  "severity": "CRITICAL|HIGH|MEDIUM|LOW|TASTE",
  "confidence": "<class per references/review/01-universal-rubric.md>",
  "file": "<repo-relative path or fixture name>",
  "line": 12,
  "title": "<short>",
  "evidence": "<optional>"
}
```

`line` and `evidence` are optional; when `line` is present the CI schema requires an integer >= 1, so omit the key rather than writing 0. `confidence` is one of the four classes in `references/review/01-universal-rubric.md` (Hard defect / Quality defect / Pattern smell / Taste note).

`ci/verdict-artifact-schema.json` is canonical for the `dimension` enum and `ci/ui-craft-gate.sh` parses that schema at runtime, rejecting an artifact carrying any value outside it. The enum above is a copy; never extend it here first.

The enum is deliberately coarser than the rubric: it names review dimensions (who reviewed it), while the rubric's Layer 1 names defect classes (what is wrong). Several Layer 1 rows, such as Content quality and Density and economy, have no enum value of their own. A finding in one of those takes the enum value of the specialist that raised it, in practice `visual`, and names the rubric row in its `title` so the class is still readable. That keeps it in the ledger delta and in the gate instead of dropping it, at the cost of not being filterable by rubric row on its own.

Substance findings (`references/aesthetic/06-substance-floor.md`) are `dimension: visual` with `Substance:` in the title and their numbers on the `Measurement:` line. Doctrine findings (a reviewed repo's own docs, lints or tests that enforce flatness or text volume, surfaced by `scripts/audit_doctrine.mjs` in `review-ui` Step 3b and `improve-ui` Step 2c) are `dimension: visual` with ids `visual-doctrine-<slug>` and titles beginning `Doctrine:`. A finding's `Origin:` line lives in the report, not in this shape.

Widening the enum is a schema change, not an edit. `ci/ui-craft-gate.sh` hardcodes nothing about the enum: it reads the schema file, so the schema's `id` pattern must be widened alongside its `dimension` enum or every finding with the new value fails on the `id` slug instead. Bump `schemaVersion` (the gate reads the `const` and hard-rejects any other value) and update the three surfaces that restate the shape (this file, `ci/verdict-artifact-schema.json`, `tests/harness/README.md`) in the same commit.

**Review ledger, schema v3 (`.claude/ui-craft/last-review.json`, written in the reviewed repo by `review-ui`, `improve-ui` and `optimize-ui`, on writable runs with source identifiers; `design-ui` writes none):**

```json
{
  "schemaVersion": 3,
  "timestamp": "<ISO-8601 timestamp>",
  "scope": "<the resolved scope that produced this run>",
  "commit": "<git sha if available>",
  "dimensions": [ /* each dimension actually reviewed this run */ ],
  "findings": [ /* canonical finding shape, each with "status": "open" */ ],
  "measurements": { /* optional, v3: keyed by width, scalar readings defined in the shared review steps */ }
}
```

`measurements` is keyed by width: `{"1920": {"utilisation", "accentChroma", "accentRoles", "surfaceLevels", "imagesPerSection", "wordsBeforePrimary", "orphanParagraphs", "textOnlySections"}}`, written by `review-ui` and `improve-ui` when something was measured and carried forward by `optimize-ui`. It exists for one delta bucket, **SUBSTANCE REGRESSED**.

Across all three skills, match open findings by `id` and project-relative `file` regardless of the last run's scope. Preserve unchecked entries and reconcile again after verified edits. Only compare readings tied to matching contexts, using the extraction table in `references/review/08-shared-review-steps.md` § Refresh the ledger. A missing ledger starts a new history. Leave an invalid, unreadable or unsupported ledger intact.

**CI gate artifact, schema v3 (`ci/verdict-artifact-schema.json` is canonical and the gate parses that file at runtime rather than reimplementing it; written to the configurable artifact directory, default `.claude/ui-craft-artifacts/<PR_NUMBER-or-reviewed-short-sha>.json`):**

```json
{
  "schemaVersion": 3,
  "sha": "<git sha, lowercase hex 7-40 chars, REQUIRED: the gate's binding key>",
  "pr": "<pr number, optional convenience for file lookup, never a substitute for sha>",
  "timestamp": "<ISO-8601 timestamp>",
  "reviewer": "ui-team-lead",
  "scope": "<resolved scope>",
  "verdicts": {
    "visual": "GREEN|YELLOW|RED",
    "responsive": "GREEN|YELLOW|RED",
    "motion": "GREEN|YELLOW|RED",
    "accessibility": "GREEN|YELLOW|RED",
    "runtime": "GREEN|YELLOW|RED",
    "antiAiAesthetic": "GREEN|YELLOW|RED",
    "typescriptSafety": "<optional: omit on non-TypeScript projects>",
    "usability": "<optional: omit, no verdict family defines it yet>"
  },
  "overall": "GREEN|YELLOW|RED",
  "blocker_findings": [ /* canonical finding shape, CRITICAL findings */ ],
  "high_findings": [ /* canonical finding shape, HIGH findings */ ],
  "evidence": { "open_findings": [ /* canonical finding shape at MEDIUM/LOW/TASTE; not empty when any verdict is YELLOW */ ] }
}
```

The `verdicts` keys follow the CI-gate naming, not the finding `dimension` enum; `ci/README.md` holds the mapping table. Six verdicts are required and none may be omitted: a dimension the change cannot move is GREEN and unaffected, and while one it can move is not assessed there is no artifact to write. The best token of a family maps to **GREEN**, the second to **YELLOW**, the third and fourth to **RED**.

The gate (`ci/ui-craft-gate.sh`) passes only when a schema-valid artifact bound to the reviewed sha exists, no verdict is RED, `blocker_findings` is empty, no finding in `blocker_findings`, `high_findings` or `evidence.open_findings` is CRITICAL or HIGH, `overall` is not GREEN over a YELLOW dimension, and `evidence.open_findings` is non-empty when any verdict is YELLOW. That last check is one for the whole artifact, not one per dimension. This is the default `blocking` policy; `UI_CRAFT_GATE_POLICY=strict` also requires GREEN throughout and rejects MEDIUM and LOW in `evidence.open_findings`. The reviewed sha is the last commit that touched a UI-adjacent path, deliberately not `HEAD`: an artifact can never name the commit it is committed into. `evidence` is an open object and `open_findings` is the only key in it the gate reads. `ci/README.md` is the full policy.

### Design hook config (`.claude/ui-craft/hook.json`)

An input the user writes in the reviewed repo, so it carries no `schemaVersion`:

```json
{ "enabled": true, "surface": "content", "perEdit": true, "stop": true, "quiet": false, "ignore": [], "log": false }
```

Every key but `enabled` is optional and takes the value shown when absent; unknown keys are ignored. A missing or unparseable file, or `enabled` other than `true`, keeps the hook silent, and the registration's shell guard means a project without the file never starts node. The optional Claude Code adapter finds the file through `CLAUDE_PROJECT_DIR`, else the payload's `cwd`. `surface` is one of `control`, `content`, `marketing`, `article`; `ignore` holds globs relative to the project root. USAGE.md § Design hook documents each key.

The hook's session state is internal and not a contract: one JSON file per session, `version: 2`, under the plugin data directory (`CLAUDE_PLUGIN_DATA`, else a folder in the system temp directory), discarded and started fresh on a version or project mismatch, and kept outside the reviewed repo. It tracks occurrence fingerprints and queues files beyond the stop pass's 20-file or message limit.

**The deterministic layer.** `scripts/scan_tells.mjs` is the cheap deterministic half of the anti-AI read, never a substitute for the semantic half: it finds the exact-signature tells a regex can see, measures what declared CSS decides (contrast, type floors, side stripes, focus forms, zoom lock and the rest), applies the catalogue's presence and concentration rules per file, marks its candidates `heuristic: true`, and suppresses any hit carrying `anti-slop-allow` (or, in its scoped form `anti-slop-allow: <rule or code> -- <reason>`, only the rules it names). It runs every rule over comment-blanked source through `scripts/lib/design-detect.mjs`, the detection module it shares with anti-slop, and reads a `DESIGN.md` above the file for its palette and typography. Its JSON output is `{ summary, findings, coverage, skipped }`: each finding's `occurrences` list holds every match with its line, column and matched text, `coverage` names the rules that did not run on a file's surface, and `skipped` lists the paths it could not scan. `design-ui` Step 6 runs it on the draft files and the preview; `review-ui` and `improve-ui` scan the pinned snapshot by surface class and merge after the specialists return. The coordinator uses `path` to map a hit to project-relative `file`, then checks the actual cause and occurrence before deduplicating. The structural tells (sameness, a subtraction-only system, flow defects) remain the agents' job.

**The corpus-harness feedback loop:** `references/catalogue/01-ai-tells.md` and `agents/ui-anti-slop-auditor.md` are the two files most likely to silently regress detection quality (a tell definition tightened for one false positive can blind the auditor to a real one). `tests/harness/score-review.mjs` closes that loop, but it does not close it automatically: the script is a pure comparator that reads a findings JSON array and scores it against `tests/corpus/labels.json`. It never opens a fixture and never invokes an agent. Closing the loop is two steps, documented in `tests/harness/README.md` § The two-step loop: dispatch `ui-anti-slop-auditor` over the comment-stripped copy of the fixtures that `tests/harness/blind-copy.mjs` writes, capture its findings as a canonical array, then score that array alone and merged with the scanner by `tests/harness/merge-findings.mjs` (the pipeline number the release gates). Any change to the two catalogue files, the auditor or visual-reviewer bodies, the finding shape, or what a skill sends those agents and how it merges their findings (the canonical list is `tests/harness/README.md` § When to run this) is expected to re-run both steps before shipping; a pipeline scoring below 0.8 recall or 0.8 precision, or tripping a clean control, fails, and the change does not land until the catalogue or the auditor prompt is corrected, not until the corpus is quietly relabeled to fit. Re-scoring the committed baseline without re-running the auditor verifies nothing about the change.

## Design decisions

- **Single canonical catalogue.** `catalogue/01-ai-tells.md` is the one place any AI-tell lookup resolves to; `catalogue/02-empirical-evidence.md` is the one place clearance-rate evidence resolves to.
- **Two roots.** `RUNTIME.md` separates the trusted kit from the project under review. The host supplies tool access. Optional integrations can supply evidence but have no bearing on how it is judged.
- **Session choices.** Roles and skills leave model selection and effort to the host. Staffing follows the effect of the change. A role can run without a native agent registry.
- **Two floors, not one.** A model clears a rule against excess fastest by removing the device, so rules against excess alone render a product flatter with each pass. `references/aesthetic/06-substance-floor.md` (what a surface must have, with measurements) and `references/design/12-copy-placement-and-volume.md` (where words may sit) are the counterweights, and they bind every path: the architect's contracts, the taste checklist's section 1b, the visual reviewer, the anti-slop auditor, the verifier and the rubric's `Recommended change:` rule.
- **Sized by effect, not by platform.** What a user could perceive differently decides who reviews. The six verdicts the gate requires are six answers, and an untouched dimension is answered in one line.
