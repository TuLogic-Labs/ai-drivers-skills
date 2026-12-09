import { readFile, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isSkillName, skillNames, type SkillName } from './catalog.js';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export interface HelpOptions {
  cwd: string;
  language?: string;
}

export async function generalHelp(options: HelpOptions): Promise<string> {
  const descriptions = await Promise.all(
    skillNames.map(
      async (skill) => `${skill} — ${extractDescription(await resolveMarkdown(skill, options))}`,
    ),
  );
  return descriptions.join('\n');
}

export async function skillHelp(skill: string, options: HelpOptions): Promise<string> {
  if (!isSkillName(skill)) {
    throw new Error(`Unknown skill: "${skill}". Use "ai-drivers help" to see the catalog.`);
  }

  return resolveMarkdown(skill, options);
}

async function resolveMarkdown(skill: SkillName, options: HelpOptions): Promise<string> {
  if (!options.language) {
    const installed = resolve(options.cwd, '.agents', 'skills', skill, 'SKILL.md');
    if (await isFile(installed)) return readFile(installed, 'utf8');
  }

  const language = options.language ? normalizeLanguage(options.language).split('-')[0] : 'en';
  const skillRoot = join(packageRoot, 'skill-definitions', skill);
  const localized = join(skillRoot, 'locales', language, 'SKILL.md');
  if (await isFile(localized)) return readFile(localized, 'utf8');

  const fallback = join(skillRoot, 'locales', 'en', 'SKILL.md');
  if (await isFile(fallback)) return readFile(fallback, 'utf8');
  return readFile(join(skillRoot, 'SKILL.md'), 'utf8');
}

function extractDescription(markdown: string): string {
  const match = markdown.match(/^description:\s*(?:"([^"]*)"|'([^']*)'|(.+))$/m);
  return (match?.[1] ?? match?.[2] ?? match?.[3] ?? 'No description available.').trim();
}

function normalizeLanguage(value: string): string {
  const language = value.trim();
  if (!/^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(language)) {
    throw new Error(
      `Invalid language: "${value}". Use a BCP 47 code such as en, es, fr, or pt-BR.`,
    );
  }

  return language
    .split('-')
    .map((part, index) => {
      if (index === 0) return part.toLowerCase();
      if (part.length === 2 || part.length === 3) return part.toUpperCase();
      return part;
    })
    .join('-');
}

async function isFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch (error: unknown) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false;
    throw error;
  }
}
