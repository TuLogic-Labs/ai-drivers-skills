import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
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
  force: boolean;
}

export async function install(options: InstallOptions): Promise<SkillName[]> {
  const selected = options.all
    ? [...skillNames]
    : options.skills.filter(isSkillName);

  if (selected.length === 0) {
    throw new Error('No se seleccionaron skills válidas. Usa --all o indica nombres del catálogo.');
  }

  const targetRoot = resolve(options.cwd, '.agents', 'skills');
  await mkdir(targetRoot, { recursive: true });

  for (const name of selected) {
    const source = join(packageRoot, 'skills', name);
    const destination = join(targetRoot, name);
    await cp(source, destination, { recursive: true, force: options.force });
  }

  const context = await loadContext(options);
  if (context) {
    const destination = resolve(options.cwd, contextFile);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, context.endsWith('\n') ? context : `${context}\n`, 'utf8');
  }

  return selected;
}

async function loadContext(options: InstallOptions): Promise<string | undefined> {
  if (options.context) return options.context;
  if (!options.contextFile) return undefined;
  return readFile(resolve(options.cwd, options.contextFile), 'utf8');
}
