#!/usr/bin/env node
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const scratch = mkdtempSync(join(tmpdir(), 'ui craft tools '));
const audit = join(root, 'scripts/audit_doctrine.mjs');
const check = join(root, 'scripts/check_references.mjs');
const schema = JSON.parse(readFileSync(join(root, 'ci/verdict-artifact-schema.json'), 'utf8'));
const idPattern = new RegExp(schema.definitions.finding.properties.id.pattern);

function run(script, status, ...args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: scratch, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024,
  });
  assert.ifError(result.error);
  assert.equal(result.status, status, [script, ...args, result.stderr, result.stdout.slice(0, 600)].join(' '));
  if (status === 2) {
    assert.ok(result.stderr.trim());
    assert.equal(result.stdout, '');
  }
  return result.stdout;
}

function report(script, status, ...args) {
  return JSON.parse(run(script, status, ...args, '--format', 'json'));
}

try {
  const repo = join(scratch, 'reviewed repo');
  mkdirSync(repo);
  const rule = 'design-system-style-guide.md';
  writeFileSync(join(repo, rule), 'No shadows.\n');
  writeFileSync(join(repo, 'CHANGELOG.md'), 'No borders.\n'.repeat(201));

  run(audit, 2, join(scratch, 'missing'));
  run(audit, 2, join(repo, rule));
  for (const args of [
    ['extra'], ['--unknown'], ['--format'], ['--format', 'yaml'], ['--max'],
    ['--max', '0'], ['--max', '-1'], ['--max', '1.5'], ['--max', 'abc'], ['--max', '9007199254740992'],
  ]) run(audit, 2, repo, ...args);

  const exact = report(audit, 0, repo, '--max', '1');
  assert.equal(exact.summary.truncated, false);
  assert.equal(exact.summary.filesScanned, 1);
  assert.equal(exact.findings.length, 1);
  assert.equal(exact.findings[0].file, rule);
  assert.match(exact.findings[0].id, idPattern);
  appendFileSync(join(repo, rule), 'No shadows.\n');
  const limited = report(audit, 0, repo, '--max', '1');
  assert.equal(limited.summary.truncated, true);
  assert.deepEqual(limited.findings, exact.findings);
  const full = report(audit, 0, repo);
  assert.equal(full.findings.length, 2);
  assert.match(full.findings[1].id, idPattern);
  assert.notEqual(full.findings[0].id, full.findings[1].id);
  console.log('ok    doctrine roots, flags, history, finding IDs and truncation');

  const docs = join(scratch, 'checkout');
  mkdirSync(join(docs, 'references/design'), { recursive: true });
  mkdirSync(join(docs, 'scripts/lib'), { recursive: true });
  writeFileSync(join(docs, 'references/design/01-guide.md'), '## 1. Start\n### 1.2 Detail\n## 2b. More\n');
  writeFileSync(join(docs, 'references/design/02-end.md'), '## 1. Finish\n');
  writeFileSync(join(docs, 'scripts/lib/reader.mjs'), '');
  writeFileSync(join(docs, 'RUNTIME.md'), '# Runtime\n');
  const readme = join(docs, 'README.md');
  writeFileSync(readme, [
    'See references/design/01-guide.md sections 1, 1.2 and 2b.',
    'See design/01 § 1, § 2b and § 1.2.',
    'See design/01-02 section 1.',
    'Use scripts/lib/reader.mjs.',
    'Read <kit>/scripts/lib/reader.mjs and kit/RUNTIME.md.',
    'Examples include bg-black/50, minPx/16 and ~/tools/scripts/missing.mjs.',
    'https://example.org/scripts/missing.js and https://example.org/references/other/01-file.md',
  ].join('\n'));
  run(check, 2, docs, docs);
  run(check, 2, repo);
  const good = report(check, 0, docs);
  assert.equal(good.summary.citations, 6);
  assert.equal(good.summary.sectionChecks, 8);

  const broken = [
    'references/desgin/01-guide.md',
    'desgin/01-guide.md',
    'desgin/01',
    'references/design/01-renamed.md',
    'references/design/01.md',
    'scripts/lib/missing.mjs',
    '<kit>/scripts/lib/missing.mjs',
    'kit/agents/ui-missing.md',
  ];
  writeFileSync(readme, [...broken, 'design/01 sections 1 and 99', 'design/01 sections 1, 2 and 2b'].join('\n'));
  const bad = report(check, 1, docs);
  assert.deepEqual(bad.unresolvedFiles.map((f) => f.citation), broken);
  assert.deepEqual(bad.unresolvedSections.map((s) => s.section), ['99', '2']);
  console.log('ok    citation paths, ranges and multiple numbered sections');

  const count = 16_384;
  writeFileSync(readme, 'design/99\n'.repeat(count));
  const large = report(check, 1, docs);
  assert.equal(large.unresolvedFiles.length, count);
  assert.equal(large.unresolvedFiles.at(-1).line, count);
  console.log('ok    large piped JSON report');

  const destination = join(scratch, 'export');
  run(join(root, 'scripts/export_skills.mjs'), 0, destination);
  const skill = join(destination, 'review-ui');
  report(check, 0, skill);
  appendFileSync(join(skill, 'SKILL.md'), '\nRead kit/scripts/lib/missing.mjs.\n');
  const exported = report(check, 1, skill);
  assert.equal(exported.unresolvedFiles.length, 1);
  assert.equal(exported.unresolvedFiles[0].source, 'SKILL.md');
  assert.equal(exported.unresolvedFiles[0].citation, 'kit/scripts/lib/missing.mjs');
  console.log('ok    exported skill entry and bundled kit');
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
