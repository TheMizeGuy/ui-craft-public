# Shared review steps

Use the sections the current skill calls for. All project decisions and saved records belong to the reviewed project.

## Flows in scope

The defects users actually hit live between files: input lost on a step transition, a back button that abandons progress, step 3 asking for what step 1 already collected. A reviewer sees them only with the flow in hand, so every specialist gets this block verbatim.

Find the entry points (web routes or the router config, `NavigationStack` / `NavigationSplitView` roots, `NavHost` destinations, the routes reachable from a URL; on screenshots, ask which screens these are and in what order). Name the 1-3 primary tasks in the user's language, and each task's ordered steps with the file that owns it.

```
FLOWS IN SCOPE:
- Task: <what the user is trying to finish>
  Entry: <route / screen / URL>
  Steps: 1. <step> (<file>) -> 2. <step> (<file>) -> 3. <step> (<file>)
  Success: <what the user sees when it works>
  Surface: <control | content | marketing | article> (references/design/12-copy-placement-and-volume.md § 3; classify the screen, not the product)
(or "single component, no multi-step flow in scope")
```

For a mixed page, name each region, its unique container selector, files and class. When a class is unknown use `content` for both the scanner and density and state `surface: assumed content`.

## Doctrine audit

A repo's own rules, pin tests and word-count floors can revert a correct fix. Find the ones that would. Without a project, use only the supplied constraints and mark project checks unavailable.

On an audit of a whole surface with a repository, run `node "<kit>/scripts/audit_doctrine.mjs" <repo-root> --format json`. Report a read error, no files scanned or `summary.truncated` as incomplete coverage. Its hits are candidates, so keep one only when the cited line is a rule in force, about the UI, that applies to the paths in scope; release notes, audit logs and superseded decisions are history. On a diff, skip the script. Either way read what a grep cannot see: the applicable UI instructions, including `AGENTS.md` and `CLAUDE.md` where present, `design/*.md`, the theme README, and the tests and lint rules beside the files in scope that pin a visual value or a minimum amount of text.

On a diff, keep only the rules that touch a changed file or would revert a fix you propose. On an audit of a whole surface, each kept rule that enforces **flatness** (it forbids edges, badges, elevation or accent use) or **text volume** (a word-count or heading-count floor) is also a finding: `id` `visual-doctrine-<slug>`, `dimension` `visual`, title beginning `Doctrine: `, MEDIUM, located at the rule, with keep-or-retire put to the owner as the recommended change.

```
DOCTRINE CONSTRAINTS:
- <rule, one line> (<file:line>) -- enforces <flatness | text volume>; a fix that <does X> gets reverted by it
(or "none found")
```

## Owner vetoes

Standing decisions about this product. Take them from the reviewed repo's `design/POV.md` (its banned and must-be-present lists, whatever their form); its applicable project UI instructions, with any dated owner rule or decision record that governs the screens in scope; DESIGN.md's Do's and Don'ts and PRODUCT.md's brand commitments, quoted; and `.claude/ui-craft/vetoes.md`. In a conflict the owner's own dated words beat a line without them, a newer date beats an older one, and only then does this order decide. What the user says in this request outranks all of them.

```
OWNER VETOES (standing decisions, not taste; a finding does not re-litigate them):
- banned: <device, in the owner's words> (<source>)
- required: <device or limit, in the owner's words> (<source>)
- severity: <defect> is <severity>, with <the measurement it needs> (<source>)
Check the change itself against this list first: a breach with no recorded exception is a finding
that quotes the rule. Then check every Recommended change: one that lands on a veto is replaced with
another device from the same tell's row in references/aesthetic/06-substance-floor.md section 6, or
filed as an open question naming the conflict.
(or "none recorded")
```

## Delta semantics

Match a prior finding on `id` + project-relative `file`, accounting for a proven rename. Keep separate causes distinct even under one catalogue code. Before verification, compare evidence from the same route, region, class, state, viewport, scale, locale, theme and settle point with equivalent content and instrumentation. Link both source readings. A width alone supplies no such link. Without provenance or comparable readings, report the gap and skip that comparison.

Send candidates to the verifier before deriving tokens and flags. Resolve each against the applicable floor, a documented product decision or a demonstrated effect on the task. A lower value still within budget can be harmless. Use the confirmed defect's severity and origin. Group findings only after verification.

| Bucket | Condition |
|---|---|
| **NEW** | `id`+`file` absent from the prior ledger |
| **RESOLVED** | Present in the prior ledger, absent now, and re-verified as actually fixed rather than merely unreported |
| **STILL OPEN** | Present in both at the same severity |
| **REGRESSED** | Present in both at a higher severity now |
| **IMPROVED** | Present in both at a lower severity now |
| **SUBSTANCE REGRESSED** | Verified loss of useful accent, hierarchy, imagery or room for the task. Check falls in `accentChroma`, `accentRoles`, `surfaceLevels` or `imagesPerSection`, rises in `wordsBeforePrimary`, `orphanParagraphs` or `textOnlySections`, and crossing below 60% utilisation where that floor applies. Quote both readings on the relevant finding. |
| **Carried forward** | A prior item whose file, dimension, state or outcome was left unchecked, including missing or inconclusive evidence |

## Refresh the ledger

After presenting the report, refresh `.claude/ui-craft/last-review.json` in the reviewed repo when writes are allowed. With no project, no stable file identifiers, or an explicit read-only request, report the delta inline and leave the ledger alone.

```json
{"schemaVersion": 3, "timestamp": "<ISO 8601>", "scope": "<resolved scope, safe route and measurement context when known>",
 "commit": "<git sha if available>",
 "dimensions": ["<each dimension actually reviewed this run>"],
 "findings": [{"id": "<dimension>-<kebab-slug>", "dimension": "...", "severity": "...",
               "confidence": "...", "file": "...", "line": 1, "title": "...", "status": "open"}],
 "measurements": {"1920": {"utilisation": "78%", "accentChroma": 0.14, "accentRoles": 3, "surfaceLevels": 3,
                            "imagesPerSection": 0.6, "wordsBeforePrimary": 22, "orphanParagraphs": 0, "textOnlySections": 0}}}
```

Keep every open finding, including pre-existing, deferred, partial, unresolved and `not shown` items. Preserve all unchecked entries across scopes. On a diff, mark an earlier finding resolved only if the change fixed it and the check proved it. After authorized edits reconcile again against the final files and results, dropping only confirmed fixes and adding verified regressions. Leave the original report intact. Before replacing a ledger, check for concurrent changes and merge those entries or report the conflict.

`measurements` is optional. Each width can describe only one context. Use the recorded scope and matching saved readings to identify it. Keep detailed readings per screen in evidence. With incompatible or ambiguous contexts, retain the original measurements with their supporting evidence and skip ambiguous comparisons. A performance-only pass preserves the measurements. Use these scalar values from the scripts, omitting unavailable values rather than inventing zeroes.

| Ledger field | Reading |
|---|---|
| `utilisation` | Density `utilisation`, including the percent sign |
| `wordsBeforePrimary` | Density `wordsBeforePrimary` |
| `orphanParagraphs` | Density `orphanParagraphs.count` |
| `textOnlySections` | Density `sectionRows.textOnlySections` |
| `accentChroma` | Substance `accent.chroma` when present. Check loss of a previously visible accent separately. |
| `accentRoles` | Substance `accentRoles.length` |
| `surfaceLevels` | Substance `surfaceLevels` |
| `imagesPerSection` | Substance `imagesPerSection` when sections exist |

## Save a verified learning

After `review-ui` or `improve-ui` applies a fix, the coordinator automatically saves a non-obvious,
reusable lesson to GoodMem Learnings once the cause and fix are verified, including any required
independent check. Use the host's configured `write-learning` skill (sometimes listed as
`memory:write-learning`) or an equivalent approved GoodMem learning writer. Search access alone
does not qualify. Skip this step when the user declines memory, the writer is absent or disabled,
or project policy disallows it.

Skip audit-only, read-only, offline and local-only work. Save only a general symptom, root cause,
fix and confirming check, stripped of project identifiers, private content, code and credentials.
Leave out findings awaiting verification and routine fixes. Only the coordinator writes, once per
lesson. Follow the writer's duplicate handling. If it cannot confirm the save, say so briefly and
finish the review. Memory has no bearing on the verdict.
