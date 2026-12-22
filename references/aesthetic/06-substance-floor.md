---
topic: aesthetic
role: reference
scope: substance-floor
audience: ui-designer, ui-reviewer
---

# The Substance Floor: What a Surface Must HAVE

Most of this library tells you what to take away. A model following only rules against
too much clears them all most cheaply by removing everything: grey neutrals at chroma zero,
one hairline at 8% alpha, no elevation, badges and edges stripped, colour only for status,
the system stack at default weights on every surface. That passes every rule against excess
and is itself an AI default (catalogue V13).

This file is the other direction: a floor of visual devices, expressed as measurements a
reviewer can quote and a designer can design to. It is about what the surface looks like it
is made of. It never asks for more words, labels, badges or figures.

**The brief outranks the floor's picture of a pass.** Where the brief or the owner's visual
reference pins down a direction, its own words win
(`references/aesthetic/01-point-of-view.md` § 2), including when they ask for a monochrome
editorial page, an ink-on-paper product or a single-colour brand. What the brief cannot
waive is that each of the seven rows is answered, by the number or by a stated reason
recorded in the substance contract. A row answered by a reason passes.

**The calibration, where the brief leaves the axis free**, is a restrained premium tool:
Robinhood, Linear, a well-made game database, Apple's product pages. They are restrained
and still not flat: boxed panels with real edges, a saturated brand colour that means
something and is visibly present, icons and imagery wherever the domain has them, three or
more surface levels you can find without squinting, type that carries a voice. That
presence is what transfers to a brief; their palettes, densities and type voices do not.

**Other pictures of a pass.** A monochrome editorial page passes with weight, size, space
and containment carrying the hierarchy, imagery from the subject, and one ink doing the
accent's two jobs. An image-led marketing page passes when the photography is the material
and the accent lives in a single fill on the one action that matters. A text-first
documentation product passes on a type scale that makes the structure legible at a glance,
with figures, tables and code where the content has them.

## 1. The seven substance checks

Each check names what to verify, how, and the severity when it fails without a
stated reason. `[code]` rows are answerable from source; `[browser]` rows need a
render, and on a code-only pass they are NOT ASSESSED, never PASS.

| # | Check | Verify | Severity if failed |
|---|---|---|---|
| S1 | **Accent presence.** The brand accent is visible on first paint in at least two roles (primary action, current or selected nav item, focus ring, key figure, section marker, link colour), and at least one of those roles is a fill, not only text | [code] read the token map and the first-viewport markup; [browser] `measureSubstance()` reports `accentRoles` and `accentArea` inside the content root (`main` by default) and the shell's own accent roles on `shellAccent`, so a rail or top-bar accent is never mistaken for one on the content | HIGH on a product or marketing surface; MEDIUM on a document |
| S2 | **Accent chroma floor.** The primary accent's OKLCH chroma is at least `0.10` at its rendered lightness (`0.12` or more is the working range; the library's own worked palettes sit at 0.12 to 0.18). Below `0.10` is a muted brand, which is a stated decision carrying `anti-slop-allow: muted brand <reason>` or it is a finding | [code] read the accent token; the dark-scheme value may sit lower than light by at most `0.03` (design/01 dark-surface craft dims chips, it does not grey them) | HIGH |
| S3 | **Surface ladder.** A product or data surface has at least three surface levels (base, raised, overlay or hover) and every boundary between adjacent levels is perceivable: a tint step of at least `1.15:1` between the two surfaces, or an edge (border, rim, shadow) of at least `1.3:1` against the surface it sits on. Measured as a contrast ratio, in pixels where a shadow or rim is involved. OKLCH delta-L is not a measurement: the same `0.04` delta is `1.04:1` at `L 0.13` and `1.11:1` at `L 0.23` | [code] compute tint steps from tokens; [browser] rasterise the boundary (`review/06-measurement-traps.md`: computed style cannot see a shadow) | HIGH when the surface has no perceivable boundaries at all; MEDIUM when one level is missing |
| S4 | **Edges and containment.** Panels, cards, grouped controls and data tables have a findable boundary at 100% zoom on the target display. A hairline at `<= 0.10` alpha of white on a near-black ground computes to roughly `1.1:1` and is not an edge; it is the flat-terminal signature. Boxed panels with real edges are a legitimate device and the reference for data-heavy products | [code] read border and shadow tokens and their alpha; [browser] measure the edge against both surfaces | HIGH on data surfaces; MEDIUM elsewhere |
| S5 | **Focal visual per screen.** Every screen or page has one element that carries the eye and belongs to the subject: a photograph, a product shot, an illustration drawn for the brand, a chart, a large figure with context, an entity list with its real icons, or a typographic poster hero. A first viewport that is only text fails, except on an **article template** or a **single-message page**, whose whole content is one message and its action (an error, a confirmation, a maintenance, waiting or interstitial page): there the message is the focal element. A sparse product page is neither | [code] inspect the first-viewport markup for `img`, `svg` (non-icon), `figure`, `canvas`, `video` or a display-scale heading; [browser] `measureSubstance()` reports `firstViewportVisual` | HIGH on marketing and product; MEDIUM on settings and admin |
| S6 | **Imagery and iconography.** Marketing and content pages carry at least one real image or figure per two sections; entity rows (items, classes, products, people, teams) carry their icon, thumbnail, logo or avatar wherever the domain has one. "No real images at all, every section is icon-cards and abstract shapes" is one of the most-cited AI complaints (`catalogue/01-ai-tells.md` § 7 detection cues) | [code] count `img` / `picture` / `figure` per `section`; [browser] `measureSubstance()` reports `imagesPerSection` and `textOnlySections` | HIGH when zero images on a marketing or content page; MEDIUM below the ratio |
| S7 | **Hierarchy in more than one channel, and identity colour at full strength.** Hierarchy uses at least three of: weight, size, colour, containment, space, iconography. A system where every element sits under chroma `0.03` with no containment is monochrome by accident. Where the domain owns a colour vocabulary (item quality, class or faction, tiers, brand lines), those colours render at their canonical saturation; a desaturated identity colour is a defect, not restraint | [code] read the type scale (at least three distinct weights or optical sizes in use), the neutral ramp, and any identity palette; [browser] `measureSubstance()` reports `hueCount` and `weightCount` | HIGH when only one channel carries hierarchy; MEDIUM when identity colours are muted |

`references/aesthetic/03-taste-checklist.md` § 1b points here.

**What this floor is not.** It is not a quota for decoration. A page can pass all seven with
one accent, one photograph, three surface levels and a type scale. It fails a page that has
none of them, not a page that has few. Every row is satisfied either by its measurement or
by a stated reason written on the row (`anti-slop-allow: <reason>`), and a reason that quotes
the brief is sufficient on its own: an austerity or legal-notice target, a monochrome or
terminal aesthetic the owner asked for, an e-ink or print surface, a memorial page. The floor
catches flatness nobody chose.

## 2. Severity: substance is not TASTE

A flat page renders perfectly, so on a scale anchored on breakage it reads as TASTE and
vanishes in triage. A substance finding carries a number (the chroma, the boundary ratio,
the image count, the hue count) and is ranked by what the person loses:

- No perceivable surface boundaries on a data surface, accent chroma under the
  floor with no stated reason, or a text-only first viewport on a product or
  marketing page that S5 does not exempt: **HIGH**.
- One missing surface level, imagery below the ratio, identity colours muted,
  hierarchy carried by two channels: **MEDIUM**.
- "I would have made it richer" with no measurement: **TASTE**.

Substance findings are filed by the visual reviewer under `dimension: visual`
with `Substance:` in the title, so they survive the CI schema and the ledger. The
full flat-terminal signature (S3 and S4 failing together with S1 or S2, on a dark
ground, with badges and edges absent) is also the catalogue's V13 tell, filed by
the anti-slop auditor under `dimension: anti-ai`; the verifier merges the two into
one finding with both dimensions cited.

## 3. The stranger's word test

The taste checklist's mirror pass (smell test 9.9) removes one accessory. This is
its pair, and it runs on a render, never on source.

Show the rendered page to someone with no context, or look at it yourself after
looking away for a minute, and write down the first word. If the word is **grey,
flat, empty, plain, unfinished, template, wireframe** or **terminal**, the design
fails, whatever the audit tables said -- unless the brief named that word as its
target, in which case it is a pass, recorded as `stranger's word: terminal (brief
target)`, and the other failing words still fail. If the word is **busy, loud,
gaudy** or **decorated**, the mirror pass has work to do. The target words are the
ones owners use when they share a screenshot unprompted: solid, premium, real,
polished, finished, looks like a product.

The mechanical proxy, when nobody is available to say the word, is the set of
numbers `measureSubstance()` prints for the first viewport: `hueCount >= 2`
(counting the accent, excluding status colours), `surfaceLevels >= 3`,
`firstViewportVisual = true`, `weightCount >= 3`. Three of four failing predicts the
word will be grey.

## 4. Ornament versus substance: the earning test

Stripping ornament and rejecting flatness are not in tension. One question separates them,
per device: **what does it encode?**

| The device | Earns its place when | Is ornament when |
|---|---|---|
| A coloured edge or keyline | It marks selection, the current item, an alert, or a category the reader must tell apart | It sits on every row or card in the same colour, encoding nothing |
| An accent fill | It is the primary action, the current nav item, a key figure, a live status | It tints every icon container identically (V1) |
| Elevation | It says which surface is above which, in three measured levels | It is the same `shadow-sm` on everything (C12) |
| A framed panel | It groups interactive or scannable content the reader works inside | Every container is a card because the kit ships one (L5) |
| Identity colour | The domain owns it (item quality, class, tier, brand line) | It is a rainbow applied to a list with no vocabulary behind it |
| Imagery | It shows the product, the subject, the entity | It is a stock gradient, a blob, a corporate-Memphis figure (I4, I7, C11) |
| Motion | It answers the person's action or lands one orchestrated moment | It fades every section on scroll (M1) |
| A pulse, glow or halo | Almost never; liveness is content-borne | A pulse dot beside "Live", a saturated halo on a button (V11, C18) |
| Texture and atmosphere | A light source and grain under `0.05`, felt not seen (design/10 § 3) | A visible gradient wash standing in for a design |

The rule that falls out: **substance encodes; ornament repeats.** A device that
encodes information, identity or depth stays. A device applied identically to
everything regardless of what it marks is noise.

## 5. Dark mode is not flat mode

In dark, elevation is a lightness delta and a cast shadow does not register. Both are true,
and followed in tokens without checking pixels both produce a hierarchy nobody can see: a
card boundary can measure `1.00:1` in dark while the same tokens work in light.

The working rules:

- A raised surface in dark is found by the light it **catches on its top edge**,
  not by the shadow it casts onto near-black. `inset 0 1px 0 <warm light / alpha>`
  plus a drop for ambient contact. Measured `1.446:1` where a `1.40:1` border had
  been, one-sided so it never reads as a drawn box. This is why macOS, Linear and
  Figma use a rim in dark and reserve drop shadows for light.
- A tint step alone must clear `1.15:1` in pixels. Reason in ratios, never in
  delta-L (S3 above).
- Where the page ground is already near-black there is no room for a recessed
  well; keep the `1px` hairline on list rows at an alpha that measures, and reserve
  the border-free treatment for raised cards.
- Bright accent chips are dimmed and their text relationship flipped
  (`design/01-color-oklch.md` dark-surface craft); they are not greyed. The accent
  keeps its hue and clears S2.
- Verify token changes in pixels: rasterise the screenshot and scan across the boundary.

## 6. Every subtraction names its replacement

This covers visual devices that carry hierarchy, grouping, state, identity or depth: a
finding, a fix plan or a POV that removes one names what does its job, from this table. A
remediation that leaves the surface flatter than a human team would ship is the wrong
remediation, exactly as one that leaves it less responsive or less accessible is. It does
not cover text, badges, figures, menus and controls that do no job for the person; those are
deleted, and the deletion is the fix (`references/review/01-universal-rubric.md` § Finding
format).

| Removed (tell) | Replacement device, same job |
|---|---|
| Gradient hero (C5, C6, V5) | One committed brand field, a photograph or product shot or subject artefact, and atmosphere under `0.05` (design/10 § 3) |
| Card-everything (L5, S3, Strongest-10 #1) | Sections separated by measured tone shifts, plus ONE framed panel with a real edge where the grouping is interactive |
| Uniform `shadow-sm` (C12, D3) | A three-level elevation scale with measured boundaries; a rim in dark (section 5) |
| Pulsing live dot (V11) | Content-borne liveness: rows arriving, a live timestamp, a count that changes |
| Coloured left border on every row (V3, V2) | A selected-state fill, an icon, or a heading device on the rows that mean something |
| Frosted sticky nav (L6, Strongest-10 #2) | A solid nav on a raised surface with a brand tint, or a sidebar |
| Neon glow (C18) | A rim light plus a tuned drop (design/07 § 1) |
| All-caps tracked eyebrow on every heading (T5, Strongest-10 #4) | Small-caps or weight and colour on the same label; the information stays |
| Icon in a tinted circle (V1, Strongest-10 #6) | Icons at line height in one chosen family, or the domain's real icons |
| Blur blobs (C11) | A photograph, the product, grain under `0.05`, or a solid brand block |
| Counter animating from zero (L9) | The static figure with a sparkline and tabular figures |
| Badge pill above the hero (V4) | The headline itself, and a real "New" state on the thing that is new |
| Bento as the only layout (L3) | A content-justified split; keep one bento where the content has varied importance |
| Marquee logo wall (L8, M4) | A static logo strip at about 40% opacity, colour on hover |
| Wave dividers (L12) | A background tone shift between sections |
| "Most popular" badge (S11, Strongest-10 #5) | The recommended plan elevated by size and position |
| Terminal chrome: mono labels, tracked mono kickers (T13) | The system or brand sans with weight and colour hierarchy; tabular figures on the sans for alignment |
| Default shadcn frame (S1, S2, S3) | The same frame with tuned tokens: a measured edge, a radius language, a brand accent |

When a device in this table has no replacement you can name, the removal is not made; it
goes under Open questions for the owner.

## 7. Where the floor enters the pipeline

| Path | What carries it |
|---|---|
| `design-ui` and the architect | A **substance contract** per screen (accent roles, surface ladder with ratios, edges, focal visual, imagery plan, identity colours) recorded before the taste audit, which reports section 1b |
| `review-ui` and the visual reviewer | The substance pass with `measureSubstance()` numbers pasted into the finding |
| `improve-ui` and the team lead | Every visual device the plan removes names its replacement from section 6; the doctrine audit reports repo rules that enforce flatness |
| The anti-slop auditor | A device that passes S1 to S7 is never filed as a tell on presence; the concentration rule applies. The full flat-terminal signature is V13 |
| The verifier | A recommendation that removes a section 6 device with no replacement is returned as an open question; an elevation or boundary claim without a pixel measurement carries `[unverified: geometry measurement needed]` |

The mechanical craft checks run beside this floor and neither replaces the other: browser-drawn surfaces themed from the palette (`references/aesthetic/03-taste-checklist.md` row 4.11), the display ceiling (`references/design/02-typography.md` § 3), the prose measure (`references/design/12-copy-placement-and-volume.md` § 1), contrast (taste row 1.4) and heading rhythm (`references/design/03-spacing-rhythm.md` § 9). Neither one picks the direction; with both green, the remaining work goes into the committed point of view.

## 8. Cross-references

| Need | File |
|---|---|
| The tells this floor is the counterweight to | `references/catalogue/01-ai-tells.md` (§ How to apply; V13) |
| Subtraction-only smell test, section 1b rows | `references/aesthetic/03-taste-checklist.md` |
| Point of view, the worksheet's substance fields | `references/aesthetic/01-point-of-view.md` § 7 |
| Chroma, ramps, dark-surface craft | `references/design/01-color-oklch.md` |
| Elevation scale, rim light, shadow tuning | `references/design/07-depth-and-overlays.md` |
| Atmosphere recipes, hero focal visual | `references/design/10-hero-and-section-architectures.md` § 3 |
| The type gate that S7 leans on (a display face distinct from the sans, explicit weights) | `references/design/02-typography.md` § 2 |
| Waste, the other floor with a measurement | `references/review/05-density-and-economy.md` |
| Why computed styles cannot see a shadow | `references/review/06-measurement-traps.md` |
| The measurement script | `${CLAUDE_PLUGIN_ROOT}/scripts/measure_substance.js` |
