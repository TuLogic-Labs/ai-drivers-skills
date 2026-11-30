# Project context

## Stack and runtime

- Node.js 20 or later.
- TypeScript package with ECMAScript modules.
- Package name: `@vinoles/ai-drivers-skills`.
- No runtime dependencies; TypeScript is the development compiler.
- Tests use the Node.js built-in test runner.

## Commands

- Install dependencies: `npm install`
- Format authored files: `npm run format`
- Check formatting: `npm run format:check`
- Lint: `npm run lint`
- Typecheck and audit skills: `npm run check`
- Build TypeScript to `dist/`: `npm run build`
- Run the installer test: `npm test`
- Run all CI controls locally: `make ci`
- Create a package archive: `npm pack --pack-destination /tmp`

`npm run check` is the official typecheck and skill-genericity audit.
`Makefile` provides the command interface and `make ci` runs formatting, lint,
check, build and test in the same order as the GitHub Actions workflow.

## Repository structure

- `src/` contains the TypeScript CLI, catalog, installer and installer test.
- `skill-definitions/` contains the distributable skills and their translations.
- `context-examples/` contains example consumer-project contexts.
- `docs/` contains package testing and usage documentation.
- `docs/constitution.md` contains the repository's approved working principles.
- `dist/` is generated output and must not be edited directly.
- `.agents/skills/` is the local consumer installation target for the skills.

## Architecture and boundaries

- The package exposes a CLI through `src/cli.ts` and the `ai-drivers` binary.
- `src/installer.ts` copies selected localized skill files to a consumer
  project's `.agents/skills/` directory and optionally writes this context file.
- `src/catalog.ts` is the source of truth for installable skill names.
- `skill-definitions/` must remain stack-agnostic and must not encode rules for
  technologies absent from the consumer repository.
- Generated `dist/` output is a build artifact; source changes belong in `src/`.

## Conventions

- Use the existing TypeScript and Node.js module conventions.
- Keep the catalog, CLI help, README, installer and tests synchronized when
  changing the available skills or installation behavior.
- Use a dedicated branch created from `main` for issue work.
- Keep commits focused and use the repository's existing commit style.
- Documentation must describe behavior supported by repository evidence.

## Agent workflow and limits

- Compatible agents load repository instructions from this `AGENTS.md`, then
  read `.agents/skills-context.md` before using an installed skill.
- Skills are selected from `.agents/skills/<skill-name>/SKILL.md`; use the skill
  whose activation contract matches the request and follow its limits.
- Project instructions and this context provide repository facts; installed
  skills provide generic workflows and must not override those facts.
- Do not invent frameworks, architecture, commands, services or provider-
  specific agent configuration. Ask before making decisions not supported by
  the repository.
- Do not edit generated `dist/` files or installed skill copies to change the
  package; edit package sources and skill definitions instead.

## Working language

- Respond in English unless the user requests another language.
- Keep file names, commands, identifiers, and code as required by the repository.
