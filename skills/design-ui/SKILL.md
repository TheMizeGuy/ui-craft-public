---
name: design-ui
description: Design a new web screen, flow, page or component from a brief. Produce a visual direction, tokens, working code and a preview for rendered review before applying the design.
argument-hint: '<brief description of what to design>'
allowed-tools: Bash Read Grep Glob Edit Write Agent
---

# Design UI

First read the [runtime guide](../../RUNTIME.md) relative to this `SKILL.md`, following any symlink. Its directory is `<kit>`. Use the role files and evidence rules there in every execution mode. If the link is missing, use the full kit supplied with the request or ask for the complete installation.

Ground the design in its subject, run the architect, inspect the rendered draft, review it and present what passed and what still needs work.

**The project's own files are not written until the user approves. A request that already asks for the design to be built, applied or shipped is that approval.** Before approval this skill writes only its run directory, `.claude/ui-craft/runs/<ISO timestamp>/` in the target repo (permitted scratch space when there is no writable repo). Each round keeps the architect's files under `draft/` and the captures, measurements and scanner reports under `evidence/`. On an explicit read-only request keep everything inline.

**Who does the work.** Use `agents/ui-craft-architect.md` and each selected reviewer’s file. If you designed it yourself, get an independent reader. Report the execution mode and any outstanding review.

**Stack.** TypeScript, React and Tailwind v4 are the default output. On another web stack the design work is the same and only the code target changes. For native iOS design, use `apple-ui-craft` if available. Native Android design is out of scope.

## Step 1: Parse the brief

Extract:

- **What to design**, with the constraints, framework and look the user stated.
- **The visual reference**: a screenshot, a named product, or the identity the owner already approved in this repo.
- **The surface type** sets the copy budgets (`references/design/12-copy-placement-and-volume.md` § 3). Assign control, content (entity, database and reference pages), marketing or article to each screen. On a mixed page name the region each class governs.
- **The subject, audience and job**, when stated. Otherwise the architect proposes them and you confirm at Step 6.
- **The display range.** Default 320, 390, 900, 1440, 1920 and 2560 (`references/review/03-viewport-matrix.md`), plus any width where the product already changes layout.

If the brief does not say what to build, ask one focused question. With no usable visual reference or recorded identity, ask once which screenshot or product to follow, or whether the look should come from the subject. Skip that question if the user already delegated the choice. With no answer or an instruction to choose, dispatch `VISUAL REFERENCE: propose`. That settles the question for both rounds, including in an existing repo.

## Step 2: Gather context

Gather independent items in parallel when available. Without a repo, only items 3 to 5 apply.

1. **Project**: what the `PROJECT CONTEXT` and `PRODUCT CONTEXT` blocks ask for. `PRODUCT.md` and `DESIGN.md` are read as `references/review/02-evidence-pipeline.md` § Product context files says.
2. **Sizing**: whether the repo is fluid (`clamp(`, `@container`, `svh`, `dvh`) or built on fixed widths, so the architect knows if it joins a system or introduces one.
3. **Owner decisions** come from the banned and must-be-present lists in `design/POV.md`, applicable project UI instructions (such as `AGENTS.md` or `CLAUDE.md`), `.claude/ui-craft/vetoes.md`, commitments and named rules from item 1, and what the user said in this session. Quote each with its source under `OWNER VETOES` or `MUST BE PRESENT`. Only without a repo, add this operator's `HOUSE DEFAULTS` of no emoji as an indicator, no ornamental pills, no rainbow bars, mono for code and logs only, no pulse dot beside "Live", no coloured keyline on every row.
4. **Assets**: icon sets, product imagery, logos and illustrations on hand, so real imagery is planned from what exists.
5. **A way to render**: a browser tool in this session, a headless browser on this machine, or, where a project rule keeps browsers off it, the place the project does allow one (its CI, a remote box). This becomes the `RENDER` line.

## Step 3: Write the brief

Make the brief self-contained. Give the architect facts because its own file holds the process, the deliverables and the checks, so do not restate them.

```
UI CRAFT ROOT: <absolute kit path>

BRIEF: <what to design, in the user's words>

CONSTRAINTS: <look, brand, framework, anything the user pinned>

VISUAL REFERENCE: <screenshot path, named product, "the product's identity as of <commit>", or "propose">

SURFACE TYPE: <screen or region -> control / content / marketing / article, one class per entry>

SUBJECT, AUDIENCE, JOB: <from the brief or PRODUCT.md, or "propose them">

OWNER VETOES (recorded decisions, no exceptions): <the list, or "none recorded">

HOUSE DEFAULTS (a brief clause, the reference or the subject can override one; say which and why): <the list, or omit>

MUST BE PRESENT: <the list, or "none recorded">

ASSETS ON HAND: <icon set, imagery, logos, or "none; name what must be produced">

DISPLAY RANGE: <the widths>

DRAFT DIRECTORY: <absolute path of <run dir>/draft/>. Every file goes here at its path relative to the project root, with preview.html and design.txt at the top.

RENDER: <how to see a page here, with the commands or the route; or "nothing can render on this machine">

PROJECT CONTEXT: root <absolute path>; <framework and versions>; tokens <OKLCH / hex / shadcn defaults / none>; sizing <fluid / fixed / mixed>; <primitives to reuse>; <key dependencies>

PRODUCT CONTEXT: <PRODUCT.md and DESIGN.md excerpts, or "none found">
```

## Step 4: Run the architect

Prepare the round's `draft/` and `evidence/` folders when writes are permitted. Keep the exact starting contents of each existing target, including local edits, for the comparison at Step 7. Run `ui-craft-architect` with the Step 3 brief. Wait for complete files, including `preview.html` and `design.txt` opening at `## UI Design`. Save any files returned as text within the draft, preserving their project-relative paths. If storage is unavailable, keep the draft inline and name the checks that need saved files.

## Step 5: Look at it, then have it reviewed

### Step 5a: Render and look

Inspect the render for wasted width, missing depth and a focal element that loses prominence as the viewport grows.

1. Check that `preview.html` represents the current components, tokens and copy. Use the `RENDER` route to capture each shipped scheme at every width in the display range, including layout breakpoints. Cover the additional widths, modes and states in `references/aesthetic/03-taste-checklist.md`. Complete any gaps the architect left. If the local browser blocks file URLs, run `python3 -m http.server <port> --bind 127.0.0.1` from the draft and stop it by PID before leaving Step 5.
2. Open the captures at full size. Local, architect and CI captures count equally when current and valid (`references/review/02-evidence-pipeline.md` § Capture validity). Recapture blank, unsettled or wrong-state frames before judging them. A preview establishes only what it shows. Identify gaps in widths, states and interactions, including anything that needs the running project.
3. Before opening detector results, record your first word on the 1440 capture (or the nearest requested width). Grey, flat, empty, plain, unfinished, template, wireframe or terminal fails the stranger's word test (`references/aesthetic/06-substance-floor.md` § 3), unless the brief asked for that word. Busy, loud or gaudy means there is something to take away.
4. Where page scripting is available, evaluate `scripts/measure_substance.js` and `scripts/measure_density.js` at 1920 and the widest width. Call `measureSubstance({ root })` and `measureDensity({ root, surface })` for each region, with a selector matching exactly one container and a single class such as `'content'`. Check the selector first because a miss falls back to the page. On a mixed page also measure the whole composition for viewport use and first paint. Judge copy against each region's own budget, and page-wide metrics once for the page. Save reports by screen, region, class, width and scheme. Keep `findings` and `verdict` for Step 6 and give reviewers only measurements.
5. Complete the checks the architect could not run. If APCA is missing and dependency installation is permitted, import `apca-w3` from an isolated install in the run directory outside the draft. Update the taste audit and contracts from actual results. Where accessibility is in scope, hand the browser owner's axe result or the reason it is unavailable to the accessibility reviewer as `RUNTIME.md` describes.

If the first word fails in round one, send the concept back immediately for the one rebuild in Step 6. The discarded draft gets no verdict. Run Step 5b on the replacement even if its first word also fails.

The evidence level (`references/review/02-evidence-pipeline.md` § Evidence level) follows from what was looked at. If nothing can render the preview, it is `code-only (<why>)`, browser rows stay NOT ASSESSED, the reviewers work from source, and you tell the user that nobody has seen this design. Do not call it reviewed.

### Step 5b: Review

Staff by what a person could perceive differently (`references/review/04-verdicts-and-verification.md` § Staff by effect). A new or restructured screen gets all four reviewers. A component that joins an existing system gets the one or two whose dimension it moves, usually visual, with accessibility when it is interactive. A pure token pass gets visual and accessibility. Say in one line which dimensions the design leaves alone.

Give each reviewer the kit location, role file, brief, reference, `OWNER VETOES`, `MUST BE PRESENT`, `SURFACE TYPE`, `DISPLAY RANGE`, evidence level and measurement numbers. Include absolute paths to the draft files, `preview.html`, `design.txt` and captures, or supply their contents when files are unavailable. Reviewers use the supplied evidence and leave the browser to its owner. Ask each to check the required and prohibited devices, check each bare element, attribute or slot selector in a new sheet against shared components, and state whether each finding was introduced, worsened or inherited. Give each role its focus.

| Role | Focus |
|---|---|
| `ui-visual-reviewer` | Substance, copy placement against the copy map, density and economy, point of view, task flow, the first word on the render |
| `ui-anti-slop-auditor` | The catalogue, honouring stated decisions rather than filing them again, and what the surface needs added |
| `ui-responsive-reviewer` | The stated responsive behaviour across the range, and what the focal element gains from laptop to widest |
| `ui-accessibility-reviewer` | Semantics, keyboard, names, contrast of the token pairs, target sizes, on the target platform |

They use the finding format in `references/review/01-universal-rubric.md`.

## Step 6: Gate and present

Judge the draft against these criteria, the first word, the measurements and the reviews. A design choice can be cleared by an `anti-slop-allow` reason quoting the brief, the VISUAL REFERENCE or a recorded decision. Report each clearance. The architect's own preference cannot clear one. Criteria 2 and 10, hard defects, accessibility and required evidence take no waiver.

ACCEPTANCE CRITERIA
1. The point of view names its source, says what the design adds, and is not the product category's usual look. For each screen a genuinely different structure was weighed and the reason it lost is stated.
2. Every requested component and one full composition are complete in the draft, and `preview.html` opens by itself.
3. New colours use OKLCH or the product's existing token format. States are derived. Check contrast against both APCA and WCAG. A missing calculation leaves the check open, even when the other one passes.
4. The flow map gives every step its states, a way on after failure, and typed input that survives an error.
5. Copy map and markup agree both ways: the product leads, prose above it stays inside the surface's lede budget, and every other paragraph has a headed section.
6. Run `node "<kit>/scripts/scan_tells.mjs" <files for this class> --format json --surface <class>` once per class on the supported draft sources and preview. Include each file once per class it serves. Reuse matching results for unchanged files. Save the round's output in `evidence/scan_tells.json` for one class or `evidence/scan_tells-<class>.json` per class for several. Exit 1 means findings and exit 2 a usage error or no files scanned. Check `skipped` even on exit 0. Report coverage gaps and keep a missing required scan open. Judge `heuristic` candidates before counting them. Fix or waive findings as `references/review/07-surgical-visual-upgrade.md` § 8 allows.
7. Primary content fits the narrowest width without sideways scrolling, full-height surfaces use `svh` or `dvh`, and portable components answer to their container.
8. The focal element is wider at the widest width than at the laptop width, or the contract says why not. A surface whose content could fill the display uses at least 75% of it at 1920 and 2560, or caps for a stated reason; under 60% with no reason fails on any surface.
9. The substance contract answers all seven checks, each with a number or a reason.
10. Check both lists against the code and render. Every applicable MUST BE PRESENT item appears and each OWNER VETO is respected. Name any conflict.
11. The taste audit is honest: PASS, FAIL or NOT ASSESSED per section, no browser row passed without a render, and verdicts on smell tests 9.3, 9.9 and 9.10.

For shared files, including a mixed `preview.html`, count a repeated hit on the same span once. A whole-file count cannot establish a regional copy violation. Check the actual prose and primary content in each region against the copy map and its measured numbers. Keep any unmeasured claim open with the evidence it needs.

Then sort the findings by origin (`references/review/04-verdicts-and-verification.md` § Cause). What the design inherited does not go back to the architect: it becomes one short `Already there` list for the user, worst first. A possible HIGH that rests on an unmeasured number is held at MEDIUM with its check named, and measured before anyone builds its fix. A recommendation to remove a device without naming its replacement is a question for the user.

When a required check or independent reader is missing, finish the work the available evidence supports, present the outstanding checks and hold the disposition. Otherwise use the four finish words (same file, § Finish pass).

- `recapture`: a capture is blank, mid-animation or in the wrong state. Retake it before judging anything.
- `rebuild`: the concept fails, because the first word fails or a CRITICAL or HIGH names the point of view or the structure. Re-dispatch with that failure and the numbers, not a patch list.
- `fix`: a criterion fails without a valid clearance, or an introduced or worsened CRITICAL or HIGH is open. Make an exact local change yourself in the draft, refresh the evidence and have the reviewer who raised it confirm it. Anything that needs design judgment goes to a re-dispatch naming each failure.
- `ship`: none of these.

**One new design round.** For either kind of re-dispatch, repeat Step 4 with a fresh brief pointing at the first draft and a new destination, `<run dir>/round-2/draft/`. Run Step 5a again. After a `rebuild`, run Step 5b in full. After a `fix`, send the reviewers whose finding it answers or whose dimension it moved, and always `ui-visual-reviewer`. Repeat this gate on the new draft. That second gate is final. Report remaining failures as failures.

**Local edits.** Fix real introduced or worsened findings below HIGH in one closing batch with no further review. After any local edit, including that batch, read the diff, keep `preview.html` and `design.txt` in sync, rerun criterion 6 on changed files and recheck affected criteria. Keep the new scan separate from unchanged files' results. Repeat Step 5a for affected renders and measurements. Refreshing evidence costs no design round. Base the outcome on the final files and name any failures or missing evidence.

Put the evidence level and outcome word (or `disposition held`) in the header. Present the point of view, the structure and the one it beat, the captures (or that nobody has seen it), the first word and measurements, each reviewer's verdict line, what you fixed, what still fails, what is `proposed` or waived and needs a yes, the inherited findings, and the location of the final files and `design.txt`.

With no writable target or an explicit read-only request, hand over the draft and identify what remains unapplied. When the request already asked for the design to be built, applied or shipped, go on to Step 7 within that approval. An incomplete check stays open even after the files are applied. Otherwise ask the user what to apply.

```
Apply this design to the project? Options:
- "apply all": write every component + token file
- "apply tokens only": just the @theme / globals.css changes
- "apply [component name]": specific components
- "revise [aspect]": adjust POV/colors/typography/layout/sizing
- "skip": take the output and apply yourself
Applying also writes design/POV.md and design/notes.md, the record the next pass starts from; say "no design notes" to leave them out.
```

## Step 7: Apply and verify

1. Apply only the approved changes from the final draft. Copy new files to vacant paths. For existing files, compare the draft with the exact starting contents and merge the approved edits into the current file. For tokens only, merge just the token declarations, preserving imports, existing rules and unrelated edits. If the base is uncertain, identify the approved edits from the file list and current source. Leave only unresolved conflicts and changes that need unapproved dependencies unapplied, and explain what they need. Keep `preview.html`, `design.txt` and evidence in the run.
2. Verify the paths you touched: the TypeScript gate as `references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck gate describes, the project's lint command, and that new tokens resolve. An error reported under `.claude/ui-craft/` is about a copy, not the project.
3. Where the project can render the screen, look at it there once, at the laptop and widest widths. The preview has none of the project's own styles in it, so only this shows a clash with them.
4. Unless the user declined, merge the applied decisions from the worksheet into `design/POV.md` and the alternatives they beat and why into `design/notes.md`. Preserve prior decisions and distinguish proposals from approvals. Leave design literals out of the tests: a pinned hex or size turns the next improvement into a red build.
5. Report any breakage with its fix. Offer `review-ui` or `improve-ui` on the applied components. This skill writes no CI verdict artifact; `improve-ui` is its only producer.

## Small briefs

Artifacts scale with the brief. One component keeps a point of view inherited from the product, its tokens or the inherited ones, its code, its responsive row, a preview and a render. The flow map is one line, and what only a screen has (wireframe, structure comparison, copy map, focal visual) is marked `n/a (no screen in this brief)`, which counts as met at Step 6.
