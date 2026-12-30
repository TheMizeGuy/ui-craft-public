#!/usr/bin/env node
// Exercise a single installed skill with no sibling skills, host variables or plugin registry.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const scratch = mkdtempSync(join(tmpdir(), 'ui craft '));
const target = join(scratch, 'reviewed project');
const exported = join(scratch, 'skill export');
const read = (base, file) => readFileSync(join(base, file), 'utf8');
const body = (source) => source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
const run = (script, ...args) => spawnSync(process.execPath, [script, ...args], {
  cwd: target, env: { PATH: process.env.PATH }, encoding: 'utf8',
});

function files(dir, prefix = '') {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(prefix, entry.name);
    if (entry.isDirectory()) return files(join(dir, entry.name), path);
    assert.ok(entry.isFile(), `Not a standalone file: ${path}`);
    return [path];
  });
}

try {
  mkdirSync(target);
  const exporter = join(root, 'scripts/export_skills.mjs');
  const copy = run(exporter, exported);
  assert.equal(copy.status, 0, copy.stderr);
  assert.deepEqual(readdirSync(exported).sort(), ['design-ui', 'improve-ui', 'optimize-ui', 'review-ui']);
  const sentinel = join(exported, 'existing.txt');
  writeFileSync(sentinel, 'keep');
  assert.notEqual(run(exporter, exported).status, 0);
  assert.equal(readFileSync(sentinel, 'utf8'), 'keep');

  const roles = readdirSync(join(root, 'agents')).filter((name) => name.endsWith('.md'));
  const references = files(join(root, 'references')).filter((name) => name.endsWith('.md'));
  assert.equal(roles.length, 10);
  for (const name of readdirSync(join(root, 'skills')).filter((s) => s.endsWith('-ui'))) {
    const installed = join(scratch, 'isolated skill');
    renameSync(join(exported, name), installed);
    const skill = read(installed, 'SKILL.md');
    assert.ok(skill.startsWith(`---\nname: ${name}\ndescription: `));
    assert.deepEqual(files(installed).filter((f) => f.endsWith('SKILL.md')), ['SKILL.md']);
    const native = read(root, `skills/${name}/SKILL.md`);
    const hint = native.match(/^argument-hint: '([^']+)'$/m)?.[1];
    assert.ok(hint, `Missing native hint for ${name}`);
    if (name === 'design-ui') {
      assert.match(hint, /what to design/);
    } else {
      for (const scope of ['path', 'url', 'diff', 'staged', 'pr', 'all']) assert.ok(hint.includes(scope));
      assert.equal(hint.includes('screenshot'), name !== 'optimize-ui');
    }
    const metadata = native.split(/\r?\n/).filter((s) => /^(name|description): /.test(s));
    assert.deepEqual(skill.split('---\n')[1].trimEnd().split('\n'), metadata);
    assert.equal(body(skill), body(native).replace('(../../RUNTIME.md)', '(kit/RUNTIME.md)'));
    const runtime = skill.match(/\]\(([^)]+RUNTIME\.md)\)/)[1];
    const kit = dirname(resolve(installed, runtime));
    assert.equal(kit, join(installed, 'kit'));
    assert.equal(read(kit, 'RUNTIME.md'), read(root, 'RUNTIME.md'));
    assert.doesNotMatch(skill, /allowed-tools:|CLAUDE_PLUGIN_ROOT|subagent_type/);
    for (const file of roles) {
      const role = read(kit, join('agents', file));
      assert.equal(role, body(read(root, join('agents', file))));
      assert.doesNotMatch(role, /CLAUDE_PLUGIN_ROOT|mcp__|subagent_type/);
    }
    for (const file of references) {
      assert.equal(read(kit, join('references', file)), read(root, join('references', file)));
    }
    for (const file of ['ARCHITECTURE.md', 'ci/README.md', 'ci/verdict-artifact-schema.json',
      'scripts/measure_accessibility.js', 'scripts/measure_density.js', 'scripts/measure_substance.js',
      'scripts/audit_doctrine.mjs']) {
      assert.equal(read(kit, file), read(root, file));
    }
    for (const script of ['ci/ui-craft-gate.sh', 'ci/selftest.sh']) {
      assert.equal(read(kit, script), read(root, script));
      if (process.platform !== 'win32') assert.ok(statSync(join(kit, script)).mode & 0o100, script);
    }
    const citations = run(join(root, 'scripts/check_references.mjs'), installed);
    assert.equal(citations.status, 0, citations.stderr + citations.stdout);
    assert.match(read(kit, 'NOTICE.md'), /Apache License, Version 2\.0/);
    if (existsSync(join(root, 'LICENSE'))) assert.equal(read(kit, 'LICENSE'), read(root, 'LICENSE'));
    const scan = run(join(kit, 'scripts/scan_tells.mjs'), join(root, 'tests/corpus/fixtures/icon-only-button.html'),
      join(root, 'tests/corpus/fixtures/allowed-choice.html'), '--format', 'json', '--fail-on', 'none');
    assert.equal(scan.status, 0, scan.stderr);
    const { summary, findings } = JSON.parse(scan.stdout);
    assert.equal(summary.files, 2);
    assert.ok(findings.some((f) => f.tellRef === 'U13'));
    assert.ok(findings.every((f) => f.file.endsWith('icon-only-button.html')));
    renameSync(installed, join(exported, name));
    console.log(`ok    ${name}: full role bodies, references, CI contract, scanner and waiver`);
  }
  const windows = join(scratch, 'CRLF checkout');
  mkdirSync(windows);
  for (const item of ['README.md', 'RUNTIME.md', 'ARCHITECTURE.md', 'agents', 'ci', 'references', 'scripts', 'skills']) {
    cpSync(join(root, item), join(windows, item), { recursive: true });
  }
  for (const path of files(windows).filter((name) => name.endsWith('.md'))) {
    writeFileSync(join(windows, path), read(windows, path).replace(/\r?\n/g, '\r\n'));
  }
  const out = join(scratch, 'CRLF export');
  const result = run(join(windows, 'scripts/export_skills.mjs'), out);
  assert.equal(result.status, 0, result.stderr);
  assert.match(read(out, 'review-ui/kit/NOTICE.md'), /^## Third-party material\r\n/);
  assert.ok(read(out, 'review-ui/SKILL.md').includes('(kit/RUNTIME.md)'));
  console.log('ok    CRLF checkout: notices and runtime link');
  assert.deepEqual(readdirSync(target), []);
  console.log('portable skills: 4 passed, 0 failed');
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
