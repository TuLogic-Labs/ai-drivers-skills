import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { install } from './installer.js';

const packageRoot = await mkdtemp(join(tmpdir(), 'dev-skills-'));

try {
  const selected = await install({
    cwd: packageRoot,
    skills: ['explain-code'],
    all: false,
    context: 'Node.js + TypeScript',
    force: false,
  });

  assert.deepEqual(selected, ['explain-code']);
  assert.match(await readFile(join(packageRoot, '.agents/skills/explain-code/SKILL.md'), 'utf8'), /name: explain-code/);
  assert.equal(await readFile(join(packageRoot, '.agents/skills-context.md'), 'utf8'), 'Node.js + TypeScript\n');
} finally {
  await rm(packageRoot, { recursive: true, force: true });
}
