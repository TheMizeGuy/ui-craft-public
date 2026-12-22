---
name: design-ui
description: |-
  Design new UI from scratch (screen, flow, page, component, or product) when requested. Dispatches ui-craft:ui-craft-architect (POV, token system, substance floor, copy map, production React + Tailwind v4 or target stack), then looks at the rendered preview and has it reviewed before presenting.
argument-hint: '<brief description of what to design>'
allowed-tools: Bash, Read, Grep, Glob, Edit, Write, Agent
---

# Design UI

Gather what the architect cannot see, dispatch `ui-craft:ui-craft-architect`, look at what comes back as a rendered page, have it reviewed, present it, and apply it once approved.

**The project's own files are not written until the user approves. A request that already asks for the design to be built, applied or shipped is that approval.** Before approval this skill writes only its run directory, `.claude/ui-craft/runs/<ISO timestamp>/` in the target repo (the session's scratch directory when there is no repo): the architect's files under `draft/`, the captures and the measurement reports. The `Edit` and `Write` grants exist for that directory and for Step 7.

**Who does the work.** The architect and the reviewers run as subagents by default. For a small brief, or where no Agent tool exists, the session may work through `${CLAUDE_PLUGIN_ROOT}/agents/ui-craft-architect.md` itself, or apply the reviewers' lenses from their files under `${CLAUDE_PLUGIN_ROOT}/agents/`, and says so in the header. A session that designed the work itself still gets one independent reader when an Agent tool exists. The templates here set no model and no effort: a model is the session's choice per dispatch, and effort is left alone.

**Stack.** TypeScript, React and Tailwind v4 are the default output. On another web stack the design work is the same and only the code target changes. Native iOS design belongs to `apple-ui-craft`; native Android design is out of scope.

## Step 1: Parse the brief

Extract:

- **What to design**, with the constraints, framework and look the user stated.
- **The visual reference**: a screenshot, a named product, or the identity the owner already approved in this repo.
- **The surface type**, which sets the copy budgets (`${CLAUDE_PLUGIN_ROOT}/references/design/12-copy-placement-and-volume.md` § 3): control, content (entity, database and reference pages), marketing or article. A page can hold two; name both.
- **The subject, audience and job**, when stated. Otherwise the architect proposes them and you confirm at Step 6.
- **The display range.** Default 320, 390, 900, 1440, 1920 and 2560 (`${CLAUDE_PLUGIN_ROOT}/references/review/03-viewport-matrix.md`), plus any width where the product already changes layout.

If the brief does not say what to build, ask one focused question. If it does, but there is no visual reference and no recorded identity, ask once which screenshot or product it should look like, or whether the look should come from the subject itself. With no answer, or "you choose", dispatch `VISUAL REFERENCE: propose`.

## Step 2: Gather context

Run in parallel. Without a repo, only items 3 to 5 apply.

1. **Project**: what the `PROJECT CONTEXT` and `PRODUCT CONTEXT` blocks ask for. `PRODUCT.md` and `DESIGN.md` are read as `${CLAUDE_PLUGIN_ROOT}/references/review/02-evidence-pipeline.md` § Product context files says.
2. **Sizing**: whether the repo is fluid (`clamp(`, `@container`, `svh`, `dvh`) or built on fixed widths, so the architect knows if it joins a system or introduces one.
3. **Owner decisions**: the banned and must-be-present lists in `design/POV.md`, the UI section of the repo's `CLAUDE.md` or `AGENTS.md`, `.claude/ui-craft/vetoes.md`, and what the user said in this session. They become `OWNER VETOES` and `MUST BE PRESENT`. Only without a repo, add this operator's `HOUSE DEFAULTS`: no emoji as an indicator, no ornamental pills, no rainbow bars, mono for code and logs only, no pulse dot beside "Live", no coloured keyline on every row.
4. **Assets**: icon sets, product imagery, logos and illustrations on hand, so real imagery is planned from what exists.
5. **A way to render**: a browser tool in this session, a headless browser on this machine, or, where a project rule keeps browsers off it, the place the project does allow one (its CI, a remote box). This becomes the `RENDER` line.

## Step 3: Write the dispatch

The architect has none of this conversation. Give it facts; its own file holds the process, the deliverables and the checks, so do not restate them.

```
BRIEF: <what to design, in the user's words>

CONSTRAINTS: <look, brand, framework, anything the user pinned>

VISUAL REFERENCE: <screenshot path, named product, "the product's identity as of <commit>", or "propose">

SURFACE TYPE: <control / content / marketing / article, one or two>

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

## Step 4: Dispatch the architect

Create the run directory with its `draft/` folder first, in every mode. Then call the Agent tool with `subagent_type: "ui-craft:ui-craft-architect"`, a `description` of `"Design <brief summary>"` and the Step 3 prompt.

The call may return a launch receipt before the work is done. Wait for the architect's final reply, then check that `draft/` holds the files it lists, `preview.html`, and a `design.txt` that opens at `## UI Design`. Where the reply carries something the directory lacks, write it there. Everything after this step reads the directory.

## Step 5: Look at it, then have it reviewed

### Step 5a: Render and look

A design nobody has seen is not ready for review: source hides wasted width, flatness and a broken focal element that a render shows at a glance.

1. Get captures of `preview.html` at 390, 1440, 1920 and the widest width in the range, by the `RENDER` route. The architect's own captures count when they are valid and the file has not changed since. A local browser needs the directory served: `python3 -m http.server <port> --bind 127.0.0.1` in the background, stopped by its PID at the end of Step 5, because `file:` URLs are blocked. Frames that CI or a remote box rendered are the same evidence as a local browser's once you open them at full size.
2. Where the route can run script in the page, evaluate at 1920 and the widest width `${CLAUDE_PLUGIN_ROOT}/scripts/measure_substance.js` (`measureSubstance()`) and `${CLAUDE_PLUGIN_ROOT}/scripts/measure_density.js` (`measureDensity({ surface: '<SURFACE TYPE>' })`), and save both reports.
3. Look at the 1440 capture yourself before dispatching anyone, and write down the first word that comes to mind. Grey, flat, empty, plain, unfinished, template, wireframe or terminal means the concept fails the stranger's word test (`${CLAUDE_PLUGIN_ROOT}/references/aesthetic/06-substance-floor.md` § 3), unless the brief asked for that word; go straight to Step 6 with `rebuild`. Busy, loud or gaudy means there is something to take away.
4. Keep each report's `findings` and `verdict` for the Step 6 gate and pass the reviewers only the numbers: a reviewer handed a detector's conclusion confirms it instead of reading the page.

The evidence level (`${CLAUDE_PLUGIN_ROOT}/references/review/02-evidence-pipeline.md` § Evidence level) follows from what was looked at. If nothing can render the preview, it is `code-only (<why>)`, browser rows stay NOT ASSESSED, the reviewers work from source, and you tell the user that nobody has seen this design. Do not call it reviewed.

### Step 5b: Review

Staff by what a person could perceive differently (`${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` § Staff by effect). A new or restructured screen gets all four reviewers. A component that joins an existing system gets the one or two whose dimension it moves, usually visual, with accessibility when it is interactive. A pure token pass gets visual and accessibility. Say in one line which dimensions the design leaves alone.

Send each reviewer the absolute paths of the draft files, `preview.html`, `design.txt` and the captures, with the measurement numbers, `SURFACE TYPE`, `DISPLAY RANGE`, `OWNER VETOES` and the evidence level. Tell it to read from disk and leave the browser alone, to check each bare element, attribute or slot selector in a new sheet against the project's shared components, and to say of each finding whether this design introduced it, worsened it, or inherited it. Then its focus:

| `subagent_type` | Focus |
|---|---|
| `ui-craft:ui-visual-reviewer` | Substance, copy placement against the copy map, density and economy, point of view, task flow, the first word on the render |
| `ui-craft:ui-anti-slop-auditor` | The catalogue, honouring stated decisions rather than filing them again, and what the surface needs added |
| `ui-craft:ui-responsive-reviewer` | The stated responsive behaviour across the range, and what the focal element gains from laptop to widest |
| `ui-craft:ui-accessibility-reviewer` | Semantics, keyboard, names, contrast of the token pairs, target sizes, on the target platform |

They use the finding format in `${CLAUDE_PLUGIN_ROOT}/references/review/01-universal-rubric.md`.

## Step 6: Gate and present

Judge the draft against these, the first word, the measurements and the reviews. A criterion is met, or it is cleared by an `anti-slop-allow` reason that quotes the brief, the VISUAL REFERENCE or a recorded decision; a cleared one is a pass you report to the user. The architect's own preference does not clear one, and 2 and 10 take no reason at all.

ACCEPTANCE CRITERIA
1. The point of view names its source, says what the design adds, and is not the product category's usual look. For each screen a genuinely different structure was weighed and the reason it lost is stated.
2. Every requested component and one full composition are complete in the draft, and `preview.html` opens by itself.
3. New colours are OKLCH, or the format the product's token system already uses; states are derived; contrast is computed against APCA and WCAG.
4. The flow map gives every step its states, a way on after failure, and typed input that survives an error.
5. Copy map and markup agree both ways: the product leads, prose above it stays inside the surface's lede budget, and every other paragraph has a headed section.
6. Run `node ${CLAUDE_PLUGIN_ROOT}/scripts/scan_tells.mjs <the draft files> <draft>/preview.html --format json --surface <type>`, once per class. Every finding is fixed or waived as `${CLAUDE_PLUGIN_ROOT}/references/review/07-surgical-visual-upgrade.md` § 8 allows; one marked `heuristic` is a candidate to judge first. Exit 1 means findings, exit 2 a usage error.
7. Primary content fits the narrowest width without sideways scrolling, full-height surfaces use `svh` or `dvh`, and portable components answer to their container.
8. The focal element is wider at the widest width than at the laptop width, or the contract says why not. A surface whose content could fill the display uses at least 75% of it at 1920 and 2560, or caps for a stated reason; under 60% with no reason fails on any surface.
9. The substance contract answers all seven checks, each with a number or a reason.
10. No device in a recorded OWNER VETO appears.
11. The taste audit is honest: PASS, FAIL or NOT ASSESSED per section, no browser row passed without a render, and verdicts on smell tests 9.3, 9.9 and 9.10.

Then sort the findings by origin (`${CLAUDE_PLUGIN_ROOT}/references/review/04-verdicts-and-verification.md` § Cause). What the design inherited does not go back to the architect: it becomes one short `Already there` list for the user, worst first. A possible HIGH that rests on an unmeasured number is held at MEDIUM with its check named, and measured before anyone builds its fix. A recommendation to remove a device without naming its replacement is a question for the user.

State the outcome as one of the four finish words (same file, § Finish pass):

- `recapture`: a capture is blank, mid-animation or in the wrong state. Retake it before judging anything.
- `rebuild`: the concept fails, because the first word fails or a CRITICAL or HIGH names the point of view or the structure. Re-dispatch with that failure and the numbers, not a patch list.
- `fix`: a criterion fails with no reason, or an introduced or worsened CRITICAL or HIGH is open. An exact, local change you make yourself in the draft, and the reviewer who raised it confirms it. Anything that needs design judgment goes to a re-dispatch naming each failure.
- `ship`: none of these.

There is one re-dispatch, of either kind: a fresh architect with a full brief that points at the first draft and works in `<run dir>/round-2/draft/`. Run Steps 5a and 5b again on its output with every reviewer the design calls for, not only those who objected, because a rework breaks things nobody flagged. That second gate is final, and what still fails is presented as failing. Fix the real introduced findings below HIGH yourself in one closing batch, with no further review.

Present under one header carrying the evidence level and the outcome word: the point of view, the structure and the one it beat, the captures (or that nobody has seen it), the first word and the measurements, each reviewer's verdict line, what you fixed, what still fails, what is `proposed` or waived and needs a yes, the inherited findings, and the directory where the files and `design.txt` are.

When the request already asked for the design to be built, go on to Step 7 with every file and the design notes. Otherwise ask:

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

1. Copy the approved files from the final draft directory into the project yourself, leaving out `preview.html` and `design.txt`.
2. Verify the paths you touched: the TypeScript gate as `${CLAUDE_PLUGIN_ROOT}/references/typescript/01-ts6-essentials.md` § The TypeScript 7 typecheck gate describes, the project's lint command, and that new tokens resolve. An error reported under `.claude/ui-craft/` is about a copy, not the project.
3. Where the project can render the screen, look at it there once, at the laptop and widest widths. The preview has none of the project's own styles in it, so only this shows a clash with them.
4. Unless the user declined, write `design/POV.md` from the worksheet and `design/notes.md` with each structure or direction that lost and why, so the next pass starts from a decision. Leave design literals out of the tests: a pinned hex or size turns the next improvement into a red build.
5. Report any breakage with its fix. Offer `review-ui` or `improve-ui` on the applied components. This skill writes no CI verdict artifact; `improve-ui` is its only producer.

## Small briefs

Artifacts scale with the brief. One component keeps a point of view inherited from the product, its tokens or the inherited ones, its code, its responsive row, a preview and a render. The flow map is one line, and what only a screen has (wireframe, structure comparison, copy map, focal visual) is marked `n/a (no screen in this brief)`, which counts as met at Step 6.
