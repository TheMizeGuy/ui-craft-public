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

**The reviewed SHA is the latest commit reachable from `HEAD_REF` that touched a matched path.**
The gate matches the complete `BASE_REF...HEAD_REF` diff, including deletions and both sides of
renames. Moving a stylesheet out of UI scope still removes a reviewed file. The artifact directory
is excluded so committing the review leaves the SHA stable.

Check out the PR head for `pull_request` jobs. When both branches edit the same UI file, Git can
report GitHub's temporary merge commit as the last change to that file. The example below pins
the checkout to the contributor's commit. The gate ignores `GITHUB_SHA`.

If a merge or rebase moves the reviewed commit, reuse the review only when the two UI diffs cover
exactly the same paths, the resulting files are byte-for-byte identical with identical Git modes,
and the same paths were deleted. Verify that the surrounding context is unchanged, including
imports, layouts, tokens and global styles. A matching patch ID alone can miss whitespace changes.
After the checks in `improve-ui` Step 7 pass, update the artifact for the new SHA and name the source
SHA in `scope`. Review any changed or uncertain coverage before issuing a verdict.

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
`verdict-artifact-schema.json`. Use the filename printed by the gate. With no `--pr` or `PR_NUMBER`,
the default path is

```
.claude/ui-craft-artifacts/<reviewed-short-sha>.json
```

The short SHA uses `git rev-parse --short=7` so local `core.abbrev` settings do not change the
filename. Longer prefixes of the same SHA also work. When a PR number is supplied, the gate looks
for `<PR_NUMBER>.json` first, then the SHA filename. Use the SHA filename if a local hook has no PR
number. Set `ARTIFACT_DIR` to change the directory.

The gate reads the artifact from the checkout, so a local run can see an uncommitted verdict.
Commit and push it on the same branch for CI to see it.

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

**`strict` (opt-in, `UI_CRAFT_GATE_POLICY=strict`).** Every present verdict and `overall` must be
GREEN. A MEDIUM or LOW in `evidence.open_findings` fails even beside all-GREEN verdicts. TASTE
alone can accompany GREEN.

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
          ref: ${{ github.event.pull_request.head.sha }}
          fetch-depth: 0   # full history so BASE_REF...HEAD_REF resolves

      - name: Run ui-craft gate
        env:
          BASE_REF: ${{ github.event.pull_request.base.sha }}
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
| `BASE_REF` | `--base` | `origin/main` | Ref to diff against. If unavailable, the gate tries `HEAD_REF^`, then scans the committed tree at `HEAD_REF` |
| `HEAD_REF` | `--head` | `HEAD` | Ref treated as the change under review. Verified with `git rev-parse --verify`; an unresolvable value is exit 2, never a pass |
| `ARTIFACT_DIR` | `--artifact-dir` | `.claude/ui-craft-artifacts` | Dedicated artifact directory, absolute or relative to the repo root. The gate excludes this directory from UI matching |
| `SCHEMA_FILE` | `--schema` | `verdict-artifact-schema.json` next to the script | The schema the artifact is validated against. Parsed at runtime, so editing it changes what the gate accepts |
| `UI_PATHS_FILE` | `--ui-paths` | unset (built-in defaults) | File of glob patterns replacing all defaults, one per line. Blank lines and `#` comments are ignored. A pattern compilation error or an empty list gives exit 2 |
| `PR_NUMBER` | `--pr` | unset | PR number; artifact lookup tries `$ARTIFACT_DIR/$PR_NUMBER.json` before the sha-named file, and (when the artifact carries a `pr` field) is checked against it |
| `UI_CRAFT_GATE_POLICY` | none | unset (`blocking`) | `strict` requires all GREEN with no open MEDIUM or LOW. Any other value applies `blocking` |

### Exit codes

| Code | Meaning |
|---|---|
| `0` | No UI-adjacent change, or a UI change plus a valid artifact that passes the verdict policy |
| `1` | UI change with a missing, malformed, SHA-mismatched or self-contradicting artifact, or one that fails the selected verdict policy |
| `2` | Usage or configuration error such as a missing flag value, unresolvable `HEAD_REF`, unusable schema, empty or invalid pattern list, or failed `git` invocation |

The `2` row keeps "no UI files changed" apart from "the diff command failed": no detection failure
can produce a pass.

### Default UI-adjacent patterns

Used whenever `UI_PATHS_FILE` is unset:

```
**/*.css      **/*.scss     **/*.less     **/*.styl
**/*.tsx      **/*.jsx      **/*.ts       **/*.js
**/*.mts      **/*.cts      **/*.mjs      **/*.cjs
**/*.svelte   **/*.vue      **/*.astro    **/*.html
**/*.htm      **/*.mdx
**/*.svg      **/tailwind.config.*        **/theme*
**/theme*/**  static/**     public/**
```

`**` matches any depth including zero directories (`**/*.css` matches both `theme.css` at the repo
root and `src/components/Button/Button.css`); a bare `*` never crosses a `/`, which is why
`**/theme*` needs the companion `**/theme*/**` to reach files inside a `themes/` directory.

JavaScript and TypeScript modules can carry templates, style objects and design tokens. In a
repository that also contains backend code, use `UI_PATHS_FILE` to narrow the patterns to the
component and asset directories.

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

- **`format: date-time` is enforced.** The timestamp must contain a real calendar date, valid
  clock time and a UTC designator or valid numeric offset.
- **An unimplemented keyword is a fatal error.** If the schema grows a constraint the validator does
  not implement, the gate exits 2 and names the keyword rather than silently ignoring it.
