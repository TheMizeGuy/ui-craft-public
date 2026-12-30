# ui-craft

Four skills for designing, reviewing, improving and optimizing interfaces in a coding agent. Use the same checks with a team of agents or in one session. The kit covers web interfaces in depth, including TypeScript, React and Tailwind v4, with review rules for Apple and Android screens.

[Install](#installation) | [How it is tested](#how-it-is-tested) | [Which skill?](#which-skill) | [Walkthroughs](USAGE.md) | [Changelog](CHANGELOG.md)

Two findings from a recorded run on this repository's test pages, word for word ([all 76](tests/corpus/blind-2026-12-21-run1.json)):

```text
[CRITICAL] Icon-only delete button has no accessible name
icon-only-button.html:36
`<button class="remove" type="button"><svg ...></svg></button>` has no aria-label,
hidden text or title, so a screen reader announces only "button" for a destructive
action. Fix: `aria-label="Delete draft: bench slot for the tenor sax"` on the button
and `aria-hidden="true"` on the svg.

[MEDIUM] Generic Welcome back greeting as the hero subtext
marketing-defaults.html:14
"Welcome back! Pick up where the last sync left off." sits above a link to /signup,
so it greets someone who has no account yet. Fix: say what Northwind does in one
plain sentence, and keep sync status for signed-in users with the real time and count.
```

In your project a review puts such findings under a table with one verdict per dimension. [USAGE.md](USAGE.md) shows an invented example of each skill's full report.

## Installation

Choose one route. All four skills use the same ten [roles](agents) and [reference library](references).

### Standalone skills

[Download the skills archive](https://github.com/TheMizeGuy/ui-craft-public/releases/latest/download/ui-craft-skills.zip) and extract it. Copy the workflow folders you want into your host's skills directory. For example, [Codex](https://developers.openai.com/codex/skills) can read `.agents/skills/review-ui/SKILL.md` in a project. Keep the accompanying `kit/` folder beside each `SKILL.md`. These [Agent Skills](https://agentskills.io/specification) include their references and scripts and request no host-specific tool permissions.

To make the same folders from a checkout, choose a directory that does not exist yet.

```sh
node scripts/export_skills.mjs ../portable-skills
```

Point your host's skill loader at the result, or install individual folders. For example, Pi can load one with `pi --skill ../portable-skills/review-ui`. To update, replace each installed folder as a unit from the new archive. Keeping multiple versions in one search path can make selection ambiguous.

### Any agent that reads files

Keep this checkout intact and give the agent a request like this in the project you want reviewed.

```text
Read /path/to/ui-craft/skills/review-ui/SKILL.md and follow it for my staged changes.
Return the findings here. Leave the project untouched.
```

Substitute the actual path. This also works when a host has no skill registry or slash commands. The four folders under `skills/` in a checkout share files at the top of the repository. Use the archive for tools that copy only one folder.

### Claude Code plugin

In Claude Code, enter these commands.

```text
/plugin marketplace add TheMizeGuy/ui-craft-public
/plugin install ui-craft@ui-craft-public
```

Run `/reload-plugins` if requested. Try `/ui-craft:review-ui staged`. To try a clone for a single session, run `claude --plugin-dir ./ui-craft-public`.

The native plugin includes role definitions, tool pre-approvals and an opt-in hook. Inspect them with `claude plugin details ui-craft@ui-craft-public`. Update with `claude plugin update ui-craft@ui-craft-public` or remove with `claude plugin uninstall ui-craft@ui-craft-public`.

## What changes with the host

- **Who reviews.** The coordinator can invoke registered roles, give the same role files to general workers or work through them in sequence. A solo review says which checks it did itself. A fresh session can take the [verification handoff](RUNTIME.md#run-the-roles-the-skill-selects) when a second reader is required. Until then the review is provisional and no CI verdict is written.
- **What counts as evidence.** A browser, CI frames and measured traces support different claims. A source review can prove a missing accessible name. It cannot prove how long a click took. The report names untested states and marks unsupported measurements as unverified.
- **What gets written.** A review leaves source alone until you pick fixes, except that a review of the session's own change fixes what it introduced or worsened unless you asked only for an audit. The shared run files and ledger live under `.claude/ui-craft/` in the reviewed project. An explicit read-only request leaves those alone too.

## How it is tested

The [corpus](tests/corpus) contains 75 pages, components and stylesheets. Of those, 45 carry 73 labeled defects, including 50 in the anti-AI category. The other 30 are controls. A finding on any of 26 controls fails the run. The other four allow one incidental finding each. The release needs both recall and precision of at least 0.8, with every control within its limit.

| Source-only check | Defects found | Precision | Clean controls |
|---|---|---|---|
| [Blind reviewer](tests/corpus/baseline-2026-12-30.json) plus scanner, the release check | 71 of 73 (97.3%) | 71 of 81 (87.7%) | Pass |
| Reviewer alone | 62 of 73 (84.9%) | 62 of 71 (87.3%) | Pass |
| Scanner alone | 68 of 73 (93.2%) | 68 of 70 (97.1%) | Pass |
| [Standalone `review-ui`](tests/corpus/review-2026-12-30-release.json), solo | 68 of 73 (93.2%) | 68 of 69 (98.6%) | Pass |

A fresh auditor read the source without the answer key or scanner output. The scorer missed a separate color-drift match inside a broader token finding. The auditor missed unguarded motion. Of the five labels that require judgment beyond the scanner, three matched. A separate reader ran the exported skill and kept observations outside the catalogue in the report only. These are source-only checks. Their scores cannot establish visual quality, live behavior or equal results from every host. The [runbook](tests/harness/README.md) includes the scoring rules and earlier runs.

The [portable installation check](tests/harness/portable.selftest.mjs) isolates each skill, checks every role, reference, measurement script and CI file and runs the scanner on a defect and an approved exception. The [browser checks](tests/harness/browser.selftest.html) exercise real layout and color in Chromium.

The release checks include 401 scanner cases, 77 design hook cases, 74 CI gate cases, 36 scorer cases, 26 color cases, 14 merge cases, 10 blind-copy cases and 36 browser checks. The command-line checks need Node 18 or later, Bash, Python 3 and Git. They run before publication. This repository has no hosted CI workflow.

```bash
for t in tests/harness/*selftest.mjs; do node "$t" || exit 1; done
node tests/harness/blind-copy.mjs --selftest
node tests/harness/merge-findings.mjs --selftest
bash ci/selftest.sh
```

## Which skill?

| What you want | Skill | Who works on it | Verifier | CI gate file |
|---|---|---|---|---|
| New UI from a brief | `design-ui` | the architect, then reviewers | no | no |
| A quick, targeted check | `review-ui` | one to five reviewers | no | no |
| A full pass with a fix plan | `improve-ui` | one to seven reviewers | yes | yes |
| Performance only | `optimize-ui` | the performance engineer | no | no |

The effect of the change determines which roles run. Invoke a skill by name in your host, or use the file path above. In Claude Code, `review-ui` becomes `/ui-craft:review-ui`. The gate file is written in a repository that has the [CI gate](#ci-gate). A UI review has a line for each dimension, with a verdict, a one-line reason the change cannot affect it, or `not assessed`. [USAGE.md](USAGE.md) walks through each skill step by step.

### Design a new UI with `design-ui`

```
Use design-ui to draft a dense, keyboard-first settings page for a developer tool with a dark theme.
```

The architect grounds the design in the subject, weighs a different structure for each screen, writes the task flow and commits to a point of view. It returns a token system, components (TypeScript, React and Tailwind v4, or your project's stack) and a self-contained preview. When rendering is available, the team inspects the preview at the requested widths and its layout breakpoints. Default widths are 320, 390, 768, 900, 1440, 1920 and 2560 CSS pixels. Your own files are written once you approve, and a request to build or apply the design counts as that approval.

### Review existing UI with `review-ui`

```
Use review-ui on src/components/.
```

Says what a user could notice about the change, sends the reviewers it concerns, and merges what they return by the verifier's rules: duplicates removed, severities checked against the evidence, one verdict per dimension. Defects that were there before the change go in a short list of their own.

### Full improvement pass with `improve-ui`

```
Use improve-ui for an audit of the whole project.
```

The same review with a verifier behind it, and a fix plan in order of priority. After the fixes a fresh verifier scores the blockers again, and the smaller findings are closed in one batch. It is the only skill that writes a file the CI gate accepts.

### Optimize performance with `optimize-ui`

```
Use optimize-ui on src/app/page.tsx.
```

Core Web Vitals, bundle, rendering and hydration on the web, with notes for SwiftUI and Compose. It uses the type check, your build and Lighthouse where they are available and your rules let an agent run them. Each finding gives a measured or sourced impact, or describes the risk and what to measure next.

### What to pass

All three review skills accept `diff` (default, including relevant untracked files), `staged` (the index only), `pr` (the pull request against its actual target), a file, a directory, a URL or `all`. `review-ui` and `improve-ui` also accept screenshots. `optimize-ui` can work from a performance trace. Give `design-ui` a brief describing what to build.

On a TypeScript project the type check runs TypeScript 7 by path and finds the compiler by version, so both a `ts7` alias of the current `typescript@7` release and Microsoft's `@typescript/native` layout work. Without a TypeScript 7 compiler the report says that the check fell back to TypeScript 6 or was skipped. The layouts are in [the TypeScript reference](references/typescript/01-ts6-essentials.md#the-typescript-7-typecheck-gate).

For native iOS design see [apple-ui-craft](https://github.com/TheMizeGuy/apple-ui-craft-public). UI Craft reviews both Apple and Android screens. With apple-ui-craft installed it leaves Apple reviews to that plugin, unless you name the skill or the repo uses the UI Craft CI gate.

## The agents

The roles below are instructions. A coordinator assigns them to workers or follows them directly. The architect works in the draft, the lead and verifier produce review records, and only the coordinator applies approved source edits. The host chooses the model and controls tool access.

| Agent | Purpose |
|---|---|
| `ui-craft-architect` | Designs new UI: grounds it in the subject, commits to a point of view, builds the tokens, plans every paragraph, writes the code and a static preview |
| `ui-visual-reviewer` | Reads the screen as a first-time visitor, then as a senior designer: clarity, visual quality, states, density, task flow, navigation, error recovery, cognitive load |
| `ui-anti-slop-auditor` | Walks the catalogue of patterns that give an interface away as AI-generated; every finding names its remedy, and the report lists what the surface needs added |
| `ui-accessibility-reviewer` | Semantics, keyboard, focus, contrast, touch targets, WCAG 2.2 and APCA |
| `ui-motion-reviewer` | Timing and purpose of animation, interruptibility, reduced motion, compositor-safe properties |
| `ui-responsive-reviewer` | Fluid and intrinsic sizing, breakpoints and container queries, overflow and clipping, zoom and reflow, orientation, safe areas |
| `ui-perf-engineer` | Core Web Vitals, bundle size, rendering, hydration |
| `ui-typescript-engineer` | TypeScript 6 and 7 strictness, component and state typing, branded primitives |
| `ui-verifier` | Reads last: evidence, cause, false positives, duplicates, severity. Files a defect nobody else did, tests each recommended change as if applying it, and scores applied fixes in a fresh context |
| `ui-team-lead` | The process of an `improve-ui` pass: size it, gather the evidence once, brief the reviewers, run the verifier, write the report. The session runs it, or dispatches it as this agent |

## Reference library

What the agents know is in [`references/`](references): 57 Markdown files in 11 domains, from the catalogue of more than 150 patterns that give an interface away as AI-generated to accessibility, usability, responsive layout, typography, color, motion, performance and TypeScript. Its [index](references/README.md) says what each file covers. An agent opens the files its part of the change needs. None of them depends on notes outside the plugin, so a fresh install knows as much as the author's.

## Toolkit

### Scripts

`scripts/` holds small programs without dependencies, because a number cannot be dismissed as taste:

- `export_skills.mjs` (Node) creates standalone skills in a new directory. No package installation is needed.
- `scan_tells.mjs` (Node) needs no model. Its 65 rules find what source text can decide on its own: exact signatures, and what declared CSS settles, such as contrast, type floors, side stripes, focus forms and zoom lock. It reads HTML, Vue, Svelte, Astro, JSX, TSX and other script files, CSS, SCSS and Less. `anti-slop-allow: <rule or code> -- <reason>` on a line or the line above waives the rules it names. Try it in a clone: `node scripts/scan_tells.mjs <your file>`.
- `measure_accessibility.js` runs axe-core on the test page. It prefers a local copy and supports a pinned download when permitted. The result lists every reported target. An unavailable engine or timed-out scan leaves the check open.
- `measure_density.js` (evaluated in the page) reports how much of the viewport is used, page length, and how much text stands where.
- `measure_substance.js` (evaluated in the page) reports accent color, surface levels, edges, the focal visual and imagery, and lists what it could not read.
- `audit_doctrine.mjs` (Node) lists lines in a reviewed repository's docs, lint rules and tests that enforce flatness or a minimum of text. Its hits are candidates for a review to read.
- `check_references.mjs` (Node) verifies that every citation inside the plugin resolves.

### Design hook (opt-in)

Hosts with compatible edit and stop events can load the optional [hook](hooks/hooks.json). It runs only in projects with `{"enabled": true}` in `.claude/ui-craft/hook.json`. Eleven mechanical rules check a UI edit. The stop pass scans up to 20 files, queues overflow and names the relevant occurrence. `UI_CRAFT_HOOK=off` silences it. Any host can run the scanner directly. See [settings and example messages](USAGE.md#design-hook-opt-in).

### CI gate

[`ci/`](ci) holds a gate for your own repository: a UI change merges only with a committed JSON verdict that is valid and bound to the last commit that touched a UI path, has no RED verdict and no open CRITICAL or HIGH finding. `improve-ui` writes that file, by default to `.claude/ui-craft-artifacts/`. It is self-attested, not signed. A YELLOW verdict with its findings recorded is a normal way to ship, and `UI_CRAFT_GATE_POLICY=strict` requires GREEN throughout with no open MEDIUM or LOW findings either. [ci/README.md](ci/README.md) has the policy and the setup.

### Review ledger

`.claude/ui-craft/last-review.json` in your project keeps open findings across runs. The next run on the same scope opens with what is new, resolved (checked again, not merely unreported), still open, worse and better. A finding that was not checked again is carried forward, so a narrow review cannot erase a wider one.

If your repository runs a clean-tree check, add `.claude/ui-craft/` to `.gitignore`. Do not ignore `.claude/` as a whole: the gate reads its files from `.claude/ui-craft-artifacts/`.

## Requirements

- A coding agent that can read the supplied skill and its kit. Registered subagents, a plugin registry and hooks are optional.
- Node 18 or later for the exporter, scanner, project-rule audit and design hook. No npm packages. Without a runner or saved scan, the report identifies the missing check and withholds any verdict that depends on it.
- A browser or recorded evidence for visual and runtime claims. The measurement scripts run in a page.
- The CI gate needs `bash`, `python3` and `git`. The optional Claude Code hook needs a POSIX shell.

[Optional integrations](USAGE.md#optional-integrations) include automatic GoodMem learning after verified fixes, axe-core for web accessibility and command argument hints in Claude Code. All four skills work without these integrations.

## Troubleshooting

**A skill is missing or cannot find its files.** Check that the selected skill has a nonempty description and that the runtime link in `SKILL.md` resolves. Use the full checkout or reinstall from the standalone archive. In Claude Code, check `claude plugin list` and run `/reload-plugins`.

**A lead cannot start more reviewers.** Keep coordination in the calling session. Use general workers or follow the files in sequence as [the runtime guide](RUNTIME.md) describes.

**A report looks cut off.** Check `.claude/ui-craft/runs/<timestamp>/merged-report.md` for the full improvement report. On a read-only run, have the coordinator collect the full response inline.

**A pass is slow.** A full audit can use seven specialist roles. Give a file, directory or diff to focus the work.

**The scope is empty.** Supply a UI source path, a reachable URL or, for review or improvement, a screenshot.

## Questions and problems

Please [open an issue](https://github.com/TheMizeGuy/ui-craft-public/issues), not a pull request: changes are made in a private working copy, and each release is generated from it into the public repository.

[ARCHITECTURE.md](ARCHITECTURE.md) has the file map, the data contracts and the design decisions. ui-craft is under the MIT license.

## Provenance

ui-craft joins earlier plugins by the same author: the design architect, TypeScript engineer, performance depth and base catalogue of typescript-ui; the rubric, evidence pipeline, platform overlays, verifier and reviewers of ui-review; and the UI research of [anti-slop](https://github.com/TheMizeGuy/anti-slop). The outside sources are listed below, and [CHANGELOG.md](CHANGELOG.md) says release by release what came from where.

## Third-party material

| Source | License | What came from it |
|---|---|---|
| [VibeCurb](https://github.com/Yu-369/VibeCurb) | MIT, Copyright (c) 2026 Yu-369 | Hero and section architectures, image-to-code replication, the surgical upgrade method, brand direction and the spring curves. The five files that adapt it say so at the place |
| [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) by Anthropic | Apache-2.0 | Adapted and extended, with some phrases kept: `references/design/08-ux-writing.md`, the default looks in `references/aesthetic/01-point-of-view.md` and the catalogue, and the architect's planning step |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT, Copyright (c) 2024 Next Level Builder | Style families, domain conventions, landing structures and font pairings, condensed into `references/aesthetic/04-style-taxonomy.md` |
| [vibecoded-design-tells](https://github.com/JCarterJohnson/vibecoded-design-tells) | MIT, Copyright (c) 2026 Carter Johnson | The study whose rankings `references/catalogue/02-empirical-evidence.md` reports |
| [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus | Apache-2.0 | Methods, thresholds and detector rules, itemized below |

The MIT sources are used under the terms printed in [LICENSE](LICENSE), with the copyright lines shown here.

ui-craft 0.7.0 re-expresses methods, thresholds and doctrine from impeccable by Paul Bakaus (https://github.com/pbakaus/impeccable), licensed under the Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0), studied at commit 3671d50f0 (2026-10-26). No impeccable file is copied: each item is rewritten in this plugin's words or code, and the place it lands names its impeccable source.

| ui-craft surface | impeccable source |
|---|---|
| The opt-in design hook and its session attribution (`hooks/hooks.json` and the hook script it runs) | `plugin/hooks/hooks.json`, `crates/hook/src/hook.rs`, `crates/hook/src/stop_baseline.rs`, `skill/reference/hooks.md` |
| Judgment before detector output, `references/review/04-verdicts-and-verification.md` § Scanner merge | `skill/reference/critique.md` |
| The finish pass and its four dispositions, `references/review/04-verdicts-and-verification.md` § Finish pass | `skill/reference/new-work.md` (section 7), `skill/agents/impeccable-finish-reviewer.md` |
| Drift classes and the triage order, `references/review/07-surgical-visual-upgrade.md` § 2 and § 5; the per-control state set, `references/review/01-universal-rubric.md` Layer 1 | `skill/reference/polish.md` |
| Browser-drawn surfaces themed from the palette, `references/aesthetic/03-taste-checklist.md` row 4.11 and `references/design/01-color-oklch.md` § 4; the display ceiling, `references/design/02-typography.md` § 3; secondary text on a coloured surface, `references/design/01-color-oklch.md` § 6 | `skill/reference/craft-floor.md` |
| Interrupted gestures, `references/usability/04-states-feedback-and-affordances.md` § 5b; evidence provenance and capture validity, `references/review/02-evidence-pipeline.md` | `skill/reference/harden.md`, `adapt.md`, `audit.md` |
| The removal, squint and skeleton, and neighbour-swap tests, `references/aesthetic/03-taste-checklist.md` rows 9.9, 9.13 and 9.14 | `skill/reference/layout.md`, `bolder.md`, `overdrive.md`, `delight.md`, `docs/STYLE.md` |
| Reading PRODUCT.md and DESIGN.md, `references/review/02-evidence-pipeline.md` § Product context files | `skill/reference/init.md`, `document.md` |
| Classifying the surface rather than the product, `references/design/12-copy-placement-and-volume.md` § 3 | `skill/SKILL.src.md` (Modes) |
| The triage rule for scanner and hook findings on code just written, `references/review/07-surgical-visual-upgrade.md` § 8 | the hook's directive footer, `crates/hook/src/hook_lib.rs` |
| Controls that name the outcome, whole-sentence messages, and errors that claim only what the system knows, `references/design/08-ux-writing.md` § 1 and § 2 | `skill/reference/clarify.md` |

The deterministic scanner's design-detection rules that follow impeccable's detector re-express its rules the same way, in this plugin's thresholds and words, and the CHANGELOG entry that adds each one names the impeccable rule it follows. The scanner's shared detection module, `scripts/lib/design-detect.mjs`, is vendored byte for byte from the anti-slop plugin (MIT) after a one-line header naming the anti-slop version and commit it was taken from; its own head names the impeccable rules it re-expresses. The scanner rules built on it follow these impeccable detector rules: P16 contrast (`low-contrast`), the V3 side stripe (`side-tab`), the T12 floors (`tiny-text`, `undersized-ui-text`), the T16 reading mechanics (`tight-leading`, `wide-tracking`, `justified-text`, `extreme-negative-tracking`), the M2 bounce candidate (`bounce-easing`), the V11 pulsing dot (`pulsing-dot`), the M4 marquee (`marquee`), the V9 background patterns (`codex-grid-background`, `repeating-stripes-gradient`), the C11 radial halo (`radial-halo`), C7's gray on colour (`gray-on-color`), the P9 skipped heading (`skipped-heading`), the `DESIGN.md` reader with its palette exemption and the section-14 face check (`design-system-font`), and the narrowed C18 glow and Strongest-10 #1 card readings (`dark-glow`, `gpt-thin-border-wide-shadow`).

impeccable's own NOTICE credits ehmo's platform-design-skills (MIT) for its iOS and Android references; ui-craft takes nothing from those two files.
