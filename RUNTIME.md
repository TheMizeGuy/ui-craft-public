# Running UI Craft

The folder containing this file is the **kit**. Resolve `agents/`, `references/`, `scripts/`,
`ci/` and `ARCHITECTURE.md` here. A short citation like `design/02-typography.md` is under
`references/`. In commands replace `<kit>` with the absolute path and quote each path separately.
Keep the working directory, inputs, project rules and output paths in the **target project**.
Use only these kit files. If one is missing, identify the incomplete install. A same-named script in the target cannot replace it.

## Run the roles the skill selects

A role name such as `ui-visual-reviewer` means the instructions in `agents/ui-visual-reviewer.md`.
Choose by the capabilities and permissions of this session, including any limit on delegation.

- **Registered roles.** Use the matching role from this installation. A host may qualify the name
  (for example, Claude Code's `ui-craft:ui-visual-reviewer`).
- **General workers.** Give each a fresh brief and the absolute path to its role file. Have it
  read the instructions, skipping any leading metadata. Supply that body and its relevant references if files
  aren't shared. A summary of the role omits its checks.
- **One session.** Read each selected role file and do its work in turn. Keep separate results
  for each dimension. Check the findings against the original evidence in a final pass using
  the skill's merge rules. Identify this as a self-check. A depth limit at the lead returns
  coordination to the caller. A failed delegation can be completed locally within the same scope.

Every brief includes the kit location, target, scope, evidence available to that worker, browser
ownership, permitted output and the blocks the skill requests. Use only tools the host authorizes.
Tool lists in role metadata configure native integrations. Map reading, search, commands, browser
control and file output to the capabilities actually present. Wait for results. Parallel work is
optional. One person or process drives a shared browser at a time, and closes only what it opened.

When web accessibility is in scope, the browser owner collects the axe result for the
accessibility reviewer under `agents/ui-accessibility-reviewer.md` § Run automated checks.
Use the existing evidence handoff. Only one scan is needed per tested state.

**Keep first judgments independent of detectors.** Give reviewers the frames and measurements
without scanner hits or measurement verdicts. In a single context, record the judgments before
opening detector output. If the tool cannot save results unseen, run it at merge time on the
same revision. A writer who has already seen the results says so. Apply the same thresholds,
deduplication, evidence caps and blocker rules on every path.

**Independent review.** When the skill calls for another reader, use
a separate context that did not write the work. Without one, complete the checks you can,
keep disputed findings open and label the result provisional. Hand off the brief, role path,
diff or draft, findings and evidence paths for a fresh session to check. Hold any required
independent verdict, finish disposition and CI artifact until that check comes back.
A second turn in the same conversation is still a self-check.

## Missing capabilities

- **Browser or page scripting.** Use current captures, traces or device readings where they
  cover the claim. Apply `references/review/02-evidence-pipeline.md` to the evidence actually
  examined. Record missing widths, inputs and states. An unseen design stays a draft.
- **Commands or Node.** Use an authorized runner or matching saved outputs. Otherwise do
  the source and catalogue work, name the missing checks and report detector coverage as
  unavailable. An absent or failed scan is different from zero hits. Hold completion of any
  gate that needs that result. A hook is optional and cannot replace the skill's own scan.
- **Writes.** Reviewers leave source alone. The architect may write only its draft, the lead
  its run files and the verifier its verification record. A role without write access returns
  complete contents with relative file names for the coordinator to save within those limits.
  With no writable project, use permitted scratch space or return the work inline. Identify
  unsaved files, leave existing records intact and claim only changes actually applied.

All hosts share the project's existing `.claude/ui-craft/` data paths. This is a directory
name, independent of the host. An explicit read-only request takes precedence over all write steps, including the ledger and run files. Return results inline and identify omitted writes.
Only the coordinating session applies approved changes, under the active skill's rules.
