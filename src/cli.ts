#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { install } from './installer.js';
import { skillNames } from './catalog.js';

function help(): void {
  console.log(`ai-drivers — instala skills reutilizables para agentes de código

Uso:
  ai-drivers install --all [opciones]
  ai-drivers install <skill> [skill...] [opciones]
  ai-drivers list

Opciones de install:
  --all                 Instala las seis skills del catálogo
  --context "..."       Guarda contexto del proyecto en .agents/skills-context.md
  --context-file <ruta> Lee contexto desde un archivo existente
  --language <código>   Idioma de respuestas y documentación (en, es, fr, pt-BR)
  --lang <código>       Alias de --language
  --cwd <ruta>          Proyecto destino (por defecto: directorio actual)
  --force               Sobrescribe archivos existentes
  --help                Muestra esta ayuda

Ejemplos:
  npx ai-drivers install --all --language es --context "API Node con PostgreSQL y Vitest"
  npx ai-drivers install code-explanation quality-verification --context-file ./PROJECT.md
`);
}

function value(args: string[], ...flags: string[]): string | undefined {
  const index = args.findIndex((arg) => flags.includes(arg));
  return index >= 0 ? args[index + 1] : undefined;
}

function positionalSkills(args: string[]): string[] {
  const valueFlags = new Set(['--context', '--context-file', '--language', '--lang', '--cwd']);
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
  if (command === 'list') {
    console.log(skillNames.join('\n'));
    return;
  }
  if (command !== 'install' || args.includes('--help') || args.length === 0) {
    help();
    return;
  }

  const skills = positionalSkills(args);
  const context = value(args, '--context');
  const contextFile = value(args, '--context-file');
  const language = value(args, '--language', '--lang');
  const cwd = resolve(value(args, '--cwd') ?? process.cwd());
  const selected = await install({
    cwd,
    skills,
    all: args.includes('--all'),
    context,
    contextFile,
    language,
    force: args.includes('--force'),
  });

  console.log(`Instaladas en ${cwd}: ${selected.join(', ')}`);
  if (context || contextFile) console.log('Contexto guardado en .agents/skills-context.md');
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
