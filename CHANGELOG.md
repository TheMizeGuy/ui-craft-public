# Changelog

## 0.10.3 — 2026-12-30

- **Review the selected revision.** Staged reviews use the index, even when the same files have
  newer edits. Reviews distinguish same-named files and separate mixed-page scans by surface.
  Open findings survive narrower reviews. After approved edits the ledger reflects the checks
  that actually ran.
- **Measure the visible page.** Browser checks handle hidden screens, overlapping columns,
  right-to-left rows, opacity, clipped areas, unpainted shadows, nested images and reading widths.
  The accessibility helper reports every affected target and leaves failed scans open.
- **Locate the edit.** The scanner checks focus replacements, multiline image and viewport tags,
  Vue templates and scoped waivers. Long JSON reports reach the end of the pipe. The optional
  hook tracks individual occurrences and queues work that exceeds its message or file limit.
- **Keep the evidence with the result.** Design revisions refresh affected previews and preserve
  existing files. Performance reviews separate lab evidence from field results and can use a
  trace alone. The CI gate checks deleted and renamed UI paths and enforces the selected policy.
- **Install one workflow independently.** Each standalone skill contains the CI scripts alongside
  the schema, roles, references and runtime tools. The release checks include browser probes,
  isolated installations and blind reviews with separate scoring for repeated defects.

## 0.10.2 — 2026-12-30

Reviews follow your rules on running checks, and a second design round is sized to what changed.
The anti-slop auditor, the visual reviewer, the scanner, the catalogue, the schemas and the CI gate are unchanged.

- **Checks run only where they may.** The TypeScript and performance reviewers use the type gate,
  build and Lighthouse results the brief brings. They run what is missing only where the
  project's and the machine's rules let an agent do so. Otherwise they review by reading and name
  the command that is still owed.
- **iOS and Apple reviews go to `apple-ui-craft`** when it is installed. `review-ui` and
  `improve-ui` still review Apple screens when you name the skill, or when the repo uses the
  UI Craft CI gate.
- **Second design round.** After a `fix`, `design-ui` sends the reviewers the rework concerns, and
  always the visual one. After a `rebuild` every reviewer the design calls for reads it again. The
  new draft is rendered and measured in both cases.
- **TypeScript 7.** The advice names the current `typescript@7` release instead of an old minor
  version, and says to keep the `ts7` alias until typescript-eslint and the project's other API
  consumers accept TypeScript 7.
- **Leaner roles.** Eight roles no longer list GoodMem search tools.

## 0.10.1 — 2026-12-30

Three optional integrations are available across the existing workflows.

- Claude Code shows argument hints for all four commands. Standalone skill folders keep
  only the standard name and description in their metadata.
- After applying and verifying a non-obvious fix, `review-ui` and `improve-ui` can save the
  general lesson automatically through an authorized GoodMem writer. Read-only, audit-only,
  offline and local-only work skips the save. Say “skip memory” to opt out.
- Web accessibility reviews use local axe-core first. When permitted, a missing engine can
  load from a pinned, integrity-checked download. Say “local axe only” to disable downloads.
  A failed scan is reported as unavailable and manual checks continue.

The standalone skills are in `ui-craft-skills.zip`. Keep each `kit/` folder with its `SKILL.md`.

## 0.10.0 — 2026-12-30

All four UI Craft skills now run from a checkout or a standalone skill folder. The Claude Code
plugin still ships its native roles, slash commands and optional design hook.

- **Install one workflow.** Download `ui-craft-skills.zip` and install the folder you want, or
  run `node scripts/export_skills.mjs ../portable-skills` in a checkout. Keep each `kit/` with its
  `SKILL.md`. No marketplace or package install is required for the standalone version.
- **Keep the same review standards.** Registered agents, general workers and a single session
  use the same role instructions, measurements and verdict rules. A self-check is identified as
  such. A fresh session can complete a required independent check using the review packet.
- **Preserve evidence and approval.** Missing tools and unmeasured claims stay visible. An
  explicit read-only request leaves even the ledger untouched. A partial review cannot issue a
  verdict for a wider pull request. Existing ledger and CI formats and paths still work.
- **Check the result.** The portable installation test exercises all four skills in isolation.
  The regression harness includes paired blind readings of the previous and portable auditor.

## 0.9.2 — 2026-12-29

The chart guides and the palette checker are gone. They were adapted from a skill that ships with
Claude Code and is not ours to license. The scanner, the catalogue, the schemas and the gate are
unchanged.

- **Removed.** The four files of `references/dataviz/` and `scripts/validate_palette.js`, with every
  pointer to them and the wording that came with them. The library now has 56 files in 11 domains,
  and the review rubric has 13 dimensions, because data visualization is no longer one of its own. A
  hook or CI step of yours that runs the checker has to drop that line.
- **Charts in a review.** A chart is judged like the rest of the page, and by WCAG: color is not the
  only way to tell its parts apart (1.4.1), the parts a reader needs have 3:1 against the colors
  beside them (1.4.11), its labels meet the text ratio (1.4.3), and it has an equivalent in text or
  in a table (1.1.1, 1.3.1). Which kind of chart to pick and which palette to give it are no longer
  covered.
- **Contrast helper.** The accessibility reviewer and the architect now take it from
  `references/accessibility/01-wcag-2-2.md` section 5: a few lines that compute the WCAG ratio of two
  hex colors.

## 0.9.1 — 2026-12-28

A README that shows its proof, links that lead somewhere and the right update command. The agents,
the scanner, the catalogue, the schemas and the gate are unchanged.

- **README.** It opens with two findings from a recorded run and says who the plugin is for, what it
  may do and what it costs. The latest blind runs stand in a table beside the scanner alone, with
  the two shorter texts that failed and what the corpus does not show.
- **Reference library.** `references/README.md` lists every file as a link. These tables were in the
  README.
- **Installing and updating.** Update with `claude plugin update ui-craft@ui-craft-public` in a
  shell, then run `/reload-plugins` in an open session. The README named a command that does not
  exist inside a session, and asked for a restart that is not needed. The advice to write
  `enabledPlugins` by hand is gone, because that entry alone does not install the plugin.
- **Requirements.** The scanner step of a review needs Node 18 or later. The README said the skills
  did not need Node.
- **Plugin description.** Three sentences now, and they name the one case in which a review applies
  fixes without asking.
- **Dead links.** Eight addresses in the reference files led nowhere and now point to the pages' new
  places.
- **Corpus and harness notes.** They said the `design-system/` pair was still missing and counted
  four stylesheets and nineteen copied pages. The pair is there, there are five stylesheets, and most
  of the pages come from anti-slop. Scores of old runs against "the current corpus" are gone, because
  they went stale with every page added.
- **Credits.** The README names VibeCurb, Anthropic's frontend-design skill, ui-ux-pro-max and the
  vibecoded-design-tells study.
- **`improve-ui`.** For a redesign the reviewers get the type scale and the page length in numbers,
  the live page's beside the new one's.

## 0.9.0 — 2026-12-22

Reviewers read what their change needs, and rules that disagreed now agree.

- **Reading.** The specialists open the finding format and the evidence rule first, about 12,000
  characters, and another reference only when the change touches its subject. The verdict words
  stand in each agent. The anti-slop auditor is the exception, see the last point.
- **Unproven claims.** A HIGH or CRITICAL without its evidence stays at MEDIUM with the check it owes
  and does not hold a change. A proven one still blocks until it is fixed.
- **The session's own change.** `improve-ui` and `review-ui` fix what that change introduced or
  worsened without asking which findings to apply. They ask when only an audit was wanted.
- **The CI artifact** is written, not offered, in a repository that has the gate, and names the last
  commit that touched a UI path.
- **Fixes** go in the codebase's own files. The override-stylesheet method is only for lifting a
  whole unthemed surface. Checks run once per batch; the closing batch is not recaptured.
- **Project rules.** A project can set the severity of a named defect in its vetoes file. In a
  conflict the owner's dated words win, then the newer date.
- **`ui-team-lead`** is sent by name; the inlined-body route is gone.
- **Corrected:** motion findings are filed under `Motion quality`; the TypeScript gate is run with
  the tsconfig that covers the changed files; findings cite a reference only when they rest on one.
- **The architect** keeps its twin test and subject anchor without writing the trail out.
- **The anti-slop auditor keeps its 0.8.0 text.** Two drafts that read less on a diff failed the
  blind corpus run on clean controls (0.957 / 0.857 and 0.913 / 0.900 merged, against the
  baseline's 0.957 / 0.943). The artifact schema, the gate and the catalogue are unchanged.

## 0.8.0 — 2026-12-21

Reviews are sized to the change, and nothing is invented to satisfy the gate. The edits come from
reading a month of real runs, and each part was compared blind with the previous text.

- **Staff by effect.** Before sending anyone, the session says what a user could notice. Words, a
  tiny visual change or logic with no visible effect get one reviewer; a new or restructured
  surface gets the full team and the verifier. Size goes by reach: a shared token, shell or
  unscoped selector counts as a change to everything it touches. On eight real small changes the
  planned agents fell from 3.6 on average to 1; on three large ones every dimension with a recorded
  finding stayed covered.
- **A dimension the change cannot move** passes with a one-line reason. One it can move that nobody
  examined is not assessed and is never passed. The false statement that a clean static review
  fails the gate is gone.
- **Origin.** Findings on a diff say introduced, worsened or already there. Only the first two set
  verdicts, block or open a fix round. Older defects go in a short list that is told to the user,
  and a repeat is named as a repeat.
- **Fixing stops sensibly.** A proven CRITICAL or HIGH is fixed in as many rounds as it takes; the
  rest go in one closing batch. A fix nobody has seen working, and a possible blocker nobody has
  measured, hold the change until the check has run.
- **The verifier** may file what it can cite, tries each recommended change as a patch, and writes
  `verified.json`, which the ledger and the CI artifact are built from.
- **The user's own words** reach every reviewer and are checked against the change first.
- **design-ui and the architect.** The reading list follows the brief, an approved identity no
  longer ends the search for structure, and a design is rendered and looked at before it is called
  reviewed. Flat prohibitions fell from 37 to 3 in the architect and from 26 to 3 in the skill. No
  blind comparison of finished designs was made.
- **Writing.** `design/08` § 4b holds one test for every label, note and figure an agent writes:
  what would a first-time visitor lose without it?
- **The visual reviewer keeps its previous text**, apart from the lines that had to agree with the
  above. A rewritten one named the same defects and filed more findings, so it was dropped. With
  the text shipped here it files about 13 percent more findings than 0.7.4 on 21 screenshots.
- Library lookups use the `ctx7` command. The artifact schema and the gate's behaviour are
  unchanged.

## 0.7.4 — 2026-12-21

Two instructions that clashed with the session they run in.

- **`design-ui` and approval.** A request that already asks for the design to be built, applied or
  shipped counts as the approval, so the skill states what is still proposed or flagged and applies
  the files without the Step 6 prompt. A request for a design only still stops there.
- **Report files.** Claude Code tells subagents not to write report or findings `.md` files, and a
  specialist asked for one could return without it. The team lead takes specialist output from the
  reply and names any file it asks for `<dimension>-notes.json`. `merged-report.md` stays: the
  instructions say why that rule exempts it, because the invoking session reads it from disk.

## 0.7.3 — 2026-12-09

Unhobbling pass over always-loaded skill and agent frontmatter listings.

- **Listings.** Tightened all four skill descriptions and all ten agent descriptions, dropping repetitive trigger-phrase enumerations while preserving every routing boundary, tool grant, and mode distinction. Always-loaded description text drops 62% (9,670 B to 3,700 B; skills 3,767 B to 1,202 B, agents 5,903 B to 2,498 B). Agent bodies, references, scanner rules, and corpus labels are unchanged.

## 0.7.2 — 2026-11-17

The seven specialists that drive a browser could open one and had no way to close
it. Their `tools` lists carried `browser_navigate` and its kin but neither
`browser_tabs` nor `browser_close`, and no file told them to clean up, so a
specialist dispatched as a subagent returned with its page still open and the
next run in the same session inherited the browser it left.

- **Tools.** `ui-accessibility-reviewer`, `ui-motion-reviewer`,
  `ui-responsive-reviewer`, `ui-perf-engineer`, `ui-team-lead`, `ui-verifier` and
  `ui-visual-reviewer` gain `browser_tabs` and `browser_close`.
- **Cleanup step.** Before it writes its report, each closes the tabs it opened
  and lists the ones that remain: with none left it closes the browser, and with
  another agent's tab still open it leaves the browser running.

## 0.7.1 — 2026-11-09

A readiness pass for the fable model class, which now runs many of these agents:
an audit of every model-facing file against Anthropic's migration guide for it,
each finding checked by two verifiers before it was applied. That class applies
instructions as written, so a stale sentence, a tool name the harness does not
provide, a rule broader than its author meant or a missing branch costs more than
it did. The detection text of `ui-anti-slop-auditor` is left as it is because it
measured well on both model classes: blind runs of the 0.7.0 auditor on 2026-11-09
over the 72-file blind copy and its 69 labels, two on the fable class and one on
the opus class, read 0.855 / 0.937, 0.855 / 0.952 and 0.870 / 0.952 for pipeline
recall and precision (the gated reading). All three passed the gate, every clean
control was within tolerance, no run filed a finding on a clean control, and the
two model classes differed by one LOW label, no more than the two fable runs
differed from each other. What changes here are harness mismatches, defects,
contradictions between files, and fit items from the audit. A fourth blind run,
made from the 0.7.1 tree on the fable class after these changes, reads 0.913 /
0.926 on the gated reading with every clean control within tolerance; the four
runs are recorded in `tests/harness/README.md` with their findings files.

- **Harness mismatches.** Claude Code expands the plugin-root placeholder in
  skill and agent text at load, so improve-ui Step 4 told the session to replace
  the plugin path with itself and to read a correct prompt as a failed
  substitution; Step 4 and the team lead's note now describe the placeholder
  without writing it, take the root from the path the harness already expanded,
  and search for the bare name. Tool names used as verbs (`Grep for`, `Glob for`)
  become search and list in design-ui, review-ui, improve-ui, the team lead, the
  architect and the anti-slop auditor, because the main session and
  general-purpose agents run without those tools. A browser tool counts when it
  is loaded or loadable on demand, and a server that failed to connect does not.
  The architect and the perf engineer look up prior learnings by capability,
  with no space or reranker id a subagent cannot know. The architect's APCA
  fallback installs `apca-w3` with `npm install --prefix` in a scratch directory
  and passes hex values (`npx apca-w3` has no executable to run, and `calcAPCA`
  returns 0 for an `oklch()` string). The axe CLI line drops `--exit 0`, which
  turned violations into exit 1 and read `0` as a second URL.
- **Defects.** The design hook's per-edit pass listed findings that predated the
  session under "Real problem: fix it"; it now subtracts the session baseline as
  the Stop pass does, counts the old findings on a tail line, stays silent when an
  edit touched only old ones, tags `grew` and `attribution unknown`, and the
  design-hook selftest grows from 54 to 59 cases. design-ui's criterion-6 scanner
  takes file paths and nothing put the architect's output on disk: Step 4 creates
  the run directory with a `draft/` folder the architect writes its scanner drafts
  into, a new Step 5.0 writes the emitted files and `preview.html` there on every
  run, the four reviewers read those files, and Step 7 applies from them. After the
  single re-dispatch Steps 5.0 to 5b run again on the revision, in a fresh
  `round-2/` folder of the run directory, and the second gate is final: at most two architects and two rounds of four reviewers. improve-ui and
  optimize-ui write the ledger before the apply prompt that ends the turn.
  improve-ui's two Step 5 checks share one re-dispatch, a second missing report
  falls back to the team lead's process in the session, and that fallback verifies
  the merged report (the specialists' raw reports are never on disk). review-ui
  and optimize-ui say what follows a specialist that returns nothing, an error or a
  refusal, and review-ui runs the TypeScript 7 gate and lint after applying. The
  gate snippet logs to a `mktemp` file and prints its path instead of sharing
  `/tmp/tsc.log` with every run on the machine. The perf and TypeScript engineers
  carry the evidence-level line their skills' first criterion checks.
- **Contradictions between files.** design-ui said nothing is written before
  approval while Step 5a wrote render evidence; it now names its run directory as
  the only write before approval and Step 6 reports it, and README, USAGE,
  ARCHITECTURE and `review/02` list it. The team lead's hard rule named one file
  while Phase 1 writes the evidence too; it now lists them, and the team lead
  hands the OWNER VETOES block to the verifier. The TypeScript engineer's finding
  template used its own field names, which the rubric calls a bug; it now uses the
  canonical block, and the accessibility example gains its `Location:` line and
  the agent its machine fields. The accessibility reviewer no longer models
  "confidence medium", a value outside the four classes. Motion blockers are
  proposed rather than set, Motion quality carries no flag, and the motion
  duration bands match `design/04-motion.md`. The finish pass reports every
  regression, worst first, in the verifier and in `review/04` alike, where both
  capped them at three. optimize-ui's write rule covers the build output that
  measuring leaves, and its fifth criterion reads a proposed flag. improve-ui's
  description names the general-purpose dispatch its body uses, the team lead's
  Phase 6 heading says hand off, and the architect cites the No defaults rule by
  name. README's design-ui row and render widths, USAGE's greenfield line and its
  three report samples follow the skills.
- **Fit for literal reading.** improve-ui applies a removal whose replacement the user has
  not seen on their go-ahead, as review-ui does, instead of never. design-ui's
  apply prompt names the `design/POV.md` and `design/notes.md` writes, and "no
  design notes" leaves them out; with no Agent tool the session applies the four
  reviewers' lenses itself after forming its own read. Migration-relative history
  leaves `review/01`, `review/03` and the anti-slop auditor's SCANNER FINDINGS
  sentence; instruction text leaves the perf, TypeScript and responsive output
  fences; optimize-ui's "if possible" on the post-apply build becomes a condition.
- No scanner rule, corpus label, CI schema or ledger schema changes. Freedom
  counts: design-ui 26 of 26 with 12 criteria, the architect 37 of 37, the
  review-side pool 131 of 133 (the team lead from 20 to 19).

## 0.7.0 — 2026-10-26

Measured against the 0.6.8 release. Impeccable's 450 antipattern fixture pairs: the scanner alone hits 228 (68 before) across 22 of its rules (6 before). The corpus grows from 41 fixtures and 48 labels to 71 fixtures, a DESIGN.md and 69 labels; the scanner alone scores 0.928 / 0.970 on it (0.896 / 0.915 before). Blind auditor alone 0.884 / 0.984 (0.870 / 0.779 before the scorer learned to count a further instance of a matched tell as an instance rather than a false positive), the pipeline the release gates 0.957 / 0.943, and the judgment-only labels 2 of 4, reported and not gated. On the 39 HTML pages of a real site the scanner reports 72 findings where 0.6.8 reported 62: three new findings that anti-slop 2.5 also files, one index page's missing imagery, ten W11 findings on release-notes pages the old scanner masked (an `<ol>` named inside a CSS comment counted as the page's primary element; they are silent under `--surface article`), and three narrowings. The scanner selftest grows from 120 to 337 cases, the design-hook selftest from 50 to 54.

0.7.0 takes what transfers from impeccable (Paul Bakaus, Apache-2.0, studied at
commit 3671d50f0) and re-expresses it in this plugin's words, thresholds and
code: judgment before the detector, a finish pass after applied fixes, fix plans
by drift class and triage tier, an opt-in design hook, and doctrine where the
references had a gap. The constraint was deeper, not bigger: no new skill, no
new agent, no new reference file, one new hook. README § Third-party material
maps each item to its impeccable source.

- **Judgment before the detector.** Scanner output is no longer handed to the
  anti-slop auditor. `review-ui` writes it to the run's
  `evidence/scan_tells.json` and merges it at Step 7; `improve-ui`'s team lead
  hands it to the verifier, which merges it; the auditor walks the catalogue
  unanchored. The measurement scripts' findings arrays are held the same way,
  and the specialists get the numbers. The merge rule is stated once in
  `references/review/04-verdicts-and-verification.md` § Scanner merge: a
  scanner-only finding is priced at its catalogue section-18 class, a hit in a
  comment or a string that never renders is removed and recorded, and four
  Verification Notes lines record the merge. The 2026-09-22 blind baseline
  contained all 47 of the scanner's findings, its four false positives
  included: the anchored auditor confirmed the list rather than walking the
  catalogue.
- **The re-baseline.** The corpus is re-measured with the auditor unanchored,
  over a comment-stripped copy of every fixture (`tests/harness/blind-copy.mjs`;
  several fixtures explained their own answers in comments) and a prompt that
  names every file type. Three numbers replace one, each re-runnable from
  `tests/harness/README.md`: auditor alone 0.884 / 0.984, the pipeline
  (the auditor merged with the scanner by `tests/harness/merge-findings.mjs`,
  the number the release gates) 0.957 / 0.943, and the judgment-only
  labels 2 of 4 at precision 1, reported and not gated while the subset is
  small. Two scorer rules came out of that run's pairing failures and five
  selftest cases pin them: a further finding naming a tell already matched on
  the same fixture and class is an instance, not a false positive (the
  unanchored auditor files one finding per side stripe, emoji shape and type
  floor where the corpus labels each tell once), and a two-character title
  token with a digit counts toward the substance floor; before them the same
  run read 0.870 / 0.779 alone and 0.942 / 0.765 merged. The scanner alone scored 0.896 / 0.915 before this release's scanner
  work and 0.926 / 0.969 after it (63 of 68 labels, 63 of 65 findings). The 2026-09-22 run scored
  0.958 / 0.920 with the scanner inside it and is kept as history; the two runs
  are not like for like.
- **Scanner: one detection module with anti-slop.** `scripts/lib/design-detect.mjs`
  is anti-slop 2.5.0's detection module (commit 5ed2be4), vendored byte for byte
  below a one-line header; the scan-tells selftest pins the hash of its body, and
  the release script compares it with anti-slop's copy. Every rule now reads the
  file with its comments blanked (and, in markup, the contents of `<code>` and
  `<pre>`), so a commented-out declaration is not on the page. Class fingerprints
  read one element's class set, through `cn()`, `clsx` and multi-line attributes,
  once per element. `.astro`, `.scss` and `.less` are scanned; a path that cannot
  be scanned is listed under `skipped` and the rest of the list still runs; a
  `coverage` list names the rules that did not run on a file's surface; every
  finding lists its `occurrences` (line, column, match); and
  `anti-slop-allow: <rule or code> -- <reason>` waives only the rules it names,
  the same syntax anti-slop reads.
- **Scanner: the rules declared CSS can decide.** P16 text under the AA contrast
  bar on the surface it is declared on (HIGH, and LOW within 0.3 of the bar,
  placeholder text measured), the V3 coloured side stripe (MEDIUM, user-banned,
  any syntax), the T12 floors (MEDIUM), the four T16 reading mechanics (tight
  body leading, wide tracking on mixed-case running text, justified narrow
  columns, crushed tracking; MEDIUM), the M2 bounce candidate (MEDIUM,
  `heuristic: true`; springs that settle stay clean), the V11 pulsing dot
  (HIGH), the M4 marquee with no pause control (HIGH), V9 dot, grid and stripe
  background patterns (LOW), C11's radial halo on a dark page (LOW), C7's
  neutral grey text on a chromatic surface (MEDIUM), the P9 skipped heading on
  full documents (HIGH), the 2.4.0 pair anti-slop already had, P4 zoom lock
  (CRITICAL, read inside the viewport meta tag) and P12 positive tabindex
  (HIGH, `data-tabindex` excluded), and U4 for a `focus:` ring with no
  `focus-visible:` variant (MEDIUM), which no longer files as U3. Where the
  project carries a `DESIGN.md`, a purple it declares is read as the palette,
  per match, and a face outside its typography is a section-14 candidate; a
  DESIGN.md above a test, fixture or story tree does not describe it. The new
  rules follow impeccable's `low-contrast`, `side-tab`, `tiny-text`,
  `undersized-ui-text`, `tight-leading`, `wide-tracking`, `justified-text`,
  `extreme-negative-tracking`, `bounce-easing`, `pulsing-dot`, `marquee`,
  `codex-grid-background`, `repeating-stripes-gradient`, `radial-halo`,
  `gray-on-color`, `skipped-heading` and `design-system-font`. Over impeccable's
  labelled antipattern fixtures the ui-craft scanner alone hits 68 of 450 pairs
  at 0.6.8 and 228 now (confirmed pairs 68 to 227 of 385), and impeccable rules
  with any hit rise from 6 to 22; anti-slop 2.5.0 alone hits 213.
- **Scanner: narrower rules.** Purple counts only at rest and in one class set
  (no hover or focus variant, no `/10` tint, gradient stops beside a gradient);
  C3's hex half skips an unread scale-named token and counts a semantic role
  token where it is declared; neon glow is a coloured halo a viewer can see;
  token drift reads spacing declarations, not token definitions or JS
  neighbours (`grid-gap` still counts); the primary-face rules read the first
  non-generic family and the `font` shorthand, permit a reflex face on a control
  beside a content face, and never fire on a system stack; D1 is one non-zero
  radius three or more times; the cream combination counts distinct legs, the
  warm clay only beside a serif display; W2 and W5 need two phrases and read
  only text a user sees; W11, T15 and the copy rules skip text that never
  renders (a template, a no-script fallback, a script or JSON-LD); U13, V12 and
  T15 run on component files; the Tailwind forms of U3 and P3 fire; the control
  lede budget is 25 words; a raster under an opacity below 0.1 is not imagery;
  and Strongest-10 #1 reads framed cards written in CSS under the same
  repetition gate as the class form.
- **Corpus.** The anti-slop 2.5.0 rule pairs and the 2.4.0 accessibility pair are
  copied byte for byte, each positive with its clean partner, and the U4 pair is
  ui-craft's own; the shared fixtures anti-slop corrected for contrast and for
  the control-face doctrine are re-copied, three ui-craft-only fixtures are
  corrected (`reduced-motion-opt-in.html` 4.07:1 to 4.52:1,
  `icon-only-button.html` 4.32:1 to 4.58:1, `icon-cards-no-imagery.html` 3.63:1
  to 4.58:1), and `cream-serif-sage.html` carries the T1 label its corrected
  Inter now plants. Fixtures 41 to 69 and labels 48 to 68, every new clean
  control at tolerance 0. anti-slop's `design-system/` pair came last, into a
  subdirectory the blind copy keeps, and brings the totals to 71 and 69; probes
  pin the DESIGN.md readings. Scored against the 2026-09-22 auditor run,
  the pipeline reads 0.956 / 0.956 (65 of 68 labels) and the auditor alone
  0.691, because that run predates every new label; the corpus README states the
  pair and exemption-twin rules.
- **Catalogue.** P16 contrast and T16 reading mechanics are new rows; T12 gains
  its 12px and 11px floors and T8 its defect floor; V3, V11, M2, M4, U3, U4 and C7
  gain the detection cues the scanner reads, V9 and C11 name their CSS forms,
  Strongest-10 #1 its CSS signature, and section 14 the DESIGN.md readings;
  section 18 classes every tell (W7, W8, M4 and U6 HIGH; D8's remedy no longer
  prescribes a tooltip) and hands S12 back to LOW explicitly; P9 joins the
  hard-defect list and C7's gray-on-colour leg fires on one instance; the cream
  text, the W11 control budget and the system-stack line agree with the scanner.
- **Finish pass.** After applied fixes, `ui-verifier` in FINISH MODE, with a
  fresh context, scores each applied finding resolved, partial or unresolved
  against after evidence recaptured in `evidence/after/`, and its return opens
  with `disposition: recapture`, `fix`, `rebuild` or `ship` (review/04
  § Finish pass). `improve-ui` Step 6, `review-ui` Step 11 and `design-ui`
  Step 6 use the same words. The session that applied the fixes no longer
  scores its own work, and a round that resolves nothing ends the loop.
- **Fix plans by drift class and triage tier.** Each defect is classed missing
  token, one-off implementation, conceptual mismatch or local defect before its
  cure is prescribed, fixed at the narrowest level that removes the cause, and
  applied in triage-tier order, broken tasks and missing states first
  (review/07 § 2 and § 5). Improvement plans carry the apply order and a drift
  class on every line.
- **Design hook, opt-in.** `hooks/hooks.json` and `scripts/design_hook.mjs`:
  off until `.claude/ui-craft/hook.json` sets `enabled` to true, and a project
  without that file never starts node. A per-edit pass over eleven mechanical
  scanner rules (`outline-none` among them once the scanner files a replaced
  ring under U4 rather than U3), and a Stop deep pass that marks findings new, grew or
  attribution unknown against a pre-session baseline the hook verifies; it never
  blocks, honours `anti-slop-allow`, and keeps each message to about 1,000
  characters per edit and 2,500 at Stop, six finding lines each. State lives in
  the plugin data directory; `UI_CRAFT_HOOK=off` silences it. Selftest
  `tests/harness/design-hook.selftest.mjs`, 54 checks; per-edit
  time on a 125 KB generated page 49 to 57 ms including the node start. The
  two-tier shape, session attribution and noise budget are re-expressed from
  impeccable. README, USAGE and ARCHITECTURE document the keys, the messages and
  the config contract, and review/07 § 8 is the triage rule an agent applies to
  a hook or scanner finding on code it wrote.
- **Doctrine.** Browser-drawn surfaces themed from the palette (taste 4.11,
  design/01), the 6rem display ceiling (design/02 § 3), secondary text on a
  coloured surface (design/01 § 6), and the craft floor and the substance floor
  reconciled (aesthetic/06 § 7). Evidence names what produced it and what stayed
  untested, with a gesture row, capture validity before judging a capture, and a
  `Not exercised` header line (review/02). Gestures survive interruption
  (usability/04 § 5b), and the responsive and accessibility reviewers check it.
  The removal test, the squint and skeleton pair and the neighbour swap (taste
  9.9, 9.13, 9.14), reported by the auditor and the visual reviewer. PRODUCT.md
  and DESIGN.md are read when present, never written (review/02 § Product
  context files), by `design-ui`, `review-ui`, `improve-ui` and the team lead.
  Each screen's surface is classified, not the product, and passed to the
  scanner and to `measureDensity` (content when unstated, reported as
  `surface: assumed content`); the control-surface lede budget is 25 words
  everywhere (design/12). Every control ships the states it can enter (review/01).
  Controls name the outcome, messages are whole sentences, and errors claim only
  what the system knows (design/08). Text inside a product screenshot or drawn
  mockup is incidental under WCAG 1.4.3, and a contrast ratio prints to two
  decimals and is never rounded up to its threshold (accessibility/01). Visual
  reviewer lens 12 checks decorative motion opted in under
  `prefers-reduced-motion: no-preference`. After applying fixes, the touched
  files are re-scanned and only the findings the change introduced or grew are
  triaged. Dispatch steps state the parallel call in one sentence.
- **Doctrine repairs.** The verifier no longer downgrades a catalogue
  section-18 CRITICAL Pattern smell to MEDIUM. T2 covers a chosen Roboto,
  Helvetica or Arial primary only; the system stack at default weights is a
  flatness signal under S7 or V13 at its measured class, never a face tell
  (design/02, aesthetic/01, the auditor). Tracking: `-0.04em` is the tightest
  the T8 ladder prescribes and `-0.07em` (`-0.09em` at 40px and up) the defect
  floor (design/02, design/10, taste 2.4). The warm-clay accent counts as a
  cream leg only beside a serif display face (aesthetic/01). The AI purple
  window is hue 255-325 at chroma 0.15 or more in every reference (design/01,
  design/05, design/06; `250-285` is gone). Dark-mode accent chroma drops by at
  most 0.03, never under the 0.10 floor (design/01). Motion duration ceilings
  are stated once: micro-interactions under 200ms, component and page
  transitions under 400ms (design/04). Unhandled plurals are MEDIUM (taste
  6.4). L14 is counted one way: `measure_substance.js` fires on a run of three
  consecutive text-only sections, as `measure_density.js` does, over one device
  list (checked in headless Chrome on the corpus fixtures and on a page with
  three non-adjacent text-only sections, where the substance script used to
  fire alone).
- **Gates.** The answer key gains the `mono-readouts.ts` T13 row and is held at
  exactly 1.000 / 1.000 (47 of 48 labels before, 48 of 48 now,
  68 of 68 after the new labels). The dogfood gate is a precision
  rule over every occurrence (inside a fence, a backtick span, a quoted string,
  or a line carrying the escape hatch; table rows no longer excused) with
  doctrine ceilings in place of per-file pins; every occurrence on the shipped
  markdown is in example context except the known W5 defect on
  `references/performance/01-core-web-vitals.md`
  (`node tests/harness/dogfood.mjs --list`). The freedom gate pools the five
  review-side steering files under one budget of 133 (the sum of their 0.6.8
  ceilings) and keeps the architect at 37 and design-ui at 26 with its 12
  criteria; at release the pool reads 132 of 133
  (`node tests/harness/freedom.mjs --list`). The release script checks
  reference-map parity (the tree, ARCHITECTURE.md's names and README's
  per-domain counts) instead of a pinned total, gates the pipeline number
  against a named baseline file, adds the hook, merge and blind-copy selftests,
  validates `plugin.json` with its hooks, compares the vendored detection module
  with its anti-slop tag, checks that the mirror's README keeps the third-party
  section, and fails on an unfilled measurement placeholder. Reference, fixture
  and selftest totals leave the README, ARCHITECTURE, the CI guide and both
  manifests; the per-domain counts stay because the release gate checks them.
  The reference library stays at 60 files.
- **Third-party material.** README § Third-party material carries the
  Apache-2.0 attribution for every re-expressed item; the public mirror carries
  it unchanged.

## 0.6.8 — 2026-10-10

Serena was retired on 2026-10-09, and the plugin no longer names it.

- The `mcp__plugin_serena_serena__*` tool names leave all ten agents' `tools:`
  lines. A tool name with no server behind it was dropped at load, so no
  agent loses a working grant; the agent bodies never called Serena.
- README drops the optional Serena MCP requirement and no longer lists Serena
  among the optional accelerants; ARCHITECTURE.md's optional-MCP list follows.
- No scanner, corpus, schema, CI or reference change; the reference count stays
  60 and the dogfood counts do not move.

## 0.6.7 — 2026-10-09

The CI gate blocks on CRITICAL and HIGH only. On a reviewed pull request an
`improve-ui` pass ran three times on one admin page: each pass resolved the
previous findings and filed a fresh set of MEDIUM and LOW ones (25, then 15,
then 16, with HIGH findings only in the first), and the gate failed every
time, because it required every verdict GREEN and the derivation table gives
GREEN only to a dimension with no MEDIUM or LOW finding at all. That made the
gate a treadmill and contradicted the review policy its adopters run under:
only evidence-backed blockers block, and fix rounds stop at two. The owner
decided on 2026-10-09 that the gate blocks on blockers only.

- **The blocking policy, the new default.** An artifact passes when it is
  schema-valid and bound to the reviewed sha, every verdict and `overall` is
  GREEN or YELLOW, `blocker_findings` is empty, and no finding in
  `blocker_findings`, `high_findings` or `evidence.open_findings` carries
  CRITICAL or HIGH. A RED verdict fails. A YELLOW, a dimension's or
  `overall`, passes only when `evidence.open_findings` records the findings
  behind it: a non-empty array of canonical findings at MEDIUM, LOW or TASTE,
  each validated against the schema's finding definition. A YELLOW with
  nothing recorded fails, because a verdict nobody can act on later is not a
  verdict. `overall` is GREEN only when every present verdict is GREEN; an
  `overall` of GREEN over a YELLOW dimension fails as before.
- **HIGH now fails beside any verdict.** The derivation table gives a dimension
  with a HIGH or CRITICAL finding a RED verdict, so such a finding next to
  GREEN or YELLOW verdicts is a self-contradicting artifact, whichever array
  holds it. Before 0.6.7 a HIGH finding in `high_findings` beside all-GREEN
  verdicts passed; an adopter with such an artifact committed sees it fail and
  re-reviews. Both policies apply this check.
- **The strict policy, opt-in.** `UI_CRAFT_GATE_POLICY=strict` keeps the rule
  before 0.6.7: every verdict and `overall` GREEN. Unset, or any other value,
  means `blocking`, and the gate names an unrecognised value on stderr. No
  bypass is added: no value of the variable passes an artifact the blocking
  policy fails.
- **The fix-round cap is doctrine.** `improve-ui` Step 5 item 8 writes the
  verifier's real tokens and lists a YELLOW dimension's findings in
  `evidence.open_findings`; after two fix rounds on one change the remaining
  MEDIUM, LOW and TASTE findings are recorded there and the change ships
  YELLOW, with no further pass to chase GREEN. Step 6's re-run offer holds to
  the same two rounds. `references/review/04-verdicts-and-verification.md`
  (the blocker-flag paragraph and Report usage, which also notes that a 2nd
  token earned by static evidence alone has nothing to record and still
  fails), `references/review/01-universal-rubric.md` § Gate contract,
  `ARCHITECTURE.md` § Data contracts, `ci/README.md` (a new Verdict policy
  section and the configuration table), `README.md` and `USAGE.md` state the
  rule. The gate's header, `--help`, failure banners and PASS line say which
  policy ran.
- **Schema text, not shape.** `ci/verdict-artifact-schema.json` rewrites the
  `verdict`, `overall`, `high_findings`, `evidence` and top-level descriptions
  and documents `open_findings` as a convention inside `evidence`, which was
  already an open object (`additionalProperties: true`). No field is added,
  renamed or retyped, so `schemaVersion` stays 3 and every artifact that
  validated before still validates.
- **Selftest: 40 cases (was 28).** New: a YELLOW with open findings recorded
  passes; the same artifact fails under `strict`; an unrecognised policy value
  means blocking; a YELLOW with no `evidence.open_findings`, and one with an
  empty array, fail and the message names `evidence.open_findings`; an open
  finding at HIGH fails; a malformed open finding is a shape error; RED fails
  with open findings recorded; `overall` GREEN over a YELLOW dimension fails;
  a HIGH finding beside all-GREEN verdicts fails. Two cases changed: "overall
  YELLOW" is now "overall YELLOW, nothing recorded" and keeps its artifact,
  which carries no open findings and so still fails under the default; "usability
  dimension accepted" records its usability finding as a MEDIUM open finding
  behind a YELLOW usability verdict, since its HIGH finding beside GREEN
  verdicts now fails.

No scanner, corpus or agent change; the freedom ceilings and dogfood counts do
not move, and the reference count stays 60.

## 0.6.6 — 2026-10-04

Releases the owner's decisions on the 2026-10-04 prompt-audit flags that sat
under Unreleased. Because a catalogue severity and a dispatching skill changed,
the auditor was re-run over the corpus before release: recall 0.979, precision
1.000, every clean control within tolerance.

Applies the owner's decisions on the five ui-craft flags of the 2026-10-04
prompt audit, each a point two of the plugin's own files graded or routed
differently. Steering text and references; no scanner, corpus, schema or CI
change, no freedom ceiling or dogfood count moves, and the reference count
stays 60.

- **Colour-only meaning is HIGH.** The taste checklist's row 7.5 grades colour
  as the only signal of meaning HIGH (C14/U9), as catalogue § 18,
  `references/accessibility/01-wcag-2-2.md` and
  `references/review/01-universal-rubric.md` grade it.
- **U4 is MEDIUM.** Catalogue § 18 lists U4 (no `:focus-visible` distinction
  from `:focus`) under MEDIUM, the class taste row 4.5b gives it; a missing
  keyboard focus indicator (U3 `outline: none` with no replacement) stays
  CRITICAL. No corpus label cites U4, and `tests/harness/label-contract.mjs`
  passes unchanged.
- **`optimize-ui` uses the perf engineer's scale.** The dispatch TASK's severity
  item points at the agent's step 9 scale instead of restating a different one,
  and keeps its one addition: an unmeasured runtime claim carries
  `[unverified: runtime measurement needed]` on its Evidence line and is capped
  at MEDIUM.
- **The full-review triggers belong to `improve-ui`.** "comprehensive UI review"
  and "thorough UI audit" leave `review-ui`'s description, which keeps its
  pointer to `improve-ui` for maximum coverage.
- **A taste-checklist failure ships only when it is named.** The architect's
  "What you do NOT do" item forbids shipping a failure silently: a CRITICAL or
  HIGH item that fails is fixed, or named in the taste audit with its
  rationale, as step 8 and the output-shape row say.

## 0.6.5 — 2026-10-04

Releases the 2026-10-04 prompt-audit fixes that sat under Unreleased: the
agents state their output rules positively, the steering text gives its
reasons in the present tense instead of as history, and the contradictions the
audit found between agents, skills and references are resolved.

Applies the ui-craft findings of the 2026-10-04 prompt audit. Steering text,
references and `CLAUDE.md`; no scanner, corpus, schema or CI change, no freedom
ceiling or dogfood count moves, and the reference count stays 60.

- **Output rules stated positively.** The eight agents' closing output rule drops
  its banned stock phrases ("Great start!", "Hope this helps", "Great work
  overall!") and its lists of tics, and states the report's shape instead: where
  it starts and ends, plain and definite statements, no emoji. Five keep the name
  "No AI slop"; the anti-slop auditor and the visual reviewer call it "Plain,
  definite output", the architect "The output is the step-9 structure". The
  auditor's "Be brutal" becomes "Be direct", the architect's "Ship the POV" names
  the defaults to check against instead of "looks AI-generated", and the visual
  reviewer drops its trait claim about under-reporting.
- **Present-tense reasons instead of history.** The passages the audit named lose
  their incident stories (six campaigns, eight reviews, "the last time it was
  raised"), dated owner-directive tags, release-number references and "used to",
  "no longer" and "before this file" phrasing. Each rule keeps its reason, stated
  in the present tense.
- **Contradictions resolved.** `ui-verifier` cites
  `references/review/04-verdicts-and-verification.md` § Evidence sufficiency (the
  section it named did not exist) and sends an unmeasured substance claim to
  TASTE, as its own addition 5 and that table already did. `ui-visual-reviewer`'s
  shadcn check names the Tailwind v4 OKLCH init as well as the pre-v4 HSL pair.
  The house font default in `references/aesthetic/04-style-taxonomy.md` and the
  catalogue's house font doctrine count as a type decision only under the
  checkable rule in `references/design/02-typography.md` § 2. The Linear exemplar
  in `references/aesthetic/01-point-of-view.md` reads tabular numerals.
  `optimize-ui` acceptance criterion 2 accepts a loading-choreography finding's
  user-visible consequence as its impact line, as the perf engineer is told to
  write it. `design-ui` sends native iOS design to `apple-ui-craft` and calls
  native Android design out of scope. `references/aesthetic/06-substance-floor.md`
  cites the taste checklist's § 1b, where it said section 5. `design/08` § 4b,
  `design/12` and `review/05` state the per-surface bars without the retired
  exemption.
- **Screenshot geometry.** `references/review/02-evidence-pipeline.md` and
  `04-verdicts-and-verification.md` ground "a screenshot alone is never geometry
  evidence" in re-measurability instead of a model-capability claim; the rule is
  unchanged.
- **`CLAUDE.md`**: the scorer gates recall, precision and the clean controls, and
  exit 1 means any of them failed; the scripts sentence points at the Layout list;
  the palette row matches Layout; the scrub-gate paragraph keeps every row and
  drops its incident history.

## 0.6.4 — 2026-10-02

Releases the 2026-10-02 instruction sweep that sat under Unreleased: the agents
and skills drop the tool grants, personas and restated rules written for older
models, and the run setup the skills repeated now lives in two references they
cite. Two fixes made after 0.6.3 ship with it: the ledger example in
`ARCHITECTURE.md` § Data contracts reads `"schemaVersion": 3`, and the retired
`.coderabbit.yaml` is gone from the tree.

Removes the older-model residue the 2026-10-02 instruction sweep found in the
agents and skills. Steering text, two references and the freedom gate; no
scanner, corpus, schema or CI change, and the reference count stays 60.

- **No `TodoWrite` grant.** The ten agents' `tools:` lines and the four skills'
  `allowed-tools:` lines drop `TodoWrite`, a tool current models are not
  offered.
- **Scope sentences instead of personas.** Each agent opens with what it
  reviews or designs; the all-caps role titles, the invented years of
  experience and the architect's closing "Ship it." line are gone.
- **No foreground rule.** The team lead's "Foreground execution" hard rule and
  its copies in the four skills are removed. `improve-ui` Step 4 keeps one
  default: run the team lead in the foreground when the user is waiting on the
  report.
- **Team lead hard rules cut to four**: dispatch real agents, read-only on the
  reviewed project, no findings of its own, no slop. The other nine restated
  the body (dedup, copied verdicts, verifier last, separate verdicts, removal
  with a replacement) or the shared vocabulary. The copied-verdict reason and
  the replacement rule's owner directive (2026-09-16) moved into Phase 4 and
  Phase 5. `agents/ui-team-lead.md` joins the freedom gate at 20 prohibitions,
  and the other ceilings follow their counts down (architect 37, design-ui 26,
  improve-ui 25, review-ui 32).
- **Run setup stated once.** The scope-argument table, the UI-file rules, the
  prior-ledger check and the three-check evidence level live in
  `references/review/02-evidence-pipeline.md` § Run setup; `review-ui`,
  `improve-ui` and `optimize-ui` cite it and keep only their own file-count
  warning, extra includes and ledger use. The TypeScript 7 compiler
  resolution lives in `references/typescript/01-ts6-essentials.md` § The
  TypeScript 7 typecheck gate, which `design-ui`, `improve-ui` and
  `optimize-ui` cite; `ui-typescript-engineer` keeps its runnable copy. The
  enumerated pre-flight lists (down to `git rev-parse`) and the "send multiple
  Agent calls in a single message" line become one sentence on what the
  dispatch needs.
- **`design-ui`** drops the "Don't dispatch without a brief; ask first"
  anti-pattern; Step 1 already covers the empty brief.

## 0.6.3 — 2026-09-25

Removes the dispatch residue the 2026-09-19 simplification left behind.
Dispatch instructions and docs only; no reference, corpus, scanner or CI
change.

- **No model version in any shipped file.** The "(Opus 5 is the usual default
  for design, review and implementation)" parentheticals are gone from the
  skills, the team lead, README, USAGE, ARCHITECTURE and CLAUDE.md, and the
  "thinking always on" asides with them. The session chooses the model per
  dispatch; nothing in the plugin names or pins one, and no dispatch sets
  effort.
- **Inline execution is the session's call again.** The four skills dispatch
  their specialists (or the team lead) by default and no longer forbid running
  a process in the orchestrating session: for a small scope, or where nested
  dispatch is unavailable, the session may run it itself and says so in the
  report header. `improve-ui` keeps the verifier pass and the run-directory
  report on either path. The `ui-craft-architect` and `ui-typescript-engineer`
  descriptions drop the "orchestrator-only" sentence.
- **Rules stated once.** The HARD RULES blocks in the `improve-ui` and
  `optimize-ui` dispatch prompts restated the receiving agent's own hard rules
  line for line; each now points at them. The duplicated "no model pin"
  anti-pattern bullets are removed. The freedom gate's ceilings follow the
  counts down (design-ui 29, improve-ui 28).
- **The team lead's dispatch note is in plain words.** The "established
  orchestration contract" wording and the all-caps "MUST ... NOT ... REPORT ...
  refuse to proceed" block are gone from `ui-team-lead`, `improve-ui`, README,
  ARCHITECTURE and USAGE, matching apple-ui-craft: the lead is dispatched as
  `general-purpose` because it needs the Agent tool, and without that tool it
  tells the caller before Phase 2 instead of refusing. The section is now
  "How this agent is dispatched".
- **`improve-ui` covers a context with no Agent tool again.** The session runs
  each applicable specialist's process and then the verifier's itself, and the
  report header says so.
- **The model sentence no longer contradicts itself.** The four skills say
  their dispatch templates set no model or effort and the session may choose a
  model per dispatch. `.coderabbit.yaml` scopes its model rule to dispatch calls
  documented in this repo, not to the session's runtime choice.

## 0.6.2 — 2026-09-22

The re-verification run of 0.6.1 against the same four-page data product (fresh
captures, four specialists, the verifier, a comparison against the 0.6.0 run)
confirmed the three 0.6.1 script fixes from the numbers and left two things
the pipeline still got wrong. Both are fixed here; neither touches the
doctrine.

**The one CRITICAL that specialist variance can drop is now a deterministic
scanner row.** The 0.6.0 run filed T13 (monospace on nine human-readable talent
readouts) at CRITICAL; the 0.6.1 run, over unchanged code with eleven
`font-family:var(--font-mono)` declarations still in place, filed nothing,
because that auditor pass cleared the mono question from the token file and
never opened the talents subtree. `scripts/scan_tells.mjs` gains
`mono-on-ui-text` (tellRef T13, HIGH, heuristic, concentration at three):
three or more monospace family declarations in one file that are not on code,
logs, raw payloads or a readonly field, matched by the `--font-mono` token, the
generic `monospace` and `ui-monospace` families, the common mono faces by
name, and the Tailwind `font-mono` class inside a class attribute; the token
definition itself and any rule naming `pre`, `code`, `kbd`, `samp`,
`textarea`, `readonly`, a log, a payload, a hash or a terminal are exempt. The
auditor's step 1b confirms which rules sit on human-readable text and takes
the tell to its section-18 CRITICAL; the scanner only makes sure the candidate
reaches the auditor whichever files it samples. The corpus gains
`mono-readouts.ts` (41 fixtures, 48 labels): a CSS-in-TS talent sheet with the
mono family on six readouts that already carry `tabular-nums`, plus two exempt
raw-payload fields. The scanner selftest covers it (120 cases); the fixture
postdates the 2026-09-22 blind baseline and was scored by a separate blind
dispatch of the auditor the same day, appended to that baseline file.

**`scripts/measure_substance.js` says where it looked.** The S1 row read "No
chromatic colour anywhere in the first viewport" on pages whose rail and top
bar carried gold on first paint, because the script measures inside the
content root (`main` by default) and the string said otherwise; both runs had
to re-anchor the finding by hand. The script now reports the root it measured
(`root`), the accent roles painted in the shell outside that root
(`shellAccent`, never counted toward S1), and a coloured text underline as a
`decoration` role (a real accent role that is never a fill), and the S1 rows
name the root and the shell's roles in their text. On the same pages the row
now reads "Accent present in 1 role(s) inside main#main-content (link), fill
roles: none; shell chrome outside it: icon-or-image, surface", which is what
the renders show. `aesthetic/06` S1 documents the split.

Nothing in the agents, skills, catalogue thresholds or freedom ceilings
changed; dogfood counts are unchanged.

## 0.6.1 — 2026-09-22

The first real-site run of 0.6.0 (a four-page data product reviewed read-only,
four specialists plus the verifier over pre-captured 390/1440/1920/2560 renders)
found the doctrine doing its job and two of the measurement scripts not doing
theirs. The reviewers corrected both by eye against the renders, which is the
fallback the references prescribe, but a number that has to be corrected by eye
is not the number the substance floor was built on. Both defects are fixed at
the root and pinned.

**`scripts/measure_substance.js` reads every computed-colour notation.** Chrome
serialises a colour in the notation it was declared in, and relative colour
syntax or `color-mix()` over an oklch token comes back as `lab()`. The parser
handled `rgb()`, `oklch()`, `oklab()` and `color(srgb)` and returned null for
everything else, so on the reviewed landing page the brand fill on the primary
call to action (`lab(71.18 10.51 64.19)`, the gold token exactly) was invisible
to the S1 row, which then reported a 4px quality-colour dot as the page's
accent. The parser now converts `lab()`, `lch()`, `color(srgb-linear)` and
`color(display-p3)` exactly, falls back to a 1x1 canvas read-back for any other
form (the format-proof path `review/06-measurement-traps.md` section 1 already
prescribed), and lists whatever it still could not read in a new
`unparsedColors` row so a null is visible instead of a silent pass. Re-run on
the same page the accent reads as gold in three roles with a fill, matching the
render. `tests/harness/measure-colour.selftest.mjs` (18 cases) pins every
notation and the values it must produce; the release gate runs it.

**`scripts/measure_density.js` never takes a third-party slot's own link as the
primary.** The first `a[href]` inside `main` on three of eight runs was the ad
unit's "Report Ad" anchor, so `primarySelector` resolved to it and
`wordsBeforePrimary` reported 0 on exactly the loads where the unit filled,
while the other width on the same page reported 53. Slot wrappers (matched by
class, id or `aria-label` against a strict advert vocabulary, and by the iframe
they contain) are now chrome: never the first control, never running prose.
The broad embed-and-widget vocabulary still feeds only the reflow-risk row, so
a content component with "widget" in its class name cannot hide the page's
real primary.

**A reserved slot between the H1 and the primary content is now a measured
row.** `design/12` section 5 says a slot never sits between the identity block
and the primary content; the static check previously saw only the reflow half
(an unreserved slot) and reported nothing on a 280px reservation that put the
reviewed pages' first screen as a heading, a void and two paragraphs. The
script now reports `slotsAbovePrimary` (selector and reserved pixels, 120px or
more, in flow, after the H1 and before the primary) and files it as a MEDIUM
finding with the move-below-the-first-instrument fix. Documented in
`review/05` and `design/12`.

Nothing in the doctrine, the catalogue, the corpus or the agents changed; the
blind baseline, the dogfood counts and the freedom ceilings are untouched.

## 0.6.0 — 2026-09-22

The substance-and-placement overhaul (owner directive 2026-09-22, after six
review-and-fix campaigns on one data product each rendered it flatter, greyer
and more text-heavy, and after the same product's rebuild audit named five
places in 0.5.3 that pushed it there). Every rule the plugin shipped before was
a rule against excess, and a model clears every such rule fastest by removing
the device: grey neutrals, one hairline at 8% alpha for every boundary, no
elevation, badges and edges stripped, the accent reduced to status colour, the
system stack at default weights everywhere, and paragraphs dropped wherever the
cursor was. This release adds the other direction, with measurements, and binds
it on every path. It also re-audits Anthropic's `frontend-design` guidance and
folds the behavioural steps that had stayed outside the architect's process
into it, adds the app-shell and content-layout reference the owner asked for,
and closes the wide-display gap (narrow centred columns on 1920 and 2560).

**The five pointers from the site audit, and what changed at each.**

- `references/aesthetic/01-point-of-view.md` house-font paragraph (the system
  stack as the house default, applied sitewide): the system stack is now a base
  for UI text only when `design/02` § 2's checkable rule holds (a distinct display
  face, explicit weights and tracking, at least three weights in use); applied
  sitewide at default weights it has made no type decision (T2) and fails
  substance check S7. Poppins or the brand's display face carries headline and
  hero moments. The mono directive is untouched.
- `references/aesthetic/01-point-of-view.md` Template A (a review classified the
  product as this template and concluded nothing needed changing): templates are
  worked examples, never a classification target. The visual reviewer's `POV
  detected:` line never classifies a product into a template; a product whose
  rendering matches Template A without an owner-named reference is reported as
  "subtraction-only (V13)", and `aesthetic/02`'s "POV template fit" field is now
  "Closest worked example (never a classification or routing target)". Template
  A's own Decoration and Card rows are rewritten two-sided so the example itself
  clears the substance floor, and a fourth template, "Restrained Premium
  Reference" (the owner's taste as a worked example: boxed panels with real
  edges, a gold accent over the chroma floor, identity colours at full
  saturation, three measured surface levels, a rim in dark), sits beside it.
- `references/catalogue/01-ai-tells.md` C12 ("Most surfaces should be flat"):
  rewritten. The tell is an identical shadow everywhere, not the presence of
  shadow; the fix is a three-level elevation scale with measured boundaries, a
  rim in dark, and a findable boundary on every resting surface.
- `references/catalogue/01-ai-tells.md` Strongest-10 #1 (a card with border,
  shadow and radius flagged on a single instance): rows 1, 4 and 6 are
  uniformity fingerprints and fire only on their repeated signature (row 1 on
  every card of a surface with two or more, or three or more anywhere; row 4 on
  an overline above three or more headings or every table header and label;
  row 6 at three or more identical tinted icon wrappers). One framed card, one
  deliberate uppercase label, one framed icon is a choice, and framed panels
  with real edges are named as the reference for data products. The corpus
  pins this with the new `framed-panels-clean.html` control.
- `references/catalogue/01-ai-tells.md` Strongest-10 #4 (uppercase overlines
  banned on presence, outside the concentration escape hatch): same rescope;
  the remediation keeps the label's information (small-caps or weight), never
  removes it.

**New references (57 to 60).**

- `references/aesthetic/06-substance-floor.md`: the seven substance checks with
  thresholds (S1 accent presence in two roles with a fill; S2 accent chroma at
  least 0.10; S3 three surface levels with boundaries measured as ratios, tint
  1.15:1 or edge 1.3:1, in pixels where a shadow or rim is involved; S4 real
  edges on data panels, a hairline at 0.10 alpha or less on dark is not an
  edge; S5 a focal visual per screen; S6 imagery per section and icons on
  entity rows; S7 hierarchy in three channels and identity colours at full
  strength), the severity rule that keeps measured flatness out of TASTE, the
  stranger's word test, the ornament-versus-substance earning test, the
  dark-mode rim rule (a token refresh once measured 1.0015:1 in dark), and the
  pairing table that names a replacement device for every removable tell.
- `references/design/12-copy-placement-and-volume.md`: every paragraph has a
  headed home at a measure; the product comes first with one lede above it (25
  words on product and marketing surfaces, 40 on content and reference pages);
  per-surface budgets that replace the marketing and documentation exemption in
  `design/08` § 4b and `review/05`; no text-only runs; the layout never depends
  on a third-party slot rendering; a word-count floor in a test or lint is a
  padding generator and is itself a finding; the copy map.
- `references/usability/05-app-shells-and-content-layout.md`: researched
  against current platform and design-system guidance. The shell contract (what
  a top bar and a left rail each own; the two-primary-menus defect), choosing
  and sizing the shell with the published bands and the named disagreements,
  collapse and the icon-rail penalty, in-page navigation, entity-page anatomy
  (identity and key facts inside the first viewport), canonical panes, list vs
  table vs card, first-viewport contents by page type, reading measures (with
  Material named as the 40-60ch outlier), text-to-control placement and the
  no-prose-between-controls rule, chunking for the scan, promo and embed
  slotting, § 3b spending the width on wide displays, detection snippets,
  severity anchors.

**Catalogue.** Six new tells, all with corpus fixtures: V13 flat-terminal
subtraction-only system (HIGH, presence), W11 prose blob above the primary
content (HIGH, presence), W12 orphan paragraph (MEDIUM), L14 text-only section
run (MEDIUM), T15 template chrome strings and the single accented word (middle
dot meta strings, `WORD — fragment` labels, `→` on links, one accented headline
word; MEDIUM), I8 no real imagery on a visual product (HIGH, presence). The
terracotta accent near `#D97757` is named in the Tasteful Default section with
its reason. Remediation floor rule 3: a fix never leaves the surface flatter,
and every removal names its replacement from the pairing table. C5 and C6 name
a replacement instead of "a flat colour". The V5 fingerprint no longer
prescribes a single accented word as the fix. The section-9 intro states that
a device encoding selection, severity, rarity or category is substance, not a
tell. The intro names the 2026 second face of the default.

**Architect and design-ui.** Step 3b grounds the design in the subject's own
world (subject, audience and job proposed when the brief leaves them open),
drafts a compact plan (named colours with roles, one or two type families with
roles, an ASCII wireframe per screen with the focal element and the surface
ladder, the opening, principles) and runs the twin test with a paragraph
beginning "Changed". Token rules carry the accent chroma floor, hue-cast
neutrals, the measured surface ladder and the rim in dark. Step 7b is the
substance contract per screen; 7c the copy map; the output gains `### Design
plan`, `### Substance contract`, `### Copy map` and `### Preview`
(`preview.html`, self-contained, tokens inlined, both schemes). The
responsive contract names 1920 and 2560 and carries a surplus-width plan per
screen (at least 75% of the viewport used on control, content, reference and
dashboard surfaces; the reading measure on the prose block, never the shell;
nothing sized by the leftover). The self-check gains rows for all of it plus the
template-chrome strings, the terracotta hex, the family count and owner vetoes;
the hard rules gain their positive half (ship substance; focal budget in one
place, material everywhere; copy has a home; two families; owner vetoes bind).
`design-ui` parses the surface type, sources an OWNER VETOES block and the
assets on hand, carries acceptance criteria 8 to 12 (design plan, substance
floor, copy map, preview, template chrome) and 7e (the width is spent), and
gains Step 5a: when a browser tool exists the preview is served locally,
rendered at 390, 1440, 1920 and the widest width, looked at (the stranger's
word test) and measured with both scripts; Step 5b dispatches the visual
reviewer and the anti-slop auditor alongside the responsive and accessibility
reviewers. Step 7 writes `design/POV.md` and `design/notes.md` on apply.

**Review side.** The rubric's `Recommended change:` field rule is the canonical
source for "a removal names its replacement or is filed as an open question";
"Flatness is not automatically TASTE" sits beside the waste rule; the Colour and
Content rows carry the absence and placement signals. `review/04` gains
evidence rows for density, elevation and substance claims, the never-downgrade
rule for measured findings, the `Widths viewed:` line (a STRONG visual verdict
needs a non-empty one), and false-positive filters for encoding devices and
single framed cards. `review/05` carries per-surface copy budgets and placement
rows; `review/07` says upgrade means replace, adds floors beside its ceilings
and five defect-to-cure rows. The visual reviewer runs density on every surface
and gains lens 18 (visual substance, measured); the anti-slop auditor detects
the new tells, reports substance rows in its summary, runs smell test 9.10 and
the stranger's word test, and ends with "What this surface needs added"; the
verifier returns removals without a replacement as open questions. `review-ui`
and `improve-ui` gain the doctrine audit (the reviewed repo's own docs, lints
and tests that enforce flatness or text volume, reported as `Doctrine:`
findings for the owner to keep or retire), the OWNER VETOES and DOCTRINE
CONSTRAINTS blocks every specialist receives, 1920 pinned in the capture set,
both measurement scripts at 1920 and the widest width, and apply guards (never
a sweep, never an unseen replacement, never a vetoed device). Taste checklist:
section 1b (substance), 1.7's floor clause, 2.10, copy rows 6.6 to 6.9, a
two-sided 9.9, smell tests 9.11 and 9.12, and 3b.10 at HIGH under 60%.

**Scripts.** `scripts/measure_substance.js` (new) measures the floor on a live
page: accent presence and chroma (computed `oklch()`, `oklab()` and `color()`
values parse), surface levels and their ratios, boundaries and the hairline
trap, the focal visual, imagery per section, hierarchy channels; shadow and rim
boundaries it cannot see are listed for a pixel read-back.
`scripts/measure_density.js` gains a `surface` option and the placement numbers
(`wordsBeforePrimary`, `orphanParagraphs`, `textOnlySections`,
`longestParagraph`, `totalVisibleWords`, `slotReflowRisk`). Every number is a
ceiling.

**Doctrine and recurrence guards (added after a Jev confidence pass rated
navigation layout and repo doctrine as rules-only).** `scripts/audit_doctrine.mjs`
(new, Node CLI) scans a reviewed repository's own docs, lint rules and tests for
text-volume floors, CSS pin assertions that freeze visual literals, doctrine lines
that ban a substance device without naming a replacement, and lint rules that
forbid a visual property, and prints them as canonical `Doctrine:` findings; on
the affected site's repository it found 122 pin tests, 19 word-count floors and
57 flat-doctrine lines. `review-ui` Step 3b and `improve-ui` Step 2c run it, and
`improve-ui` gains the doctrine gate: a fix that an open constraint would revert
is applied together with the constraint's retirement or held with the blocker
named. `measure_density.js` prints the shell rows from the app-shells reference
(prose wedged between two controls, tab strips wrapping to a second row,
destinations held by both the top bar and the rail), each graded HIGH. The
review ledger moves to schema v3 with an optional `measurements` block (the
substance and density numbers at 1920 from a browser run), and the delta gains
**SUBSTANCE REGRESSED**: a later run whose accent chroma, surface levels or
imagery fell, or whose words above the product rose, files a HIGH finding with
both numbers, so a campaign that strips the previous campaign's substance is
caught by the number.

**Freedom pass (owner directive: do not over-restrict the model's creativity,
reasoning and freedom).** A 23-agent adversarial audit (six lenses, batched
skeptics defaulting to "not a restriction") verified 47 over-restrictions and
kept 12 rules on purpose. Applied: a "do no harm" core principle in the
architect, the design skill, the anti-slop auditor and the visual reviewer (a
rule that makes this design worse is skipped and named on an `anti-slop-allow`
line; the brief's words and the owner's reference always win; rigid compliance
is its own detectable pattern); the acceptance criteria are declared a floor,
not the brief, with the hatch quoting the brief's source; the substance-floor
criterion is scoped by surface type with `n/a` cells; the visual-reference
question is asked once and, unanswered, the design is grounded in the subject
and only a category-routed POV is rejected; fleet-wide preferences move from
OWNER VETOES to a rebuttable HOUSE DEFAULTS block; the catalogue's presence list
narrows to verbatim-signature fingerprints while convention compositions fire on
generic content or three co-occurring; the verifier honours stated decisions and
records them; hand-grep criteria are replaced by one `scan_tells.mjs` run; the
architect proposes missing facts marked `assumed` or `proposed` instead of
stopping; artifacts scale to the brief; the substance reference shows a passing
monochrome page, an image-led page and a text-first product beside the
boxed-panel example. Kept as written: the chroma floor, the imagery ratio, the
stranger's word test, the two user-banned devices, the twin test. The pass is
held in place by `tests/harness/freedom.mjs`, a release gate with a committed
ceiling on the prohibition load of each steering file (absolute rules with no
hatch on their line, and the count of acceptance criteria): a future edit that
adds a ban without a hatch fails the gate.

**Anti-slop ports (selected by a Jev judgment over twelve of the sibling
plugin's mechanisms; the seven rated a high-confidence benefit that adds no
restriction).** `scripts/scan_tells.mjs` (a zero-dependency regex scanner for
the catalogue's exact-signature tells, ported from anti-slop's design rules,
mapped to ui-craft codes, honouring `anti-slop-allow`, presence versus
concentration applied per file, with heuristic candidates for T15, W11, I8 and
V13 marked as such); `scripts/check_references.mjs` (every plugin citation and
section reference resolves, run as a gate, because an unresolved pointer is a
silent capability loss); `tests/harness/dogfood.mjs` (the plugin's own shipped
markdown scanned with its own scanner and doctrine audit, one committed count
per file); fourteen corpus fixtures ported from anti-slop's design corpus (seven
labelled, seven clean controls, six of them near-miss at tolerance zero); a corpus label
contract test (every label's severity agrees with catalogue section 18); a
sampling-disclosure rule for large scopes (prioritise, say what was read, mark
the rest NOT ASSESSED). Not ported, by the same judgment: the UI copy
vocabulary lists (rated as adding restriction), the per-project allowlist
config, the inline self-check reference, and the scan-history dashboard.

**Corpus (21 to 40).** `flat-terminal.html` (V13), `prose-blob-top.html` (W11),
`orphan-paragraphs.html` (W12, L14), `icon-cards-no-imagery.html` (I8), and the
clean control `framed-panels-clean.html` (one framed card, one uppercase label,
one framed icon: the choices the rescope protects). Blind baseline
`tests/corpus/baseline-2026-09-22.json`: recall 0.882 (30 of 34 labels), precision 1.0, all six clean controls at zero. The four misses are the same-span folding documented at the 2026-09-01 baseline (one finding covering several enumerated labels); two longstanding misses closed (C5 on `gradient-hero`, T1 on `legacy-marketing-page`). Two label corrections, both recorded in `labels.json` meta: V1 retired from `frosted-nav-neon.html` (one tinted wrapper; the tell now needs three) and T15 added to `fixed-desktop-shell.html` (three middle-dot meta rows). The answer key carries the six new labels and the harness selftest holds the newest blind baseline, not frozen history, to precision 1.

**References touched for the floor.** `aesthetic/01` (six-look calibration,
worksheet Q11 must-be-present and Q12 copy map, the focal budget split from the
material, `## Must be present` and `## Copy map` worksheet fields),
`aesthetic/04` (structure is not decoration), `design/01` (chroma floor,
identity as a colour job, hue-cast neutrals in every code block, dark-surface
craft measured in pixels), `design/02` (checkable rule part c, the focal-figure
floor), `design/06` (small-caps eyebrow, no middle dot, commitment instead of
"flatten", real category colour allowed), `design/07` (elevation floor, the
inverse litmus, the rim recipe), `design/08` (exemption removed), `design/10`
(text-only sections, the floor beside the three-hue cap).

**Confidence.** Two rounds of TypeSafe Jev judgments (`jev-1.13.0`) over the
described problems, causes, changes and enforcement placed all eight areas
(flat output, text blobs, navigation and layout, wide displays, reviews passing
bad UI, repo doctrine, recurrence, creativity and freedom) at the "addressed and
enforced by something that fails" level, with navigation and layout the weakest
at about 0.77 (rules and density measurements, no corpus fixture yet). Jev also
selected the anti-slop ports above. The judgments read descriptions of the
plugin, not the rendered site: the first design and improve runs on the
affected product with a browser tool present are the real test.

No CI schema change: substance and doctrine findings ride `dimension: visual`.
The review ledger moves to schema v3 (an optional `measurements` block).
Version lockstep across the four manifests; the public mirror regenerated.

## 0.5.3 — 2026-09-16

No POV template is a routing target, and nothing is removed without a
replacement (owner directive 2026-09-16, after a data-dense product was
rendered as a flat dark terminal for the third time). Documentation and
dispatch instructions only: no tell definition changed, no corpus, harness
or CI change.

- `references/aesthetic/01-point-of-view.md`: the § 3 templates are worked
  examples, never a routing target; Template A (Tactical Operator) is opt-in
  only, used when the brief names it or the owner's reference imagery is that
  look; the visual reference (a screenshot, a named product, or the product's
  existing identity, owner-approved) is a required worksheet input and is
  asked for rather than inferred from the product category.
- `agents/ui-craft-architect.md`: the product-category selection tree is
  gone. The POV derives from the brief's VISUAL REFERENCE and the worksheet;
  a missing reference is the one question the architect blocks on; a POV that
  can be written entirely as removals is rejected before any token is
  written. New hard rule "Nothing removed without a replacement". The worked
  example derives its dark ground from an owner-named reference, not from
  "dense data".
- `skills/design-ui/SKILL.md`: VISUAL REFERENCE parsed in Step 1 and asked
  for when absent, carried as its own block in the Step 3 prompt; hard rules
  against template-by-category and against removal without replacement;
  acceptance criterion 1 requires the POV statement to name its reference.
- `skills/improve-ui/SKILL.md` and `agents/ui-team-lead.md`: every removal in
  an improvement plan names the device that replaces it (acceptance criterion
  8, team-lead hard rule 13); the orchestrator applies only the findings the
  user picked, never a "remove the slop" sweep.
- `references/aesthetic/03-taste-checklist.md`: smell test 9.10, a
  subtraction-only system fails; sign-off template row added.
- `references/catalogue/01-ai-tells.md` § How to apply: on an existing
  product the catalogue audits, it does not redesign. No tell definition or
  match rule changed, so the corpus scoring is unaffected.
- `agents/ui-visual-reviewer.md`: the report's POV line no longer offers
  "Tactical Operator-style" as its example value.
- `README.md`: the reference table row for `01-point-of-view.md` matches.

## 0.5.2 -- 2026-09-15

- Correct the delegation rationale: Agent access depends on runtime tool grants and nesting depth. Keep the established orchestration paths, tool grants, and model/effort policy.

## 0.5.1 — 2026-09-02

Withdraws the Fable-lane dispatch that 0.5.0 shipped (owner directive
2026-09-02). Documentation and dispatch instructions only; no reference,
corpus, harness, or CI change.

- **Every dispatched agent pins `model: "opus"` (Opus 5) again**, the nine
  specialists and the dispatched `ui-team-lead` alike, at `xhigh` and with
  thinking always on. The `FABLE-ESCALATION: ui-ux-frontend` attestation line,
  the `model: "fable"` pins, and the "opus only where a harness rejects the
  alias" fallback are gone from every skill, agent, doc, and manifest
  description. Never omit `model`: an omitted model inherits the session model
  and a policy-gated harness denies the dispatch.
- **What 0.5.0 changed and this release keeps.** The session model stays
  orchestrator-only: it constructs prompts, gates output, and applies approved
  fixes, and never runs a specialist's or the team lead's process in its own
  context, the no-Agent-tool case aside. Agent frontmatter still carries no
  `model:` pin, and the pin remains a runtime instruction carried by the skills
  so the tier can move without touching the agent files.

## 0.5.0 — 2026-09-01

A full-plugin review against one standard: nothing the plugin ships may make
the model reason or answer worse than it would without it. Ten reviewers, one
per knowledge domain plus one for the agents and one for the skills and docs,
read every file end to end with the same five lenses (reasoning harm,
contradictions, wrong routing, capability zeroing, stale technical claims). The
conductor gated roughly 230 evidence-backed findings and applied them, checked
every stale technical claim against current documentation before changing it,
and found that the two files every other file cites as canonical were the ones
still carrying the retired rules. This release adds no new capability.

- **Dispatch moves to the Fable 5.1 lane.** Every dispatched agent, the nine
  specialists and the inlined `ui-team-lead` alike, is now pinned `model: "fable"`
  with the attestation line `FABLE-ESCALATION: ui-ux-frontend -- <reason>` first
  in its prompt (standing owner directive 2026-09-01 for UI/UX, frontend and
  design work); `model: "opus"` remains only as the fallback where a harness
  rejects the alias. The inline execution modes are retired: the invoking session
  orchestrates and never runs a specialist's or the team lead's process in its
  own context, except when no Agent tool exists at all, and then the report
  header says so. Agent frontmatter still carries no model pin.
- **Canonical review files caught up with their consumers.**
  `review/02-evidence-pipeline.md`, cited everywhere as the geometry evidence
  rule, still prescribed the "Possible issue" confidence class that the skills,
  the verifier and the CI schema reject; it now states the modifier-plus-MEDIUM-cap
  rule, and the two agents that had copied the old wording (responsive, perf) plus
  `performance/07` were corrected with it. `review/04-verdicts-and-verification.md`
  now holds the blocker-flag definitions, the flag-to-dimension cap mapping (a set
  flag caps its dimension at the 3rd token, never the 1st or 2nd, so a blocker is
  RED at the gate, not YELLOW), the core-task and 320px never-below-HIGH row, and
  the mechanical verdict-derivation table that only the verifier used to carry,
  including its static-mode row: a dimension with no findings in code-only or
  screenshot-only evidence takes the 2nd token, never the 1st. Density thresholds
  are stated once (under 60% HIGH, 60-75% MEDIUM, page over 2x viewport MEDIUM)
  and `scripts/measure_density.js` grades the MEDIUM band it previously skipped
  and reports slack hoarders as candidates rather than HIGH findings.
- **Corpus and catalogue.** The three compound labels (`fixed-desktop-shell`,
  `vh-bottom-bar`, `token-drift`) were split so ground truth enumerates what the
  fixture notes already described, which is what the 2026-07-27 baseline's
  precision reading was waiting on. Six fixtures were added for tells the corpus
  could not see: the current OKLCH shadcn init (`--radius: 0.625rem`, which the
  HSL fingerprint never matched), a reduced-motion opt-in control, a slow page
  transition (M3, now one threshold, 400ms, in the catalogue, the auditor and
  `design/04`), emoji as interface chrome (new V12), an `anti-slop-allow` control,
  and an icon-only button with no accessible name (new U13). The auditor's
  concentration rule is scoped to style rows so single-instance hard defects
  fire, it names one finding per span, honours the escape hatch, emits the
  canonical finding block with the literal catalogue code on a `Tell:` line and
  a `tellRef` machine field (the visual reviewer carries `tellRef` too, so the
  harness README's "tellRef gap" is closed), and its summary block carries the
  DISTINCTIVE / ADEQUATE / GENERIC / AI-DEFAULT verdict token with NOT ASSESSED
  values on its pattern lines. Strongest-10 aliasing no longer gives five
  constructs two severities; the catalogue's own colour prescriptions no longer
  land inside the hue window it bans. A fresh blind baseline over all 21
  fixtures (`tests/corpus/baseline-2026-09-01.json`: recall 0.828, precision
  0.960, all five clean controls at zero, exit 0) supersedes the 2026-07-27 file,
  which stays as history; four of its five misses are same-span folding and the
  harness README records each one.
- **Specialist templates match the machine contract.** All templates now use
  the rubric's field names and carry `id`, `dimension`, `file`, `line`; the perf
  and TypeScript engineers emit their verdict families (RESPONSIVE/... and
  SOUND/...) instead of prose; the accessibility reviewer's flag is
  `accessibility_blocker`, its findings are filed under `Accessibility
  fundamentals`, and specialists propose flags that the verifier confirms. Tool
  lists gained the browser actions the bodies already required (resize, click,
  type, key press, back) and lost the vestigial Obsidian grant. The team lead's
  plan gained the motion and responsive pass that `improve-ui` offers and a
  "not measured" form for the CWV line, and learning candidates go into the
  merged report rather than a memory write.
- **Stale technical claims corrected, each against current docs.**
  - Browser and measurement APIs: Playwright's removed
    `page.accessibility.snapshot()` (now `ariaSnapshot` / `ariaSnapshotJSON`
    with `boxes`); web-vitals LCP attribution `target`; CLS lifetime semantics.
  - Frameworks: `useOptimistic` inside a transition; SWR `keepPreviousData` off
    by default; Next.js 16's top-level `reactCompiler`; Tailwind v4 hoisting a
    nested `@theme` rather than ignoring it; next-themes setting `color-scheme`;
    `tw-animate-css`; the `apca-w3` export name.
  - CSS platform support: scroll-driven animations not Baseline; the
    content-visibility and View Transitions Baseline dates; anchor positioning
    shipped in Safari and Firefox; `text-wrap: pretty` and `hanging-punctuation`
    support.
  - Fonts: Source Serif 4's Adobe build carrying `opsz`; font-metric overrides
    on the fallback face.
  - TypeScript: the TypeScript 7 gate resolved by version (Microsoft's
    `@typescript/typescript6` layout ships `tsc6`) with the exit code read from
    a log, and seven doctrine snippets that failed the plugin's own tsconfig
    under TypeScript 7.0.2 and now compile.
  - WCAG 2.2, re-read from the normative text: 2.5.8 spacing is a two-case rule;
    2.2.1 has no 20-second threshold; 2.4.1 is satisfied by landmarks and
    headings; the 3.3.8 personal-content exception is non-text only;
    `aria-grabbed` is deprecated and a keyboard path alone does not satisfy
    2.5.7; ADA Title II is WCAG 2.1 AA with the 2027 and 2028 dates.
- **Taste gate and design references.** The pre-ship checklist can now say
  NOT ASSESSED on browser-only rows, its purple window matches the catalogue's,
  its severities cite catalogue section 18, and its remediations no longer
  mandate mixing icon families or sanction floating labels. Hero and section
  architectures no longer prescribe the uppercase eyebrow, pure-`vw` clamps,
  sub-floor tracking or hex palettes; the spacing ladder freezes at the same
  anchors as the type ladder; the APCA ladder in `design/01` carries the WCAG 2.x
  floor it was cited for; `light-dark()` guidance names the class-toggle
  exception; the styling-architecture token example generates the utilities it
  uses and its layer order no longer puts a reset above utilities.
- **Skills and docs.**
  - `review-ui`'s stated policy (3-5 specialists by rank) is now what README,
    USAGE, the CI guide and the gate banner describe, and the harness is
    described as recall- and precision-gated.
  - The `Submit` acceptance grep matches visible labels only; the viewport-unit
    rule follows the owner (`svh` default, `lvh` heroes, `dvh` modals); the
    ledger's carry-forward survives a non-overlapping run; the default display
    range includes 1920.
  - Trigger phrases bind to UI nouns, and bare paths handed to agents carry the
    plugin root.
  - ARCHITECTURE's reference-to-agent map is regenerated from the agent bodies,
    and the CI schema's usability description no longer names an undefined
    family (description only, no `schemaVersion` bump).

## 0.4.1 — 2026-08-24

Corrections from an adversarial cohesion review of the 0.4.0 integration
(internal consistency, cross-link validity, dedupe against the existing
library, wiring completeness, and a cross-repo pass against the sibling
plugins that took the same upstream material). No new capability; every change
below either makes a shipped claim true or removes a contradiction with a
reference that already owned the rule. The catalogue and its corpus stay
untouched again: nothing here changes what a tell matches.

- **`design/04-motion.md` — the spring palette is regenerated, not relabelled.**
  0.4.0 shipped `linear()` curves whose stops did not follow from the
  stiffness/damping triads printed beside them, with prose overshoot figures
  that matched neither (snappy claimed ~2% against stops peaking at 8.9%,
  bouncy claimed ~12% against 26.4%). All three curves are now generated from
  their stated physics by sampling the analytical step response, and the
  duration tokens are recomputed from the same settle windows (0.55s/0.7s/0.5s
  become 0.35s/0.4s/0.55s). The characterizations are now mechanically
  checkable — the largest stop in a `linear()` list is that curve's peak
  overshoot — and read ~3% / no visible overshoot / ~25%. `--spring-bouncy`
  moves off toggles and small badges onto the celebration lane only, with the
  cross-platform note that the same triad converts to SwiftUI bounce 0.60,
  above the ceiling native guidance holds production UI under. The Motion (JS)
  equivalents line is now a true equivalence.
- **`design/04-motion.md` — stagger lanes stated once, with one buffering
  threshold.** Web product UI 30-50ms, cinematic marketing ~80-120ms capped at
  4-6 staggered items so the sequence still lands inside the ~800ms entry
  budget, native iOS 40-60ms per tier with a pointer to the Apple overlay, and
  above ~150ms per item any lane reads as buffering. The 12-step parenthetical
  is requalified to cinematic increments, where it is actually true. The
  `linear`-keyword guidance now covers constant-rate motion and confirms
  (matching §2's own rows rather than contradicting them), and the three-curve
  maximum states that the token blocks are a menu a surface selects three
  from, with constant-rate `linear` outside the count.
- **`design/10-hero-and-section-architectures.md` — §4 no longer prescribes the
  scaffold the catalogue grades CRITICAL.** The fixed HERO -> features -> proof
  -> ... -> footer order is gone; §4 is now an objection sequence (the
  visitor's questions, not the page's sections), explicitly subordinate to
  `aesthetic/04-style-taxonomy.md` §3, which owns the eight landing structures,
  and to catalogue L1 / §11. `design-ui` states the precedence in the same
  terms: the taxonomy picks the structure, design/10 supplies the per-section
  architecture. Also corrected: the Tasteful Default is cream + serif +
  **sage**, not "warm-accent"; the invented `uniform-section-padding` slug
  becomes the real L7; "the #1 layout tell" becomes L4 (HIGH) compounded by V1
  (Strongest-10 #6); the Fit rule gains the peek clause, so a hero that
  terminates exactly at the fold is no longer prescribed into the
  scroll-chevron patch.
- **Viewport units, one owner.** `100dvh` heroes contradicted the reference
  that owns the rule. `design/10`, `design/11` and the `review/07` post-op gate
  now say `100svh`/`100lvh` and cite
  `responsive/01-fluid-and-intrinsic-sizing.md` §7 (0.4.0 cited
  `responsive/03`, which owns nothing here).
- **`design/11-image-to-code-replication.md`.** The placeholder-literal cue
  cites the catalogue's real greppable literals (lorem ipsum, the
  fake-testimonial name pool, `$45,231.89`) instead of "John Doe"/"99.99%",
  which the catalogue does not carry; grain is reworded as an extraction
  observation with the library's 0.05 ceiling rather than a 0.06 prescription.
- **`review/07-surgical-visual-upgrade.md`.** `#0d6efd` is labelled Bootstrap
  blue, not indigo. The zebra-table cure gains the row-rule + hover +
  `:focus-visible` wording and the dense-reference-table exception, matching
  the fleet's remediation.
- **Wiring and counts.** `ui-visual-reviewer` gains the `review/07` row it was
  specced for; `improve-ui` binds the surgical method where it applies fixes
  (Step 5) and verifies them (Step 6), not only in the finding-vocabulary
  section. README's per-domain tables — the drift 0.4.0's count sweep could not
  see, since subtotals encode the same fact the total grep misses — go to 7
  review / 11 design / 5 aesthetic with the six missing rows added, and now sum
  to the 57 stated elsewhere in the same document. `.coderabbit.yaml`'s stale
  "~41-file" becomes 57, and its mirror-hygiene rule covers home-relative
  tooling paths rather than vault paths alone.
- **Attribution.** `design/04-motion.md` gains a file-level VibeCurb line
  covering every derived addition (spring palette, three-curve maximum, stagger
  rules, the three anti-pattern rows); 0.4.0's inline line was scoped to the
  curve values only.
- **Recorded omission.** The bouncing-scroll-chevron tell still has no
  `references/catalogue/` home. Adding it requires a corpus fixture in the same
  change under this repo's lockstep rule, which this patch deliberately does
  not open; fleet coverage stands via the sibling scanner rule. Logged here
  rather than left implicit.

## 0.4.0 — 2026-08-24

Four new references and a motion-doctrine extension, adapted from
[VibeCurb](https://github.com/Yu-369/VibeCurb) (MIT, Copyright (c) 2026
Yu-369), deduplicated against the existing library and reconciled to house
doctrine wherever the two disagreed (the reconciliations are called out
below). The anti-AI-tells catalogue and its corpus lockstep are deliberately
untouched: nothing in this release changes what a tell matches.

- **`design/10-hero-and-section-architectures.md` (new).** Six named,
  committable hero architectures with typography/palette/atmosphere specs
  (fluid clamp scale, negative tracking, three-hue cap, glow + grain recipes),
  the below-the-fold persuasion sequence, per-type section architectures, and
  the visual-rhythm rules that prevent the wall-of-same page. Cross-linked to
  the catalogue rather than restating tells.
- **`design/11-image-to-code-replication.md` (new).** Seven-layer extraction
  for screenshot-to-code work: proportional grid measurement, font
  identification by discriminating letterforms, compressed-screenshot color
  sampling, independent top/bottom spacing, radius-language detection,
  atmosphere fidelity, responsive/interaction inference, plus the
  artistic-asset classification rule (never approximate art with CSS) and the
  replication diff.
- **`review/07-surgical-visual-upgrade.md` (new).** The non-destructive
  improve-ui application method: Sacred-vs-Slop classification with the
  gray-zone table, audit -> prescription -> layered surgery, the
  override-stylesheet strategy with a one-import rollback contract,
  framework variants (Tailwind config-level, CSS-in-JS, MUI theming), and
  functionality-before-visuals post-op checks.
- **`aesthetic/05-brand-direction-and-reference-generation.md` (new).** The
  two pre-design lanes: implementation-ready reference-image generation
  (one image per section, composition-anchor variety, WHAT-THIS-IS-NOT
  negative prompting) and brand-mark direction (symbol-from-meaning, the
  reduction ladder, the six hard constraints, the generated-logo bans, the
  frozen-geometry consistency rule).
- **`design/04-motion.md` (extended).** Physics-derived `linear()` spring
  palette with real curve values and Motion/GSAP equivalents; the three-curve
  maximum and motion-personality lock; stagger system rules (hierarchy order,
  6-8 item cap, entry under 800ms); the house 30-50ms increment stands, with
  VibeCurb's 80-120ms framed as the cinematic-marketing lane only; three new
  anti-pattern rows (mixed personalities, scale(0) entrances,
  keyword-easing-only files).
- **Wiring.** Architect gains the three new design/aesthetic rows;
  visual reviewer gains the section-rhythm row; motion reviewer's map names
  the new palette; `design-ui` routes landing briefs, image-spec briefs, and
  brand-direction asks to the new references; `improve-ui` binds application
  to the surgical method. ARCHITECTURE/README/CLAUDE counts corrected to 57
  (the tree was also missing the pre-existing `design/09` and `review/06`
  entries; both restored).

## 0.3.2 — 2026-07-31

Source Serif 4 added to the type policy (user directive). The corpus already
recommended the face across four files -- the editorial POV template, the
style-taxonomy pairing seeds, the catalogue's Editorial Magazine stack, and the
strong-`opsz` list -- while the authoritative approved-defaults table never
listed it, and it appeared under three different names. This resolves both.

- **`design/02-typography.md` § 2.** New approved-defaults row (body,
  long-form) and a house-doctrine paragraph naming it the long-form reading
  serif: Adobe, SIL Open Font License 1.1, variable on `wght` 200-900 and
  `opsz` 8-60, with a true variable italic rather than a synthesised oblique.
  Positioned as the serif counterpart to DM Sans and Plus Jakarta Sans, not as
  a sixth display serif -- every serif already in the table was display-only,
  so long-form had no approved answer. The paragraph also states the deliberate
  asymmetry with **Source Sans**, which stays banned as a primary face: the
  reason for that ban is that the sans is everywhere, which is not true of the
  serif, so the ban does not extend to it.
- **`design/02-typography.md` § 5.** New optical-sizing caveat. The Google
  Fonts build ships one file per style carrying both axes
  (`SourceSerif4[opsz,wght].ttf`); Adobe's own GitHub release ships a
  weight-only variable font plus five *static* optical cuts (Caption, SmText,
  Text, Subhead, Display). Self-host the second and `font-optical-sizing: auto`
  does nothing, with no error and no fallback. Check the axes in the binary you
  ship, not the family name -- optical sizing is a property of the file, not
  the typeface. This makes the pre-existing "fonts with strong `opsz`" line
  conditional, which it always was in practice.
- **`aesthetic/01-point-of-view.md`.** Body-serif row corrected from the stale
  "Source Serif Pro" -- the pre-4 name, retired when version 4 shipped -- to
  Source Serif 4.
- **`aesthetic/04-style-taxonomy.md`.** Editorial-classic pairing seed
  normalised to Source Serif 4.

No new reference files, so the count stays 53. No catalogue edit either: the
banned-as-primary list names Source Sans specifically and never the
superfamily, so no tell changed what it matches and the corpus was not
re-scored.

## 0.3.1 — 2026-07-31

Two references distilled from shipping a real 14-page marketing site end to end
(design system, retint, hero rebuild, five-layer review gate, production
deploy). Both cover ground the library had no file for, and both exist because
the failure they describe actually happened during that work.

### references/review/06-measurement-traps.md (new)

Seven ways a review harness produces a confident, self-consistent, wrong result.
Written after three of them nearly shipped as fixes:

- `getComputedStyle` returns `oklch()` unchanged, so a regex-over-computed-style
  contrast audit parses `oklch(0.963 0.009 84)` as a near-black and reports
  every node on the page at the same wrong ratio. Cost one full audit run.
  Measure through a canvas instead — this only gets more important as CSS
  Color 4/5 adoption grows.
- Changing a style after load does not re-run image `sizes`/`currentSrc`
  selection, so a real bug and a real fix read identically. This one is
  symmetric: it can convince you a no-op fix works.
- A preview server on a busy port silently answers as someone else's process.
- Config validators check syntax, not matcher behaviour.
- Element rects hide text misalignment: two flex items measured 44px tall while
  their text sat 10.1px apart. Measure the text with a `Range`.
- Reviewer-proposed thresholds must be checked against the passing corpus first
  — one proposed a `> 6.0` guard for a corpus that measures 24 to 49.
- The habit that catches all of them: a guard you have not watched fail is not
  evidence. Three guards in that project passed while what they guarded was
  broken, including one skipped in CI so it passed by absence.

Wired into ui-visual-reviewer, ui-accessibility-reviewer (mandatory before any
contrast audit) and ui-verifier (as grounds to downgrade a finding).

### references/design/09-token-drift-and-retints.md (new)

Why a palette change ships half-applied, and how to retint a surface without
spending accessibility margin. A 14-page retint updated every `:root` block and
still shipped 17 stale values — the worst hidden behind alpha, where
`oklch(L C H / 0.35)` survives a search for the bare triple.

- Where copies hide, ranked: literal+alpha, standalone fallback pages, non-CSS
  copies (image generators, `theme-color`), derived tints, ratio comments.
- Derive with `color-mix(in oklab, var(--token) N%, transparent)` rather than
  re-pinning to a new literal. Deriving also fixed a latent bug: a component
  took background and colour from a token but had its border frozen, so it kept
  the light-surface accent inside dark sections.
- Retinting: find the wall (the lowest ink ratio), then solve the inks back
  rather than spending headroom. Field result — surface moved four points of
  lightness with every ratio preserved to within 0.03.
- Guards that survive the next retint, including why pinning a colour converter
  to your own palette's output means the obvious repair validates a regression.

Wired into ui-craft-architect for every token system it emits and before any
palette change.

### Also

Reference count corrected to 53 in CLAUDE.md, ARCHITECTURE.md and README.md.

## 0.3.0 — 2026-07-27

Total-quality pass. A 12-dimension adversarial audit of this plugin produced 205
verified findings (26 P0, 89 P1, 67 P2, 23 P3); this release implements them.
The audit was commissioned because the plugin was producing and passing bad UI:
weak UX, poor flow, and layouts that did not size to the display.

### Root cause: the plugin was not self-contained

Seven of the ten agents cited an external Obsidian vault under "External depth"
for knowledge that was never shipped inside the plugin, across 84 references in
25 files. On the author's machine those notes resolved and the plugin looked
deep. Anywhere else the depth silently vanished, and no agent had any
instruction for what to do when it was missing, so degradation was never
reported. All 84 are gone. The knowledge they pointed at is now written into the
reference library, which grew from 41 files (10,784 lines) to 51 files (15,853
lines) across 12 domains. Five hardcoded memory-space UUIDs from one private
account were removed from agent bodies at the same time.

### Two new reference domains

- **`references/responsive/` (3 files, 1,258 lines).** The plugin taught
  device-width checklists and no fluid sizing at all: a search of the responsive
  reviewer's own reference for `clamp(`, container queries, intrinsic sizing,
  `minmax()` or `auto-fit` returned nothing. New files cover fluid and intrinsic
  sizing with the interpolation math, the breakpoint-versus-container-query
  decision rule, and zoom, orientation and adaptive postures.
- **`references/usability/` (4 files, 1,320 lines).** Usability and flow were
  absent as a discipline. Layer 1 of the universal rubric had ten dimensions and
  every one was judgeable from a single static render, so flow defects were
  structurally invisible. New files cover task flows and journeys, forms and
  error recovery, navigation and information architecture, and states, feedback
  and affordances. The rubric gained matching Layer 1 rows.

### Corrected doctrine that was actively wrong

These did not merely omit guidance, they instructed the wrong thing:

- **The catalogue told designers to strip responsive typography.** Strongest-10
  entry #9 flagged any responsive type scale as a presence-flaggable HIGH tell
  with no remediation. It now flags only the verbatim Tailwind default triplet
  as a genericness signal and carries a remediation pointing at the fluid scale.
  A blind reviewer confirmed the narrowing: it declined to fire #9 on a hero
  carrying `text-5xl font-bold` without the verbatim triplet.
- **The design-time contrast gate inverted APCA**, demanding less contrast for
  small text. The ladder now ascends correctly (`90+` small and regular body,
  `75+` larger or bold, `60+` headlines, `45+` non-text) and `design-ui`'s hard
  rules no longer carry a weaker blanket threshold.
- **The reduced-motion reference specified a play/pause control at most 24x24
  px**, inverting WCAG 2.5.8, which is a minimum.
- **Accessible-name precedence ranked `title` above element contents**,
  inverting the accname spec.
- **The shadcn recipe put semantic tokens in a bare `@theme` block**, which
  generates zero utilities in Tailwind v4, so every stock component rendered
  unstyled.
- The entire WCAG Understandable principle (forms, error identification and
  suggestion, labels, consistent navigation, authentication, help) was missing
  from the accessibility checklist, as were timing and media.

### Functional bugs

- **Every apply path and both ledger writes were unexecutable.** All four skills
  instruct `Edit`/`Write` but declared `allowed-tools` without them. Read-only
  by default is now a behavioural rule in the skill body, where it belongs.
- **The CI gate was unpassable and failed open.** It compared the artifact sha
  to `HEAD`, but committing the artifact changes `HEAD`, so they could never be
  equal; and any git failure or empty pattern list silently reported
  "No UI-adjacent files changed. PASS."
- **`validate_palette.js` failed open on invalid hex**, the exact NaN failure
  its own comment claimed to prevent, because the guard sat outside the exported
  functions.
- Five mutually incompatible finding formats shipped, and the merge gates
  rejected the formats the agents were told to emit. One canonical template now
  lives in `references/review/01-universal-rubric.md`. A fifth confidence class
  mandated by three files but rejected by both the rubric and the CI schema enum
  is resolved.

### Coverage and tooling

- All ten agents grew (1,509 to 2,366 lines). The responsive reviewer went from
  the thinnest agent at 118 lines to 283; motion 103 to 256; accessibility 121
  to 241. The three specialists that emitted no summary block, severity scale or
  verdict, while the gates consuming them required all three, now have them.
- `ui-craft-architect` gained a responsive contract at three enforcement points
  and a mandatory task-flow mapping step; it previously jumped from aesthetic
  point-of-view straight to components and never checked adaptive behaviour.
- The corpus grew from 10 fixtures to 15 and can now detect responsive drift;
  every label had been `anti-ai`. New fixtures cover a fixed-pixel shell, a
  `100vh` bar ignoring `dvh` and safe areas, a component sized by a viewport
  query inside a narrow rail, an uncommitted radius, and a clean fluid control
  that must produce zero findings.
- Both previously-known misses are resolved; both were labelling defects rather
  than detection ceilings.
- New `tests/harness/selftest.mjs` (23 cases) and `ci/selftest.sh` (28 cases).
- Fresh blind baseline `tests/corpus/baseline-2026-07-27.json`: recall 0.900, up
  from 0.833. Its precision reads 0.783 because several fixtures carry one label
  for defects their own notes describe severally; splitting those compound
  labels is a tracked follow-up recorded in the harness README.

### Schema changes (both independently versioned)

- CI verdict artifact **v2 to v3**: adds the `usability` dimension.
- Review ledger **v1 to v2**: adds `dimensions`, which prevents a narrow run
  from erasing a wide one in the delta report.

## 0.2.3 — 2026-07-27

Density and economy (2026-07-27) — the dimension that catches WASTE, added after
a dashboard cleared eight specialist reviews from this plugin, 121 pull-request
findings and three automated reviewers, and then failed on first sight for five
reasons none of them could report.

The owner's five questions were: why does it not use the window, why do the URLs
look amateur, why are there walls of text, why are the pages endless with nothing
collapsible, and why are the buttons where they are. Measured on the page:
1552px of content centred on a 2560px display (1008px unused, 39%); an unsized
column in a `table-layout:fixed` taking 1408px for a 25-character login; 2171px
of page for nine rows, 45% of it the third rendering of the same nine; fifteen
visible paragraphs over three lines, worst 121 words; nine identical row actions
2090px from their own rows' names.

**Root cause — every rubric row was a rule against excess, and none against
waste.** Lines over 75ch were a defect; a layout using 61% of the window was not
a row. Clipped text was a defect; text nobody will read was not. Overlapping
controls were a defect; controls 2090px apart were not. And where waste WAS
named — "excessive dead space on large displays", already in the viewport
matrix — the severity ladder could not lift it: every CRITICAL and HIGH exemplar
described something broken, so a defect that renders perfectly lands on TASTE and
does not survive triage in a 121-finding review. The rubric was one-directional.

- **NEW `references/review/05-density-and-economy.md`.** Thresholds with numbers
  for viewport utilisation, internal width distribution, page economy, copy
  length and action distance; the measurement recipes; the severity calibration
  that lets waste reach HIGH; and the generalisable check — when adding any
  threshold, write the inverse one at the same time or record why it does not
  apply.
- **NEW `scripts/measure_density.js`.** Runs on a live page and grades it. Waste
  renders perfectly, so a reviewer reading for an impression has nothing to point
  at and "this feels empty" gets dismissed as taste; a percentage and a pixel
  count cannot be. Validated by running it against the fixed page and having it
  correctly flag a remaining 1052px action gap the fix had not closed.
- **`references/review/01-universal-rubric.md`.** Tenth Layer-1 dimension,
  "Density and economy". Severity scale gains waste exemplars at HIGH and MEDIUM,
  and states outright that waste is not automatically TASTE.
- **`references/review/03-viewport-matrix.md`.** Dead space promoted from
  "quality defects" to the top of the always-flag list with a 60% threshold, and
  the note that centring is not a fix — two 504px gutters waste what one 1008px
  gutter did. Slack-hoarding mechanisms (`margin-*:auto`, unsized fixed-table
  column, bare `1fr`) named, since a wide viewport is the only place they show.
- **`references/design/08-ux-writing.md`.** New section 4b: a 30-word bar for
  visible paragraphs in control surfaces, lead-plus-disclosure as the fix, and
  two carve-outs (destructive-action warnings stay whole; accuracy outranks the
  count). The file governed how copy reads and said nothing about how much of it
  there is.
- **`agents/ui-visual-reviewer.md`, `agents/ui-responsive-reviewer.md`.** Both
  walk the new dimension, measure rather than eyeball, and are told never to
  recommend `margin-inline:auto` for dead space — that recommendation is what
  closed this finding the last time it was raised.

TypeScript 7 GA correction (2026-07-27). TypeScript 7.0 shipped the Go-native compiler as `typescript@7`
itself on 2026-07-08, with `tsc` as its only binary; the `@typescript/native-preview` preview channel and
its `tsgo` binary were abandoned after `7.0.0-dev.20260707.2` (2026-07-07). Every instruction in this
plugin that told an agent to run `tsgo`, or to install `@typescript/native-preview`, now names the GA gate
instead. The 0.2.0 entry below is left as written — "tsgo gate intact" was true of that port — and is
superseded by this entry.

- **`references/typescript/01-ts6-essentials.md`.** `## tsgo — the typecheck gate` rewritten as
  `## The TypeScript 7 typecheck gate`: the dual-compiler rationale is now "TS 7.0 ships no programmatic
  compiler API (7.1 is expected to), so `typescript` 6.x stays as the API provider" rather than "tsgo is a
  separate binary". Documents the `"ts7": "npm:typescript@~7.0.2"` + `typescript: "^6.0.3"` contract,
  by-path invocation (both packages declare a `tsc` bin and npm's link order on the collision is not
  guaranteed), and the two TS7 hazards — it emits even while reporting a fatal config error, and its
  declaration output differs from TS6's. Command tables and the CI script snippet all invoke by path.
- **`agents/ui-typescript-engineer.md`.** Description and tooling step no longer run `tsgo`; the gate is
  `node node_modules/ts7/bin/tsc --noEmit`, the fallback is the TS6 binary by path, and finding `tsgo` or
  `@typescript/native-preview` in a reviewed project is now itself a HIGH finding.
- **`agents/ui-team-lead.md`, `skills/{review,improve,optimize}-ui/SKILL.md`.** Dispatch rows and
  verification steps name the TS7 gate and invoke it by path.
- **`README.md`, `ARCHITECTURE.md`, `USAGE.md`, plugin/marketplace descriptions.** Capability text and the
  worked example name the gate by role, not by the dead binary.

## 0.2.2 — 2026-07-17

House font doctrine (maintainer directive 2026-07-17, second pass): SF Pro / the platform system stack is the fleet's main go-to voice for UI and information-dense text; Poppins is the approved display face for modern-elegant areas. On web, "SF Pro" means the `-apple-system` system stack (SF Pro files are Apple-licensed and never self-hosted).

- **`design/02-typography.md`.** House-doctrine block atop the banned/approved section; SF Pro/system stack and Poppins rows added to the acceptable-defaults table; "generic typeface" tell reframed as default-vs-deliberate.
- **`catalogue/01-ai-tells.md`.** Poppins removed from the banned-as-primary list (rescinded by directive); house-doctrine note added after the font-stack tables.
- **`aesthetic/01-point-of-view.md` / `03-taste-checklist.md` / `04-style-taxonomy.md`.** House-default line added to the template discipline note, checklist item 2.1 rewritten around deliberate-choice + house default, and a house-default row leads the pairing seeds.
- **`design/06-shadcn-customization.md`.** The @theme example now ships the house tokens (system-stack sans, Poppins display, mono scoped to code).

## 0.2.1 — 2026-07-17

De-terminal doctrine pass (maintainer directive 2026-07-17): monospace faces are for genuine code/log/identifier content only, never for human-readable UI text; digit alignment via tabular figures on the sans; hierarchy via weight + color on modern system faces (SF Pro / system stacks) or the brand sans. Rewrites the 13 passages that recommended mono-as-house-style. No catalogue matching-behavior changes beyond the added tell (corpus re-score not triggered; the new tell adds detection surface, removes none).

- **`catalogue/01-ai-tells.md`.** New tell T13 (monospace on human-readable UI text — "terminal cosplay") with a detection cue; T3's remediation now prescribes sans-led pairings instead of fresh mono pairings; the Tactical Operator font stack drops mono display for weight + tracking + density; a standing mono-discipline note scopes the Mono column to code/log panes; Brutalist-Warm's "mono accent" rationale rescoped.
- **`aesthetic/01-point-of-view.md`.** Template-wide typeface-discipline rule added; Template A (Tactical Operator) display font is now a sans with weight/tracking as the brand statement; Template C's mono token scoped to code/IDs only.
- **`aesthetic/03-taste-checklist.md`.** New CRITICAL item 2.9 (no mono on human-readable text); Berkeley Mono removed from acceptable primary fonts.
- **`aesthetic/04-style-taxonomy.md`.** Dark-native family and dev-tools domain rows no longer prescribe "monospace accents"; the developer/technical pairing seed is sans-led with mono reserved for code blocks.
- **`design/02-typography.md`.** Berkeley Mono and Söhne Mono scoped to code only (Söhne Schmal split out as the condensed display variant); the pairing rule scopes the optional mono to code/log content.
- **`design/06-shadcn-customization.md`.** The .eyebrow recipe is now sans + weight 600; the card worked example's metric drops font-mono (keeps tabular-nums); the tactical/data-app pairing rule is sans-led; the anti-pattern checklist's Newsreader+JetBrains fix prescribes sans-led pairings; the "monospace throughout" approved-direction note is rescinded with the directive recorded.

## 0.2.0 — 2026-07-16

Supersession pass: ui-craft natively absorbs the remaining external UI skills so they can be disabled without losing capability. Provenance per component below. No changes to the ai-tells catalogue's matching behavior or the anti-slop auditor (corpus re-score not triggered).

- **New domain: `references/dataviz/` (4 files) + `scripts/validate_palette.js`.** Ported and adapted from the Claude Code bundled `dataviz` skill: form selection with the is-it-even-a-chart gate and job-to-type mapping (`01-choosing-a-form.md`); the five color jobs, six palette checks, snap-to-passing, themes, and the validated reference palette instance (`02-color-jobs-and-validation.md`); mark specs, surface gap/ring spacers, selective labeling, stat-tile/meter/hero figure contracts, texture, tooltip/hover, and filter composition (`03-marks-interaction-figures.md`); the chart failure catalog (`04-anti-patterns.md`). The runnable six-checks validator (lightness band, chroma floor, Machado-2009 CVD separation, normal-vision floor, surface contrast; node CLI + browser module) ships at `scripts/validate_palette.js`, smoke-tested against the documented reference numbers. The form-selection file extends beyond the source with the specialized-form table (funnel/sankey, waterfall, treemap, box plot, candlestick, bullet, waffle, choropleth, network, confidence bands, the radar caveat) and a web charting library selection table, folding in the useful remainder of ui-ux-pro-max's charts data.
- **New reference: `references/aesthetic/04-style-taxonomy.md`.** Native distillation of the retired `ui-ux-pro-max` plugin's database (85 style archetypes, 161 domain-reasoning rules, 74 font pairings, 35 landing structures, icon/motion/AI-surface guidance) into seed vocabulary subordinate to the POV method: 10 style families with hazard columns, 13 domain-convention clusters (including the trust-domain purple/pink-gradient ban), 8 landing structures, mood-keyed pairing seeds, icon discipline, a motion intensity ladder, and AI-product surface patterns. `design-ui` Step 2.5 now seeds from this file; the external capability-detected integration added in 0.1.2 is removed along with its dependency. Deliberate exclusions: the non-fleet stack CSVs (JavaFX/WPF/UWP/Avalonia/Uno/etc.), GSAP-specific snippets (ui-craft's motion doctrine is springs + View Transitions + scroll-driven CSS), and the raw Google-Fonts index (superseded by 02-typography's curated tables).
- **New reference: `references/design/08-ux-writing.md`.** UX-writing doctrine expanded from Anthropic's `frontend-design` skill: words as design material, user-side naming, active voice, one-name-per-action flows, errors/emptiness as direction, copy-carries-POV, content formatting (dates, numbers, truncation, placeholders), and a copy review checklist wired to the rubric's content-quality dimension.
- **Aesthetic (`01-point-of-view.md`, `03-taste-checklist.md`).** POV finding gains the AI-default-looks calibration (cream+serif+terracotta, near-black+acid accent, broadsheet hairline) with the brief-always-wins rule and the plan-stage generic-default self-test; the committing table gains hero-as-thesis, structure-is-information, and the boldness budget. The taste checklist gains smell test 9.9 (the mirror pass: remove one accessory; quality floor holds unannounced).
- **Typography (`02-typography.md`).** DM Sans and Plus Jakarta Sans join the acceptable defaults; the pairing rule now states that one well-chosen sans-serif is often enough, cross-referenced to the taxonomy's pairing seeds.
- **Review rubric (`references/review/01-universal-rubric.md`).** New conditional dimension: data visualization (form-matches-job, one axis, color-by-job in fixed slot order, validated palette, legend + table-view twin, tooltips-enhance-never-gate), with dual axes, rainbow/cycled hues, recolor-on-filter, and tooltip-gated values as defect signals.
- **Wiring.** Architect and visual reviewer reference tables, design-ui Step 2.5 + prompt template + task list, ARCHITECTURE tree and agent-reference matrix, README knowledge-base tables, CLAUDE.md provenance and layout.

## 0.1.3 — 2026-07-16

UI/UX fundamentals knowledge pass, distilled from a frame-by-frame analysis of Kole Jain's "Every UI/UX Concept Explained in Under 10 Minutes". New prescriptive craft rules across the design references and the review rubric; no changes to agent scope, skill dispatch, or the ai-tells catalogue's matching behavior (corpus re-score not triggered).

- **New reference: `references/design/07-depth-and-overlays.md`.** Shadow tuning (opacity down / blur up, strength scaled to layer distance, the "if you notice the shadow it's wrong" litmus), tactile inner+outer button shadows, text-over-image overlay ladder (gradient scrim as the default, masked progressive blur as the premium), icon-box-equals-line-height sizing, ghost buttons, and the 2:1 horizontal:vertical button padding ratio. Indexed in the architect's and visual reviewer's reference tables, README, and ARCHITECTURE.
- **Typography (`02-typography.md`).** Size-count caps by surface (≤6 sizes on marketing pages, dashboards capped ~24px with example ladders) and the display-tightening rule (letter-spacing -2%..-3%, line-height 110-120% on 32px+ text), plus two matching anti-pattern rows.
- **Spacing (`03-spacing-rhythm.md`).** New "Column grids are guidelines; white space is the law" section: internal alignment vs page-grid independence, the 12/8/4 responsive column contract for repeating content, flat 32px section rhythm, and proximity-grouping-as-hierarchy with gap ratios; 4pt base unit now states its halving rationale.
- **Color (`01-color-oklch.md`).** One-primary-color entry path (lighten for backgrounds, darken for text = half a ramp), semantic hue meanings (blue trust / red danger / yellow warning / green success) under "color for purpose, not decoration", and a dark-mode surface craft table (border dimming, elevation as lightness delta, chip desaturation with text flip, non-slate dark hues).
- **Motion (`04-motion.md`).** Outcome-confirmation micro-interaction pattern ("Copied!" chip) — press states confirm the input; a second layer must confirm the outcome.
- **Review rubric (`references/review/01-universal-rubric.md`).** Affordance dimension now carries the signifier vocabulary (containers group/select, gray = inactive, UI teaches itself without instructions) and every-action-gets-a-response; state completeness gains per-control minimums (button default/hover/active/disabled + async loading; input focus/error/warning); text-on-raw-photo added to the objective flag list.

## 0.1.2 — 2026-07-07

Toolkit pass: the plugin now validates and gates itself instead of shipping catalogue and agent changes on faith. Five additions, no changes to the ten agents' scope or the four skills' core dispatch behavior.

- **Regression corpus + scoring harness.** `tests/corpus/` ships 10 labeled fixtures (5 drawn from anti-slop's MIT-licensed test corpus, 5 new) with ground-truth findings; `tests/harness/score-review.mjs` runs the anti-slop auditor's rubric against them and computes recall, gating any catalogue or auditor change at recall >= 0.8 before it ships.
- **CI gate.** `ci/` ships the CI artifact schema, `ui-craft-gate.sh` (reads a produced artifact, exits non-zero on RED), and an adoption guide for wiring the gate into a pipeline; `review-ui` and `improve-ui` can produce the artifact as a post-step.
- **Review ledger.** `.claude/ui-craft/last-review.json` in the reviewed repo persists the prior run's findings; the next `review-ui`/`improve-ui` run on the same scope opens with a delta report (NEW / RESOLVED / STILL OPEN / REGRESSED) instead of a cold re-listing.
- **ui-ux-pro-max integration.** `design-ui` capability-detects `ui-ux-pro-max` via the session's skill list (never a hardcoded cache path) and, when present, folds up to 3 seed candidates (style archetype, palette, font pairing) into the architect's dispatch prompt as advisory material: the internal anti-AI-tells catalogue always wins on conflict.
- **Canonical finding-object shape.** Harness output, ledger entries, and CI artifact finding arrays now share one finding shape (`id`/`dimension`/`severity`/`confidence`/`file`/`line`/`title`/`evidence`); CI artifacts additionally carry a top-level `GREEN`/`YELLOW`/`RED` verdict token, independent of the seven per-dimension verdict families used in reports.

## 0.1.1 — 2026-07-07

Quality pass following an adversarial 7-dimension review of the 0.1.0 release (wiring/correctness, content fidelity vs sources, docs truthfulness, agent/skill quality, operational pitfalls, value/excellence, and a dogfood test against anti-slop's labeled test corpus). No new skills or agents; this release tightens and corrects what 0.1.0 shipped.

- **Verdict-vocabulary unification.** `references/review/04-verdicts-and-verification.md` gains the two verdict families it was missing (Anti-AI aesthetic: DISTINCTIVE/ADEQUATE/GENERIC/AI-DEFAULT; TypeScript safety: SOUND/ADEQUATE/LEAKY/UNSOUND), making it the complete canonical source for all seven per-specialist verdict families. Every stray `UNSAFE` reference is corrected to `UNSOUND`, and every stray `NIT` severity tag is corrected to `TASTE` across agents, skills, and docs — one severity scale, one verdict-family set, everywhere.
- **"8 specialists" swept to the canonical 7.** `ui-team-lead` dispatches up to 7 specialists (visual, anti-slop, accessibility, motion, responsive, perf, typescript), then the verifier — always last, never in parallel. This phrasing is now consistent across `agents/ui-team-lead.md`, all four skills, `README.md`, `ARCHITECTURE.md`, and this file.
- **Catalogue additions.** `references/catalogue/01-ai-tells.md` gains tells the initial merge missed: neon-glow/oversaturated-accent treatments, generic-illustration-pack tells, and a presence/concentration rule for weighting repeated tells within a single surface rather than treating each instance as an independent finding.
- **`ui-anti-slop-auditor` plain-HTML branch.** The auditor now handles compiled or plain-HTML/CSS targets with no `globals.css`/`tailwind.config`/JSX to inspect — it falls back to reading inline `style=` attributes, `<style>` blocks, `:root` custom properties, and inline `<svg>` markup, and reports token/icon provenance as lower-confidence when the source tree offers no build-time token system.
- **RUNTIME DISPATCH NOTE substitution fix.** The note previously said to inline `ui-team-lead`'s body without specifying that every `${CLAUDE_PLUGIN_ROOT}` occurrence inside that body must be substituted with the resolved absolute plugin root before dispatch — a `general-purpose` subagent has no shell to expand the variable itself. The full rationale (canonical, single source of truth) now lives only at the top of `agents/ui-team-lead.md`; every other mention (`improve-ui/SKILL.md`, `README.md`, `ARCHITECTURE.md`) is a one-line pointer back to it.
- **Docs corrections.** Fixed the skill-to-agent table (`design-ui` and `optimize-ui` are single-agent dispatches, not sequential with a phantom TypeScript-engineer follow-up), regenerated the reference-to-agent mapping table from each agent's own Knowledge Sources section (`ui-craft-architect` was missing its `architecture/01` and `architecture/03` reads; several review agents were missing their own `review/02` evidence-pipeline and platform-overlay reads), corrected the tools claim in `README.md` (no agent in this plugin carries `Edit`/`Write`; only `ui-team-lead` carries `Agent`; the invoking session applies any change, and only after explicit user approval), fixed the provenance tell-counts (typescript-ui and ui-review both described as carrying a 108-tell base catalogue; ui-review's own catalogue was actually 153 patterns, ~118 of which restated the typescript-ui base and 45 of which were genuinely new), and clarified the mize-plugins install snippet (the entry goes inside the `enabledPlugins` object of `~/.claude/settings.json`, not standalone).
- **`USAGE.md` added.** A new worked-walkthrough guide — for each of the four skills, typed input, what happens step by step, and a full sample output block — complementing `README.md`'s reference tables and `ARCHITECTURE.md`'s component map.

## 0.1.0 — 2026-07-07

Initial release. Consolidates `typescript-ui` (0.3.0), `ui-review` (1.0.1), and the UI-only subset of `anti-slop`'s research (1.6.0) into a single plugin, following a same-day feasibility audit of the non-Apple UI plugin fleet. `typescript-ui` and `ui-review` are deprecated in favor of this plugin and uninstalled locally once ui-craft is verified; `anti-slop` is untouched — only its UI-relevant research was distilled out, its prose/code-quality rules remain there.

### Provenance by component

- **Skills (4):** `design-ui` merges `typescript-ui/typescript-design-ui` (primary source) with platform-awareness for non-TS stacks. `review-ui` merges `ui-review/review-ui` (primary structure: scope+platform detection, adaptive 2-3 specialist dispatch, inline verifier rules) with `typescript-ui/typescript-review-ui`'s TS engineer dispatch option. `improve-ui` merges `typescript-ui/typescript-improve-ui` with `ui-review/review-ui-full` into one full multi-specialist + verifier pass with a prioritized fix plan. `optimize-ui` ports `typescript-ui/typescript-optimize-ui` unchanged in structure, retargeted at the merged `ui-perf-engineer`.
- **Agents (10, from 6 + 7 = 13 source agents):** `ui-craft-architect` ports `typescript-ui/ui-design-architect`. `ui-visual-reviewer` merges `typescript-ui/ui-design-reviewer` + `ui-review/ui-visual-reviewer` (visual + UX + POV + affordance + state-completeness in one specialist). `ui-anti-slop-auditor` ports `typescript-ui/ui-anti-slop-auditor`, retargeted at the internal canonical catalogue. `ui-accessibility-reviewer`, `ui-motion-reviewer`, and `ui-responsive-reviewer` port from `ui-review` unchanged in scope. `ui-perf-engineer` merges `typescript-ui/ui-perf-engineer` + `ui-review/ui-runtime-reviewer` (Core Web Vitals + bundle + rendering + hydration, web primary, with SwiftUI/Compose rendering notes folded in). `ui-typescript-engineer` ports from `typescript-ui` unchanged (tsgo gate intact). `ui-verifier` ports from `ui-review` unchanged. `ui-team-lead` merges both prior team leads (`typescript-ui/ui-team-lead` + `ui-review/ui-review-lead`) into one adaptive orchestrator dispatching up to 7 specialists (visual, anti-slop, accessibility, motion, responsive, perf, typescript), then the verifier — always last, never in parallel — preserving the RUNTIME DISPATCH NOTE workaround for the `Agent`-tool-stripping issue on plugin-namespaced dispatch (internal provenance note).
- **Catalogue unification:** the two prior AI-tell catalogues — `typescript-ui`'s 88 base tells across 8 categories plus 20 Deep Cuts and a Strongest-10 list, and `ui-review`'s 153-pattern catalogue (of which ~118 restated the `typescript-ui` base; its 45 genuinely new platform/user-flagged tells were merged) — are unified into `references/catalogue/01-ai-tells.md`, deduped by tell identity with every entry retaining its severity and remediation. `anti-slop`'s UI-relevant research (AI Component Fingerprints, Strongest-10 Fingerprints, logo-swap test, missing-states and dark-mode-bias patterns from `design-patterns.md`; CSS-architecture tells and demo-ware/happy-path patterns from `frontend-patterns.md`) is folded into the same file rather than kept as a separate cross-referenced catalogue. `anti-slop`'s empirical corpus data (`empirical-rankings.md` — the 3.2M-post study's cited-vs-cleared clearance rates, including the bento-grid 0.1%-clearance finding and mesh-gradient artifact data) becomes `references/catalogue/02-empirical-evidence.md`, with a sync contract tying it to anti-slop's quarterly rankings-refresh runbook.
- **Perf + runtime merge:** `typescript-ui/references/performance/*` (Core Web Vitals, React 19 perf, CSS perf, bundle/loading, measurement) ports verbatim into `references/performance/`, with `ui-review`'s web-overlay perf-degrading-design-choices table folded into `01-core-web-vitals.md` where it added non-duplicate content.
- **Visual + design merge:** `references/design/04-motion.md` merges `typescript-ui`'s spring-physics and View Transitions content with `ui-review`'s motion-heuristics reference (spring params table, anti-pattern severity table, compositor-safe property list), deduped. `references/accessibility/01-wcag-2-2.md` folds `ui-review`'s severity-if-failed column and its Apple-HIG/Material/WCAG touch-target comparison table into `typescript-ui`'s WCAG 2.2 reference.
- **Review infrastructure ported unchanged:** `references/review/01-universal-rubric.md`, `02-evidence-pipeline.md` (including the canonical geometry evidence rule), and `03-viewport-matrix.md` port directly from `ui-review`. `references/review/04-verdicts-and-verification.md` is a new extraction of the per-dimension verdict vocabularies and the verifier's evidence-sufficiency/dedup/severity rules, previously scattered across `ui-review`'s agent files and `ARCHITECTURE.md`.
- **Platform overlays ported unchanged:** `references/platform/01-web-overlay.md`, `02-apple-overlay.md`, `03-android-overlay.md` port directly from `ui-review`'s web/Apple/Material-Android overlays.
- **TypeScript + architecture ported unchanged:** `references/typescript/01-04` and `references/architecture/01-03` port verbatim from `typescript-ui`.
- **Aesthetic references ported and renumbered:** `references/aesthetic/01-point-of-view.md`, `02-distinctive-systems.md`, `03-taste-checklist.md` port from `typescript-ui`'s `02-04` (renumbered to close the gap left by folding the former `01-anti-ai-tells.md` into the catalogue instead); the taste checklist's former cross-plugin path to anti-slop is dropped since that content is internal now.
- **Dropped cross-plugin path coupling.** Every reference and agent that previously hardcoded a sibling plugin's own directory or cache path now resolves internally via plugin-root-relative paths (`references/catalogue/01-ai-tells.md#section`). This was the single largest source of silent breakage in the prior three-plugin arrangement — a cache version bump on one plugin could orphan a citation in another.
- **Model policy carried forward unchanged.** No `model:` field in any agent frontmatter; all ten agents inherit the session model. Thinking always on, per fleet doctrine.
