#!/usr/bin/env node
import { createInterface } from 'node:readline/promises';
import { resolve } from 'node:path';
import { isSkillName } from './catalog.js';
import { commandHelp, commandList, isCommandName } from './command-help.js';
import { generalHelp, skillHelp } from './help.js';
import { install } from './installer.js';
import { skillNames } from './catalog.js';
import { assertSkillInstalled, installedSkills, removeSkill } from './remover.js';

function help(): void {
  console.log(`ai-drivers — installs reusable skills for coding agents

Usage:
  ai-drivers install --all [options]
  ai-drivers install <skill> [skill...] [options]
  ai-drivers help [--language <code>]
  ai-drivers <skill> help [--language <code>]
  ai-drivers remove <skill> [options]
  ai-drivers <skill> remove [options]
  ai-drivers list

Install options:
  --all                 Install all skills from the catalog
  --exclude <skill>     Exclude skills with repeated or comma-separated values
  --context "..."       Save project context to .agents/skills-context.md
  --context-file <path> Read context from an existing file
  --language <code>     Response and documentation language (translations: en, es, fr)
  --lang <code>         Alias for --language
  --with-constitution   Create a draft docs/constitution.md template
  --cwd <path>          Target project (defaults to the current directory)
  --force               Overwrite existing files
  --help                Show this help

Remove options:
  --yes, -y             Skip the removal confirmation prompt
  --cwd <path>          Target project (defaults to the current directory)
  --help                Show removal help

When no --context or --context-file is provided, a structured project context
template is created at .agents/skills-context.md if it does not exist.

Examples:
  npx ai-drivers help
  npx ai-drivers code-explanation help --language es
  npx ai-drivers install --all --language es --context "Node API with PostgreSQL and Vitest"
  npx ai-drivers install code-explanation quality-verification --context-file ./PROJECT.md
`);
}

function value(args: string[], ...flags: string[]): string | undefined {
  const index = args.findIndex((arg) => flags.includes(arg));
  return index >= 0 ? args[index + 1] : undefined;
}

function values(args: string[], flag: string): string[] {
  const result: string[] = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === flag && args[index + 1]) {
      result.push(...args[index + 1].split(',').map((value) => value.trim()));
    }
  }
  return result;
}

function positionalSkills(args: string[]): string[] {
  const valueFlags = new Set([
    '--context',
    '--context-file',
    '--language',
    '--lang',
    '--cwd',
    '--exclude',
  ]);
  const skills: string[] = [];

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (valueFlags.has(arg)) {
      index += 1;
    } else if (!arg.startsWith('--')) {
      skills.push(arg);
    }
  }

  return skills;
}

async function main(): Promise<void> {
  const [, , command, ...args] = process.argv;
  if (command === 'help') {
    const topic = positionalHelpTopic(args);
    if (topic) {
      console.log(commandHelp(topic));
      return;
    }
    const skills = await generalHelp({
      cwd: process.cwd(),
      language: value(args, '--language', '--lang'),
    });
    console.log(`Commands:\n${commandList()}\n\nSkills:\n${skills}`);
    return;
  }
  if (args[0] === 'help' && command && command !== 'help') {
    if (isCommandName(command)) {
      console.log(commandHelp(command));
      return;
    }
  }
  if (command === 'remove') {
    await removeCommand(args);
    return;
  }
  if (args[0] === 'remove') {
    if (!isSkillName(command ?? '')) {
      throw new Error(
        `Unknown skill: "${command ?? ''}". Use "ai-drivers list" to see the catalog.`,
      );
    }
    await removeCommand([command, ...args.slice(1)]);
    return;
  }
  if (args[0] === 'help') {
    if (!isSkillName(command ?? '')) {
      throw new Error(
        `Unknown skill: "${command ?? ''}". Use "ai-drivers help" to see the catalog.`,
      );
    }
    console.log(
      await skillHelp(command, {
        cwd: process.cwd(),
        language: value(args, '--language', '--lang'),
      }),
    );
    return;
  }
  if (command === 'list') {
    console.log(skillNames.join('\n'));
    return;
  }
  if (command === 'install' && args.includes('--help')) {
    console.log(commandHelp('install'));
    return;
  }
  if (command !== 'install' || args.length === 0) {
    help();
    return;
  }

  const skills = positionalSkills(args);
  const context = value(args, '--context');
  const contextFile = value(args, '--context-file');
  const language = value(args, '--language', '--lang');
  const cwd = resolve(value(args, '--cwd') ?? process.cwd());
  const exclude = values(args, '--exclude');
  const selected = await install({
    cwd,
    skills,
    all: args.includes('--all'),
    exclude,
    context,
    contextFile,
    language,
    withConstitution: args.includes('--with-constitution'),
    force: args.includes('--force'),
  });

  console.log(`Installed in ${cwd}: ${selected.join(', ')}`);
  console.log('Project context available at .agents/skills-context.md');
  if (args.includes('--with-constitution'))
    console.log('Constitution draft saved to docs/constitution.md');
}

function positionalHelpTopic(args: string[]): string | undefined {
  const valueFlags = new Set(['--language', '--lang']);
  for (let index = 0; index < args.length; index += 1) {
    if (valueFlags.has(args[index])) {
      index += 1;
    } else if (!args[index].startsWith('--')) {
      return args[index];
    }
  }
  return undefined;
}

async function removeCommand(args: string[]): Promise<void> {
  if (args.includes('--help')) {
    console.log(commandHelp('remove'));
    return;
  }

  const cwd = resolve(value(args, '--cwd') ?? process.cwd());
  const skill = positionalRemoveSkill(args);
  if (args.includes('--all') && skill) {
    throw new Error('Do not combine --all with an individual skill name.');
  }

  const skills = args.includes('--all')
    ? await installedSkills(cwd)
    : skill
      ? (await assertSkillInstalled(skill, cwd), [skill])
      : [];
  if (skills.length === 0) {
    if (args.includes('--all')) throw new Error(`No installed skills found in ${cwd}.`);
    throw new Error('Provide a catalog skill name to remove.');
  }

  printRemovalPreview(skills);
  const confirmed = args.includes('--yes') || args.includes('-y') || (await confirmRemoval());
  if (!confirmed) {
    console.log('Removal canceled.');
    return;
  }

  for (const selected of skills) await removeSkill(selected, cwd);
  console.log(`Removed ${skills.join(', ')} from ${cwd}.`);
}

function positionalRemoveSkill(args: string[]): string | undefined {
  const skill = args.find((arg, index) => {
    if (arg === '--cwd') return false;
    if (index > 0 && args[index - 1] === '--cwd') return false;
    return !arg.startsWith('-');
  });
  return skill;
}

function printRemovalPreview(skills: string[]): void {
  const noun = skills.length === 1 ? 'skill' : 'skills';
  console.log(
    `The following ${noun} will be removed:\n${skills.map((skill) => `- ${skill}`).join('\n')}`,
  );
}

async function confirmRemoval(): Promise<boolean> {
  const readline = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = await readline.question('Continue? [y/N] ');
    return /^(?:y|yes)$/i.test(answer.trim());
  } finally {
    readline.close();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
