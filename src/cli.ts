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
  --cwd <ruta>          Proyecto destino (por defecto: directorio actual)
  --force               Sobrescribe archivos existentes
  --help                Muestra esta ayuda

Ejemplos:
  npx ai-drivers install --all --context "API Node con PostgreSQL y Vitest"
  npx ai-drivers install code-explanation quality-verification --context-file ./PROJECT.md
`);
}

function value(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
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

  const reserved = new Set(['--all', '--force', '--help', '--context', '--context-file', '--cwd']);
  const skills = args.filter((arg) => !arg.startsWith('--') && !reserved.has(arg));
  const context = value(args, '--context');
  const contextFile = value(args, '--context-file');
  const cwd = resolve(value(args, '--cwd') ?? process.cwd());
  const selected = await install({
    cwd,
    skills,
    all: args.includes('--all'),
    context,
    contextFile,
    force: args.includes('--force'),
  });

  console.log(`Instaladas en ${cwd}: ${selected.join(', ')}`);
  if (context || contextFile) console.log('Contexto guardado en .agents/skills-context.md');
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
