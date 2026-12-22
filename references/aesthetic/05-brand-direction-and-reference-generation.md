---
topic: aesthetic
role: reference
scope: brand-direction-reference-generation
audience: ui-designer
---

# Brand Direction and Reference Generation

Art direction for two pre-design lanes: generating design-reference imagery (section mockups a builder can code from) and directing brand identity output (logo systems, brand boards). Both commit to a specific direction before any UI is built, because an unspecified generation request returns the median of the training data. No lane here writes code.

Adapted from [VibeCurb](https://github.com/Yu-369/VibeCurb) (MIT, Copyright (c) 2026 Yu-369), curated and merged with this library's conventions. The POV commitment this feeds is owned by `aesthetic/01-point-of-view.md`; style families and pairings by `aesthetic/04-style-taxonomy.md`.

## 1. The commitment engine

For each axis, pick one option and commit, with picks that agree with each other (a quiet, neutral theme with compressed industrial display type contradicts itself). Declare the direction in two or three lines before generating anything. Where the brief is silent, decide from context; where it is genuinely ambiguous, ask one question that pins the subject: the brand name, its one-line value, and the concrete world the product lives in. Derive dark or light, editorial or cinematic, from the answer.

## 2. Design-reference generation

**One horizontal image per section**, generated separately and announced ("Section 3 of 7: Features"): a single tall page image loses the detail a builder needs. Each image is ready to implement from, so that layout, hierarchy, spacing, type scale and palette can be read off it (`design/11-image-to-code-replication.md`). Mood art does not do that job.

**Vary the composition.** Generation falls back to text on the left and an image on the right. Give each section its own anchor (centred statement, top-left lead, bottom-left over image, centred low, off-grid offset, stacked centre, image as canvas), at least three across a page and none repeated on neighbours, and vary the background treatment the same way (solid with an inline asset, texture, full-bleed with a tonal overlay, side image, duotone, colour-blocked diptych). One palette threads every section.

**Name what it is not.** Image generation collapses into the same five defaults: purple or blue glow heroes, floating translucent blobs, stacks of dashboard cards, centred text over a gradient, stock business photography. Every prompt carries a short block ruling out the ones this brief is close to, beside a concrete description of what it is. An image that would fail `catalogue/01-ai-tells.md` is not a target to hand a builder.

**Every section has a conversion job** -- hook, prove, educate, or convert -- and the sections together answer the objection sequence in `design/10-hero-and-section-architectures.md` §4, in whatever order the chosen landing structure puts them (`aesthetic/04-style-taxonomy.md` §3). A reference image that is beautiful but implies no reading order or action has failed as a reference.

## 3. Brand direction: the mark

**Symbol from meaning.** Derive the mark from the product's core verb: build -> scaffold/frame/cursor; protect -> boundary/iris/seal; connect -> node/bridge/thread; analyze -> lens/trace/spectrum; automate -> loop/relay/rhythm; speak -> waveform/pulse; organize -> grid/index/dial. A logo that does not connect to the brand idea is a clip-art icon with a name next to it.

**The reduction ladder.** Meaning sentence -> 3-5 candidate shapes (each tied to a word in the sentence) -> compress the strongest until only essential geometry remains -> optional letter integration (the letter must modify the shape, not sit beside it; a pure symbol beats a forced monogram) -> system test. Generated marks fail by ADDING elements; the ladder forces removal.

**Tests a mark has to pass:**

| Test | Pass condition |
|---|---|
| 3-primitive cap | Constructible from at most 3 geometric primitives |
| Favicon test | Recognizable and distinct at 16x16 |
| One-sentence geometry | "It's a [shape] [operation] a [shape]" -- no comma splice |
| Inversion test | Identical read black-on-white and white-on-black; no color-dependent form |
| Wordmark pairing | Sits cleanly beside the name in the chosen face |
| Pattern tile | Tiles as a repeating pattern without collapsing into noise |

**The generated-logo defaults** to steer away from: brain or neuron networks (the most common), globe with swoosh, shield with wings, interlocking rings, infinity symbols, sparkle bursts, chrome 3D rendering, marks that depend on a gradient, hairlines that vanish when small, crests past three elements, arbitrary letterform distortion.

**Consistency across a board: freeze the geometry.** Multi-panel brand output drifts -- the mark gains petals between panels. Write one exact geometric sentence ("exactly four identical rounded squares in a plus formation, overlapping at corners, top-left and bottom-right in #FF7A00") and repeat it verbatim in every panel assignment, with an explicit global identical-in-every-panel instruction. Exact counts ("exactly 4"), named arrangement, hex-coded colors. Vague descriptions invite per-panel reinterpretation.

## 4. Brand boards

A brand board is a visual argument, not a moodboard: one committed direction explored across applications, never a comparison of options. Five rhetorical roles, all present: **Anchor** (the mark at rest, maximum negative space -- exactly one panel, position one), **Proof** (the brand on real surfaces: screen, card, packaging -- 2-3 panels), **System** (the visible rules: color relationships, type hierarchy -- 1-2 panels), **World** (atmosphere -- exactly one), **Signal** (one piece of language in the brand's voice -- exactly one). Loud and quiet panels alternate, and premium detail is discovered rather than announced: three to five small details across the whole board (page numbers, small-caps labels, low-opacity construction lines).

One or two accents, hex-specified and repeated across panels, since one appearance is not a system. A tagline under 8 words, in the same plain vocabulary as the UI copy.

## 5. Handoff

The output of either lane feeds forward: reference images go to `design/11-image-to-code-replication.md` for faithful implementation; the committed direction (palette hexes, converted to OKLCH at the token boundary, type character, mood) seeds the token system via `design/01-color-oklch.md` and `design/02-typography.md`; and the POV sentence the direction implies gets recorded per `aesthetic/01-point-of-view.md` so every later decision can be checked against it.

## See also

- `references/aesthetic/02-distinctive-systems.md` -- what committed systems look like
- `references/design/10-hero-and-section-architectures.md` -- the section grammar reference images should depict
