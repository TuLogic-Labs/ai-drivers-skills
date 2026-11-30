#!/usr/bin/env node
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';

const definitionsRoot = join(process.cwd(), 'skill-definitions');
const findings = [];

async function filesIn(directory, skipLocales = false) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (skipLocales && entry.name === 'locales') continue;

    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await filesIn(path, skipLocales)));
    else if (extname(entry.name).toLowerCase() === '.md') files.push(path);
  }

  return files;
}

function relativeFiles(files, root) {
  return new Map(files.map((file) => [relative(root, file), file]));
}

function report(path, message) {
  findings.push(`${relative(process.cwd(), path)}: ${message}`);
}

const rootSkill = join(definitionsRoot, 'SKILL.md');
const rootSkillContent = await readFile(rootSkill, 'utf8');
if (!rootSkillContent.includes('.agents/skills-context.md')) {
  report(rootSkill, 'must reference .agents/skills-context.md');
}

const entries = await readdir(definitionsRoot, { withFileTypes: true });
for (const entry of entries.filter((item) => item.isDirectory() && item.name !== 'locales')) {
  const skillRoot = join(definitionsRoot, entry.name);
  const skillFile = join(skillRoot, 'SKILL.md');
  const skillContent = await readFile(skillFile, 'utf8');

  if (!skillContent.includes('.agents/skills-context.md')) {
    report(skillFile, 'must reference .agents/skills-context.md');
  }

  const canonical = relativeFiles(await filesIn(skillRoot, true), skillRoot);
  const englishRoot = join(skillRoot, 'locales', 'en');
  const english = relativeFiles(await filesIn(englishRoot), englishRoot);

  for (const [file, path] of canonical) {
    if (!(await readFile(path, 'utf8')).trim()) report(path, 'must not be empty');
    if (!english.has(file)) report(path, `is missing from locales/en/${file}`);
  }

  for (const file of english.keys()) {
    if (!canonical.has(file)) report(join(englishRoot, file), `has no canonical source at ${file}`);
  }
}

if (findings.length > 0) {
  console.error('Skill definitions audit failed:');
  for (const finding of findings) console.error(`- ${finding}`);
  process.exitCode = 1;
} else {
  console.log('Skill definitions audit passed.');
}
