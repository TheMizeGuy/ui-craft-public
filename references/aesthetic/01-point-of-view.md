---
topic: aesthetic
role: reference
scope: point-of-view
audience: ui-designer
---

# Point of View: The Coherent Set of Decisions That Makes a Product Recognizable

The fix for AI tells is not better CSS on the same structure. It is a coherent set of decisions about colour, type, motion, layout, copy, density and decoration that distinguishes this product from every other one: its point of view (POV).

## 1. What Design Point of View Means

A POV is what someone could describe in one paragraph and predict the rest of the product from. A moodboard, a palette or a font pairing alone does not do that. Examples:

| Product | POV (one paragraph) |
|---------|---------------------|
| **Linear** | Keyboard-first dispatch console for engineering work. Dark warm-graphite ground, tight density, tabular numerals, a custom display cut, one restrained brand purple in marketing and almost none in product. Motion is precise and short. The chrome gets out of the way of the work |
| **Stripe** | Technical-warm financial infrastructure. Restrained palette with the brand purple as accent, generous whitespace, tabular numerals wherever money appears, sans and serif mixed on press, motion as confirmation, a checkout that signals trust |
| **Things 3** | Calm, sentence-case task manager. Humanist sans, soft pastels around one perfect yellow, generous spacing, animation as feedback, no decorative chrome. The serenity is the brand |
| **Notion** | Document as canvas. Calm grey on paper, slash-command first, one accent per workspace, a sidebar that breathes. Colour and chrome are subordinate to the user's content |
| **Arc Browser** | Playful chrome that earns its presence. Command-bar-first navigation, accents mixed per Space, toy-like states inside a serious tool. The chrome is the product |
| **A Wowhead-tier game database** | Reference database built like a premium tool. Boxed panels with real edges over a warm-dark ground, three surface levels you can find without squinting, the game's own rarity and class colours at full saturation because the domain owns that vocabulary, an item icon on every entity row, one gold accent reserved for the primary action and the selected row, a display face with a voice over a workhorse sans. The chrome is furniture, the items are the product |

Each of those settles hundreds of downstream decisions (radii, dialog size, error tone, empty-state copy, dark-mode hue) without listing them.

The test: with the logo removed, would users know which product this is?

## 2. How to Find the POV for a Project

The answers come from the brief, the repo and the visual reference. What they leave open, the designer proposes and marks as proposed.

| # | Question | Example answer |
|---|----------|----------------|
| 1 | Which three adjectives describe the product? Concrete ones: "modern" and "clean" are filler | "Tactical, restrained, dense", "Editorial, warm, generous", "Solid, saturated, structured" |
| 2 | Which existing products inspire it, and which aspect of each? | "One product's keyboard model and another's typographic warmth", not "modern SaaS" |
| 3 | What should it avoid, concretely? | "No glass cards, no centred hero" |
| 4 | How dense is it? Drives scale, padding, line-height | "Dense, like an issue tracker" or "spacious, like a product page" |
| 5 | What tone of voice? Drives microcopy, errors, empty states | "Terse and expert, like good API docs" |
| 6 | Warm or cool? Drives neutrals and accent hue | "Warm, with one cool accent for status" |
| 7 | Do marketing and product share a POV, or split? | "Marketing is editorial, product is tactical" |
| 8 | What is motion for: invisible and functional, expressive, or none? | "Functional except onboarding" |
| 9 | What is decoration for? "Zero" removes every device at once and lands on the flat-terminal default (catalogue V13), so it carries a reason | "Functional only: framed panels, item icons, one saturated accent" |
| 10 | Which one component should be worth a screenshot? | "The dispatch board itself" |
| 11 | What must be present: accent roles, surface levels, edges, focal visual, imagery, identity colours (`references/aesthetic/06-substance-floor.md` § 1)? A brief made only of refusals converges on the flat default | "Gold on the primary action and the selected row, three surface levels, a measured edge on every panel" |
| 12 | Where does prose live (`references/design/12-copy-placement-and-volume.md` § 6)? | "One 22-word lede above the table, methodology in a headed section below" |

Component decisions are checked against the answers. When a good decision contradicts them, revisit the answers.

**The visual reference** does more than any other input: a screenshot, a named product page, or the product's own approved identity. Without one, models collapse toward the same few defaults whatever the subject. Ask for it once. When the owner has none, derive the look from the subject's own world and mark it proposed. The product category is not a source.

### Calibration: the current AI-default looks

Generated design currently clusters around six looks:

1. **The tasteful default**: a warm cream ground (near `#F4F1EA`), a high-contrast serif display and a terracotta or sage accent. The terracotta often lands near `#D97757`; recognise it by hue (OKLCH 25 to 50 at chroma 0.12 or more) beside a serif display face. `references/catalogue/01-ai-tells.md` dissects it.
2. **One acid accent**: a near-black ground with a single bright green or vermilion.
3. **The broadsheet**: hairline rules, zero radius, dense newspaper columns.
4. **The card kit**: identical rounded cards, one radius, one soft grey `rgba(0,0,0,.1)` shadow, gradient washes standing in for a composition.
5. **Template chrome**: a tracked all-caps eyebrow above every heading, `A · B · C` meta strings, `WORD — fragment` labels, a shelf-picked near-black (`#0B0B0B`, `#111`), mono on small data labels, `→` after link text (catalogue T15, T5, T13).
6. **The flat terminal** (catalogue V13): no elevation, one hairline for every boundary, the accent stripped back to status colour, the system stack at default weights. It is what looks 1 to 5 become when they are cleared by deletion.

All six suit some briefs. They are defaults because they appear whatever the subject is. Where the brief pins a direction, the brief's own words always win, including when it asks for one of these; where an axis is free, spend the freedom on something of the subject's. Looks 1 to 5 fail by excess and look 6 by absence, so moving from one toward the other escapes nothing (`references/aesthetic/06-substance-floor.md` § 1).

## 3. Four POV Templates (worked examples, never a routing target)

Each shows what a complete, coherent POV looks like in tokens, in both schemes. They are used when the brief or the owner's reference imagery asks for that look by name. Density, data volume, audience, entity rows and an existing dark theme do not select one, and a design still has to make the look its own.

**Collision notes.** Templates B and C each satisfy the catalogue's two-of-three Tasteful Default rule (cream or paper plus serif; cream plus moss). Change one axis (cool paper for B, a subject-derived accent for C) or mark the token block `anti-slop-allow: <reason>` so the auditor grades it as a choice.

**Both schemes, authored independently.** The counterpart column follows the rules in `references/design/01-color-oklch.md` § 5 rather than inverting L. Wire the two columns once, at the root:

```css
:root {
  color-scheme: light dark;
  --bg-base:   light-dark(oklch(0.965 0.004 270), oklch(0.13 0.005 270));
  --text-1:    light-dark(oklch(0.22  0.010 270), oklch(0.95 0.005  90));
  /* ...one line per token, light value first... */
}
/* Manual override, read by the pre-hydration script */
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

**Contrast is stated.** Each text token carries its computed WCAG 2.x ratio against that scheme's base surface. Text tiers clear 4.5:1; a token that does not is labelled non-text and carries fills and rules only.

**Typefaces, for every template.** Mono is for code, logs, raw payloads and literal identifiers. Digits align through tabular figures (`font-variant-numeric: tabular-nums`) on the sans, and hierarchy comes from weight and colour. The platform system stack is the house voice for UI and dense text, and it counts as a type decision only with a distinct `--font-display`, an explicit heading weight and tracking, and three weights or optical sizes in use (`references/design/02-typography.md` § 2). Poppins, or the brand's own display face, carries headline moments. The font rows below apply when a project defines its own voice.

### Template A: Tactical Operator

POV: Linear, Things, Arc. Dense, keyboard-first, restrained accent. The user is an operator, not an audience. Dark is the primary scheme.

| Token | Dark (primary) | Light (counterpart) |
|-------|----------------|---------------------|
| Background base | `oklch(0.13 0.005 270)` warm-graphite | `oklch(0.965 0.004 270)` cool paper |
| Surface 1 | `oklch(0.16 0.006 270)` | `oklch(0.99 0.003 270)` |
| Surface 2 (elevated) | `oklch(0.19 0.007 270)` | `oklch(0.995 0.002 270)` plus a tuned shadow |
| Border | `oklch(0.25 0.008 270)` 1px | `oklch(0.88 0.006 270)` 1px |
| Text primary | `oklch(0.95 0.005 90)` warm-paper -- 17.4:1 | `oklch(0.22 0.010 270)` -- 15.7:1 |
| Text secondary | `oklch(0.65 0.01 90)` -- 6.2:1 | `oklch(0.45 0.012 270)` -- 6.7:1 |
| Text tertiary | `oklch(0.58 0.01 90)` -- 4.7:1 | `oklch(0.51 0.012 270)` -- 5.2:1 |
| Accent | `oklch(0.7 0.16 60)` amber-signal -- 7.2:1; the primary action, plus the current row or selected tab, one of them a fill | `oklch(0.52 0.12 60)` -- 5.2:1 |
| Status alert | `oklch(0.62 0.22 25)` blood-red -- 5.0:1; destructive confirms and outage only | `oklch(0.52 0.20 25)` -- 5.5:1 |
| Status ok | `oklch(0.7 0.13 145)` muted forest -- 7.9:1 | `oklch(0.50 0.12 145)` -- 5.1:1 |
| Display font | Söhne Variable or a condensed grotesque at 600-650 with tight negative tracking | same |
| Body font | Söhne Variable, or a tuned DM Sans or Plus Jakarta Sans at 450-550, tabular figures on numerals. A text cut, because display cuts degrade at the 14px body floor (12-13px for secondary metadata only; body under 16px carries `anti-slop-allow: dense operator UI`, catalogue T12) | same |
| Modular scale | 1.2 (12 -> 14 -> 17 -> 20 -> 24 -> 29 -> 35) |
| Spacing and density | 4-8-12-16-24-32-48-72; 32px table rows, 12-14px between sections |
| Radius | `0` or `2px` |
| Motion | 100-180ms, ease-out, no bounce; spring only on drag |
| Decoration | Refuses gradients, blobs, tinted icon ovals and a keyline on every row. Requires a 1px panel edge clearing 1.3:1 against both surfaces it separates, the three levels verified in pixels, and icons at line height in one family |

Components: a borderless filled button that shifts brightness on hover; a card carried by the surface-2 tint, its measured edge and a warm `inset 0 1px 0` rim in dark; an input with a bottom border that becomes a 2px accent on focus; a modal that slides from the right or sits centred with a hairline.

### Template B: Editorial Magazine

POV: Stripe Press, a product-story page, a well-made personal site. Generous whitespace, serif and sans mixed, large type, asymmetric composition. The page is a publication. Light is the primary scheme.

| Token | Light (primary) | Dark (counterpart) |
|-------|-----------------|--------------------|
| Background base | `oklch(0.985 0.005 90)` warm-paper | `oklch(0.16 0.004 90)` warm ink |
| Surface 1 (editorial needs no elevation) | same as base | same as base |
| Border | `oklch(0.85 0.005 90)` hairline at column edges | `oklch(0.28 0.005 90)` |
| Text primary | `oklch(0.18 0.01 280)` ink-cool -- 18.0:1 | `oklch(0.93 0.006 90)` -- 15.8:1 |
| Text secondary | `oklch(0.42 0.01 280)` -- 8.1:1 | `oklch(0.72 0.008 280)` -- 7.8:1 |
| Text tertiary | `oklch(0.52 0.01 280)` -- 5.3:1 | `oklch(0.60 0.008 280)` -- 4.9:1 |
| Accent | `oklch(0.55 0.18 25)` warm terracotta -- 5.1:1; one-colour punctuation, in at least two roles on first paint | `oklch(0.70 0.15 25)` -- 6.8:1 |
| Display serif | GT Sectra, Editorial New, Source Serif: a serif with personality | same |
| Body | Source Serif 4, Charter or Tiempos Text for long form; GT America, ABC Diatype or Söhne Buch for UI |
| Overline | small-caps through `font-feature-settings: 'smcp'` |
| Modular scale | 1.333 (perfect fourth) |
| Spacing and density | 16-24-40-64-96-144, 80px and up at section breaks; line-height 1.6 body, 1.1 display; 65ch measure |
| Radius | `0`, or `4px` on non-content surfaces |
| Motion | View Transitions between pages, 200-300ms ease-in-out |
| Decoration | One distinctive device: a drop cap, a coloured margin, a page-number marker. Requires a real image or figure every two sections and a focal visual in the first viewport (`references/aesthetic/06-substance-floor.md` S5, S6) |

Components: a left-aligned hero with a three-line headline at 56-72px and a 24px subhead; an article body at 65ch with a drop cap and attributed pull-quotes; a footer of one nav row, date and attribution.

### Template C: Workshop / Crafted

POV: Figma, Notion Calendar, Bear Notes. Warm neutrals, small functional details, hand-tuned density, tactile interactions. The user is a craftsperson and the tool feels touchable. Light is the primary scheme.

| Token | Light (primary) | Dark (counterpart) |
|-------|-----------------|--------------------|
| Background base | `oklch(0.97 0.008 80)` warm-cream | `oklch(0.18 0.008 80)` warm-dark |
| Surface 1 | `oklch(0.99 0.005 80)` paper | `oklch(0.22 0.008 80)` |
| Surface 2 (recess) | `oklch(0.94 0.01 80)` | `oklch(0.15 0.008 80)` |
| Border | `oklch(0.88 0.008 80)` 1px | `oklch(0.30 0.008 80)` 1px |
| Text primary | `oklch(0.22 0.01 60)` warm-ink -- 15.9:1 | `oklch(0.93 0.008 60)` -- 15.3:1 |
| Text secondary | `oklch(0.45 0.01 60)` -- 6.8:1 | `oklch(0.70 0.01 60)` -- 7.0:1 |
| Text tertiary | `oklch(0.52 0.01 60)` -- 5.1:1 | `oklch(0.62 0.01 60)` -- 5.2:1 |
| Accent | `oklch(0.5 0.13 145)` workshop-moss -- 5.2:1; the primary action and the selected item | `oklch(0.68 0.12 145)` -- 6.9:1 |
| Accent secondary | `oklch(0.65 0.16 50)` honey -- **3.1:1, non-text only**: fills, chips and rules | `oklch(0.75 0.14 50)` -- 8.1:1, clears text use |
| Display font | A warm humanist sans: Söhne Buch, GT Walsheim, Untitled Sans | same |
| Body font | The system UI stack, tuned (`references/design/02-typography.md` § 2) | same |
| Modular scale | 1.25 (major third) |
| Spacing and density | 4-6-8-12-16-24-32-48; 36px rows, 16-24px section gaps |
| Radius | `6px` throughout |
| Motion | Spring on drag and toggle (tension 170, friction 26), instant on click |
| Decoration | Functional detail: an inner shadow on inputs, hand-tuned focus rings. Requires the three levels (base, paper, recess) with each boundary measured; warm neutrals alone are not a design |

Components: a button with a warm border and a subtle lift on hover; a toggle with a sprung thumb; a recessed card with a hairline; a paper input with an inner shadow and a 2px accent on focus.

### Template D: Restrained Premium Reference

POV: Robinhood, a Wowhead-tier game database, Apple's product pages. Restrained and rich at once: boxed panels with real edges, a saturated brand colour that is visibly present and means something, the domain's identity colours at full strength, an icon on every entity. The user is a returning expert who stays because the tool feels built. Dark is the primary scheme.

| Token | Dark (primary) | Light (counterpart) |
|-------|----------------|---------------------|
| Background base | `oklch(0.16 0.012 75)` warm-dark, hue carried from the accent | `oklch(0.94 0.006 85)` warm paper ground |
| Surface 1 (panel) | `oklch(0.21 0.013 75)` -- 1.16:1 against base | `oklch(0.985 0.004 85)` -- 1.12:1 against base, so the panel edge carries the boundary |
| Surface 2 (raised, hover, popover) | `oklch(0.26 0.014 75)` -- 1.18:1 against surface 1 | `oklch(0.995 0.003 85)` plus the contact shadow from `references/design/07-depth-and-overlays.md` § 1 |
| Panel edge | `oklch(0.30 0.012 75)` 1px -- 1.36:1 against the panel, 1.58:1 against the page | `oklch(0.84 0.009 85)` 1px -- 1.31:1 against the page, 1.47:1 against the panel |
| Top rim (dark only) | `inset 0 1px 0 oklch(0.55 0.02 85 / 0.30)` on raised panels -- 1.45:1 against the panel it tops | light mode gets the drop instead |
| Text primary | `oklch(0.95 0.008 85)` -- 13.0:1 | `oklch(0.20 0.014 75)` -- 11.3:1 |
| Text secondary | `oklch(0.72 0.012 85)` -- 6.9:1 | `oklch(0.38 0.012 75)` -- 6.0:1 |
| Text tertiary | `oklch(0.60 0.012 85)` -- 4.7:1 | `oklch(0.45 0.012 75)` -- 4.6:1 |
| Accent (gold) | `oklch(0.78 0.15 85)` -- 8.2:1 | `oklch(0.6 0.13 85)` -- 3.1:1, **non-text**: fills, rules, the selected-row edge, with dark ink on the gold fill |
| Accent roles | Primary action, current tab or selected row, focus ring, the screen's key figure: at least two on first paint, one of them a fill | same |
| Identity ramp (rarity, class, tier, category) | Canonical saturation: `oklch(0.72 0.17 145)`, `oklch(0.70 0.15 250)`, `oklch(0.65 0.20 305)`, `oklch(0.72 0.17 60)` -- 5.5:1 to 6.9:1 | the same hues at L 0.42-0.46 and the same chroma -- 4.5:1 to 5.2:1 |
| Status | Red `oklch(0.62 0.22 25)` -- 5.0:1, green `oklch(0.7 0.13 145)` -- 7.9:1, kept apart from the identity ramp | `oklch(0.52 0.20 25)` -- 5.5:1, `oklch(0.50 0.12 145)` -- 5.1:1 |
| Entity icon frame | 28px icon in a 1px frame of the entity's identity hue, 4px radius, on surface 2. The frame encodes identity, which separates it from the tinted-oval tell (catalogue V1) | same, at the light value |
| Display font | A face distinct from the body sans: Poppins for the elegant register, Plus Jakarta Sans or Söhne Breit for the tool register, at 600, 550 and 500 | same |
| Body font | System stack or a workhorse sans at 450 body, 550 emphasis, tabular figures on numeric columns | same |
| Modular scale | 1.25, with the screen's primary figure or heading at 2.5x the body step or more (`references/design/02-typography.md` § 3) |
| Spacing and density | 4-8-12-16-20-24-32-48; 34px entity rows, 20px panel padding, 32px between sections |
| Radius | `6px` on panels, controls and the icon frame, `8px` on the outer page card |
| Motion | 120-200ms ease-out; the raised button drops 0.5px on press |
| Decoration | Refuses gradient washes, blur blobs, pulse dots, per-row keylines and tinted icon ovals. Requires the panel edge, the dark rim, the three levels, the accent roles, the identity ramp at full chroma and an icon on every entity row (`references/aesthetic/06-substance-floor.md` § 1, § 4) |

Components: a framed panel with the edge on four sides and the rim or contact shadow; an entity row with its framed icon at the inline start, the name in the identity hue, and a selected state of gold fill plus a 2px inline-start edge; the raised primary button from `references/design/07-depth-and-overlays.md` § 1 in gold; section tabs that sit on the panel's top edge, the active one joined to the panel it opens.

## 4. Committing to the POV

Every component reflects it: buttons, dialogs, forms, tables, errors, toasts, empty states, loading, settings.

| Discipline | Detail |
|------------|--------|
| Tokens carry it | Colours, spacing and type are tokens, and kit primitives are recomposed to use them |
| Patterns propagate | Hover on cards matches hover on buttons; the radius on inputs matches the radius on buttons |
| Copy carries it too | "Save and continue", "Publish article" and "Save changes" belong to three different products (`references/design/08-ux-writing.md`) |
| Empty, error and loading states | Half the proof of a POV. Defaults skip them |
| The hero is a thesis | Open with the most characteristic thing in the subject's world: a headline, an image, a live demo, an interactive moment. A big number with a small label and supporting stats is the template answer, right only when it is truly the best one |
| Structure is information | Numbering, eyebrows, dividers and labels say something true about the content. 01 / 02 / 03 belongs on a sequence whose order the reader needs |
| Boldness in one place | One element is memorable and what surrounds it is quiet. Taking no risk is a risk too |
| Material at full strength | Surface levels, edges, accent roles and icons are what the product is made of, not rivals for the focal budget. A reading view, a media or map canvas or a print sheet may quiet them and names what carries grouping instead (`references/aesthetic/06-substance-floor.md` § 6) |

## 5. When to Break Your Own POV

A rare, justified break reinforces the system. Record it in the design notes.

| Justified break | Why |
|-----------------|-----|
| Destructive confirm | More contrast, larger target and more space slow the user down |
| Marketing pages | May be editorial beside a tactical product |
| Onboarding, first-run empty states | Friendlier tone, more illustration and air |
| Error pages | Personality and warmth even in a restrained product |

A trend, a holiday theme or one flashy card to stand out is not a reason.

## 6. POV Evolution

The first version fixes the anchor decisions (primary scheme, density, accent hue, type system) and ships something coherent. Edge cases then teach the POV, and new components start to follow it unprompted. Anchors rarely change; a major shift spreads over several releases.

## 7. POV Worksheet (Use Before Designing)

Fill this before designing. It is saved in the project as `design/POV.md`, and later passes start from it.

```markdown
# Project POV

## Three adjectives
[ , , ]

## Visual reference (owner-approved, or proposed from the subject)
[screenshot path | named product page | "the product's existing identity as of <commit>" | proposed: <the subject-world anchor>]

## Aesthetic anchors (specific products + which aspect)
- [Product]: [aspect we're borrowing]
- [Product]: [aspect we're borrowing]

## Banned (concrete)
- [no X]
- [no Y]

## Must be present (substance floor: references/aesthetic/06-substance-floor.md section 1)
- Accent roles: [primary action | current or selected | focus ring | key figure], at least one a fill
- Surface ladder: [how many levels, and the measured ratio at each boundary]
- Edges: [which containers carry a real edge, and what it measures]
- Focal visual per screen: [what it is on each screen]
- Imagery and entity icons: [what the domain has, and where it renders]
- Identity colours: [the vocabulary and its canonical values, or "none"]

## Copy map (where prose lives: references/design/12-copy-placement-and-volume.md section 6)
- Lede above the primary content: [word count, or none]
- Everything else: [headed section below | behind a disclosure | its own route]
- Measure: [45-75ch on every prose block]

## Density
[information-dense | medium | spacious]

## Tone
[terse | warm | expert | peer]

## Marketing vs Product
[same POV | split: marketing X, product Y]

## Motion
[invisible-functional | expressive | none]

## Decoration
[zero | functional-only | expressive]

## Screenshot-shareable hero
[the one component that must be the strongest]

## Anchor decisions (the ones we won't change without re-deciding the whole system)
- [decision]
- [decision]
- [decision]
```

## 8. Cross-References

| Need | File |
|------|------|
| The catalog of patterns to avoid | `references/catalogue/01-ai-tells.md` |
| Distinctive systems to study (which POV they exemplify) | `references/aesthetic/02-distinctive-systems.md` |
| Pre-ship audit | `references/aesthetic/03-taste-checklist.md` |
| Token architecture (OKLCH, light-dark, container queries) | `references/design/01-color-oklch.md` + `references/architecture/03-styling-architecture.md` |
