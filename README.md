# AI Drivers Skills

Skills de desarrollo reutilizables para agentes de código, independientes del lenguaje o framework del proyecto.

## Instalación

```bash
npx ai-drivers install --all \
  --language es \
  --context "Backend Node.js con TypeScript, PostgreSQL y Vitest. Usa pnpm."
```

Instalar un subconjunto:

```bash
npx ai-drivers install code-explanation quality-verification
npx ai-drivers install feature-implementation spec-driven-development --context-file PROJECT.md
```

El comando crea `.agents/skills/<skill>/` y `.agents/skills-context.md` cuando se proporciona contexto o idioma. Las skills deben leer ese archivo antes de actuar: ahí se define el stack, comandos, arquitectura, convenciones, herramientas, idioma y límites del proyecto destino.

`--language` (o `--lang`) añade el idioma preferido para las respuestas, especificaciones y documentación generadas al contexto del proyecto. Acepta códigos BCP 47 como `en`, `es`, `fr` o `pt-BR`. Cada skill contiene sus traducciones como archivos Markdown en `skill-definitions/<skill>/locales/{es,en,fr}/`, incluyendo sus archivos `references/` y `assets/`. La instalación usa inglés (`en`) por defecto y copia únicamente el idioma elegido; los directorios `locales/` no llegan al proyecto consumidor.

Los archivos base bajo `skill-definitions/<skill>/` reflejan la versión inglesa para que OpenCode pueda usar el repositorio directamente durante el desarrollo del paquete.

## Catálogo inicial

`git-workflow`, `issue-management`, `code-explanation`, `feature-implementation`, `spec-driven-development` y `quality-verification`.

## Decisiones del MVP

- **Node.js + TypeScript**: aprovecha tu experiencia, permite distribución universal y evita exigir PHP, Python o Go al proyecto consumidor.
- **CLI sin dependencias runtime**: usa APIs nativas de Node para copiar skills y escribir contexto.
- **Markdown como formato**: funciona con agentes compatibles con `.agents/skills` y mantiene las instrucciones revisables por Git.
- **Contexto separado**: las skills son compartibles; cada proyecto aporta sus comandos y reglas en `.agents/skills-context.md`.

## Desarrollo

```bash
npm install
npm run check
npm run build
node dist/cli.js list
```

La publicación futura será `npm publish --access public`; después podrá usarse como `npx ai-drivers ...`, además de ejecutarse mediante `npm`, `yarn`, `pnpm` o `bun`.
