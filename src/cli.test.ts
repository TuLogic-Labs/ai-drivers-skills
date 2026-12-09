import assert from 'node:assert/strict';
import { execFile as execFileCallback } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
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

const testRoot = await mkdtemp(join(tmpdir(), 'dev-skills-cli-help-'));

try {
  const { stdout: generalHelp } = await runCli('help');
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
} finally {
  await rm(testRoot, { recursive: true, force: true });
}
