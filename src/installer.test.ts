import assert from 'node:assert/strict';
import { execFile as execFileCallback } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { skillNames } from './catalog.js';
import { install } from './installer.js';

const execFile = promisify(execFileCallback);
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
  await assert.rejects(readFile(join(packageRoot, 'docs/constitution.md')), { code: 'ENOENT' });

  const complete = await install({
    cwd: packageRoot,
    skills: [],
    all: true,
    force: false,
  });
  assert.deepEqual(complete, [...skillNames]);

  const exclusionRoot = await mkdtemp(join(tmpdir(), 'dev-skills-exclude-'));
  try {
    const excluded = await install({
      cwd: exclusionRoot,
      skills: [],
      all: true,
      exclude: ['git-workflow', 'issue-management'],
      force: false,
    });

    assert.deepEqual(excluded, [
      'code-explanation',
      'feature-implementation',
      'spec-driven-development',
      'quality-verification',
    ]);
    await assert.rejects(readdir(join(exclusionRoot, '.agents/skills/git-workflow')), {
      code: 'ENOENT',
    });
    await assert.rejects(readdir(join(exclusionRoot, '.agents/skills/issue-management')), {
      code: 'ENOENT',
    });
    await readdir(join(exclusionRoot, '.agents/skills/code-explanation'));

    const cliRoot = await mkdtemp(join(tmpdir(), 'dev-skills-cli-exclude-'));
    try {
      const { stdout } = await execFile(process.execPath, [
        join(dirname(fileURLToPath(import.meta.url)), 'cli.js'),
        'install',
        '--all',
        '--exclude',
        'git-workflow,issue-management',
        '--exclude',
        'code-explanation',
        '--cwd',
        cliRoot,
        '--context',
        'CLI exclusion test',
      ]);
      assert.match(stdout, /feature-implementation, spec-driven-development, quality-verification/);
      await assert.rejects(readdir(join(cliRoot, '.agents/skills/git-workflow')), {
        code: 'ENOENT',
      });
      await readdir(join(cliRoot, '.agents/skills/feature-implementation'));
    } finally {
      await rm(cliRoot, { recursive: true, force: true });
    }

    await assert.rejects(
      install({
        cwd: exclusionRoot,
        skills: [],
        all: false,
        exclude: ['git-workflow'],
        force: false,
      }),
      /--exclude can only be used together with --all/,
    );
    await assert.rejects(
      install({
        cwd: exclusionRoot,
        skills: [],
        all: true,
        exclude: ['not-a-skill'],
        force: false,
      }),
      /Unknown skills in --exclude: not-a-skill/,
    );
    await assert.rejects(
      install({
        cwd: exclusionRoot,
        skills: [],
        all: true,
        exclude: [...skillNames],
        force: false,
      }),
      /No valid skills selected/,
    );
  } finally {
    await rm(exclusionRoot, { recursive: true, force: true });
  }

  const templateRoot = await mkdtemp(join(tmpdir(), 'dev-skills-context-template-'));
  try {
    await install({
      cwd: templateRoot,
      skills: ['code-explanation'],
      all: false,
      force: false,
    });

    let template = await readFile(join(templateRoot, '.agents/skills-context.md'), 'utf8');
    assert.match(template, /# Project context: \{\{PROJECT_NAME\}\}/);
    assert.match(template, /## Database and migrations/);
    assert.match(template, /## External APIs and integrations/);
    assert.match(template, /## Testing strategy/);
    assert.match(template, /## Code quality and review/);
    assert.match(template, /placeholder|open question/i);
    assert.match(template, /\n$/);

    await install({
      cwd: templateRoot,
      skills: ['code-explanation'],
      all: false,
      language: 'es',
      force: true,
    });
    template = await readFile(join(templateRoot, '.agents/skills-context.md'), 'utf8');
    assert.match(template, /# Contexto del proyecto/);
    assert.match(template, /## Base de datos y migraciones/);
    assert.match(template, /Responde en español/);

    await install({
      cwd: templateRoot,
      skills: ['code-explanation'],
      all: false,
      language: 'fr',
      force: true,
    });
    template = await readFile(join(templateRoot, '.agents/skills-context.md'), 'utf8');
    assert.match(template, /# Contexte du projet/);
    assert.match(template, /## Base de données et migrations/);
    assert.match(template, /Réponds en français/);

    await writeFile(join(templateRoot, '.agents/skills-context.md'), 'Approved context\n', 'utf8');
    await install({
      cwd: templateRoot,
      skills: ['code-explanation'],
      all: false,
      force: false,
    });
    assert.equal(
      await readFile(join(templateRoot, '.agents/skills-context.md'), 'utf8'),
      'Approved context\n',
    );

    await install({
      cwd: templateRoot,
      skills: ['code-explanation'],
      all: false,
      force: true,
    });
    assert.match(
      await readFile(join(templateRoot, '.agents/skills-context.md'), 'utf8'),
      /# Project context: \{\{PROJECT_NAME\}\}/,
    );
  } finally {
    await rm(templateRoot, { recursive: true, force: true });
  }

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

  const constitutionRoot = await mkdtemp(join(tmpdir(), 'dev-skills-constitution-'));
  try {
    await install({
      cwd: constitutionRoot,
      skills: ['code-explanation'],
      all: false,
      language: 'es',
      withConstitution: true,
      force: false,
    });

    let constitution = await readFile(join(constitutionRoot, 'docs/constitution.md'), 'utf8');
    assert.match(constitution, /Constitución de \{\{PROJECT_NAME\}\}/);
    assert.match(constitution, /Borrador generado/);
    assert.match(constitution, /qué evidencia/);
    assert.doesNotMatch(constitution, /Laravel|React|Veetri|multi-tenant/i);
    assert.match(constitution, /\n$/);

    await install({
      cwd: constitutionRoot,
      skills: ['code-explanation'],
      all: false,
      language: 'fr',
      withConstitution: true,
      force: true,
    });
    constitution = await readFile(join(constitutionRoot, 'docs/constitution.md'), 'utf8');
    assert.match(constitution, /Constitution de \{\{PROJECT_NAME\}\}/);
    assert.match(constitution, /Brouillon généré/);

    await install({
      cwd: constitutionRoot,
      skills: ['code-explanation'],
      all: false,
      language: 'de-DE',
      withConstitution: true,
      force: true,
    });
    constitution = await readFile(join(constitutionRoot, 'docs/constitution.md'), 'utf8');
    assert.match(constitution, /Constitution of \{\{PROJECT_NAME\}\}/);

    await writeFile(
      join(constitutionRoot, 'docs/constitution.md'),
      'Approved constitution\n',
      'utf8',
    );
    await install({
      cwd: constitutionRoot,
      skills: ['code-explanation'],
      all: false,
      withConstitution: true,
      force: false,
    });
    assert.equal(
      await readFile(join(constitutionRoot, 'docs/constitution.md'), 'utf8'),
      'Approved constitution\n',
    );
  } finally {
    await rm(constitutionRoot, { recursive: true, force: true });
  }
} finally {
  await rm(packageRoot, { recursive: true, force: true });
}
