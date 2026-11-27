import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isSkillName, skillNames, type SkillName } from './catalog.js';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contextFile = '.agents/skills-context.md';

interface LocaleCatalog {
  code: string;
  name: string;
  responseInstruction: string;
  description: string;
  files: Record<string, string>;
}

export interface InstallOptions {
  cwd: string;
  skills: string[];
  all: boolean;
  context?: string;
  contextFile?: string;
  language?: string;
  force: boolean;
}

export async function install(options: InstallOptions): Promise<SkillName[]> {
  const language = options.language ? normalizeLanguage(options.language) : undefined;
  const selected = options.all
    ? [...skillNames]
    : options.skills.filter(isSkillName);

  if (selected.length === 0) {
    throw new Error('No se seleccionaron skills válidas. Usa --all o indica nombres del catálogo.');
  }

  const targetRoot = resolve(options.cwd, '.agents', 'skills');
  await mkdir(targetRoot, { recursive: true });
  let localeForContext: LocaleCatalog | undefined;

  for (const name of selected) {
    const locale = language ? await loadLocale(name, language) : undefined;
    const source = join(packageRoot, 'skills', name);
    const destination = join(targetRoot, name);
    await cp(source, destination, { recursive: true, force: options.force });
    if (locale) {
      await installLocalizedFiles(destination, locale);
    }

    localeForContext ??= locale;
  }

  const context = addLanguage(await loadContext(options), language, localeForContext);
  if (context) {
    const destination = resolve(options.cwd, contextFile);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, context.endsWith('\n') ? context : `${context}\n`, 'utf8');
  }

  return selected;
}

function normalizeLanguage(value: string): string {
  const language = value.trim();
  if (!/^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(language)) {
    throw new Error(`Idioma no válido: "${value}". Usa un código BCP 47 como en, es, fr o pt-BR.`);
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
  locale: LocaleCatalog | undefined,
): string | undefined {
  if (!language) return context;

  const languageContext = [
    '## Idioma de trabajo',
    '',
    `- ${locale?.responseInstruction ?? `Usa ${language} como idioma preferido para las respuestas, especificaciones y documentación generadas.`}`,
    '- Conserva nombres de archivos, comandos, identificadores y código tal como exige el repositorio.',
  ].join('\n');

  return context ? `${context.trimEnd()}\n\n${languageContext}` : languageContext;
}

async function loadLocale(skill: SkillName, language: string): Promise<LocaleCatalog | undefined> {
  const baseLanguage = language.split('-')[0];
  try {
    const content = await readFile(join(packageRoot, 'skills', skill, 'locales', `${baseLanguage}.json`), 'utf8');
    return JSON.parse(content) as LocaleCatalog;
  } catch (error: unknown) {
    if (isFileNotFound(error)) return undefined;
    throw error;
  }
}

async function installLocalizedFiles(destination: string, locale: LocaleCatalog): Promise<void> {
  for (const [relativePath, content] of Object.entries(locale.files)) {
    const target = resolve(destination, relativePath);
    if (!target.startsWith(`${resolve(destination)}${sep}`) && target !== resolve(destination)) {
      throw new Error(`Ruta de locale no válida: ${relativePath}`);
    }
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content, 'utf8');
  }
}

function isFileNotFound(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}

async function loadContext(options: InstallOptions): Promise<string | undefined> {
  if (options.context) return options.context;
  if (!options.contextFile) return undefined;
  return readFile(resolve(options.cwd, options.contextFile), 'utf8');
}
