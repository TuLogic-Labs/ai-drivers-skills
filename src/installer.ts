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

  for (const name of selected) {
    const source = await resolveSkillSource(name, language);
    const destination = join(targetRoot, name);
    await cp(source, destination, { recursive: true, force: options.force });
    await rm(join(destination, 'locales'), { recursive: true, force: true });
  }

  const context = addLanguage(await loadContext(options), language);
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

function addLanguage(context: string | undefined, language: string | undefined): string | undefined {
  if (!language) return context;

  const instruction = {
    en: 'Respond in English unless the user requests another language.',
    es: 'Responde en español salvo que el usuario solicite otro idioma.',
    fr: "Réponds en français sauf si l'utilisateur demande une autre langue.",
  }[language.split('-')[0]] ?? `Usa ${language} como idioma preferido para las respuestas, especificaciones y documentación generadas.`;
  const languageContext = [
    '## Idioma de trabajo',
    '',
    `- ${instruction}`,
    '- Conserva nombres de archivos, comandos, identificadores y código tal como exige el repositorio.',
  ].join('\n');

  return context ? `${context.trimEnd()}\n\n${languageContext}` : languageContext;
}

async function resolveSkillSource(skill: SkillName, language: string | undefined): Promise<string> {
  const skillRoot = join(packageRoot, 'skills', skill);
  const requested = language?.split('-')[0] ?? 'es';
  const localized = join(skillRoot, 'locales', requested);
  if (await isDirectory(localized)) return localized;

  const fallback = join(skillRoot, 'locales', 'es');
  if (await isDirectory(fallback)) return fallback;
  return skillRoot;
}

async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory();
  } catch (error: unknown) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false;
    throw error;
  }
}

async function loadContext(options: InstallOptions): Promise<string | undefined> {
  if (options.context) return options.context;
  if (!options.contextFile) return undefined;
  return readFile(resolve(options.cwd, options.contextFile), 'utf8');
}
