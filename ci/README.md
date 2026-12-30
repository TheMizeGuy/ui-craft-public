# ui-craft CI gate

The gate checks the same JSON verdict from any review harness. It requires the verdict to be
committed on the branch before a UI-adjacent change may merge.

The artifact is **self-attested, not signed**. The gate has two independent cross-checks:

1. **Reviewed-sha binding.** The artifact names the commit it was reviewed against, and the gate
   recomputes that commit from the diff. Push more UI changes and the artifact goes stale.
2. **Self-contradiction.** Any entry in `blocker_findings`, or a CRITICAL or HIGH finding in
   `blocker_findings`, `high_findings` or `evidence.open_findings`, fails: such a finding makes its
   dimension RED, so a GREEN or YELLOW beside it contradicts itself. Deleting the finding to pass is
   a lie the reviewer has to tell on purpose.

Files in this directory:

| File | What it is |
|---|---|
| `verdict-artifact-schema.json` | JSON Schema (Draft-07) for the artifact shape, schemaVersion 3. Parsed and enforced at runtime, not decorative |
| `ui-craft-gate.sh` | The gate itself: detects UI-adjacent changes, requires + validates the artifact |
| `selftest.sh` | Runs the gate end to end against a throwaway repo and asserts the exit code of every documented path |

Zero dependencies: `ui-craft-gate.sh` is a plain bash script; its embedded validator is `python3`
stdlib only (no `jsonschema`, no `pip install`). Runs anywhere `bash` + `python3` + `git` exist.

Verify the kit works before adopting it:

```bash
bash ci/selftest.sh
# -> N passed, 0 failed (exit 0)
```

## Which sha the artifact names

**The artifact binds to the reviewed sha: the last commit that touched a UI-adjacent path, walked
back from `HEAD_REF`. Not `HEAD`.**

Committing the artifact is itself a commit, so an artifact naming `HEAD` could never name the commit
it is committed into. The reviewed sha does not move when the artifact lands, because the artifact
directory is excluded from UI-adjacent matching. Push a new UI commit and the reviewed sha advances,
the artifact goes stale, and the gate fails until an artifact names the new one.

The same binding handles `pull_request`-event checkouts. `GITHUB_SHA` is deliberately **not** read:
on those events it names the ephemeral merge commit GitHub synthesizes for the check run, a sha no
artifact can have been written against. Walking the diff with a pathspec steps through the merge to
the real commit that touched the UI file.

A merge or rebase that moves the reviewed sha without changing the pull request's own UI diff (same
`git patch-id --stable`) needs a new artifact and, under the conditions in `improve-ui` Step 7, not
a new review: the skill rewrites it for the new sha and names the source sha in `scope`.

## How the artifact gets produced

Run `improve-ui` on the full UI diff that this gate reports, using the PR branch and any matching
preview as evidence. A partial review leaves the artifact pending, even if the last commit it
checked happens to match the gate's reviewed SHA. The gate checks the SHA, while the reviewer is
responsible for coverage. Six required verdicts can come from fewer than six reviewers. Each verdict is
one of:

- the verifier's token for a dimension someone examined;
- GREEN for a dimension the diff cannot move, with the reason in the report;
- nothing, when the diff can move the dimension and nobody examined it. There is no artifact to
  write until someone has.

Only `improve-ui` writes the artifact. A solo reviewer can hand the packet to a fresh session for verification. While an independent check is pending, the report stays provisional.

Write the verdicts, any CRITICAL or HIGH findings, and the open findings the change introduced or
worsened (in `evidence.open_findings`, see **Verdict policy** below) into a JSON file matching
`verdict-artifact-schema.json`, saved at:

```
.claude/ui-craft-artifacts/<PR_NUMBER-or-reviewed-short-sha>.json
```

(directory configurable via `ARTIFACT_DIR`; see below). The gate prints the exact reviewed sha and a
filled-in template when it fails, so the fastest path is to run it once and copy what it says.
Commit and push the artifact on the same branch:

```bash
mkdir -p .claude/ui-craft-artifacts
# ... write the artifact, naming the reviewed sha the gate printed ...
git add .claude/ui-craft-artifacts/
git commit -m "ui-craft verdict: GREEN"
git push
```

A minimal all-GREEN artifact:

```json
{
  "schemaVersion": 3,
  "pr": "142",
  "sha": "a1b2c3d",
  "timestamp": "2026-07-27T12:00:00Z",
  "reviewer": "ui-team-lead",
  "scope": "https://pr-142.preview.example.com",
  "verdicts": {
    "visual": "GREEN",
    "responsive": "GREEN",
    "motion": "GREEN",
    "accessibility": "GREEN",
    "runtime": "GREEN",
    "antiAiAesthetic": "GREEN"
  },
  "overall": "GREEN",
  "blocker_findings": [],
  "high_findings": [],
  "evidence": { "open_findings": [] }
}
```

`reviewer` and `scope` are required: a verdict with no attribution or stated scope is not admissible
evidence. `pr` is optional; when both it and `PR_NUMBER` are set, they must match.

### verdicts keys vs. finding.dimension values

The two vocabularies are deliberately not identical strings:

| `verdicts` key | `finding.dimension` value | Required? |
|---|---|---|
| `visual` | `visual` | required |
| `responsive` | `responsive` | required |
| `motion` | `motion` | required |
| `accessibility` | `accessibility` | required |
| `runtime` | `performance` | required |
| `antiAiAesthetic` | `anti-ai` | required |
| `typescriptSafety` | `typescript` | optional: omit on non-TypeScript projects |
| `usability` | `usability` | optional: omit, no verdict family defines it yet |

A present key is a claim the gate enforces, so do not include one with a placeholder value. Only the
two optional keys may be omitted. A required dimension the change cannot move is GREEN and
unaffected, not missing; one nobody judged is a gap to fix.

## Verdict policy

`UI_CRAFT_GATE_POLICY` picks the policy. Unset, or any value other than `strict`, means `blocking`.

**`blocking` (the default).** Only CRITICAL and HIGH findings block a merge:

- Every verdict and `overall` is GREEN or YELLOW. A RED fails.
- When any verdict or `overall` is YELLOW, `evidence.open_findings` must be a non-empty array of
  canonical findings at MEDIUM, LOW or TASTE. The check is one for the whole artifact, not one per
  dimension: a dimension that is YELLOW because its evidence was static needs no finding of its own.
- `overall` is GREEN only when every present verdict is GREEN. GREEN over a YELLOW dimension fails.

**`strict` (opt-in, `UI_CRAFT_GATE_POLICY=strict`).** Every present verdict and `overall` is GREEN,
so one MEDIUM or LOW finding, which makes its dimension YELLOW, fails the merge.

**Both policies** apply the self-contradiction check above and validate each `evidence.open_findings`
entry against the schema's finding definition. No value of the variable passes an artifact the
blocking policy fails.

A YELLOW artifact with its findings recorded differs from the GREEN one above in these fields:

```json
  "verdicts": {
    "visual": "YELLOW", "responsive": "GREEN", "motion": "GREEN",
    "accessibility": "GREEN", "runtime": "GREEN", "antiAiAesthetic": "GREEN"
  },
  "overall": "YELLOW",
  "evidence": {
    "open_findings": [
      { "id": "visual-card-rhythm-uneven", "dimension": "visual", "severity": "MEDIUM",
        "confidence": "Quality defect", "file": "src/Card.tsx", "line": 14,
        "title": "Card padding drifts between 12 and 16px" }
    ]
  }
```

**What goes in `open_findings`.** The findings the change introduced or worsened that are still open.
A defect that was there before the change does not decide its verdict and is not listed there. When a
verdict is YELLOW on static evidence and the whole review left nothing open, record one LOW
`Taste note` for the pass, `<dimension>-not-exercised`, naming what was not exercised.

**When fixing stops.** Proven CRITICAL and HIGH findings are fixed, in as many rounds as it takes.
The smaller real ones are fixed in one closing batch, and what is still open after it is recorded:
each pass over a changed tree finds a fresh set, so rerunning the review to chase a GREEN does not
terminate. A YELLOW artifact with its findings recorded is a normal way to ship.

`evidence` is an open object in the schema and `open_findings` is the only key in it the gate reads.

## Pre-push hook wiring

Add a step to your repo's pre-push hook (or equivalent) so a UI-adjacent push without a fresh
artifact fails locally, before it ever reaches CI:

```bash
#!/usr/bin/env bash
# .git/hooks/pre-push (or wherever your hook manager installs from)
set -euo pipefail

echo "Running ui-craft-gate..."
bash ci/ui-craft-gate.sh --base origin/main
```

If your project vendors ui-craft's `ci/` directory somewhere other than the repo root, pass
`--schema` explicitly or just invoke the script by its actual path: it resolves the schema file
relative to its own location by default, so copying the whole `ci/` directory as a unit is the
simplest setup.

## GitHub Actions job example

```yaml
# .github/workflows/ui-craft-gate.yml
name: ui-craft gate

on:
  pull_request:
    branches: [main]

jobs:
  ui-craft-gate:
    # The GitHub-hosted label below is a placeholder; swap in whatever hosted
    # or self-hosted runner your org actually uses, e.g.
    # `runs-on: [self-hosted, Linux]`.
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0   # full history so BASE_REF...HEAD_REF resolves

      - name: Run ui-craft gate
        env:
          BASE_REF: origin/${{ github.event.pull_request.base.ref }}
          PR_NUMBER: ${{ github.event.pull_request.number }}
        run: bash ci/ui-craft-gate.sh
```

Mark this job as a required status check on the branch protection rule for `main`. There is no
env-var or CLI-flag bypass built into the script, so a failing required check blocks the merge
button regardless of admin override settings for other checks.

ui-craft does not run this gate on its own repository; the kit is for the repos it reviews.

## Configuration reference

Every variable but `UI_CRAFT_GATE_POLICY` has a CLI flag twin; the flag wins. `bash ci/ui-craft-gate.sh --help` prints the
same table plus the live default pattern list.

| Variable | Flag | Default | Purpose |
|---|---|---|---|
| `BASE_REF` | `--base` | `origin/main` | Ref to diff against. Falls back to `HEAD_REF^`, then all tracked files (`git ls-files`), when unresolvable: keeps the gate runnable on a shallow or fresh clone |
| `HEAD_REF` | `--head` | `HEAD` | Ref treated as the change under review. Verified with `git rev-parse --verify`; an unresolvable value is exit 2, never a pass |
| `ARTIFACT_DIR` | `--artifact-dir` | `.claude/ui-craft-artifacts` | Where committed verdict artifacts live. Excluded from UI-adjacent matching so committing the artifact cannot move the reviewed sha |
| `SCHEMA_FILE` | `--schema` | `verdict-artifact-schema.json` next to the script | The schema the artifact is validated against. Parsed at runtime, so editing it changes what the gate accepts |
| `UI_PATHS_FILE` | `--ui-paths` | unset (built-in defaults) | Path to a file of glob patterns, one per line, `#` comments and blank lines ignored. Overrides the built-in pattern set entirely (not additive). A file yielding zero patterns is exit 2, not a silent pass |
| `PR_NUMBER` | `--pr` | unset | PR number; artifact lookup tries `$ARTIFACT_DIR/$PR_NUMBER.json` before the sha-named file, and (when the artifact carries a `pr` field) is checked against it |
| `UI_CRAFT_GATE_POLICY` | none | unset (`blocking`) | The verdict policy (see **Verdict policy** above): `strict` requires every verdict GREEN; anything else applies `blocking` |

### Exit codes

| Code | Meaning |
|---|---|
| `0` | No UI-adjacent change, or a UI change plus a valid artifact that passes the verdict policy |
| `1` | UI change with a missing, malformed, sha-mismatched, or self-contradicting artifact, or one the verdict policy fails (a RED verdict, a YELLOW with an empty `open_findings`, any non-GREEN under `strict`) |
| `2` | Usage or configuration error: unknown flag, missing flag value, unresolvable `HEAD_REF`, missing or unparseable schema, a `UI_PATHS_FILE` with no usable patterns, or a failed `git` invocation |

The `2` row keeps "no UI files changed" apart from "the diff command failed": no detection failure
can produce a pass.

### Default UI-adjacent patterns

Used whenever `UI_PATHS_FILE` is unset:

```
**/*.css      **/*.scss     **/*.less     **/*.styl
**/*.tsx      **/*.jsx      **/*.ts       **/*.svelte
**/*.vue      **/*.astro    **/*.html     **/*.mdx
**/*.svg      **/tailwind.config.*        **/theme*
**/theme*/**  static/**     public/**
```

`**` matches any depth including zero directories (`**/*.css` matches both `theme.css` at the repo
root and `src/components/Button/Button.css`); a bare `*` never crosses a `/`, which is why
`**/theme*` needs the companion `**/theme*/**` to reach files inside a `themes/` directory.

`.html` and `.ts` are in the set deliberately: `.ts` carries CSS-in-TS, Lit templates, style objects
and design tokens in most codebases. Over-matching costs one artifact write; under-matching costs the
entire gate. Most adopters will want a `UI_PATHS_FILE` scoped to their component and asset
directories.

## Schema versioning policy

`schemaVersion` is a hard gate, not documentation. `ui-craft-gate.sh` reads the `const` out of the
schema file's `schemaVersion` property and rejects any artifact that does not match it, so the
script has no hardcoded version to drift from the schema.

Any field addition, rename, or type change to the artifact shape bumps `schemaVersion` in the same
change. Never reshape the artifact contract in place under the same version number: a consumer
(this gate, or any other tooling that reads these artifacts) keys off `schemaVersion` to decide
whether it understands the file at all.

### Migrating a schemaVersion 2 artifact

v2 artifacts are rejected. Set `"schemaVersion": 3` and add `"antiAiAesthetic": "<verdict>"` to
`verdicts`. The `usability` finding dimension and its verdict are additive.

### The schema is the validator

`ui-craft-gate.sh` parses `verdict-artifact-schema.json` and enforces what it declares:
`type`, `required`, `additionalProperties: false`, `enum`, `const`, `pattern`, `minLength`,
`minimum`, `format: date-time`, `items`, and local `$ref`s into `definitions`. Editing the schema
changes what the gate accepts, which is the point of shipping a schema.

Two deliberate choices in that validator:

- **`format: date-time` is an assertion, not an annotation.** Draft-07 treats `format` as advisory;
  this gate treats an unparseable timestamp as a shape error, because a timestamp nobody can parse
  is not evidence of when the review ran.
- **An unimplemented keyword is a fatal error.** If the schema grows a constraint the validator does
  not implement, the gate exits 2 and names the keyword rather than silently ignoring it.
