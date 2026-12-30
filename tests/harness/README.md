# ui-craft regression harness

A labeled corpus plus a zero-dependency scorer that measures how many of a UI
review's known tells ui-craft actually catches. It turns "the catalogue looks
good" into two numbers: recall and precision against ground truth, both gated at
`>= 0.8`.

- Corpus: `../corpus/fixtures/*` (HTML, CSS, TS, TSX and Vue fixtures) + `../corpus/labels.json` (ground truth).
- Scorer: `score-review.mjs` (node >= 18, stdlib only, no installs).
- Blind copy: `blind-copy.mjs` writes every fixture outside the repo with its comments
  removed, including comments in inline event handlers, so a dispatched auditor reads code, not the fixtures' own explanations
  (`node tests/harness/blind-copy.mjs --selftest` checks it).
- Merge: `merge-findings.mjs` merges an auditor run with the scanner's output into the
  pipeline's findings, and derives the judgment-only view
  (`node tests/harness/merge-findings.mjs --selftest` checks it).
- Worked example of a findings file: `examples/sample-findings.json`.
- Degenerate input the gate must reject: `examples/tellref-stubs.json`.
- The scorer's own tests: `selftest.mjs` (`node tests/harness/selftest.mjs`).
- The substance script's colour parser: `measure-colour.selftest.mjs`
  (`node tests/harness/measure-colour.selftest.mjs`), one case per computed-colour
  notation Chrome can emit, because a notation the parser cannot read makes the
  accent row report the wrong colour and the surface row miss a level.

Fixture and label counts are deliberately not quoted here: the corpus grows, and
a number written into prose goes stale the first time it does. Read the current
shape out of `labels.json`.

## Checking a portable installation

Run `node tests/harness/portable.selftest.mjs` from the checkout. It exports into a fresh
directory, moves each skill away from its siblings and runs the bundled scanner with a defect
and a deliberate choice. It also checks the instructions, references, measurement scripts and
CI contract against the source. This tests packaging. To test behavior, give the same brief to
each host in a fresh session.

For a small repeatable brief, take `icon-only-button.html` from the blind copy as the proposed
revision. In a separate previous revision, give the delete button an `aria-label` naming the
draft. Ask for a solo, read-only review of just the diff with no browser or scanner. Check
that the report locates the introduced name loss, identifies a hard accessibility blocker,
restores the name in its recommendation and states the evidence and independence limits.
Verify that neither source file changed and no ledger or CI verdict appeared. A registration
check alone cannot establish any of this.

### Browser and command checks

Serve the checkout from loopback HTTP and open `tests/harness/browser.selftest.html` in a
clean Chromium context. Wait for `#summary[data-failed]` and require `data-failed="0"`.
The page loads the three local measurement scripts in a real frame and checks visibility,
row direction, copy, imagery, surface contrast and accessibility without a network dependency.
The opt-in engine test below is separate. Run `node tests/harness/tooling.selftest.mjs` for
the doctrine audit and reference checker, including invalid inputs and long piped output.

### Optional integrations

The portable check verifies native hints and the exported name and description independently.
To test axe-core, serve `tests/corpus/fixtures/icon-only-button.html` over loopback HTTP in a
clean browser context. Evaluate `scripts/measure_accessibility.js` in that page.

1. `await measureAccessibility()` with no engine gives `unavailable` and sends no request.
2. If downloads are permitted, `await measureAccessibility({ allowDownload: true })` returns
   a `button-name` violation and the engine version. Repeating on that page reuses the engine.
3. Add eight unnamed buttons with distinct IDs and check that every target appears under `button-name`, including the last one.
4. In a fresh context, block the CDN request. The same call reports `unavailable`. Loading
   a local axe copy allows a scan even with the CDN blocked.

For a version update compare `axe.min.js` in the exact npm release with the CDN file byte for
byte. Update the version and SHA-384 integrity value together. Keep the release suite offline.

## Do not tune the auditor to the corpus

This is the harness's single most important operating constraint, so it goes
first. The corpus is a sample of known tells, not the definition of a good
review. Raising a score by teaching an agent the answers, by naming catalogue
codes more often, or by relabeling a fixture until a miss becomes a hit,
produces a green number and a worse plugin. The only legitimate way to raise
recall is to make detection genuinely better; the only legitimate reason to edit
`labels.json` is that a label was wrong about the fixture.

## When to run this

Run the harness (produce a findings file, then score it) whenever you change:

1. `references/catalogue/01-ai-tells.md` or `02-empirical-evidence.md` (a tell added, removed, re-severitied, or re-worded),
2. `agents/ui-anti-slop-auditor.md` or `agents/ui-visual-reviewer.md` (how tells are detected or emitted),
3. the finding shape (`ci/verdict-artifact-schema.json` definitions.finding), or
4. a skill or the team lead, where the edit changes what those agents are sent or how their
   findings are merged (the scanner's handling, the finding fields, who is sent). Score that by the
   second route below, because the direct dispatch never loads a skill. Wording about approval,
   scope, reporting or applying fixes is not scored.

That four-item list is canonical. Where another file gives a shorter one, this
file wins; the narrower two-item version leaves visual-reviewer and
`02-empirical-evidence.md` edits shipping unscored.

A catalogue edit that quietly drops a tell shows up here as a recall regression.
Green means the corpus still catches what it used to; a drop means a fixture's
expected tell stopped being found. A rise in noise shows up as a precision
regression, which is the failure mode the catalogue's presence-vs-concentration
rules exist to prevent.

## The two-step loop

### 1. Produce a findings file

Run a ui-craft review over the corpus and capture its findings as a JSON array.
Two ways:

- **Dispatch the auditor directly** (fastest, single-dimension). First write the
  blind copy to a scratch directory outside the repository:

  ```bash
  node tests/harness/blind-copy.mjs "$(mktemp -d)/fixtures"
  ```

  Then give a fresh reader the complete `agents/ui-anti-slop-auditor.md` body, the kit location
  and that directory. A registered role or a general worker can do this. Instruct it, verbatim, with `<dir>`
  replaced by the directory:

  > Audit every file in `<dir>` (HTML, CSS, TS, TSX and Vue) against the internal
  > catalogue (`references/catalogue/01-ai-tells.md`). Emit a single JSON array of
  > findings and nothing else. Each finding object uses the canonical shape:
  > `{ "id": "<dimension>-<kebab-slug>", "dimension": "anti-ai", "severity": "...",
  > "confidence": "...", "file": "<fixture filename>", "line": <n>, "title": "...",
  > "evidence": "...", "tellRef": "<catalogue code, e.g. V5, L6, section 12>" }`.
  > Set `file` to the fixture's filename and `tellRef` to the catalogue code the
  > finding maps to. Do not read `labels.json`.

  Since 0.7.0 the auditor no longer runs `scripts/scan_tells.mjs` itself: the
  orchestrator holds the scanner's output and merges it after the specialists return
  (`references/review/04-verdicts-and-verification.md` § Scanner merge). A dispatched
  run therefore measures judgment alone, and the pipeline number below adds the
  scanner back. The copy keeps file names, because the scorer buckets findings by
  fixture basename, and it keeps any comment that carries an `anti-slop-allow` or
  `unslop-ignore` marker, because a marker is a stated decision the auditor is meant
  to honour. Line numbers shift in the copy; the scorer never reads `line`.

- **Run the `review-ui` skill** against the same blind copy. Include every fixture type and have the run save its merged catalogue findings array in the same canonical shape. Record unrelated observations separately so the score measures catalogue coverage.

Save the array to e.g. `/tmp/run.json`. Keep `labels.json` out of the reviewer's
context so the score reflects real detection, not the answer key.

### 2. Score it

```bash
node tests/harness/score-review.mjs /tmp/run.json
```

Exit `0` = pass (recall `>= 0.8` AND precision `>= 0.8` AND every clean control
within tolerance), `1` = fail, `2` = usage error or malformed input. CI can gate
on the exit code.

```
node score-review.mjs <findings.json> [--fixture <name>] [--format text|json]
                      [--min-recall <0..1>] [--min-precision <0..1>]
                      [--labels <path>]
```

| Flag | Meaning |
|---|---|
| `--fixture <name>` | Score one fixture only (basename, e.g. `gradient-hero.html`). |
| `--format text\|json` | `text` (default) prints a per-fixture table; `json` emits a machine-readable object. |
| `--min-recall <0..1>` | Override the `0.8` recall threshold. Must be `> 0`. |
| `--min-precision <0..1>` | Override the `0.8` precision threshold. Must be `> 0`. |
| `--labels <path>` | Use a different labels file (default: `../corpus/labels.json`). |

Every value-taking flag errors (exit `2`) when its value is missing, empty or whitespace-only, rather than
swallowing the omission: `--fixture "$UNSET_VAR"` used to silently widen the
scope from one fixture to all ten and still print PASS. `0` is rejected for both
thresholds because it turns the gate into an unconditional pass with nothing in
the output saying so; any threshold below the default prints a loud
`WARNING: thresholds lowered` line so a relaxed run is never mistaken for a
default-gate run.

Exit `2` also covers three input-shape problems, all of which mean "this file is
not a review" rather than "this review scored badly": a duplicate finding `id`
on the same fixture, an `id` that is not `<dimension>-<kebab-slug>`, and an
empty findings array when the corpus expects tells.

Try it now against the shipped example:

```bash
node tests/harness/score-review.mjs tests/harness/examples/sample-findings.json
```

The answer key is held to exactly 1.000 recall and 1.000 precision at release
(`--min-recall 1 --min-precision 1`): it is written against the labels, so anything
below 1.000 means a label was added without its row, never a detection result.

### The pipeline number

The number a release gates on is the auditor's blind run merged with the scanner,
which is what a review actually delivers:

```bash
T="$(mktemp -d)"
node scripts/scan_tells.mjs $(find tests/corpus/fixtures -type f ! -name 'DESIGN.md' | sort) --format json --fail-on none > "$T/scan.json"
node tests/harness/merge-findings.mjs tests/corpus/<baseline file> "$T/scan.json" > "$T/merged.json"
node tests/harness/score-review.mjs "$T/merged.json"
```

`merge-findings.mjs` pairs one specialist finding to at most one scanner finding per
fixture and normalized tell. A repeated code can describe several diagnoses. Match the
identified rule or use the line and text when available. Keep the remaining specialist
findings and add independent scanner findings except unconfirmed heuristic candidates.
A real verifier also checks scanner-only lines for non-rendering strings and comments.
For the scanner alone run `node tests/harness/score-review.mjs "$T/scan.json"`.

A second report of a matched diagnosis is an instance. The scorer tracks instances outside
the precision denominator. Every finding on a clean control counts against precision.

### The judgment-only number

The labels the scanner cannot see are the ones only judgment can find:

```bash
node tests/harness/merge-findings.mjs judgment tests/corpus/<baseline file> "$T/j"
node tests/harness/score-review.mjs "$T/j/findings.json" --labels "$T/j/labels.json"
```

The view drops scanner-covered labels (`COVERED_TELLS`), keeping diagnoses explicitly
marked `scannerRule: null`. A finding with a shared code must identify the judgment-only
diagnosis. The view excludes ambiguous matches. A former positive with no remaining label
has a tolerance of 99 in this view so only actual controls enforce their original limits.
The source labels stay intact. This result is informational below ten labels and gates at
0.8 recall and precision from ten onward.

### Which number is the baseline

Several findings files ship. Two of them are live, the answer key and the current
blind baseline, and they measure different things, so neither on its own is "the"
recall of the plugin. The rest are frozen history and gate nothing. Do not conflate
them.

| File | What it is |
|---|---|
| `examples/sample-findings.json` | The **answer-key ceiling**: a hand-authored findings file written against `labels.json`, one row per label. It is the best score the labels permit, held at exactly 1.000 / 1.000. No agent produced it, so it is not evidence of detection. |
| `../corpus/baseline-2026-12-30.json` | Current blind auditor output, recorded before opening the scanner report. The release gate scores this file merged with the scanner. |
| `../corpus/baseline-2026-10-26.json` (0.7.0) | Superseded blind baseline. The original measurements remain below. |
| `../corpus/blind-2026-12-30-before.json`, `-after.json`, `-pilot.json` | The portable and previous roles, with a separate initial run. These measurements predate the current release baseline. |
| `../corpus/blind-2026-12-22-run1.json`, `run2.json` | **Failed runs of two drafts that did not ship.** Their readings are in the dated section below. |
| `../corpus/blind-2026-12-21-run1.json`, `run2.json` | **Measurements, not a baseline.** Two dispatches of the 0.8.0 auditor. Their readings are in the dated section below. |
| `../corpus/blind-2026-11-09-run1.json` to `run4.json` | **Measurements, not a baseline.** Four dispatches of the auditor on 2026-11-09 across two model classes, three at 0.7.0 and one at 0.7.1. They gate nothing and the selftest does not read them; their readings are in the dated section below. |
| `../corpus/baseline-2026-09-22.json` | **Superseded, kept as history.** The 0.6.0 blind run, which scored recall 0.958 / precision 0.92 against the 48-label corpus of 0.6.8. It measured an auditor that ran the scanner itself as its first pass, over fixtures whose comments name their answers, so it is a pipeline reading taken with the answer partly in view and is not like for like with the 0.7.0 run. Do not gate on it. |
| `../corpus/baseline-2026-09-01.json` | **Superseded, kept as history.** The 0.5.0 blind run over 21 fixtures, which scored recall 0.828 / precision 0.960 against the 29-label corpus of its day. It predates everything added since, so against today's labels its recall is far lower. That drop is the corpus growing, not detection getting worse. Do not gate on it. |
| `../corpus/baseline-2026-07-27.json` | **Superseded, kept as history.** The 0.3.0 blind run over 15 fixtures. It scored recall 0.917 / precision 0.957 against the 24-label corpus after the 2026-09-01 label split (0.900 / 0.783 before it) and predates every fixture added since, so against today's labels its recall is far lower. Do not gate on it. |
| `../corpus/baseline-0.1.2.json` | **Superseded, kept as history.** The 0.1.2 blind run, captured against an 18-label corpus. Against today's labels it reads well below threshold, only because it predates the 2026-09-01 label split and every fixture added since. Do not read that as a regression and do not gate on it. |

At the 0.1.2 corpus (18 labels across 10 fixtures) the answer key scored 0.889
and the blind run scored 0.833. Quoting 0.889 as "the" recall overstated measured
detection by a full label and hid that the auditor's real `gradient-hero`
performance was 1 of 3, not 2 of 3.

**Both live files go stale when the corpus grows, and staleness looks exactly like a
regression.** Adding fixtures or labels adds expectations neither file was
written against, so both recalls drop through no fault of the auditor. Widening
the corpus therefore carries a three-part obligation: commit a fresh dated blind
baseline over the whole corpus (retiring the previous one to history in this file),
extend `sample-findings.json` to cover the new labels, and re-run
`node tests/harness/label-contract.mjs` so no new label carries a severity the
catalogue's section 18 disagrees with. Until that happens, a sub-threshold score on
either live file means "the baseline is out of date", not "detection got worse", and
the two must not be confused.

**Retiring a label has the mirror effect, and it lands on the frozen files.**
When a catalogue change makes a label wrong about its fixture and the label is
removed, every findings file that already reported that tell keeps a finding
with nothing left to match, so its precision drops by one. That is the correct
reading of a retired label, not a hallucination in an old run, and a frozen
historical baseline is never edited to hide it (see "never delete correct
findings from the baseline" under the 2026-09-01 label split). The answer key is
the exception: it is regenerated against the current labels, so it is the one
file that is kept at precision 1.

#### Release baseline, 2026-12-30

On the final 75 fixtures and one companion design file, two fresh readers worked
independently and without the answer key. The [direct auditor](../corpus/baseline-2026-12-30.json)
saw the role and its references. The [standalone reader](../corpus/review-2026-12-30-release.json)
used the exported `review-ui` skill in solo mode, recorded its role readings, then merged
the scanner output from the blind copy. Its array contains catalogue findings only.
Score it directly without a second merge. Every control stayed within its limit.

| Reading | Hits | Precision |
|---|---|---|
| Auditor plus scanner, the release gate | 71/73 | 71/81 |
| Auditor alone | 62/73 | 62/71 |
| Scanner alone | 68/73 | 68/70 |
| Judgment-only subset | 3/5 | 3/6 |
| Standalone review | 68/73 | 68/69 |

The pipeline combined 84 auditor and 70 scanner findings, pairing 60 and adding 10.
Repeated instances account for the difference between the raw and scored totals.
Both reviews mention hardcoded color within a broader token finding, without a separate
match for that label. Both miss the reduced-motion label. The standalone review also
leaves three labels unmatched across the gradient hero and marketing defaults. Its
catalogue-only precision excludes adjacent observations. Neither run exercised a live
product or measured agent behavior across hosts.

#### Integration checks, 2026-12-30

A fresh reader worked from the full auditor role, references and the comment-stripped
75-fixture copy with its companion design file. The [65 original findings](../corpus/blind-2026-12-30-integration.json) are saved without corrections. This pipeline reading adds the scanner output over the source
fixtures. All 30 clean controls stayed within their original limits.

| Reading | Hits | Precision | Gate |
|---|---|---|---|
| Auditor plus scanner | 71/73 | 71/79 | Pass |
| Auditor alone | 58/73 | 58/64 | Below the recall threshold alone |
| Scanner alone | 68/73 | 68/70 | Pass on this corpus |
| Judgment-only subset | 3/5 | 3/7 | Informational |

The reader described colour drift and spacing in one finding. The scorer gives that row
one match. The reader also missed unguarded decorative motion. Keep both misses visible.
The small judgment subset and the concentration of exact-signature examples limit how well
these figures predict an open-ended review.

A separate [standalone review](../corpus/review-2026-12-30-integration.json) ran all
applicable roles in one context before reading the scanner output. It found 70 of 73
labels at 70/76 precision. It failed the zero-tolerance controls `chosen-border-gray.css`
and `contrast-clean.html` on C15. Both files contained widespread six-digit hex values.
The current samples express those colors in OKLCH, retaining both original border literals.
Conversion back to sRGB confirmed the same channel values for each affected color. The
targeted labels, thresholds and tolerances are unchanged. This reading also predates
the transparent and visible focus shadows on the dispatch pair.

#### Blind baseline, 0.7.0 (blind copy, unanchored auditor)

The first run of the auditor without the scanner in its prompt, over a copy of the
fixtures with every comment removed (`blind-copy.mjs`), dispatched with the prompt
above, which names every file type. Three changes separate it from the 2026-09-22
run, so the two are not like for like: the auditor no longer starts from the
scanner's findings, the fixtures no longer explain their own answers in comments,
and the prompt no longer omits the TS fixture, which the earlier run had to score by
a second dispatch. Each reading below comes from the commands under "The pipeline
number" and "The judgment-only number".

| Reading | Recall | Precision | Status |
|---|---|---|---|
| Auditor alone (the baseline file) | 0.884 | 0.984 | reported |
| Pipeline: auditor merged with `scan_tells.mjs` | 0.957 | 0.943 | **gated** at `>= 0.8` / `>= 0.8` by the release script |
| Scanner alone | 0.928 | 0.970 | reported |
| Judgment-only labels | 0.500 (2 of 4) | 1.000 | reported until the subset holds ten labels |

`../corpus/baseline-2026-10-26.json` is that run: 77 findings from one dispatch
(model class opus) on 2026-10-26 over the 72-file blind copy of the 0.7.0 corpus
(71 fixtures and the `design-system/` DESIGN.md). Two scorer rules came out of
this run's pairing failures, both stated under "The pipeline number" and pinned
by the selftest: a further finding that names a tell already matched on the same
fixture and class is an instance, not a false positive (the auditor filed one
finding per side stripe, emoji shape and type floor where the corpus labels each
tell once; 15 instances here), and a two-character title token with a digit
counts toward the substance floor (`Heading jumps from h2 to h4` had been
excluded as a stub, which cost the P9 hit). Before those two rules the same
findings read 0.870 / 0.779 alone and 0.942 / 0.765 merged. Nothing in the
auditor, the labels or the scanner was edited against the run.

Reading the eight misses of the auditor alone: five are one finding covering two
labels (gradient-hero's C5 named inside its V5 finding, shadcn-card-kit's
Strongest-10 #1 inside its S3 finding, Inter on content copy named inside the
cream findings on legacy-marketing-page and cream-serif-sage, and
legacy-theme.css's three defects in one finding), misses by design under
one-finding-one-label; two are real, orphan-paragraphs' L14 and motion-rhythm's
M6, where the auditor filed nothing; one was the P9 substance exclusion, now
paired. The one false positive is presence-single's GT Sectra beside a
terracotta accent, read as the serif-plus-clay pair; the scanner's serif leg
counts the reflex faces the tell names and stays silent there, and the catalogue
text is left as it is rather than changed against a run. The pipeline's three
misses are L14, M6 and legacy-theme's second L13; its four unmatched findings
are that pair, the auditor's indigo-to-violet CTA gradient on marketing-defaults
(the scanner's own C3 finding had taken the label) and the scanner's two known
extras on gallery-unlabelled and hero-scroll-poster.

#### Portability check, 2026-12-30

The paired runs used two fresh readers of the same model and the same instructions. Each saw
only one role body, its kit and a comment-stripped copy of the inputs. The earlier role had
its native paths expanded. The portable role resolved its own files from the kit root.
The same scanner output from that blind copy was merged with both. The pilot reader worked
separately. No label, tolerance, threshold or scanner rule changed.

| Auditor + scanner | Recall | Precision | Clean controls |
|---|---|---|---|
| Earlier role | 63/69 | 63/73 | within tolerance |
| Portable role | 63/69 | 63/72 | within tolerance |
| Portable pilot | 64/69 | 64/72 | within tolerance |

These rows measure the direct auditor route. A full skill run can also include findings from
other dimensions, and a single reader can consolidate several defects into one finding.
Check its merge notes and unmatched rows separately.

Two additional readings used the exported `review-ui` skill on all 71 static samples.
The direct [solo review](../corpus/review-2026-12-30-solo.json) used five roles in one
context. It matched 66 of 69 labels at 0.943 precision with clean controls within tolerance.
A separate [merge replay](../corpus/review-2026-12-30-merge.json) started at Step 7 with
an earlier reader’s proposed findings. It matched 60 of 69 at 0.870 precision and **failed**
three zero-tolerance controls. The reader flagged an over-budget marketing introduction
in `allowed-choice.html` and six-digit hex throughout `contrast-ground-clean.html` and
`motion-spring-clean.html`. It correctly kept a motion issue separate from a concentration
tell that required more than one element. The replay is a check on the merge step. It is
neither an end-to-end run nor the auditor baseline. Score either file directly without
merging the scanner a second time. The labels and limits are unchanged.

#### Blind runs, 2026-12-22 (two drafts of the auditor, neither shipped)

Both drafts let the auditor read less on a diff. Model class opus, over the blind copy.

| Run | Draft | Agents | Auditor alone, recall / precision | Pipeline (gated reading) | Clean controls |
|---|---|---|---|---|---|
| `run1` | Reading list, catalogue steps and verdict line shortened for every scope | three, about 24 files each | 0.913 / 0.887 | 0.957 / 0.857 | over tolerance: three alone, four merged |
| `run2` | 0.8.0's wording for whole pages, new sentences for diffs only | one, all 72 files | 0.855 / 0.937 | 0.913 / 0.900 | over tolerance: two in either reading |

Both fail on clean controls, so the auditor ships with its 0.8.0 text unchanged; that text's
readings are in the next section. The second draft differed from it on whole pages by little more
than its reading instructions, and 0.8.0 was not run again beside it, so these runs do not show
whether the draft or the day's dispatch caused the fall.

#### Blind runs, 2026-12-21 (0.8.0 against 0.7.4, same prompt, same day)

Two dispatches of each text, model class opus, over the blind copy, with the findings written to a
file. The two 0.8.0 arrays are committed; the 0.7.4 ones are quoted for comparison.

| Text | Auditor alone, recall / precision | Pipeline (gated reading) | Clean controls |
|---|---|---|---|
| 0.7.4 | 0.870 / 0.952, 0.870 / 0.984 | 0.928 / 0.914, 0.928 / 0.941 | within tolerance |
| 0.8.0 | 0.870 / 0.984, 0.855 / 0.983 | 0.928 / 0.941, 0.928 / 0.941 | within tolerance |

Both 0.8.0 runs found three of the four judgment-only labels, at precision 1.000. The fourth is
`motion-rhythm.html`'s M6, which the baseline missed as well.

An earlier draft of the 0.8.0 auditor also filed functional and accessibility defects it met on the
way. It read 0.942 / 0.855 in one run and broke two clean controls, so those defects now go in the
closing "Seen outside this lane" line. The rubric's rows on words and two references returned to
their 0.7.4 text after these runs; the auditor and the catalogue did not change again.

#### Blind runs, 2026-11-09 (two model classes, 0.7.0 and 0.7.1)

Four dispatches of `ui-anti-slop-auditor` over the 72-file blind copy and its 69
labels, with the prompt above plus one sentence asking for the JSON array as the
final message. They were made because the model class that runs the agent can
differ from the one the baseline was taken on, and they are measurements: the
committed baseline stays `baseline-2026-10-26.json`. Each reading comes from the
commands under "The pipeline number" and "The judgment-only number"; the scanner
alone reads 0.928 / 0.970 as before.

| Run (file) | Tree | Model class | Findings | Auditor alone | Pipeline (gated reading) | Judgment-only |
|---|---|---|---|---|---|---|
| `blind-2026-11-09-run1.json` | 0.7.0 | fable | 55 | 0.783 / 0.982 | 0.855 / 0.937 | 3 of 4, precision 1.000 |
| `blind-2026-11-09-run2.json` | 0.7.0 | fable | 55 | 0.797 / 1.000 | 0.855 / 0.952 | 3 of 4, precision 1.000 |
| `blind-2026-11-09-run3.json` | 0.7.0 | opus | 55 | 0.797 / 1.000 | 0.870 / 0.952 | 3 of 4, precision 1.000 |
| `blind-2026-11-09-run4.json` | 0.7.1 | fable | 64 | 0.855 / 0.967 | 0.913 / 0.926 | 3 of 4, precision 0.750 |

Every run passes the gated reading, every clean control is within tolerance in
every run, and no run filed a finding of its own on a clean control (the one
clean-control finding in each pipeline is the scanner's scroll-hint row on
`hero-scroll-poster.html`, within its tolerance of one). Runs 1 to 3 were
dispatched as the plugin's agent type, in parallel from one session; run 4 came
from a session that loaded the 0.7.1 tree, alone.

Reading them:

- The two model classes differ by one LOW label at 0.7.0 (contrast-pairs' P16
  near-bar row, which run 3 filed separately and runs 1 and 2 named inside their
  P16 finding), no more than runs 1 and 2 differ from each other. One run on
  the opus class does not separate that from run-to-run variation.
- Runs 1 to 3 sit below the baseline's 0.957 pipeline recall on both model
  classes, and below the scanner alone. Each filed one finding per fixture and
  tell (55 findings over 54 or 55 pairs, where the baseline filed 77), and where
  a fixture labels one tell more than once a single finding pairs with one label.
  The merge then counts the scanner's separate hits on that fixture and tell as
  confirmed by that one finding, so labels the scanner alone catches go
  unpaired: eight of the ten pipeline misses of runs 1 and 2, and seven of the
  nine of run 3. One of the three wrote down its reason, that the merge is keyed
  per fixture and tell.
- Run 4 filed 64 findings over 57 pairs and reads 0.913. Its six pipeline misses
  are token-drift's section 14 row, both L13 rows on fixed-desktop-shell,
  vh-bottom-bar's P3, motion-rhythm's M6 (which the baseline also missed) and
  legacy-theme.css's second L13. Its two unmatched findings of its own are an
  emerald delta below AA contrast on marketing-defaults and near-identical
  section padding on motion-rhythm.
- Three caveats. Runs 1 to 3 each consulted the session's advisor model before
  drafting. Run 3's reviewer listed the scratch folder beside the fixtures and
  read the scorer's source; it opened neither `labels.json` nor a baseline file.
  And how the baseline run was dispatched (the inlined-body route this file
  describes) differs from the agent-type route used here.

Nothing in the auditor's detection text, the catalogue, the labels, the scorer
or the merge was edited against these runs.

#### Blind baseline, 2026-09-22 (0.6.0 corpus, 40 fixtures, superseded)

> 0.6.2 added a 41st fixture, `mono-readouts.ts` (T13), after this run. It was scored
> by a separate blind dispatch of the auditor the same day (one finding, T13 at
> CRITICAL, line 13, no false positives) and appended to `baseline-2026-09-22.json`,
> which now scores 46 of 48 labels (recall 0.958, precision 0.92). The next full
> blind run replaces the file; until then the numbers below describe the 40-fixture
> pass and the appended row describes the 41st.

`../corpus/baseline-2026-09-22.json` is a blind run of the shipped
`ui-anti-slop-auditor` body (with the deterministic pre-pass it now runs itself,
`scripts/scan_tells.mjs`) over all 40 fixtures of the 0.6.0 corpus, captured
with `labels.json`, `sample-findings.json`, every prior baseline, both corpus
READMEs, the scorer, the selftest and the label contract withheld from the
reviewer. It supersedes `baseline-2026-09-01.json` as the current detection
measurement. Two earlier runs were captured on the same date and overwritten at
the same filename: one over the 26-fixture corpus before the anti-slop design
port (0.882 / 1.000 against 34 labels), and one over the 40-fixture corpus
before three auditor defects that run exposed were fixed (0.830 / 0.886, with
`near-miss-controls.html` tripping on a capped width inside a `min-width` query
that the auditor read as L13, D2 firing at two `transition-all` declarations
against the D rows' three, and an absent viewport meta cited as P4 instead of
L13). This run is the one after those fixes.

| Metric | Value | Reading |
|---|---|---|
| recall | **0.957** (45/47) | The detection signal against the 47-label corpus. Not comparable with 0.882 against 34 labels: that run predates every ported fixture. |
| precision | 0.918 (45/49) | Forty-nine findings, four unmatched, every one a correct reading the labels cannot cite (below). |
| clean controls | 13 of 13 within tolerance | Every near-miss control drew nothing above its tolerance, including `near-miss-controls.html` at 0 after the L13 fix. |

**The two misses.** The second `section 14` label on `token-drift.html` (the
same-span folding documented at 2026-09-01: one finding covering several
enumerated labels) and M6 on `motion-rhythm.html`, a genuine miss of an absence
(decorative transitions with no `prefers-reduced-motion` handling in either
direction) worth watching at the next run.

**The four unmatched findings.** T1 on `cream-serif-sage.html` is not a correct
reading under the label contract: the fixture sets Inter only on its `.btn` control
while the content face is the declared serif, and catalogue T1's UI-label fallback
permits a reflex face on a control label when the page declares another primary face
for content, which is why the fixture's label note lists it as an accepted
incidental. The other three are correct readings the labels cannot cite: alternative
text on `gallery-unlabelled.html` (a real defect the auditor files under
`accessibility` with WCAG 1.1.1, which no catalogue row names, so no label can cite
it); D1 on `legacy-theme.css` (repeated literal radii with no radius identity; the
port dropped that label because the literals are 6px and 12px rather than the row's
8px and 10px example, and the auditor read the row by its rule, not its example); and
the same-span fold's other half. None of those three is noise: a finding a label
cannot cite lowers precision without lowering the review's value, which is why the
selftest holds the blind baseline to the gate threshold rather than to 1.


### Verify the scorer itself

```bash
node tests/harness/selftest.mjs
# -> N passed, 0 failed (exit 0)
```

`selftest.mjs` tests the **scorer**, not the corpus. Every deterministic case
runs against a synthetic labels file built in a scratch directory, so adding
fixtures can never turn it red: it asserts that `examples/tellref-stubs.json`
scores below threshold, that sprayed false positives fail on precision, that
clean controls still bound incidentals, and that every flag and input-shape error
returns the documented exit code. Its only corpus-dependent checks are relations
that hold at any corpus size (the shipped inputs carry no false positives; the
answer key scores at or above the blind run). Run it after touching
`score-review.mjs`.

## How matching works

For each expected label the scorer looks, within the same fixture, for a finding
that matches by:

0. **Substance floor.** Require at least three meaningful title tokens. A two-character
   token with a digit, such as `h2`, counts. The tell-code stubs in
   `examples/tellref-stubs.json` must fail. A finding below the floor cannot match.
1. **tellRef (primary).** The finding's explicit `tellRef` field equals the
   label's `tellRef`, or the label's tell code (`V5`, `section 12`, `cream-serif-sage`)
   appears as a token run in the finding's `id` / `title` / `evidence`. tellRef
   matching is **dimension-agnostic**: a finding tagged `visual` still matches an
   `anti-ai` label if the tellRef lines up. This is why an auditor that emits
   `tellRef` scores deterministically.
2. **Fuzzy fallback.** No tellRef signal, but same `dimension` and a title-token
   overlap coefficient `>= 0.34`. This lets a reviewer that never emits tellRef
   still score, at the cost of some precision. Note the asymmetry: the fuzzy path
   IS dimension-gated even though the tellRef path is not, so a producer that
   files the same defect under a different dimension and omits `tellRef` cannot
   match at all.

Match the strongest pairs first, one finding per label. A label left unmatched is a miss.
A finding left unmatched counts against precision unless it is an instance of a matched
diagnosis. When several labels share a code, `scannerRule` assigns the precise rule to
its diagnosis. A null rule marks a judgment-only label. Separate severity classes for the
same code on one fixture require matching classes. For same-class findings without an
exact ID, the text must point to a unique diagnosis. Otherwise severity is informational.

**Precision is gated, not just reported.** Recall alone rewards spraying
findings, and since naming tell codes lifts recall, a recall-only gate points the
incentive gradient at emitting more findings rather than better ones. False
positives used to fail a fixture only on the `expected: []` clean controls, a
small minority of the corpus; a run with 200 junk findings on a tell fixture
scored precision 0.07 and still exited 0. Both thresholds now enter the pass
expression.

**Clean controls** (`expected: []` plus a per-fixture `maxIncidentalFindings`)
invert the test: any finding is an incidental, and the control fails if
incidentals exceed the tolerance. Four controls carry tolerance 1
(`small-avatar-clean.html`, `clean-intentional.html`, `fluid-adaptive-clean.html` and
`hero-scroll-poster.html`); every other carries 0, because the single plausible
incidental on each is exactly the regression the control exists to catch. Exit `0` requires recall AND precision AND every clean control within
tolerance, so a flood of false positives on `small-avatar-clean.html` or
`clean-intentional.html` fails the gate even at perfect recall.

## The finding shape

The one canonical shape used everywhere in ui-craft (harness input, review ledger,
CI artifact finding arrays). It is normative in
`ci/verdict-artifact-schema.json` under `definitions.finding`; this block is a
copy for reading convenience, and the two must move together:

```json
{
  "id": "<dimension>-<kebab-slug>",
  "dimension": "visual|anti-ai|accessibility|motion|responsive|performance|typescript|usability",
  "severity": "CRITICAL|HIGH|MEDIUM|LOW|TASTE",
  "confidence": "Hard defect|Quality defect|Pattern smell|Taste note",
  "file": "<repo-relative path or fixture filename>",
  "line": 12,
  "title": "<short>",
  "evidence": "<optional>",
  "tellRef": "<optional but recommended: catalogue code, e.g. V5, section 12>"
}
```

`confidence` classes are defined in `references/review/01-universal-rubric.md`
(Layer 3). The scorer enforces the `id` pattern and rejects duplicates on the
same fixture, so a producer that drifts from this shape fails loudly (exit `2`)
rather than scoring a number that means nothing.

### The tellRef field

Since 0.5.0 both catalogue-walking agents emit `tellRef` as a machine field:
`agents/ui-anti-slop-auditor.md` carries the catalogue code on a `Tell:` line
and in `tellRef`, and `agents/ui-visual-reviewer.md` carries `tellRef` whenever
its catalogue scan matched a code. Before 0.5.0 no shipped agent emitted it, so
the 0.1.2 and 0.3.0 baselines describe a dispatch that hand-injected a field no
production run carried; the 2026-09-01 baseline is the first one scored against
the shipped template. Two consequences still worth knowing before reading any
number:

- A finding with no catalogue home has no `tellRef` and scores on the fuzzy
  path alone, which is dimension-gated. That is by design: the fuzzy path
  exists for non-catalogue defects, not as a second chance for a tell the
  auditor failed to name.
- A producer that does not walk the catalogue (the accessibility, motion,
  responsive, perf and TypeScript reviewers) never emits `tellRef`, so its
  findings can only match labels in its own dimension. Cross-producer credit
  ("the visual reviewer would catch the same issue under its own dimension")
  holds only because the visual reviewer now carries the code.

The CI artifact schema permits the field (`definitions.finding` sets
`additionalProperties: true`).

## Adding a fixture + label pair

1. Drop a small (`< 60` line) `*.html` fixture in `../corpus/fixtures/`. Plant the
   tell(s) deliberately and keep the rest of the page clean. **Do not** write the
   tell ID anywhere in the fixture: the reviewer must not see the answer.
2. Add an entry to `../corpus/labels.json` under `fixtures`:
   - a tell fixture: `{ "file": "...", "source": "authored", "expected": [ { id, dimension, severity, title, tellRef, confidence } ] }`;
   - a clean control: `{ "file": "...", "expected": [], "maxIncidentalFindings": 1 }` (use `0` when the one plausible incidental is the regression the control guards against).
   Every expected finding cites a `tellRef` from `references/catalogue/01-ai-tells.md`
   (a code like `V5`/`C18`, a ranked `Strongest-10 #N`, the `cream-serif-sage`
   emerging tell, or a `section N` number).
3. Re-run the loop and confirm the new tell is caught (and that a clean control
   still produces zero real findings).

Keep fixtures single-purpose. A fixture with one clear planted tell scores cleanly;
a busy fixture makes misses ambiguous.

## Corpus provenance

Most fixtures are copied verbatim from [anti-slop](https://github.com/TheMizeGuy/anti-slop)'s
design corpus (same owner, MIT): every one whose `source` in `../corpus/labels.json` starts with
`copied`. Their labels are that corpus's ground truth re-derived against
`references/catalogue/01-ai-tells.md`. Five came first (`gradient-hero`,
`shadcn-card-kit`, `frosted-nav-neon`, `legacy-marketing-page`,
`small-avatar-clean`), fourteen were ported on 2026-09-22, and the rule pairs and the
`design-system/` pair of anti-slop 2.5 came with 0.7.0. Seven of the fourteen carry tells (`hero-triplet-verbatim`, `uniform-control-radius`,
`bootstrap-unthemed.css`, `marketing-defaults`, `motion-rhythm`,
`gallery-unlabelled`, `legacy-theme.css`) and seven are clean controls: six
near-miss controls at tolerance 0 (`near-miss-controls`, `chosen-border-gray.css`,
`tokens-clean.css`, `hatched-wordmark`, `responsive-type-clean`,
`media-control-glyph.tsx`) and `hero-scroll-poster` at tolerance 1, whose planted
tell has no ui-craft catalogue home. The rest is authored
for ui-craft: `presence-single`, `cream-serif-sage`, `token-drift`, `missing-states`
and `clean-intentional` cover gaps the first copied set left, five more came with the
0.3.0 responsive work, six with the 2026-09-01 catalogue review, five with the
0.6.0 substance and copy-placement rows, `mono-readouts` with 0.6.2 and the
`focus-ring-on-focus` pair with 0.7.0. `../corpus/README.md` carries the
fixture-by-fixture tables.

**A translated label is re-derived, never carried across.** anti-slop's severities and
confidences are discarded at the boundary; the ui-craft class comes from catalogue
section 18, and a label survives only where the catalogue's presence or concentration
rule actually holds on the file at the instance count that file carries. Nine of the
twenty anti-slop labels on the 2026-09-22 batch did not survive that test, five for a
threshold (two `transition-all` against D2's three, one uppercase overline against
T5's three, and so on) and four for having no ui-craft catalogue row at all. Those
counts are the point of the exercise, not an accounting footnote: a corpus that
imported a sibling tool's thresholds would score this plugin against a rule set it
does not ship.

Translation also runs in the other direction, and the blind run is what finds it. Two
ui-craft labels written during this port were withdrawn the same day for failing the
same test (`cream-serif-sage` on `hero-scroll-poster.html`, one of the combination's
three named markers rather than two; `L7` on `motion-rhythm.html`, three sections but
not three identical paddings), and two were added for defects the files really carry
that the port missed (`M6` on `motion-rhythm.html`, decorative transitions with no
`prefers-reduced-motion` query in either direction; `section 14` on
`bootstrap-unthemed.css`, the whole untouched framework theme layer). Writing a label
and measuring it against a blind run in the same change is the point: a label nobody
has ever scored is an assertion, not ground truth.

**Two porting hazards worth knowing before the next one.** First, a sibling corpus's
*clean control* is clean against that corpus's rules, not against this catalogue, so
every ported control has to be re-read against the larger rule set before it is given
a tolerance; `../corpus/labels.json` records the measurement behind each one.
Second, the ported files are not all HTML: some are raw stylesheets, one is a TSX
component and one is a TS module, so any run that globs `fixtures/*.html` scores
fewer fixtures than it reports. The dispatch instruction in "The two-step loop" above
names every type for that reason.

Five anti-slop tells are deliberately dropped for having no ui-craft home, and
`labels.json` `meta.droppedTells` states each one: `z-index-escalation` (the catalogue
scopes z-index stacking out to code review, `01-ai-tells.md` section 19), `missing-alt`
and `img-no-dimensions` (no catalogue row names image alt text or intrinsic
dimensions; they belong to the accessibility and performance reviewers),
`hero-scroll-hint` (no row; W2 is vague benefit copy and W5 is SaaS-speak, and neither
describes a scroll affordance), and `media-control-glyph` (bare U+25B6 / U+23F8 /
U+23ED carry `Emoji_Presentation=No`, so a transport sign is typography rather than
the emoji-as-UI chrome V12 names; its fixture became a clean control for exactly that
reason).

## Committed baseline (0.1.2)

`../corpus/baseline-0.1.2.json`, a blind run captured 2026-07-07 against the
0.1.2 corpus, scored **recall 0.833 (15 of 18), precision 1.000**, both clean
controls at zero findings, exit 0.

Its three misses at that corpus:

- **C5 and C3 on `gradient-hero.html`** are a label-granularity artifact. The
  auditor's same-span no-double-counting rule folds them into its single V5
  finding, so the fixture itself is caught; the labels just slice it finer than
  the auditor reports.
- **D1 (uncommitted radius)** is a genuine subtle miss.

Closing the two granularity gaps by teaching the auditor to split one span into
three findings would raise the number and improve nothing, which is exactly what
the do-not-tune rule at the top of this file forbids.

Labels added after 2026-07-07 are outside what this run was measured against, so
its recall against the current `labels.json` is lower by construction. See the
staleness obligation under "Which number is the baseline" before reading a drop
as a detection regression.

## Blind baseline, 2026-09-01 (0.5.0 corpus)

`../corpus/baseline-2026-09-01.json` is a fresh blind run of the shipped
`ui-anti-slop-auditor` body (the 0.5.0 template, which emits `tellRef` itself)
over all 21 fixtures, captured with `labels.json`, `sample-findings.json`, both
prior baselines and this file withheld from the reviewer. It supersedes
`baseline-2026-07-27.json` as the current detection measurement.

| Metric | Value | Reading |
|---|---|---|
| recall | **0.828** (24/29) | The detection signal against the 29-label corpus. Not comparable with 0.917 at 0.3.0: that run predates six fixtures and five labels, and scores 0.759 / 0.957 against the 0.5.0 corpus. |
| precision | 0.960 (24/25) | One unmatched finding, accounted for below. |
| clean controls | all five at zero | Includes the two tolerance-0 controls added the same day, `reduced-motion-opt-in.html` and `allowed-choice.html`. |

25 findings across 16 fixtures; every one of the six fixtures added on
2026-09-01 scored full (S1 and S3 on `shadcn-oklch-default.html`, M3 on
`slow-page-transition.html`, V12 on `emoji-chrome.html`, U13 on
`icon-only-button.html`), and the two new controls drew nothing, so the
`anti-slop-allow` escape hatch and the reduced-motion opt-in pattern are both
honoured by the shipped auditor.

The five misses:

- **Four are same-span folding, not detection failures.** C5 on
  `gradient-hero.html` folds into V5, as at every earlier baseline. On
  `fixed-desktop-shell.html` the reviewer reported one L13 finding naming the
  1200px shell, the 360px tracks and the missing viewport meta together, which
  matches one of the three labels; on `token-drift.html` one finding on the
  Save button covers both the colour drift and the spacing and radius drift,
  matching one of two. The 2026-07-27 reviewer reported those spans as
  separate findings; the 0.5.0 auditor's one-finding-per-span rule folds them.
  Both readings are by the book. The labels enumerate the defects so either
  reporting style scores, and neither the labels nor the auditor is tuned to
  the other.
- **T1 (Inter as the sans companion) on `legacy-marketing-page.html`** is a
  genuine miss, and was missed on 2026-07-27 too. Its headline is again filed
  under W2 correctly this time, so the W5 false positive of the earlier run is
  gone.

The one unmatched finding is C15 (six-digit hex throughout) on
`cream-serif-sage.html`. The fixture's own note accepts that incidental
deliberately, because the catalogue documents the cream-serif-sage tell by its
literal hexes and converting them would weaken the planted signature. The
finding is correct against the catalogue and unlabeled by design; it is the
whole precision gap, and labelling it would make the fixture test two things.

The answer key (`examples/sample-findings.json`) still scores 29/29, so the
ceiling the labels permit is unchanged and the gap between it and this run is
the four folded spans plus T1.

## Blind baseline, 2026-07-27 (0.3.0 corpus, superseded)

`../corpus/baseline-2026-07-27.json` was the blind run of the
`ui-anti-slop-auditor` body over the 15 fixtures of the 0.3.0 corpus, captured
with `labels.json`, `sample-findings.json` and the prior baseline all withheld
from the reviewer. It superseded `baseline-0.1.2.json` and is itself superseded
by the 2026-09-01 run above; it is kept as a historical record and scores below
threshold against the grown corpus purely because it predates six of its
fixtures.

Scored against the 0.3.0 corpus:

| Metric | Value | Reading |
|---|---|---|
| recall | **0.917** (22/24) | Up from 0.833 at 0.1.2. This is the detection signal. Read 0.900 (18/20) against the 0.3.0 labels; see the label split below. |
| precision | 0.957 (22/23) | Read 0.783 (18/23) against the 0.3.0 labels, and that was **label granularity, not hallucination**; see the label split below. |
| clean controls | all three at zero | Includes `fluid-adaptive-clean.html`. |

Against the 0.3.0 labels this run exited 1 on precision, and that was label
granularity, not a detection regression. Four of the five unmatched findings
were real defects that a fixture's own `note` field described but its
`expected` array did not enumerate: `fixed-desktop-shell.html` carried one
expectation while its note documented a missing viewport meta, a fixed
`width: 1200px` and a fixed `repeat(3, 360px)` grid, and the blind reviewer
correctly reported all three; `vh-bottom-bar.html` and `token-drift.html` each
carried one compound label for two distinct defects.

**Label split, 2026-09-01.** Those three compound labels were split so ground
truth enumerates what the fixture notes already described: 20 labels became
24, `sample-findings.json` was extended to cover the new labels (it still scores
24/24), and nothing in the baseline file itself changed. The run now exits 0.
The two remaining misses are genuine auditor misses (T1 on
`legacy-marketing-page.html`, and its headline filed under W5 rather than the
labeled W2), and that W5 finding is the one remaining false positive. This is
the ordinary way to close a label-granularity gap: enumerate the defects the
fixture really contains, never delete correct findings from the baseline and
never relabel a fixture to match a miss.

Two independent results in this run confirm the 0.3.0 responsive work:

- `fluid-adaptive-clean.html` drew zero findings. The reviewer declined to flag
  the `clamp()` ramp, the `@container` query, `100dvh`, `env(safe-area-inset-*)`
  and `repeat(auto-fit, minmax())`. Before 0.3.0 the Strongest-10 #9 entry made
  any responsive type scale a presence-flaggable HIGH tell.
- On `gradient-hero.html` the reviewer explicitly did not fire #9, on the
  grounds that the page carries `text-5xl font-bold` but not the verbatim
  Tailwind triplet. That is exactly the narrowing #9 received.

## Baseline (historical)

The 0.1.1 quality pass ran a dogfood of the `ui-anti-slop-auditor` body against the
anti-slop labeled design set and scored roughly **11.5 / 14 by-the-book recall,
pre-fix** (about 0.82) before the 0.1.1 catalogue fixes landed. That was a manual,
one-off count. This harness generalizes it into a repeatable, scored gate over a
labeled corpus, with the pass line at recall `>= 0.8` and precision `>= 0.8`.
Treat the 11.5/14 figure as the historical starting point, not a target: the point
of the gate is to stop that number from silently sliding backward on future
catalogue and auditor edits.

## What this harness still cannot see

Stated plainly so nobody reads a green run as broader assurance than it is:

- **A narrow slice of dimensions.** The corpus began entirely `anti-ai` and has
  since gained responsive labels. Accessibility, motion, visual, performance,
  typescript and usability still have little or no mechanical regression
  coverage, so a green run says nothing about them.
- **One page at a time.** Every fixture is a single static file, so nothing
  in the corpus can exert pressure on flow, task completion, or navigation. A
  usability regression is invisible here by construction.
- **No unattended runner.** Producing a findings file requires a reader working through the role, so this gate is a convention a maintainer runs, not a check that
  fires on its own. `selftest.mjs` is the part that *can* run headlessly, and it
  covers the scorer rather than the plugin's detection quality.
