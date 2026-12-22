---
topic: review
role: reference
scope: measurement-traps
audience: ui-reviewer
---

# Measurement Traps: When the Harness Lies

`review/02-evidence-pipeline.md` says which evidence a finding needs. This file is about evidence
that *looks* collected and is wrong: each trap below produces a confident, plausible, false result.

The rule behind them: before the readings of a harness you built for this review count, break the
thing it measures once and see the number move. A DOM or native reading, a CI layout record and a
distance read off a full-size capture need no such proof (`review/02-evidence-pipeline.md`
§ Geometry evidence rule).

## 1. `getComputedStyle` does not normalise modern colour

Chrome serialises `oklch()` back as `oklch()`. A contrast audit that regex-matches `rgb(...)` out of
computed styles will parse `oklch(0.963 0.009 84)` as `rgb(0.963, 0.009, 84)`, a near-black, and
report **every node on the page at the same wrong ratio**. The number is uniform and plausible,
which is why it survives review.

**Measure the pixels instead.** Paint the resolved colour to a canvas and read it back:

```js
const el = document.querySelector(sel);
const cs = getComputedStyle(el);
// paint fg on bg, read actual sRGB: works for oklch/lab/color-mix/relative colour alike
ctx.fillStyle = cs.backgroundColor; ctx.fillRect(0, 0, 1, 1);
const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;   // un-premultiply if alpha < 255
```

## 2. Changing styles after load does not re-run resource selection

To test how an image behaves at an enlarged root font size, the obvious move is to set
`document.documentElement.style.fontSize = '24px'` and re-read `currentSrc`. It will not have
changed: the browser resolved `sizes` and picked a candidate *during parse*, long before your
script ran. A real bug and a real fix then report identically, so the reading can convince you a fix
works when it does nothing.

**Bake the condition in before parse**: emit a page variant with the root size in a `<style>` in the
head, or use an init script that runs before document scripts. Then compare.

(Font-relative units in `sizes` resolve against the initial 16px, because selection can run before
stylesheets apply, so a `rem` there does not follow the root size either.)

Same family: `matchMedia` breakpoints, `prefers-*` media queries, and container queries all need the
condition present at load, not injected after.

## 3. Verify the harness is talking to your server

A local preview on a well-known port can collide with something already listening. `curl` will
happily return `200` from the *other* process, and every conclusion drawn from it is about someone
else's content.

Tell: results that make no sense in a specific way, such as every asset returning `text/html`, or no
headers you configured appearing at all.

```sh
lsof -nP -iTCP:$PORT -sTCP:LISTEN     # confirm the PID is yours before measuring
```

Pick a free port programmatically rather than hard-coding one.

## 4. Config validators check syntax, not behaviour

`caddy validate`, `nginx -t` and friends prove the file *parses*. They say nothing about which
requests match which rule. A path-matched header directive, for instance, applies at write time
regardless of status, so a long `max-age` scoped to a directory also stamps itself on **404s** from
that directory, and a shared cache can then pin a missing file for the full duration.

**Serve the real config against a fixture tree and curl both a present and a deliberately absent
path**, comparing full response headers. That is the only thing that proves matcher coverage.

## 5. Element rects hide text misalignment

Two flex items can have identical bounding boxes and still render their text on different baselines,
because one child centres its content and the sibling does not. Measuring the *elements* shows
`[44, 44]` and looks fine.

**Measure the text.** A `Range` over the node contents gives the actual glyph box:

```js
const r = document.createRange(); r.selectNodeContents(el);
const top = r.getBoundingClientRect().top;   // compare across siblings
```

The usual cause is a minimum touch target added to *one* of two items under a default
`align-items: stretch`: both boxes measure 44px tall and one text sits 10px higher.

Related: measuring real characters-per-line needs the same technique: a `ch` unit is the width of
`0` in the current face, not the width of an average character, so a block "capped at 68ch" can hold 90 to 107 real characters. Walk the text node character by character with a `Range`, group by rect
top, and count.

## 6. Reviewer-proposed thresholds must be validated against the passing corpus

A reviewer suggesting "fail if the metric exceeds 6" has usually not run it against your data. Check
the threshold against material that is known-good *before* adopting it. Otherwise you install a guard
that fails on everything, permanently.

## 7. A guard that has never failed is not evidence

After writing any check, **restore the defect and confirm the check fails, naming the right thing**,
then restore the fix. Guards that pass while the thing they guard is broken look like these:

- a literal-absence check that scanned a different region of the file than the one it guarded;
- a fixture test that was skipped in CI because it keyed off an untracked archive, so it passed by
  *absence*;
- an ordering test that asserted only that unrelated files survived, so a fully torn output set
  passed it.

Two rules follow:

**Assert the invariant, not a proxy for it.** "The orphan files still exist" is not "the output set
is intact".

**Watch out for the mock that patches the error path too.** Injecting a failure into the same method
the recovery uses means the rollback cannot run, and the test fails against correct code. Fail
*once*, the way a transient actually does.
