#!/usr/bin/env node
/**
 * check_references.mjs -- link integrity for the plugin's own citations.
 *
 * ui-craft is a content plugin: every agent, skill and reference file routes the
 * reader to another file by path, and often to a numbered section inside it
 * ("`references/aesthetic/06-substance-floor.md` section 1"). Nothing compiles,
 * so a renamed file or a renumbered heading breaks silently and the reader finds
 * out at review time. This walks every citation and resolves it.
 *
 * What counts as a citation:
 *
 *   1. `${CLAUDE_PLUGIN_ROOT}/<path>`, `<kit>/<path>` or `kit/<path>`
 *   2. `references/<domain>/<NN>-<slug>.md`      -- the long form
 *   3. `<domain>/<NN>` and `<domain>/<NN>-<slug>` -- the short form the prose
 *      uses inline (`aesthetic/06`, `design/12`, `review/05`), plus the range
 *      form (`usability/01-03`), which resolves every file in the range
 *   4. `scripts/<path>` and `tests/<path>`       -- the tooling citations
 *
 * A citation carrying `§ N`, `§ N.N`, `§ Nb`, `section N` or `sections N and M`
 * immediately after it also has its target checked for a heading that begins
 * with that number, so a renumbered section is caught as well as a renamed file.
 *
 * It reads files only. It never edits, and it never guesses a correction: a
 * broken citation is reported with its source file and line for a human to fix.
 *
 * Usage:
 *   node scripts/check_references.mjs [repo-or-skill-root] [--format text|json]
 *
 * Exit 0 when every citation resolves, 1 when any does not, 2 on usage or read errors.
 */

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { basename, join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

// --- arguments ------------------------------------------------------------------

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(2);
}

const argv = process.argv.slice(2);
let root;
let format = 'text';
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--format') {
    const value = argv[i + 1];
    i += 1;
    if (value !== 'text' && value !== 'json') fail('--format must be text or json');
    format = value;
  } else if (a === '-h' || a === '--help') {
    fail('Usage: node scripts/check_references.mjs [repo-or-skill-root] [--format text|json]');
  } else if (!a || a.startsWith('-') || root) {
    fail(`Unexpected argument: ${a}`);
  } else {
    root = resolve(a);
  }
}
root ??= resolve(HERE, '..');

// --- what to walk ----------------------------------------------------------------

const standalone = existsSync(join(root, 'SKILL.md')) && existsSync(join(root, 'kit'));
const kit = standalone ? join(root, 'kit') : root;
const exported = standalone || (basename(kit) === 'kit' && existsSync(join(dirname(kit), 'SKILL.md')));
const REFERENCE_ROOT = join(kit, 'references');
if (!existsSync(REFERENCE_ROOT)) fail(`No references/ under ${kit}`);

function readSource(file) {
  try {
    return readFileSync(file, 'utf8');
  } catch (error) {
    fail(error.message);
  }
}

function walk(dir, match, out = []) {
  if (!existsSync(dir)) return out;
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch (error) {
    fail(error.message);
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, match, out);
    else if (match(entry.name, full)) out.push(full);
  }
  return out;
}

const references = walk(REFERENCE_ROOT, (n) => n.endsWith('.md'));
const sources = [
  ...(standalone ? [join(root, 'SKILL.md')] : []),
  ...walk(join(kit, 'agents'), (n) => n.endsWith('.md')),
  ...walk(join(kit, 'skills'), (n) => n.endsWith('.md')),
  ...references,
  ...['README.md', 'RUNTIME.md', 'ARCHITECTURE.md', 'USAGE.md', 'AGENTS.md', 'CLAUDE.md', 'NOTICE.md', join('ci', 'README.md')]
    .map((p) => join(kit, p))
    .filter((p) => existsSync(p)),
  ...walk(join(kit, 'tests'), (n) => n === 'README.md'),
].filter((p, i, all) => all.indexOf(p) === i);

// --- citation extraction -----------------------------------------------------------

const PLUGIN_ROOT_CITATION = /(?<![\w/.~-])(?:<kit>|\$\{CLAUDE_PLUGIN_ROOT\}|kit)\/([\w./-]*[\w-])/g;
const DOMAIN_CITATION = /(?<![\w/.~-])(references\/)?([A-Za-z][\w-]*)\/(\d{2})(?:-(\d{2})|-([\w-]+))?(\.md)?(?![\w/-]|\.\w)/g;
// Ignore paths inside URLs, home directories and other repositories.
const TOOLING_CITATION =
  /(?<![\w/.~-])(?:agents\/ui-[\w-]+\.md|ci\/(?:[\w-]+\.)+(?:json|md|sh)|(?:scripts|tests|references)\/[\w./-]*[\w-])/g;

const FIRST_SECTION = /^[\s`)\],;:"'*]{0,6}(§\s*|[Ss]ections?\s+)(\d+[a-z]?(?:\.\d+)?)\b/;
const NEXT_SECTION = /^\s*(?:,\s*(?:and\s+)?|and\s+)(§\s*|[Ss]ections?\s+)?(\d+[a-z]?(?:\.\d+)?)\b/;

function sectionsAfter(line, endIndex) {
  const first = FIRST_SECTION.exec(line.slice(endIndex));
  if (!first) return [];
  const ids = [first[2]];
  const plural = /sections/i.test(first[1]);
  let cursor = endIndex + first[0].length;
  for (;;) {
    const next = NEXT_SECTION.exec(line.slice(cursor));
    if (!next || (!plural && !next[1])) break;
    ids.push(next[2]);
    cursor += next[0].length;
  }
  return ids;
}

/** Blank a span, keeping the line's length so later offsets stay valid. */
function blank(line, start, end) {
  return line.slice(0, start) + ' '.repeat(end - start) + line.slice(end);
}

function citationsInLine(line) {
  const found = [];
  let working = line;

  // Resolve explicit kit paths before nested citations.
  for (const m of [...working.matchAll(PLUGIN_ROOT_CITATION)]) {
    const end = m.index + m[0].length;
    found.push({ kind: 'plugin-root', text: m[0], target: m[1], sections: sectionsAfter(line, end) });
    working = blank(working, m.index, end);
  }

  // 2 + 3. references/<domain>/<file>.md, and the inline short and range forms.
  for (const m of [...working.matchAll(DOMAIN_CITATION)]) {
    const [text, prefix, domain, number, rangeEnd, slug, explicit] = m;
    // A bare domain is one lowercase word, unlike bg-black/50 and minPx/16 in CSS examples.
    if (!prefix && !slug && !explicit && !domainIndex.has(domain) && !/^[a-z]+$/.test(domain)) continue;
    const end = m.index + text.length;
    found.push({
      kind: 'reference', text, domain, number, rangeEnd, slug, explicit,
      sections: sectionsAfter(line, end),
    });
    working = blank(working, m.index, end);
  }

  // The standalone kit documents the source checkout's harness.
  for (const m of [...working.matchAll(TOOLING_CITATION)]) {
    const target = m[0];
    if (exported && target.startsWith('tests/')) continue;
    const end = m.index + target.length;
    found.push({ kind: 'tooling', text: target, target, sections: sectionsAfter(line, end) });
  }

  return found;
}

// --- resolution --------------------------------------------------------------------

const domainIndex = new Map();
for (const file of references) {
  const dir = dirname(file);
  if (dirname(dir) !== REFERENCE_ROOT) continue;
  const domain = basename(dir);
  if (!domainIndex.has(domain)) domainIndex.set(domain, new Map());
  const n = basename(file).match(/^(\d{2})-/);
  if (n) domainIndex.get(domain).set(n[1], file);
}

const headingCache = new Map();

function headingsOf(file) {
  if (headingCache.has(file)) return headingCache.get(file);
  const list = [...readSource(file).matchAll(/^#{2,6}\s+(.+)$/gm)].map((m) =>
    m[1].replace(/[*_`]/g, '').replace(/^[Ss]ections?\s+/, '').trim());
  headingCache.set(file, list);
  return list;
}

function hasSection(file, id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // `## 3.` / `## 3 ` / `### 3.1 ` / `## 4b.` -- the number, then a boundary.
  // The alternation order is what keeps it exact: a trailing dot counts only
  // when a digit does NOT follow it, so `section 1` never resolves to `## 1.5`,
  // and the final class excludes letters and dots so it never resolves to
  // `## 1b.` or `## 18.` either.
  const re = new RegExp(`^${escaped}(?=$|\\.(?!\\d)|[^0-9a-zA-Z.])`);
  return headingsOf(file).some((h) => re.test(h));
}

/** Resolve a citation to { files: [...], missing: [...] }. */
function resolveCitation(citation) {
  if (citation.kind === 'plugin-root' || citation.kind === 'tooling') {
    const target = citation.target.replace(/\/+$/, '');
    if (!target) return { files: [], missing: [] };
    const full = join(kit, target);
    if (!existsSync(full)) return { files: [], missing: [citation.text] };
    return { files: statSync(full).isDirectory() ? [] : [full], missing: [] };
  }

  const byNumber = domainIndex.get(citation.domain);
  if (!byNumber) return { files: [], missing: [citation.text] };

  const wanted = [];
  if (citation.rangeEnd) {
    const from = Number(citation.number);
    const to = Number(citation.rangeEnd);
    // A descending or empty range is a typo, not a range.
    if (!(to >= from)) return { files: [], missing: [citation.text] };
    for (let n = from; n <= to; n++) wanted.push(String(n).padStart(2, '0'));
  } else {
    wanted.push(citation.number);
  }

  const files = [];
  const missing = [];
  for (const n of wanted) {
    const file = byNumber.get(n);
    if (!file) { missing.push(`${citation.domain}/${n}`); continue; }
    // The slug, when spelled out, must be the real one: a renamed file that
    // keeps its number is exactly the drift this check exists to find.
    if ((citation.slug || citation.explicit) && !citation.rangeEnd) {
      const expected = citation.slug ? `${n}-${citation.slug}.md` : `${n}.md`;
      if (basename(file) !== expected) { missing.push(citation.text); continue; }
    }
    files.push(file);
  }
  return { files, missing };
}

// --- the walk ------------------------------------------------------------------------

const unresolvedFiles = [];
const unresolvedSections = [];
let citationCount = 0;
let sectionCheckCount = 0;

for (const source of sources) {
  const rel = relative(root, source);
  const lines = readSource(source).split('\n');
  lines.forEach((line, i) => {
    for (const citation of citationsInLine(line)) {
      citationCount += 1;
      const { files, missing } = resolveCitation(citation);
      for (const m of missing) {
        unresolvedFiles.push({ source: rel, line: i + 1, citation: citation.text, target: m });
      }
      if (!citation.sections.length) continue;
      for (const file of files) {
        for (const id of citation.sections) {
          sectionCheckCount += 1;
          if (hasSection(file, id)) continue;
          unresolvedSections.push({
            source: rel,
            line: i + 1,
            citation: citation.text,
            target: relative(root, file),
            section: id,
          });
        }
      }
    }
  });
}

// --- output ---------------------------------------------------------------------------

const summary = {
  root,
  sourcesScanned: sources.length,
  citations: citationCount,
  sectionChecks: sectionCheckCount,
  unresolvedFiles: unresolvedFiles.length,
  unresolvedSections: unresolvedSections.length,
};

if (format === 'json') {
  process.stdout.write(JSON.stringify({ summary, unresolvedFiles, unresolvedSections }, null, 2) + '\n');
} else {
  process.stdout.write(
    `references: ${summary.sourcesScanned} source file(s), ${summary.citations} citation(s), ` +
    `${summary.sectionChecks} section check(s)\n`,
  );
  for (const f of unresolvedFiles) {
    const where = f.target === f.citation ? f.citation : `${f.citation} -> ${f.target}`;
    process.stdout.write(`UNRESOLVED FILE     ${f.source}:${f.line}  ${where}\n`);
  }
  for (const s of unresolvedSections) {
    process.stdout.write(
      `UNRESOLVED SECTION  ${s.source}:${s.line}  ${s.citation} section ${s.section} -> ${s.target}\n`,
    );
  }
  process.stdout.write(
    `${summary.unresolvedFiles} unresolved file(s), ${summary.unresolvedSections} unresolved section(s)\n`,
  );
}

process.exitCode = unresolvedFiles.length || unresolvedSections.length ? 1 : 0;
