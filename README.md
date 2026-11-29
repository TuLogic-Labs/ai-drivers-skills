# AI Drivers Skills

Reusable development skills for coding agents, independent of the language or framework used by the project.

## Installation

```bash
npx ai-drivers install --all \
  --language es \
  --context "Node.js backend with TypeScript, PostgreSQL and Vitest. Use pnpm."
```

Install a subset of the catalog:

```bash
npx ai-drivers install code-explanation quality-verification
npx ai-drivers install feature-implementation spec-driven-development --context-file PROJECT.md
```

The command creates `.agents/skills/<skill>/` and `.agents/skills-context.md` when context or a language is provided. Skills must read that file before acting: it defines the destination project's stack, commands, architecture, conventions, tools, language and limits.

`--language` (or `--lang`) sets the preferred language for generated responses, specifications and documentation in the project context. It accepts BCP 47 codes such as `en`, `es`, `fr` or `pt-BR`. Each skill contains Markdown translations under `skill-definitions/<skill>/locales/{es,en,fr}/`, including its `references/` and `assets/`. English (`en`) is used by default, and only the selected language is copied; `locales/` directories are not copied to the consumer project.

The base files under `skill-definitions/<skill>/` mirror the English version so compatible tools can use the repository directly during package development.

## Initial catalog

`git-workflow`, `issue-management`, `code-explanation`, `feature-implementation`, `spec-driven-development` and `quality-verification`.

## MVP decisions

- **Node.js + TypeScript**: supports universal distribution without requiring PHP, Python or Go from consumer projects.
- **Dependency-free CLI**: uses native Node APIs to copy skills and write project context.
- **Markdown format**: works with compatible agents that support `.agents/skills` and keeps instructions reviewable in Git.
- **Separate context**: skills are shareable; each project provides its commands and rules in `.agents/skills-context.md`.

## Development

```bash
npm install
npm run check
npm run build
node dist/cli.js list
```

The future release will use `npm publish --access public`. It can then be run with `npx ai-drivers ...` or through `npm`, `yarn`, `pnpm` or `bun`.
