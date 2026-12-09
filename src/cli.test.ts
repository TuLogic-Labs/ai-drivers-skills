import assert from 'node:assert/strict';
import { execFile as execFileCallback, spawn } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { skillNames } from './catalog.js';

const execFile = promisify(execFileCallback);
const cliPath = join(dirname(fileURLToPath(import.meta.url)), 'cli.js');

async function runCli(...args: string[]): Promise<{ stdout: string; stderr: string }> {
  return execFile(process.execPath, [cliPath, ...args]);
}

function runInteractive(
  args: string[],
  cwd: string,
  input: string,
): Promise<{ stdout: string; stderr: string; code: number | null }> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cliPath, ...args], { cwd });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk: Buffer) => {
      stdout += chunk.toString();
    });
    child.stderr.on('data', (chunk: Buffer) => {
      stderr += chunk.toString();
    });
    child.once('error', reject);
    child.once('close', (code) => resolve({ stdout, stderr, code }));
    child.stdin.end(input);
  });
}

async function createInstalledProject(parent: string, name: string): Promise<string> {
  const project = await mkdtemp(join(parent, `${name}-`));
  await mkdir(join(project, '.agents/skills/code-explanation/nested'), { recursive: true });
  await writeFile(
    join(project, '.agents/skills/code-explanation/nested/file.md'),
    'skill content',
    'utf8',
  );
  await mkdir(join(project, '.agents/skills/quality-verification'), { recursive: true });
  await writeFile(join(project, '.agents/skills-context.md'), 'approved context\n', 'utf8');
  await mkdir(join(project, 'docs'), { recursive: true });
  await writeFile(join(project, 'docs/constitution.md'), 'approved constitution\n', 'utf8');
  return project;
}

const testRoot = await mkdtemp(join(tmpdir(), 'dev-skills-cli-help-'));

try {
  const { stdout: generalHelp } = await runCli('help');
  assert.match(generalHelp, /Commands:/);
  assert.match(generalHelp, /Skills:/);
  assert.match(generalHelp, /install.*Install skills/);
  assert.match(generalHelp, /remove.*Remove installed skills/);
  assert.match(generalHelp, /list.*List catalog skill names/);
  assert.match(generalHelp, /help.*Show help/);
  for (const skill of skillNames) assert.match(generalHelp, new RegExp(skill));
  assert.match(generalHelp, /Explain code, functions, flows, and modules/);
  assert.match(generalHelp, /Implement a complete capability/);

  const { stdout: detailedHelp } = await runCli('code-explanation', 'help');
  assert.match(detailedHelp, /# Explain code to learn from the project/);
  assert.match(detailedHelp, /## Procedure/);

  const { stdout: spanishHelp } = await runCli('code-explanation', 'help', '--language', 'es');
  assert.match(spanishHelp, /# Explicar código para aprender del proyecto/);

  const installedRoot = await mkdtemp(join(testRoot, 'installed-'));
  try {
    await mkdir(join(installedRoot, '.agents/skills/code-explanation'), { recursive: true });
    await writeFile(
      join(installedRoot, '.agents/skills/code-explanation/SKILL.md'),
      '---\nname: code-explanation\ndescription: "Descripción instalada"\n---\n\n# Ayuda instalada\n',
      'utf8',
    );

    const installed = await execFile(process.execPath, [cliPath, 'code-explanation', 'help'], {
      cwd: installedRoot,
    });
    assert.match(installed.stdout, /# Ayuda instalada/);

    const { stdout: mixedHelp } = await execFile(process.execPath, [cliPath, 'help'], {
      cwd: installedRoot,
    });
    assert.match(mixedHelp, /Descripción instalada/);
    assert.match(mixedHelp, /Implement a complete capability/);
  } finally {
    await rm(installedRoot, { recursive: true, force: true });
  }

  const { stdout: fallbackHelp } = await runCli('code-explanation', 'help', '--language', 'de');
  assert.match(fallbackHelp, /# Explain code to learn from the project/);

  await assert.rejects(runCli('unknown-skill', 'help'), /Unknown skill/);

  const { stdout: list } = await runCli('list');
  assert.equal(list.trim(), skillNames.join('\n'));

  const { stdout: installHelp } = await runCli('install', '--help');
  assert.match(installHelp, /--exclude/);

  const { stdout: detailedInstallHelp } = await runCli('help', 'install');
  assert.match(detailedInstallHelp, /Usage:/);
  assert.match(detailedInstallHelp, /--with-constitution/);
  const { stdout: installHelpAlias } = await runCli('install', 'help');
  assert.equal(installHelpAlias, detailedInstallHelp);

  const { stdout: detailedRemoveHelp } = await runCli('help', 'remove');
  assert.match(detailedRemoveHelp, /--all/);
  assert.match(detailedRemoveHelp, /--yes/);
  const { stdout: removeHelpAlias } = await runCli('remove', 'help');
  assert.equal(removeHelpAlias, detailedRemoveHelp);

  const { stdout: detailedListHelp } = await runCli('help', 'list');
  assert.match(detailedListHelp, /catalog skill names/);
  const { stdout: listHelpAlias } = await runCli('list', 'help');
  assert.equal(listHelpAlias, detailedListHelp);

  const { stdout: detailedHelpHelp } = await runCli('help', 'help');
  assert.match(detailedHelpHelp, /command-specific help/);

  const { stdout: localizedGeneralHelp } = await runCli('help', '--language', 'es');
  assert.match(localizedGeneralHelp, /Commands:/);
  assert.match(localizedGeneralHelp, /Explicar código/);
  await assert.rejects(runCli('help', 'unknown-command'), /Unknown command/);

  const confirmedRoot = await createInstalledProject(testRoot, 'confirmed');
  const confirmed = await runInteractive(['remove', 'code-explanation'], confirmedRoot, 'YES\n');
  assert.equal(confirmed.code, 0);
  assert.match(confirmed.stdout, /The following skill will be removed:\n- code-explanation/);
  assert.match(confirmed.stdout, /removed/i);
  await assert.rejects(
    readFile(join(confirmedRoot, '.agents/skills/code-explanation/nested/file.md')),
    {
      code: 'ENOENT',
    },
  );
  assert.equal(
    await readFile(join(confirmedRoot, '.agents/skills-context.md'), 'utf8'),
    'approved context\n',
  );
  assert.equal(
    await readFile(join(confirmedRoot, 'docs/constitution.md'), 'utf8'),
    'approved constitution\n',
  );
  await readdir(join(confirmedRoot, '.agents/skills/quality-verification'));

  const canceledRoot = await createInstalledProject(testRoot, 'canceled');
  const canceled = await runInteractive(['remove', 'code-explanation'], canceledRoot, 'n\n');
  assert.equal(canceled.code, 0);
  assert.match(canceled.stdout, /canceled/i);
  await readFile(join(canceledRoot, '.agents/skills/code-explanation/nested/file.md'));

  const aliasRoot = await createInstalledProject(testRoot, 'alias');
  const alias = await runCli('code-explanation', 'remove', '--yes', '--cwd', aliasRoot);
  assert.match(alias.stdout, /removed/i);
  await assert.rejects(
    readFile(join(aliasRoot, '.agents/skills/code-explanation/nested/file.md')),
    {
      code: 'ENOENT',
    },
  );

  const shortYesRoot = await createInstalledProject(testRoot, 'short-yes');
  await runCli('remove', 'code-explanation', '-y', '--cwd', shortYesRoot);
  await assert.rejects(
    readFile(join(shortYesRoot, '.agents/skills/code-explanation/nested/file.md')),
    {
      code: 'ENOENT',
    },
  );

  await assert.rejects(runCli('remove', 'unknown-skill', '--yes'), /Unknown skill/);
  const missingRoot = await mkdtemp(join(testRoot, 'missing-'));
  await assert.rejects(
    runCli('remove', 'code-explanation', '--yes', '--cwd', missingRoot),
    /not installed/i,
  );

  const removeHelp = await runCli('remove', '--help');
  assert.match(removeHelp.stdout, /--yes/);
  assert.match(removeHelp.stdout, /--all/);

  const allRoot = await createInstalledProject(testRoot, 'all');
  await mkdir(join(allRoot, '.agents/skills/foreign-skill'), { recursive: true });
  await writeFile(join(allRoot, '.agents/skills/foreign-skill/SKILL.md'), 'foreign skill', 'utf8');
  const all = await runInteractive(['remove', '--all', '--cwd', allRoot], allRoot, 'y\n');
  assert.equal(all.code, 0);
  assert.match(
    all.stdout,
    /The following skills will be removed:[\s\S]*- code-explanation[\s\S]*- quality-verification/,
  );
  await assert.rejects(readFile(join(allRoot, '.agents/skills/code-explanation/nested/file.md')), {
    code: 'ENOENT',
  });
  await readdir(join(allRoot, '.agents/skills/foreign-skill'));
  await readFile(join(allRoot, '.agents/skills-context.md'));
  await readFile(join(allRoot, 'docs/constitution.md'));

  const allYesRoot = await createInstalledProject(testRoot, 'all-yes');
  const allYes = await runCli('remove', '--all', '--yes', '--cwd', allYesRoot);
  assert.match(allYes.stdout, /The following skills will be removed:/);
  await assert.rejects(readFile(join(allYesRoot, '.agents/skills/quality-verification')), {
    code: 'ENOENT',
  });

  const emptyRoot = await mkdtemp(join(testRoot, 'empty-'));
  await assert.rejects(
    runCli('remove', '--all', '--yes', '--cwd', emptyRoot),
    /No installed skills/,
  );
} finally {
  await rm(testRoot, { recursive: true, force: true });
}
