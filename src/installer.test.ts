import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { install } from './installer.js';

const packageRoot = await mkdtemp(join(tmpdir(), 'dev-skills-'));

try {
  const selected = await install({
    cwd: packageRoot,
    skills: ['code-explanation'],
    all: false,
    context: 'Node.js + TypeScript',
    force: false,
  });

  assert.deepEqual(selected, ['code-explanation']);
  assert.match(
    await readFile(join(packageRoot, '.agents/skills/code-explanation/SKILL.md'), 'utf8'),
    /name: code-explanation/,
  );
  assert.match(
    await readFile(join(packageRoot, '.agents/skills/code-explanation/SKILL.md'), 'utf8'),
    /# Explain code to learn from the project/,
  );
  assert.equal(
    await readFile(join(packageRoot, '.agents/skills-context.md'), 'utf8'),
    'Node.js + TypeScript\n',
  );

  const languageRoot = await mkdtemp(join(tmpdir(), 'dev-skills-language-'));
  try {
    await mkdir(join(languageRoot, '.agents'), { recursive: true });
    await writeFile(
      join(languageRoot, '.agents/skills-context.md'),
      'Existing project context\n',
      'utf8',
    );
    await install({
      cwd: languageRoot,
      skills: ['code-explanation'],
      all: false,
      language: 'en-US',
      force: false,
    });

    assert.match(
      await readFile(join(languageRoot, '.agents/skills-context.md'), 'utf8'),
      /Existing project context/,
    );
    assert.match(
      await readFile(join(languageRoot, '.agents/skills-context.md'), 'utf8'),
      /Respond in English unless the user requests another language/,
    );
    assert.match(
      await readFile(join(languageRoot, '.agents/skills/code-explanation/SKILL.md'), 'utf8'),
      /description: "Explain code, functions, flows/,
    );
    assert.match(
      await readFile(join(languageRoot, '.agents/skills/code-explanation/SKILL.md'), 'utf8'),
      /# Explain code to learn from the project/,
    );
    await assert.rejects(readdir(join(languageRoot, '.agents/skills/code-explanation/locales')), {
      code: 'ENOENT',
    });
  } finally {
    await rm(languageRoot, { recursive: true, force: true });
  }

  const fallbackRoot = await mkdtemp(join(tmpdir(), 'dev-skills-fallback-'));
  try {
    await install({
      cwd: fallbackRoot,
      skills: ['code-explanation'],
      all: false,
      language: 'pt-BR',
      force: false,
    });

    assert.match(
      await readFile(join(fallbackRoot, '.agents/skills-context.md'), 'utf8'),
      /Use pt-BR as the preferred language for generated responses, specifications, and documentation/,
    );
    assert.match(
      await readFile(join(fallbackRoot, '.agents/skills/code-explanation/SKILL.md'), 'utf8'),
      /# Explain code to learn from the project/,
    );
  } finally {
    await rm(fallbackRoot, { recursive: true, force: true });
  }
} finally {
  await rm(packageRoot, { recursive: true, force: true });
}
