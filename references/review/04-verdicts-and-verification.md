# Verdicts and Verification

The contract between the session that runs a review, its reviewers, the verifier and the CI gate:
who is sent, which findings count, which token each dimension earns, what is checked before a
finding reaches the user, and how applied fixes are scored.

## Staff by effect

Before anyone is dispatched, the session states in one line what a user could perceive or do
differently because of this diff. Size by reach, not by lines: a shared token, theme, shell or
primitive, or an unscoped selector, changes every surface it reaches, so look for those first. That
sets the team:

| What changes for the user | Who reviews |
|---|---|
| Nothing they see or can do (logic, types, data, config) | The one or two dimensions the logic can move, often performance or TypeScript |
| Words, or a tiny visual change | One reviewer over the whole diff, or the session's own read plus one independent reader |
| An existing component's look, or an interaction | The specialists whose dimension moves, then the verifier |
| A new or restructured surface, or an audit with no diff | Every specialist the platform and evidence allow, then the verifier |

| Dimension | A diff can move it when it changes |
|---|---|
| Visual quality, usability | Anything drawn or read: markup, class, style, copy, image, a state, a step; usability also when only routing, validation, submit, error or permission logic changes |
| Anti-AI aesthetic | A new device or section, new copy that explains or sells, a changed typeface, palette or surface treatment |
| Accessibility | Markup, roles, names, headings, links, colour, focus, target size, visual order, overflow that can clip a focus ring, keyboard or dialog handlers, an animation, or content that updates in place |
| Responsive quality | Layout, size, a longer or newly translated string, or code that measures or reserves size |
| Motion quality | An animation, transition, scroll or gesture behaviour |
| Runtime smoothness | What loads or re-renders: an import in the first bundle, a shell or global stylesheet, a route loader or query, state held above its reader, layout above late content, media, scroll, resize or input handlers, an animated layout property |
| TypeScript safety | Types, props, state shape or data flow |

One reviewer can carry several dimensions. When it is unclear whether the diff moves a dimension,
have it examined. A dimension the diff cannot move gets its best token with the reason, no reviewer
and no finding. One it can move and nobody examined is reported as not assessed and is never passed.

Every finding is read by someone who did not write it: `ui-verifier` on the last two rows, and on
the first two the session applying the rules below, or `ui-verifier` when the session did the
reading itself. If a second context is unavailable, perform the same checks and hand off the
provisional findings for independent verification as `RUNTIME.md` describes. On `review-ui` it is the coordinator. A session that wrote the change never
removes, downgrades or re-labels as already there an open finding against it: `ui-verifier` does.

## Cause

On a diff, each finding's `Origin:` line says whether the change `introduced` the defect, `worsened`
it, or it was `already there`, judged against the base revision. Without a look at the base it counts
as introduced. With no diff, every finding counts.

Only introduced and worsened findings set a token or a flag, block a merge or start a fix round.
The others keep their natural severity in one short `Already there` list, worst first, and the user
hears them in plain words. Before listing one, search the ledger and the configured artifact directory (default `.claude/ui-craft-artifacts/`)
for the same file and element: one already recorded is raised to the user as a repeat, not filed
again. On an element the change edits anyway, the fix is offered, not required.

## Per-dimension verdict vocabularies

Each dimension has its own four-point scale, never averaged into one score.

| Dimension | Verdict set (best -> worst) |
|---|---|
| Visual quality | STRONG / ADEQUATE / WEAK / BROKEN |
| Responsive quality | ROBUST / ADEQUATE / FRAGILE / BROKEN |
| Motion quality | FLUID / ADEQUATE / STIFF / HARMFUL |
| Accessibility | INCLUSIVE / ADEQUATE / GAPS / EXCLUDING |
| Runtime smoothness | RESPONSIVE / ACCEPTABLE / SLUGGISH / UNSTABLE |
| Anti-AI aesthetic | DISTINCTIVE / ADEQUATE / GENERIC / AI-DEFAULT |
| TypeScript safety | SOUND / ADEQUATE / LEAKY / UNSOUND |

Usability has no family: its findings count under `dimension: usability` and `core_task_blocker`.

### Blocker flags

Set from verified findings only, by the verifier or, on a pass without one, by the session. All
four are reported, set or not, with the finding that set each. A
set flag holds its dimension at the 3rd token or worse, which fails the CI gate.

| Flag | Set when a finding that counts shows | Caps |
|---|---|---|
| `accessibility_blocker` | Users are excluded: no keyboard path to a control, focus not visible or obscured, unlabeled core control, body-text contrast failure, motion with no reduce-motion path | Accessibility at GAPS |
| `responsive_blocker` | Primary content scrolls horizontally at 320px, or a control is clipped, overlapped or unreachable at any width in the default matrix | Responsive quality at FRAGILE |
| `core_task_blocker` | A task named in FLOWS IN SCOPE cannot be completed: dead end, lost input across a step, no recovery from an error state, a non-functional control on the path | Visual quality at WEAK |
| `runtime_instability` | Verified jank, dropped frames, layout thrash, or an attributable p75 field Core Web Vitals breach | Runtime smoothness at SLUGGISH |

### Verdict derivation

Derived mechanically from the findings that count, then capped by the flag. A deviation is stated
with its reason in Verification Notes.

| Findings that count, in that dimension | Token |
|---|---|
| Any CRITICAL | 4th |
| Any HIGH, no CRITICAL | 3rd |
| Any MEDIUM or LOW | 2nd |
| Only TASTE or none, and the evidence settles what this change could do to the dimension | 1st |
| Only TASTE or none, with a question left that only a running page answers | 2nd, `(evidence: static, <what was not exercised>)` |
| The diff cannot move the dimension | 1st, as `<token> (unaffected)`, with the reason in the Key finding cell. A project without TypeScript has no TypeScript row |
| The diff can move it and nobody examined it | None: `not assessed (<why>)` |

A driven or measured reading settles a question. A rendered frame opened at full size settles only
what it shows, at that width and state: never keyboard, focus, screen-reader behaviour, motion or an
unopened width. For TypeScript, the type gate and lint passing on the reviewed sha
settle it together with a read of the diff for `any`, casts, non-null assertions and suppressions.
A clean scanner or accessibility scan alone settles nothing. Where renders exist, a visual change
holds Visual quality at its 2nd token until `Widths viewed:` names a render someone opened.

### Tokens at the CI gate

1st is GREEN, 2nd YELLOW, 3rd and 4th RED. Under the default policy (`ci/README.md`, Verdict
policy) the gate fails a RED and any CRITICAL or HIGH in the finding arrays, and passes a YELLOW when `evidence.open_findings` holds at least one
finding for the whole artifact. It does not check per dimension, so a 2nd token on static evidence
needs no finding of its own and is no reason to review again or to look for something to file. If a
verdict is YELLOW and the whole pass left nothing open, the session records one LOW `Taste note`
for the pass, `<dimension>-not-exercised`, naming the gap. While a required dimension is not
assessed, there is no artifact to write. Under `strict` every verdict and `overall` must be GREEN, and open MEDIUM or LOW findings fail even beside all GREEN. A TASTE finding alone can pass. Preserve real findings under either policy.

`open_findings` holds the introduced and worsened findings left open. Each is a note on that sha,
not a work queue: re-read the cited line before anyone builds it.

**When fixing stops.** A proven CRITICAL or HIGH the change introduced or worsened is fixed before
it ships, in as many rounds as it takes. The smaller ones that are real are fixed in such a round
or in one closing batch, which gets no re-review except one read of logic the first review never
saw. Each pass over a changed tree finds a fresh set of MEDIUM and LOW findings, so what is still
open after the closing batch is recorded and the change ships on its real tokens.

## Verifier rule set

No finding reaches a user without these checks. Who runs them is § Staff by effect.

### Evidence sufficiency

A claim missing its evidence is **capped**: it keeps its confidence class, takes
`[unverified: geometry measurement needed]` (or `runtime`) on its Evidence line, and is held at
MEDIUM until the measurement exists. A frame rendered by CI or
any real browser and opened at full size is rendered evidence, and a distance between pixel
coordinates in a 1:1 capture is a measurement (`references/review/02-evidence-pipeline.md`, "Geometry evidence rule").

| Finding type | Evidence it needs | When missing |
|---|---|---|
| Distance, alignment, target size, clipping amount | Layout metrics, bounding boxes, DOM geometry, or pixel coordinates in a 1:1 capture | Cap, or remove when nothing supports it |
| Motion (sluggish, excessive) | Timing in code, video or trace | Cap (`runtime`) |
| Accessibility violation | WCAG criterion plus code, DOM or scan result | Keep when the code is clear; soften on screenshots alone |
| Contrast failure | Computed colour values and the calculated ratio | Remove when colour was read off a screenshot |
| Responsive failure | Code analysis or a capture at that width | Cap |
| Performance | Metric, code analysis or trace | Cap (`runtime`) |
| Density or waste, including a claim that space is well used | `scripts/measure_density.js`, a layout reading CI took, or pixel coordinates in a 1:1 capture, at the width the finding names; for a utilisation claim, 1920 and the widest width opened | Cap; an unmeasured "uses its width well" is not assessed, never clean |
| Elevation, depth or boundary, including a claim that shadows carry hierarchy | Computed colours of the two adjacent levels and their contrast ratio (an OKLCH delta-L is not a ratio). A shadow or rim needs a pixel read-back across the edge (`references/review/06-measurement-traps.md`) | Cap |
| Substance (flat, grey, no accent, no imagery) | `scripts/measure_substance.js` output, or the token reading with its numbers quoted | TASTE. With numbers, the severity `references/aesthetic/06-substance-floor.md` section 2 assigns |
| Copy placement | The `measure_density.js` placement numbers (`references/design/12-copy-placement-and-volume.md` section 7) | Cap |
| A word, label, figure or control is unclear or not needed | The quoted element, with what a visitor would take it to mean or where they already have the fact | TASTE |

A capped finding that would be CRITICAL or HIGH if confirmed, on a defect the change introduced or
worsened, gets an `Owed:` line: the finding, the one check that settles it, where that check can run,
and the severity if confirmed. Take the check before anyone builds the fix when a focused test, a
capture or an already planned CI run can give it. While it is open the claim does not hold the
change: it stays at MEDIUM in `evidence.open_findings` with its check named, and the user hears of
it. A proven CRITICAL or HIGH whose fix is scored `not shown` is different: the defect was real, so
it keeps its severity until the check runs.

### False-positive filters

Check the diagnosis and the catalogue code separately. The visual reviewer and the auditor
walk the catalogue. The scanner also supplies codes. Other specialists can identify a defect
without a code. Preserve that separation even when one session plays every role.

For a disputed code, one missing its source or one the verifier would add, open
`references/catalogue/01-ai-tells.md` § How to apply and the exact row before merging.
Record the source, the trigger and the evidence in the merge notes. For presence, cite the
qualifying instance and the rule allowing one. For concentration, identify separate uses
on this surface or show the share that establishes dominance. A repeated observation of one
element counts once. Rows in neither list default to concentration unless the row says otherwise.
Where that proof is missing, omit the code and keep any independently supported diagnosis,
severity and fix in its own dimension. A hard defect needs no style code to block release.

Remove or downgrade findings that:

- Judge a pixel distance by eye
- Assert a platform convention on a product not targeting that platform
- Flag customization of library defaults, or a design system for not following a different one
- Report an adaptive layout as broken because it differs from desktop, when it was verified to work at that width
- Flag intentional asymmetry as misalignment
- Flag a device that encodes selection, severity, rarity or category as ornament (`references/aesthetic/06-substance-floor.md` section 4)
- Flag one framed card, one uppercase label or one framed icon under a uniformity fingerprint: Strongest-10 rows 1, 4 and 6 need their repeated signature (`references/catalogue/01-ai-tells.md`, How to apply)
- Flag a device the owner has stated a decision about: an `anti-slop-allow: <reason>` on the line; a `## Must be present` or `## Banned (concrete)` entry in the reviewed repo's `design/POV.md`, the project's applicable UI instructions, or `.claude/ui-craft/vetoes.md`; or a device the dispatch's `OWNER VETOES` block requires. Record it on a `Stated decisions honoured:` line with the source quoted. The decision clears only the device it names, never a hard defect, an accessibility row or a set flag, and the model never supplies one: with no source to quote, the finding stands

### Cross-dimension deduplication

- Same element, same reason, two specialists: keep the more specific finding and credit both
- Low contrast from visual and accessibility, or missing reduced motion from motion and accessibility: one finding citing both dimensions
- Clipping from responsive and visual: the responsive finding, which is the root cause
- One cause at several viewports, components or states: one finding listing them. A reviewer's `Small leftovers:` line is one LOW finding
- A CRITICAL or HIGH: search the rest of the files in scope for the construct that causes it. Every other site joins that finding at its severity, measured or marked unverified; on a diff only sites the change touches or newly reaches join, and the rest are one grouped `Already there` entry

### Scanner merge (judgment first, detector second)

1. **The coordinator scans the pinned source.** Run
   `node "<kit>/scripts/scan_tells.mjs" <files> --format json --fail-on none --surface <class>`
   once per class. Use supported files for that class only, including shared files once per class.
   Save `evidence/scan_tells.json` for a single class or `evidence/scan_tells-<class>.json` for each
   class on a mixed pass. For a large scope merge disjoint batches per class and retain their
   coverage and errors. Keep this output and the measurement scripts' `findings` and `verdict` from
   reviewers until they return. Pass the metric fields only. With no permitted storage hold the
   results in memory. After edits repeat on touched files under `evidence/after/` with the same classes.
2. **The merge point** is the verifier on `improve-ui`, before deduplication; the coordinator's
   Step 7 on `review-ui`; the Step 6 criterion-6 gate on `design-ui`, which applies the same cases
   and writes no notes lines.
3. **Match causes at their source.** Map the scanner's `path` through the snapshot to a
   project-relative `file` for the ledger and CI. Raw `file` is only a basename. Compare the rule,
   cited spans in `occurrences` and the diagnosed cause. Two files named `index.tsx` or two
   independent defects under L13 stay distinct. Deduplicate the same occurrence across classes.
   Check mixed-page copy against the actual region. Whole-file counts alone cannot prove it.
   Assess origin against the base for each site, separating new, worsened and existing instances.
   A verified introduced or worsened defect overrides an `unaffected` label.
   - (a) Both found it: one finding in the specialist's words, with `Scanner: <rule> at line N`
     on its Evidence line.
   - (b) Scanner only, `heuristic: false`: kept in the scanner's shape after the merge point
     reads the cited line, at the class catalogue section 18 gives its tellRef (the rule's own
     severity where section 18 is silent). A hit inside a comment, inside a string that never
     renders, or on a construct the rule's own exemption should clear is a scanner false
     positive: removed and recorded.
   - (c) Scanner only, `heuristic: true`: a candidate, kept when the merge point confirms it in
     source or a specialist filed the same tell, otherwise listed as not confirmed.
   - (d) Specialist only: it stays.
   - (e) The two disagree on one span: settled by reading the source, never by counting votes.
   - (f) Check suppressed sites (`summary.suppressed`) and cite the actual reason under
     `Stated decisions honoured:`. A marker covers its stated choice only. Verify accessibility
     and hard defects independently.
4. **What the merge records.** Check exit status, JSON completeness and the scanned path count. Report scanner errors, skipped paths and missing coverage explicitly. If the scan was unavailable or inapplicable, say why in place of counts. For completed scans, give four Verification Notes lines, each `none` when empty:
   `Scanner-confirmed: N`, `Scanner-only kept: <rule> at <file:line>`,
   `Scanner false positive: <rule> at <file:line> -- <reason>` and
   `Scanner candidate not confirmed: <rule> at <file:line>`.

(after impeccable's critique method, Apache-2.0; README § Third-party material)

### Severity re-validation

| Check | Action |
|---|---|
| A preference, however well it quotes the element, above TASTE | TASTE |
| Needless or unclear words at HIGH, naming no wrong decision or action they cause | MEDIUM |
| Accessibility blocker (excludes users, breaks a core interaction) below HIGH | HIGH or CRITICAL, whoever filed it. Suspected but unmeasured: MEDIUM with its `Owed:` line |
| Core task blocked at any width in the default matrix, or primary content scrolling horizontally at 320px, below HIGH | HIGH |
| The change leaves standing or brings back what the user's quoted words complain about, or breaks a rule the dispatch quotes in the owner's own dated words, with no recorded exception; the changed line, a frame or a measurement shows it | HIGH, quoting the words or the rule, and it counts whatever its origin or the flags say. When it is only predicted, an `Owed:` line. Words and rules bind only the part of the request this change addresses, and never force a fix that creates an accessibility blocker |
| The dispatch or the reviewed repo's `.claude/ui-craft/vetoes.md` or `design/POV.md` sets the severity of a named defect | That severity, when the finding carries the measurement the project asks for; it wins over the rows above. Any other line of those files binds the fix and takes the severity its evidence earns |
| Pattern smell at CRITICAL that catalogue section 18 does not class CRITICAL | MEDIUM, unless the evidence shows objective failure. A tell at the class section 18 gives it keeps that class |
| Quality defect without user impact | LOW |
| Substance, placement or surplus finding that carries its evidence | Keeps the severity that evidence earns; never lowered to TASTE for lack of objectivity. Only a stated decision clears it |
| A `Recommended change:` that removes a visual device carrying hierarchy, grouping, state or identity and names no successor | Returned as an open question for the owner, on the `Returned:` line. Deleting an element that does no job is a complete fix (`references/review/01-universal-rubric.md`, Finding format) |

### Widths exercised and widths viewed

Exercised means the browser was resized to that width; viewed means a screenshot at that width was
opened and looked at. Reports name both, by file, and name the captured widths nobody opened: an
unopened screenshot is not evidence.

## Finish pass (after applied fixes)

**When.** After a batch that fixed a CRITICAL or HIGH or restructured a surface (`improve-ui`
Step 6, `review-ui` Step 11). The closing batch of smaller fixes gets no re-review: the project's
own checks, the re-run scanner and a read of its diff close it. The four words below are also the
outcome vocabulary of `design-ui`'s Step 6 gate.

**Who.** `ui-verifier` in FINISH MODE with a fresh context, either a worker or a separate session given the packet below. The session that applied the fixes
never scores its own work, so everything the pass needs travels in its packet: the applied findings
(id, recommended change, files touched), the before evidence (prior findings, `measurements`,
captures), the after evidence (the same widths and states under the same file names in
`<run dir>/evidence/after/`, with both measurement scripts re-run at 1920) and the diff. Without a
browser, the after evidence is the diff, the tests and their CI result, the re-run scanner, the
type gate, lint and any CI frames, and the pass says so.

**The scores.** `resolved`: the evidence shows what the finding asked for; code or a passing test
is enough for markup, names, copy, types and declared styles. `partial`: something moved while the
quality the finding named is still absent, or a width, locale or state it named still fails.
`unresolved`: the code does not do what was asked, or the evidence contradicts it. `not shown`: the
code does it, and what would prove it (scroll position, focus landing, a painted state, anything
after a resize) was in no frame or run; name the check that would show it.

**Regressions** are what the fixes broke, worst first. For each fix, read the code it added through
its failing, empty and shrunken cases as well as the happy path; code no fix touched is out of
scope. A visual device removed without its named successor is a regression, and so is a substance or
placement change that demonstrably breaks a floor or task under matched conditions (`references/review/08-shared-review-steps.md` § Delta semantics). A mismatched pair calls for recapture.

**The first line is `disposition:` and one of four words**, derived and never softened:

| Disposition | When | What the orchestrator does |
|---|---|---|
| `recapture` | A CRITICAL or HIGH fix is `not shown`, or the after evidence as a whole is invalid (`references/review/02-evidence-pipeline.md` § Capture validity) | Get the missing proof and rescore the affected fixes. If unavailable, hold the change and name the check owed. |
| `rebuild` | The concept is wrong, not the patch | On `design-ui`, one architect re-dispatch naming the failure; otherwise an open question to the owner |
| `fix` | A CRITICAL or HIGH is still partial or unresolved, or the fixes caused a regression at MEDIUM or worse | One more batch and one more pass |
| `ship` | All required CRITICAL and HIGH fixes are confirmed, with no other condition above | Present the scored list; what is left goes into the closing batch or `evidence.open_findings` |

`ship` covers only the scored fixes. List every partial, unresolved or `not shown` item under `remaining`. A stalled round ends with the unresolved work and its blocker stated. A finish pass cannot authorize an unselected fix.

```
disposition: ship
| Finding | Score | After evidence |
|---|---|---|
| #2 [HIGH] submit button has no accessible name | resolved | accessible name "Place order" in the after snapshot |
| #5 [MEDIUM] one surface level across the page | partial | measure_substance: surfaceLevels 2 (was 1), the floor asks for 3 |
| #7 [LOW] focus returns to the trigger on close | not shown | the call is in the diff; a keyboard run would show it |
regressions: none
remaining: #5, #7
```

(after impeccable's finish reviewer and its verdict pass, Apache-2.0; README § Third-party material)
