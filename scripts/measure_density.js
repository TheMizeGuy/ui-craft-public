/**
 * Measure the density-and-economy dimension on a live page, and grade it.
 *
 * WHY THIS IS A SCRIPT AND NOT A CHECKLIST. Waste renders perfectly. Nothing
 * clips, nothing overlaps, nothing scrolls sideways — so a reviewer reading for
 * an impression has nothing to point at, and "this feels empty" is dismissed as
 * taste, which is exactly how five defects of this class cleared eight
 * specialist reviews and 121 pull-request findings on one dashboard. A
 * percentage and a pixel count cannot be waved off. Paste the output into the
 * finding.
 *
 * The same mechanism applies to copy PLACEMENT, which this script also measures.
 * "There is a wall of text at the top" reads as a writing preference until the
 * number sits beside it: 312 words of running prose above the table, four of
 * them orphan paragraphs under no heading.
 *
 * Thresholds and the reasoning behind each: references/review/05-density-and-economy.md
 * Placement doctrine and the per-surface budgets: references/design/12-copy-placement-and-volume.md
 *
 * Covers: viewport utilisation (HIGH and MEDIUM bands), page economy (screens vs
 * disclosures, section share), copy VOLUME against the calling surface's budget,
 * copy PLACEMENT (words before the primary content, paragraphs in the hero, orphan
 * paragraphs, text-only section runs, third-party slot reflow), the SHELL rows
 * from usability/05 (prose wedged between two controls, tab strips wrapping to a
 * second row, destinations held by both the top bar and the rail), row-action
 * distance, and slack-hoarding CANDIDATES (pointers, never verdicts). Checked by
 * hand, not here: duplicate entity lists, controls more than 400px apart,
 * administrative content above the task, primary/destructive action rank.
 *
 * EVERY NUMBER HERE IS A CEILING. There is no minimum word count, no minimum
 * paragraph length and no minimum section count anywhere in this file. A floor is
 * a padding generator: every attempt to cut copy turns the gate red (design/12
 * section 3). A section with zero words is never a finding.
 *
 * Usage (Playwright / CDP / devtools console) — evaluate this file's contents,
 * then call it. It returns a plain object and also prints a readable report.
 *
 *   const report = measureDensity();                        // control surface, whole page
 *   const report = measureDensity({ surface: 'content' });  // entity / reference page
 *   const report = measureDensity({ root: '#app', surface: 'marketing' });
 *
 * `surface` selects the design/12 section 3 budget and defaults to 'control':
 *   control   — dashboard, settings, form, admin. Lede 25 words, paragraph 30.
 *   content   — entity page, database page, guide index. Lede 40, paragraph 60.
 *   marketing — landing and campaign pages. Lede 25, paragraph 50.
 *   article   — documentation and long-form. No volume bar; placement still binds.
 *
 * Usage (Playwright MCP):
 *   browser_evaluate with function: () => { <paste file>; return measureDensity(); }
 *
 * It reads the DOM only. Nothing is mutated, nothing is navigated.
 */

// design/12 section 3. `lede` is the ceiling on running prose above the primary
// content; `paragraph` is the ceiling on any one visible paragraph. `Infinity`
// means the surface has no volume bar, never that it has no placement rules.
const DENSITY_SURFACE_BUDGETS = {
  control: { lede: 25, paragraph: 30, label: 'control surface' },
  content: { lede: 40, paragraph: 60, label: 'content or reference page' },
  marketing: { lede: 25, paragraph: 50, label: 'marketing page' },
  article: { lede: Infinity, paragraph: Infinity, label: 'article or documentation' },
};

function measureDensity(options = {}) {
  const {
    // The element that holds the page's own content. `main` is the usual
    // answer; pass a selector when the app puts its content elsewhere.
    root = 'main',
    // Which design/12 section 3 budget applies. See the header comment.
    surface = 'control',
    // A visible paragraph over its surface's budget. Overrides the budget.
    proseLimit,
    // Running prose above the primary content. Overrides the budget.
    ledeLimit,
    // Utilisation below this, with no second column, is a HIGH finding.
    utilisationFloor = 60,
    // Utilisation between the floor and this, with no justification, is MEDIUM.
    utilisationMedium = 75,
    // A row action further than this from its row's identity is HIGH.
    actionGapLimit = 800,
    // One orphan this long is a finding on its own (design/12 section 7, W12).
    orphanWordLimit = 60,
    // A run of this many consecutive text-only sections is L14.
    textOnlyRunLimit = 3,
    // Below this a `p` is component text (a caption, a helper, a card line),
    // not running prose. The placement rules govern prose, not labels.
    proseWordFloor = 12,
  } = options;

  const budget = DENSITY_SURFACE_BUDGETS[surface] || DENSITY_SURFACE_BUDGETS.control;
  const paragraphLimit = proseLimit === undefined ? budget.paragraph : proseLimit;
  const ledeBudget = ledeLimit === undefined ? budget.lede : ledeLimit;

  const px = (n) => Math.round(n);
  const box = (el) => el.getBoundingClientRect();
  const visible = (el) => {
    const r = box(el);
    if (!r.width || !r.height) return false;
    if (el.checkVisibility) {
      return el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true });
    }
    if (getComputedStyle(el).visibility !== 'visible') return false;
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.opacity === '0' || cs.contentVisibility === 'hidden') return false;
    }
    return true;
  };
  const disclosureBody = (el) => !!el.closest('details') && !el.closest('details > summary');
  // innerText includes transparent descendants and open disclosure bodies.
  const textCache = new WeakMap();
  const renderedText = (el, until = null) => {
    if (!until && textCache.has(el)) return textCache.get(el);
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.opacity === '0' || cs.contentVisibility === 'hidden') return '';
    if (el.matches('br')) return ' ';
    if (el.matches('details')) {
      const summary = el.querySelector(':scope > summary');
      return summary ? renderedText(summary) : '';
    }
    let value = '';
    for (const child of el.childNodes) {
      if (child === until) break;
      if (child.nodeType === Node.TEXT_NODE && cs.visibility === 'visible') value += child.data;
      if (child.nodeType !== Node.ELEMENT_NODE) continue;
      if (until && child.contains(until)) {
        value += renderedText(child, until);
        break;
      }
      value += renderedText(child);
    }
    if (cs.display !== 'inline' && cs.display !== 'contents') value = ` ${value} `;
    if (!until) textCache.set(el, value);
    return value;
  };
  const words = (el, until) => renderedText(el, until).trim().split(/\s+/).filter(Boolean).length;
  const prefix = (el) => renderedText(el).trim().replace(/\s+/g, ' ').slice(0, 64);
  const longest = (rows) => rows.reduce((max, p) => Math.max(max, p.words), 0);
  const describe = (el) => {
    if (!el) return null;
    const tag = el.tagName.toLowerCase();
    if (el.id) return `${tag}#${el.id}`;
    const cls = typeof el.className === 'string' ? el.className.trim() : '';
    return cls ? `${tag}.${cls.split(/\s+/)[0]}` : tag;
  };
  // Document order, without relying on the Node constants being in scope.
  const DOCUMENT_POSITION_FOLLOWING = 4;
  const precedes = (a, b) =>
    !!(a.compareDocumentPosition(b) & DOCUMENT_POSITION_FOLLOWING);
  const earliest = (els) =>
    els
      .filter(Boolean)
      .reduce((best, el) => (!best || precedes(el, best) ? el : best), null);

  const roots = [...document.querySelectorAll(root)];
  const content =
    roots.find(visible) || roots[0] ||
    document.querySelector('main') ||
    document.body;
  const viewport = window.innerWidth;
  const pageHeight = document.documentElement.scrollHeight;
  const screens = +(pageHeight / window.innerHeight).toFixed(1);

  // Navigation and advert controls can precede all of the page's own content.
  const CHROME_SEL =
    'nav, [role="navigation"], [role="search"], [aria-label*="breadcrumb" i], [data-nav]';
  // Generic widget names inform the reflow check only.
  const AD_RE = /(^|[^a-z])(ads?|advert(isement)?s?|adsbygoogle|sponsor(ed)?|promo)([^a-z]|$)/i;
  const SLOT_RE = /(^|[^a-z])(embed|widget|slot)([^a-z]|$)/i;
  const matchesRe = (el, re) => {
    const cls = typeof el.className === 'string' ? el.className : '';
    return re.test(cls) || re.test(el.id || '') || re.test(el.getAttribute('aria-label') || '');
  };
  const isAdEl = (el) => el.tagName.toLowerCase() === 'iframe' || matchesRe(el, AD_RE);
  const isSlotEl = (el) => isAdEl(el) || matchesRe(el, SLOT_RE);
  const inSlot = (el) => {
    for (let n = el; n && n !== content; n = n.parentElement) if (isAdEl(n)) return true;
    return false;
  };
  const isChrome = (el) => {
    if (el.closest(CHROME_SEL) || inSlot(el)) return true;
    const label = `${el.getAttribute('aria-label') || ''} ${prefix(el)}`.trim();
    if (label.length > 40) return false;
    return (
      (AD_RE.test(label) && !!el.parentElement?.querySelector(':scope > iframe')) ||
      /^(skip|jump)\s+to\b/i.test(label) ||
      /\b(theme|dark mode|light mode|appearance|language|locale)\b/i.test(label)
    );
  };
  const inContent = (sel) => {
    const matches = [...content.querySelectorAll(sel)];
    if (content.matches(sel)) matches.unshift(content);
    return matches.filter((el) => visible(el) && !disclosureBody(el) && !el.closest(CHROME_SEL) && !inSlot(el));
  };

  // --- sections, by share of the document -----------------------------------
  const sectionEls = [...content.querySelectorAll('section, article')].filter(
    (s) => visible(s) && !disclosureBody(s),
  );
  const sections = sectionEls
    .map((s) => ({
      el: s,
      label: s.id || s.className || s.tagName.toLowerCase(),
      height: px(box(s).height),
      pctOfPage: Math.round((box(s).height / pageHeight) * 100),
    }))
    .sort((a, b) => b.height - a.height);

  const details = [...content.querySelectorAll('details')].filter(visible);
  const disclosures = details.length;
  const disclosuresOpen = details.filter((el) => el.open).length;

  // --- copy: visible paragraphs, disclosure bodies excluded -----------------
  // Excluded on purpose: the bar is not "this page may never explain itself at
  // length", it is "the explanation must not be in the way by default".
  const proseEls = inContent('p, li > span, dd').filter(
    (p) => p.matches('p') || ![...p.querySelectorAll('p')].some(visible),
  );
  const proseCounts = proseEls.map((p) => ({
    el: p,
    words: words(p),
    cls: p.className || p.tagName.toLowerCase(),
    text: prefix(p),
  }));
  const longestParagraph = longest(proseCounts);
  const prose = proseCounts
    .filter((p) => p.words > paragraphLimit)
    .map(({ el, ...rest }) => rest)
    .sort((a, b) => b.words - a.words);
  const totalVisibleWords = words(content);

  // --- placement: what sits above the primary content ------------------------
  // Primary = the thing the page is for. First of: a table, a form, an explicit
  // [data-primary], a grid, a chart root, an entity list, or the first non-chrome
  // interactive control. `article` is taken as primary only on an article surface
  // or when nothing else qualifies, since an <article> wrapper around a dashboard
  // would otherwise report a clean 0 for every page.
  const DATA_SEL = 'table, [role="grid"], [role="table"], [data-chart], .recharts-wrapper';
  const strongPrimary = inContent(`${DATA_SEL}, [data-primary], form, canvas`)[0];
  const entityList = inContent('ul, ol, [role="list"]').find((list) => {
    const items = [...list.children].filter(
      (c) => c.matches('li, [role="listitem"]') && visible(c),
    );
    return items.filter((i) => [...i.querySelectorAll('a[href], h1, h2, h3, h4, img')].some(visible)).length >= 3;
  });
  const firstControl = inContent(
    'button, input, select, textarea, a[href], [role="button"], [role="tab"]',
  ).find((el) => !isChrome(el));
  const articleBody = inContent('article')[0];
  const primary =
    (surface === 'article' && articleBody) ||
    earliest([strongPrimary, entityList, firstControl]) ||
    articleBody ||
    null;
  const primarySelector = primary ? describe(primary) : 'no primary element found';

  // Follow a single data column through full-width wrappers, stopping at a peer panel.
  let column = content;
  const data = inContent(DATA_SEL)[0];
  if (data && (surface === 'control' || surface === 'content')) {
    while (column !== data) {
      const panels = [...column.children].filter(
        (el) => el.matches(`div, section, article, aside, form, ${DATA_SEL}`) &&
          visible(el) && !el.matches(CHROME_SEL) && !inSlot(el) &&
          !['absolute', 'fixed'].includes(getComputedStyle(el).position),
      );
      if (panels.length !== 1 || !panels[0].contains(data)) break;
      column = panels[0];
    }
  }
  const bounds = box(column);
  const contentWidth = px(Math.min(viewport, bounds.width));
  const utilisation = Math.round((contentWidth / viewport) * 100);
  const readingMeasure = surface === 'article' && (!data || proseCounts.length > 0);
  const hasSidebar = [...document.querySelectorAll('aside, [role="complementary"], [data-region="rail"]')].some((el) => {
    if (!visible(el) || column.contains(el) || inSlot(el)) return false;
    const r = box(el);
    return r.right > 0 && r.left < viewport && r.bottom > bounds.top && r.top < bounds.bottom &&
      (r.right <= bounds.left || r.left >= bounds.right);
  });

  // Running prose only: a label, a helper line or a card description is not a
  // paragraph in design/12's sense (section 1).
  const runningProse = proseCounts.filter(
    (p) =>
      p.el.tagName.toLowerCase() === 'p' &&
      p.words >= proseWordFloor &&
      !p.el.closest(
        'figcaption, label, button, td, th, table, form, [role="tooltip"], [role="status"]',
      ) &&
      !isChrome(p.el),
  );
  const proseAbove = primary
    ? runningProse.filter((p) => precedes(p.el, primary) && !primary.contains(p.el))
    : [];
  const wordsBeforePrimary = proseAbove.reduce(
    (sum, p) => sum + (p.el.contains(primary) ? words(p.el, primary) : p.words), 0,
  );

  const HERO_SEL = '[data-hero], [class*="hero" i], [id*="hero" i]';
  const heroParagraphs = runningProse
    .filter((p) => p.el.closest(HERO_SEL))
    .map((p) => ({ words: p.words, text: p.text }));

  // --- orphan paragraphs (W12) ----------------------------------------------
  // A paragraph with no home: no headed section over it, dropped straight into
  // the shell, or sitting between components of another kind. design/12 names
  // that list exactly: a card grid, a table, a form, a toolbar, a chart. A
  // figure or a list beside a paragraph is prose with its own illustration,
  // which is the composition the doctrine asks for, not a defect.
  const COMPONENT_SIBLING_SEL =
    'table, form, [role="grid"], [role="table"], [role="toolbar"], [role="tablist"], canvas, [data-chart], [class*="chart" i]';
  const isCardGrid = (el) => {
    if (!el.children || el.children.length < 3) return false;
    if (el.getAttribute && el.getAttribute('data-grid') !== null) return true;
    const cls = typeof el.className === 'string' ? el.className : '';
    return /\b(grid|cards|tiles)\b/i.test(cls);
  };
  const headedSection = (sec, p) => {
    if (sec.getAttribute('aria-labelledby')) return true;
    return [...sec.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')].some(
      (h) => visible(h) && h.closest('section, article, aside') === sec && precedes(h, p),
    );
  };
  const orphans = runningProse
    .map((p) => {
      const sec = p.el.closest('section, article, aside');
      const parent = p.el.parentElement;
      const parentTag = parent ? parent.tagName.toLowerCase() : '';
      const reasons = [];
      if (sec && content.contains(sec)) {
        if (!headedSection(sec, p.el)) reasons.push('nearest section carries no heading');
      } else if (parentTag === 'main' || parentTag === 'body' || parent === content) {
        reasons.push('dropped straight into the page shell');
      } else {
        reasons.push('no sectioning ancestor');
      }
      if (parent) {
        if ([...parent.children].some((c) =>
          c !== p.el && (c.matches(COMPONENT_SIBLING_SEL) || isCardGrid(c)) && visible(c),
        )) {
          reasons.push('siblings are components of another kind');
        }
      }
      return { words: p.words, text: p.text, reasons };
    })
    .filter((p) => p.reasons.length > 0);

  // --- text-only section runs (L14) -----------------------------------------
  // The same non-text device list measure_substance.js uses, so both scripts
  // report the same run on the same page.
  const DEVICE_SEL =
    'img, picture, svg, video, canvas, table, form, ul, ol, dl, button, figure, [role="list"], [role="img"], input, select';
  const sectionRows = sectionEls.map((s) => ({
    label:
      s.id || (typeof s.className === 'string' && s.className) || s.tagName.toLowerCase(),
    words: words(s),
    device: [...s.querySelectorAll(DEVICE_SEL)].some((el) => visible(el) && !disclosureBody(el)),
  }));
  const wordsPerSection = sectionRows.map(({ label, words: w }) => ({ label, words: w }));
  // A section with zero words is a spacer, never a text-only finding.
  const textOnlySections = sectionRows.filter((s) => !s.device && s.words > 0).length;
  let longestTextOnlyRun = 0;
  let run = 0;
  for (const s of sectionRows) {
    if (!s.device && s.words > 0) {
      run += 1;
      if (run > longestTextOnlyRun) longestTextOnlyRun = run;
    } else {
      run = 0;
    }
  }
  const sectionlessMain = sectionEls.length === 0 && runningProse.length >= 2;

  // --- third-party slot reflow risk (design/12 section 5) --------------------
  // An empty auto-height slot still has a layout box. A collapsed slot does not.
  const slotEls = [...content.querySelectorAll('iframe, div, aside, section')].filter(
    (el) => isSlotEl(el) && el.getClientRects().length && !disclosureBody(el),
  );
  const identityHeading = inContent('h1')[0] || [...document.querySelectorAll('h1')].find(visible);
  const slotRows = slotEls
    // One finding per slot: the wrapper is what reserves space, so an iframe
    // inside a matched wrapper is the same defect, not a second one.
    .filter((el) => !slotEls.some((other) => other !== el && other.contains(el)))
    .map((el) => {
      const cs = getComputedStyle(el);
      // Typed OM preserves auto, unlike getComputedStyle().height.
      const height = el.computedStyleMap?.().get('height');
      const intrinsic = cs.containIntrinsicBlockSize || cs.containIntrinsicSize;
      const reserved =
        parseFloat(cs.minHeight) > 0 ||
        (height?.unit === 'px' && height.value > 0) ||
        (!!cs.aspectRatio && cs.aspectRatio !== 'auto' && cs.aspectRatio !== 'normal') ||
        (!!intrinsic && intrinsic !== 'none' && intrinsic !== 'auto');
      const position = cs.position;
      const parent = el.parentElement;
      const textSibling = runningProse.some((p) => parent.contains(p.el) && !el.contains(p.el));
      const inFlow = position !== 'absolute' && position !== 'fixed';
      // Between the identity block and the primary content: after the H1 in
      // document order and before the primary element, and tall enough to push
      // the primary down a screen band whether or not the slot fills.
      const betweenIdentityAndPrimary =
        inFlow &&
        !!identityHeading &&
        !!primary &&
        precedes(identityHeading, el) &&
        precedes(el, primary) &&
        !el.contains(primary);
      const reservedPx = px(box(el).height);
      return { selector: describe(el), reserved, reservedPx, position, inFlow, textSibling, betweenIdentityAndPrimary, ad: isAdEl(el) };
    });
  // A slot out of flow cannot move its siblings; an unreserved one in flow can.
  const slotReflowRisk = slotRows
    .filter((s) => !s.reserved && s.inFlow)
    .map(({ selector, reserved, position, textSibling }) => ({ selector, reserved, position, textSibling }));
  // A reserved slot is CLS-safe and still wrong when it sits between the H1 and
  // the thing the page is for: the reader's first screen is a title and a band
  // that is an advert on one load and a void on the next. The static check sees
  // one render; the placement is what it reports.
  const slotsAbovePrimary = slotRows
    .filter((s) => s.ad && s.betweenIdentityAndPrimary && s.reservedPx >= 120)
    .map(({ selector, reservedPx, reserved }) => ({ selector, reservedPx, reserved }));

  // --- action distance ------------------------------------------------------
  const ROW_SEL = 'tr, [role="row"]';
  const actionGaps = inContent(ROW_SEL)
    .flatMap((row) => {
      const inRow = (sel) => [...row.querySelectorAll(sel)].filter(
        (el) => el.closest(ROW_SEL) === row && visible(el),
      );
      const identity = inRow('th[scope="row"], [role="rowheader"]')[0] ||
        inRow('th, td, [role="cell"], [role="gridcell"]')[0];
      if (!identity) return [];
      const start = getComputedStyle(row).direction === 'rtl' ? 'right' : 'left';
      const origin = box(identity)[start];
      const actions = inRow('button, a.btn, input[type="button"], input[type="submit"], [role="button"]');
      return actions.map((action) => ({
        row: prefix(identity).slice(0, 24),
        gap: px(Math.abs(box(action)[start] - origin)),
        action: (prefix(action) || action.getAttribute('aria-label') ||
          (action.matches('input[type="button"], input[type="submit"]') ? action.value : '')).slice(0, 24),
      }));
    })
    .filter((r) => r.gap > actionGapLimit)
    .sort((a, b) => b.gap - a.gap);

  // --- slack hoarding: a child taking most of a container it does not need ---
  // Reported as a candidate list, not a verdict: the script cannot know a
  // column's maximum content. It points; a human checks the content maximum.
  const hoarders = inContent('table').flatMap((table) => {
    const cells = [...table.querySelectorAll('thead th, thead td')].filter(
      (c) => c.closest('table') === table && c.colSpan === 1 && visible(c),
    );
    const total = box(table).width;
    return cells
      .map((c) => ({
        column: prefix(c).slice(0, 24),
        width: px(box(c).width),
        pctOfTable: Math.round((box(c).width / total) * 100),
      }))
      .filter((c) => c.pctOfTable > 40);
  });

  // --- prose share of the first viewport ------------------------------------
  const proseShareOfFirstViewport = (() => {
    const vh = window.innerHeight;
    if (!vh) return '0%';
    const bands = runningProse.map((p) => box(p.el))
      .filter((r) => r.right > 0 && r.left < viewport && r.bottom > 0 && r.top < vh)
      .sort((a, b) => a.top - b.top);
    let covered = 0;
    let bottom = 0;
    for (const r of bands) {
      const end = Math.min(r.bottom, vh);
      covered += Math.max(end - Math.max(r.top, bottom), 0);
      bottom = Math.max(bottom, end);
    }
    return `${Math.round((covered / vh) * 100)}%`;
  })();

  // --- shell and text-to-control placement (usability/05 sections 1, 5, 11) --
  // Three numbers a shell review quotes: prose wedged between two controls,
  // tab strips that wrap to a second row, and destinations a rail and a top bar
  // both hold (the competing-primaries defect).
  const adjacentControl = (p, direction) => {
    let el = p[direction];
    while (el && !visible(el)) el = el[direction];
    return el?.matches('button, input, select, textarea, fieldset, [role="button"], [role="group"], [role="tablist"], form');
  };
  const proseBetweenControls = proseCounts
    .filter((p) => p.el.matches('p') && p.words >= proseWordFloor &&
      adjacentControl(p.el, 'previousElementSibling') && adjacentControl(p.el, 'nextElementSibling'))
    .map(({ words, text }) => ({ words, text }));
  const tabStrips = [...document.querySelectorAll('[role="tablist"]')].filter(visible).map((t) => {
    const tabs = [...t.querySelectorAll('[role="tab"]')].filter(visible);
    let rows = 0;
    let bottom = -Infinity;
    for (const r of tabs.map(box).sort((a, b) => a.top - b.top)) {
      if (r.top >= bottom) {
        rows += 1;
        bottom = r.bottom;
      } else {
        bottom = Math.min(bottom, r.bottom);
      }
    }
    return { tabs: tabs.length, rows, label: describe(t) };
  });
  const navs = [...document.querySelectorAll('nav, [role="navigation"]')].filter(visible);
  const rail = 'aside, [data-region="rail"]';
  const topBarNav = navs.filter((n) => !n.closest(rail) && n.closest('header, [data-region="topbar"], [role="banner"]'));
  const railNav = navs.filter((n) => !topBarNav.includes(n) &&
    (n.closest(rail) || n.matches('[aria-label*="primary" i], [aria-label*="main" i]')));
  const hrefs = (regions) => new Set(regions.flatMap((n) =>
    [...n.querySelectorAll('a[href]')].filter(visible).map((a) => a.getAttribute('href')),
  ).filter((h) => h && h !== '#'));
  const railLinks = hrefs(railNav);
  const duplicateDestinations = [...hrefs(topBarNav)].filter((h) => railLinks.has(h));

  // --- grading --------------------------------------------------------------
  const findings = [];
  if (!readingMeasure && !hasSidebar && utilisation < utilisationFloor) {
    findings.push({
      severity: 'HIGH',
      what: `Viewport utilisation ${utilisation}% — ${viewport - contentWidth}px of ${viewport}px unused`,
      note: 'Correct only with a second column, a sidebar, or prose at a reading measure. For tabular or dashboard content the cap itself is the defect. Centring is not a fix.',
    });
  } else if (!readingMeasure && !hasSidebar && utilisation < utilisationMedium) {
    findings.push({
      severity: 'MEDIUM',
      what: `Viewport utilisation ${utilisation}% — ${viewport - contentWidth}px of ${viewport}px unused`,
      note: 'Unjustified 60-75%. A second column, a sidebar, or prose at a reading measure justifies it; tabular or dashboard content does not.',
    });
  }
  if (screens > 2 && disclosures === 0) {
    findings.push({
      severity: 'MEDIUM',
      what: `Page is ${screens} viewports tall with zero disclosures`,
      note: 'Reference and administrative content should be folded below the primary read.',
    });
  }
  for (const s of sections.filter((x) => x.pctOfPage > 40 && !x.el.contains(primary)).slice(0, 3)) {
    findings.push({
      severity: 'HIGH',
      what: `Section "${s.label}" is ${s.pctOfPage}% of the page (${s.height}px)`,
      note: 'If this is not what the operator came for, fold it.',
    });
  }
  if (prose.length) {
    findings.push({
      severity: prose.length >= 3 ? 'HIGH' : 'MEDIUM',
      what: `${prose.length} visible paragraph(s) over the ${budget.label} budget of ${paragraphLimit} words, worst ${prose[0].words}`,
      note: 'Lead stays visible, qualifications move into a named disclosure. Destructive-action warnings are exempt and stay whole.',
    });
  }
  // W11 (HIGH, presence-flaggable): the prose blob above the primary content.
  if (wordsBeforePrimary > ledeBudget) {
    findings.push({
      severity: 'HIGH',
      what: `W11 prose blob: ${wordsBeforePrimary} words of running prose above ${primarySelector}, lede budget ${ledeBudget} on a ${budget.label}`,
      note: 'The product comes first: H1, identity block, one lede, one action. Explanation, methodology and search copy move below the primary content into a headed section, or behind a details whose summary names what is inside.',
    });
  }
  if (heroParagraphs.length) {
    findings.push({
      severity: 'HIGH',
      what: `W11 paragraph inside the hero: ${heroParagraphs.length} (worst ${longest(heroParagraphs)} words)`,
      note: 'A hero carries a headline, a subtext of about 20 words, one action and its focal visual. A paragraph in the hero is the blob at the top of the page.',
    });
  }
  // W12 (MEDIUM): two or more orphans, or one over the word limit.
  if (orphans.length >= 2 || orphans.some((o) => o.words > orphanWordLimit)) {
    findings.push({
      severity: 'MEDIUM',
      what: `W12 orphan paragraph(s): ${orphans.length}, worst ${longest(orphans)} words`,
      note: 'Every paragraph gets a home: a headed section, a container of its own kind, a measure of 45 to 75ch. Prose that explains a component becomes its caption, helper or empty state.',
    });
  }
  // L14 (MEDIUM): the text-only section run.
  if (longestTextOnlyRun >= textOnlyRunLimit) {
    findings.push({
      severity: 'MEDIUM',
      what: `L14 text-only section run: ${longestTextOnlyRun} consecutive sections with no non-text device (${textOnlySections} text-only in total)`,
      note: 'Every second section carries a figure, a table, an image, a control, a chart or an entity list with icons. Cut or merge the prose first; never add prose.',
    });
  }
  for (const s of slotReflowRisk.slice(0, 3)) {
    findings.push({
      severity: 'HIGH',
      what: `Slot reflow risk: ${s.selector} reserves no space (no min-height, aspect-ratio or contain-intrinsic-size)`,
      note: s.textSibling
        ? 'A text block is a flow sibling, so a paragraph sits beside the slot on one load and under the H1 on the next. Reserve the slot, or collapse it with display:none when empty.'
        : 'No prose sibling found, so this is the CLS half of the same defect (performance/01-core-web-vitals.md). Reserve the slot, or collapse it with display:none when empty.',
    });
  }
  for (const s of slotsAbovePrimary.slice(0, 2)) {
    findings.push({
      severity: 'MEDIUM',
      what: `Slot between the identity block and the primary content: ${s.selector} reserves ${s.reservedPx}px between the H1 and ${primarySelector}`,
      note: 'A slot never sits between the identity block and the primary content (design/12 section 5). Move it below the first instrument, and collapse the reservation when the slot reports empty; keep the CLS reservation where a creative is known to be coming.',
    });
  }
  for (const a of actionGaps.slice(0, 3)) {
    findings.push({
      severity: 'HIGH',
      what: `Row action "${a.action}" sits ${a.gap}px from its row identity ("${a.row}")`,
      note: 'Cap the table or move the action; a person cannot hold the association across that distance.',
    });
  }
  for (const h of hoarders) {
    findings.push({
      severity: 'CANDIDATE',
      what: `Column "${h.column}" takes ${h.pctOfTable}% of its table (${h.width}px)`,
      note: 'Check against the maximum content it can hold. An unsized column in a table-layout:fixed absorbs all remaining width.',
    });
  }

  if (proseBetweenControls.length) {
    findings.push({
      severity: 'HIGH',
      what: `${proseBetweenControls.length} paragraph(s) wedged between two controls (worst ${longest(proseBetweenControls)} words)`,
      note: 'No prose between controls: a section intro sits above the group, the guide below the tool, or behind a labelled disclosure (usability/05 section 11).',
    });
  }
  for (const t of tabStrips.filter((x) => x.rows > 1).slice(0, 3)) {
    findings.push({
      severity: 'HIGH',
      what: `Tab strip ${t.label} wraps to ${t.rows} rows (${t.tabs} tabs)`,
      note: 'One row only; past that, expanded sections on desktop and an accordion on mobile (usability/05 section 5).',
    });
  }
  if (duplicateDestinations.length) {
    findings.push({
      severity: 'HIGH',
      what: `${duplicateDestinations.length} destination(s) held by both the top bar and the rail: ${duplicateDestinations.slice(0, 4).join(', ')}`,
      note: 'Two regions owning primary destinations is the competing-primaries defect; pick one owner per destination (usability/05 section 1).',
    });
  }

  const report = {
    surface,
    budget: {
      // 'no bar' rather than Infinity: an article template has no volume
      // ceiling, and a null in a pasted measurement reads as a missing number.
      lede: ledeBudget === Infinity ? 'no bar' : ledeBudget,
      paragraph: paragraphLimit === Infinity ? 'no bar' : paragraphLimit,
      label: budget.label,
    },
    viewport,
    contentWidth,
    utilisation: `${utilisation}%`,
    unusedPx: viewport - contentWidth,
    pageHeight,
    screens,
    disclosures: `${disclosuresOpen} open / ${disclosures} total`,
    tallestSections: sections.slice(0, 5).map(({ el, ...section }) => section),
    longParagraphs: prose.slice(0, 8),
    longestParagraph,
    totalVisibleWords,
    wordsPerSection,
    primarySelector,
    wordsBeforePrimary,
    // design/12 section 7 names this number `wordsAboveFirstPrimary`. Same value.
    wordsAboveFirstPrimary: wordsBeforePrimary,
    proseShareOfFirstViewport,
    heroParagraphs,
    orphanParagraphs: { count: orphans.length, paragraphs: orphans.slice(0, 8) },
    sectionRows: {
      sections: sectionRows.length,
      textOnlySections,
      longestTextOnlyRun,
      sectionlessMain,
    },
    slotReflowRisk,
    slotsAbovePrimary,
    shell: {
      proseBetweenControls: proseBetweenControls.slice(0, 6),
      tabStrips,
      duplicateDestinations,
      topBarNav: topBarNav.length > 0,
      railNav: railNav.length > 0,
    },
    actionGaps: actionGaps.slice(0, 8),
    slackHoarders: hoarders,
    findings,
    verdict: findings.some((f) => f.severity === 'HIGH')
      ? 'HIGH findings present'
      : findings.some((f) => f.severity === 'MEDIUM')
        ? 'MEDIUM findings present'
        : 'no density findings at this viewport',
  };

  if (typeof console !== 'undefined' && console.table) {
    console.log(
      `density @ ${viewport}px (${budget.label}) — utilisation ${utilisation}%, ${screens} screens, ${wordsBeforePrimary} words before ${primarySelector}, ${findings.length} finding(s)`,
    );
    if (findings.length) console.table(findings);
  }
  return report;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { measureDensity, DENSITY_SURFACE_BUDGETS };
}
