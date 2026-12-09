import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isSkillName, skillNames, type SkillName } from './catalog.js';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contextFile = '.agents/skills-context.md';

export interface InstallOptions {
  cwd: string;
  skills: string[];
  all: boolean;
  exclude?: string[];
  context?: string;
  contextFile?: string;
  language?: string;
  withConstitution?: boolean;
  force: boolean;
}

export async function install(options: InstallOptions): Promise<SkillName[]> {
  const language = options.language ? normalizeLanguage(options.language) : undefined;
  const excluded = options.exclude ?? [];

  if (excluded.length > 0 && !options.all) {
    throw new Error('--exclude can only be used together with --all.');
  }

  if (excluded.some((skill) => skill.trim() === '')) {
    throw new Error('Empty skill in --exclude.');
  }

  const invalidExcluded = excluded.filter((skill) => !isSkillName(skill));
  if (invalidExcluded.length > 0) {
    throw new Error(`Unknown skills in --exclude: ${invalidExcluded.join(', ')}.`);
  }

  const selected = options.all
    ? skillNames.filter((skill) => !excluded.includes(skill))
    : options.skills.filter(isSkillName);

  if (selected.length === 0) {
    throw new Error('No valid skills selected. Use --all or provide catalog skill names.');
  }

  const targetRoot = resolve(options.cwd, '.agents', 'skills');
  await mkdir(targetRoot, { recursive: true });

  for (const name of selected) {
    const source = await resolveSkillSource(name, language);
    const destination = join(targetRoot, name);
    await cp(source, destination, { recursive: true, force: options.force });
    await rm(join(destination, 'locales'), { recursive: true, force: true });
  }

  const context = addLanguage(await loadContext(options, language), language);
  if (context) {
    const destination = resolve(options.cwd, contextFile);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, context.endsWith('\n') ? context : `${context}\n`, 'utf8');
  }

  if (options.withConstitution) await writeConstitution(options, language);

  return selected;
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

function addLanguage(
  context: string | undefined,
  language: string | undefined,
): string | undefined {
  if (!language) return context;

  const instruction =
    {
      en: 'Respond in English unless the user requests another language.',
      es: 'Responde en español salvo que el usuario solicite otro idioma.',
      fr: "Réponds en français sauf si l'utilisateur demande une autre langue.",
    }[language.split('-')[0]] ??
    `Use ${language} as the preferred language for generated responses, specifications, and documentation.`;
  const languageContext = [
    '## Working language',
    '',
    `- ${instruction}`,
    '- Keep file names, commands, identifiers, and code as required by the repository.',
  ].join('\n');

  if (!context) return languageContext;

  const withoutLanguage = context
    .replace(/\n## (?:Working language|Idioma de trabajo|Langue de travail)\n[\s\S]*$/m, '')
    .trimEnd();
  return `${withoutLanguage}\n\n${languageContext}`;
}

async function resolveSkillSource(skill: SkillName, language: string | undefined): Promise<string> {
  const skillRoot = join(packageRoot, 'skill-definitions', skill);
  const requested = language?.split('-')[0] ?? 'en';
  const localized = join(skillRoot, 'locales', requested);
  if (await isDirectory(localized)) return localized;

  const fallback = join(skillRoot, 'locales', 'en');
  if (await isDirectory(fallback)) return fallback;
  return skillRoot;
}

async function writeConstitution(
  options: InstallOptions,
  language: string | undefined,
): Promise<void> {
  const destination = resolve(options.cwd, 'docs', 'constitution.md');
  if (!options.force && (await isFile(destination))) return;

  const source = await resolveSkillSource('spec-driven-development', language);
  const template = await readFile(join(source, 'assets', 'constitution-template.md'), 'utf8');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, template.endsWith('\n') ? template : `${template}\n`, 'utf8');
}

async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory();
  } catch (error: unknown) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false;
    throw error;
  }
}

async function isFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch (error: unknown) {
    if (isFileNotFound(error)) return false;
    throw error;
  }
}

async function loadContext(
  options: InstallOptions,
  language: string | undefined,
): Promise<string | undefined> {
  if (options.context) return options.context;
  if (options.contextFile) {
    return await readFile(resolve(options.cwd, options.contextFile), 'utf8');
  }

  const destination = resolve(options.cwd, contextFile);
  if (!options.force) {
    try {
      return await readFile(destination, 'utf8');
    } catch (error: unknown) {
      if (!isFileNotFound(error)) throw error;
    }
  }

  return await readContextTemplate(language);
}

async function readContextTemplate(language: string | undefined): Promise<string> {
  const templateRoot = join(packageRoot, 'templates', 'context', 'locales');
  const requested = language?.split('-')[0] ?? 'en';
  const localized = join(templateRoot, requested, 'skills-context.md');
  if (await isFile(localized)) return readFile(localized, 'utf8');
  return readFile(join(templateRoot, 'en', 'skills-context.md'), 'utf8');
}

function isFileNotFound(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}
