#!/usr/bin/env node
// Make separately installable skills without copying a checkout or registering host tools.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (file) => readFileSync(join(root, file), 'utf8');

function splitMarkdown(file) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(read(file));
  if (!match) throw new Error(`Missing frontmatter in ${file}`);
  return { header: match[1], body: match[2] };
}

function kitFiles() {
  const files = new Map();
  for (const file of [
    'RUNTIME.md', 'ARCHITECTURE.md', 'references/README.md',
    'ci/README.md', 'ci/verdict-artifact-schema.json', 'ci/ui-craft-gate.sh', 'ci/selftest.sh',
    'scripts/audit_doctrine.mjs', 'scripts/scan_tells.mjs', 'scripts/lib/design-detect.mjs',
    'scripts/measure_accessibility.js', 'scripts/measure_density.js', 'scripts/measure_substance.js',
  ]) files.set(file, read(file));

  for (const [, path] of files.get('references/README.md').matchAll(/\]\((\w+\/\d\d-[\w-]+\.md)\)/g)) {
    files.set(`references/${path}`, read(`references/${path}`));
  }
  for (const role of readdirSync(join(root, 'agents')).filter((name) => /^ui-[a-z-]+\.md$/.test(name))) {
    files.set(`agents/${role}`, splitMarkdown(`agents/${role}`).body);
  }

  const readme = read('README.md');
  const notices = /^## Third-party material\r?$/m.exec(readme);
  if (!notices) throw new Error('Third-party notices missing from README.md');
  files.set('NOTICE.md', readme.slice(notices.index));
  if (readdirSync(root).includes('LICENSE')) files.set('LICENSE', read('LICENSE'));
  return files;
}

function entry(name) {
  const { header, body } = splitMarkdown(`skills/${name}/SKILL.md`);
  const fields = header.split(/\r?\n/).filter((line) => /^(name|description): \S/.test(line));
  if (fields[0] !== `name: ${name}` || !fields[1]?.startsWith('description: ') || fields.length !== 2) {
    throw new Error(`Expected a matching name and one-line description in ${name}`);
  }
  const link = '(../../RUNTIME.md)';
  if (!body.includes(link)) throw new Error(`Missing runtime link in ${name}`);
  return `---\n${fields.join('\n')}\n---\n${body.replace(link, '(kit/RUNTIME.md)')}`;
}

function exportSkills(destination) {
  const kit = kitFiles();
  const skills = ['design-ui', 'review-ui', 'improve-ui', 'optimize-ui'].map((name) => [name, entry(name)]);
  mkdirSync(destination);
  for (const [name, markdown] of skills) {
    const target = join(destination, name);
    for (const [file, content] of kit) {
      const output = join(target, 'kit', file);
      mkdirSync(dirname(output), { recursive: true });
      writeFileSync(output, content, { flag: 'wx', mode: file.endsWith('.sh') ? 0o755 : 0o644 });
    }
    writeFileSync(join(target, 'SKILL.md'), markdown, { flag: 'wx' });
    console.log(`Ready: ${target}`);
  }
}

if (process.argv.length !== 3 || !process.argv[2] || process.argv[2].startsWith('-')) {
  console.error('Usage: node scripts/export_skills.mjs <new-directory>');
  process.exitCode = 2;
} else {
  try {
    exportSkills(resolve(process.argv[2]));
  } catch (error) {
    console.error(error.code === 'EEXIST' ? 'Choose a new directory. Existing files are never replaced.' : error.message);
    process.exitCode = 1;
  }
}
