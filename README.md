# AI Drivers Skills

Reusable, stack-agnostic development skills for coding agents and compatible tools. The skills do not impose a language, framework, architecture, provider or command. They discover project-specific decisions from the consumer repository and its `.agents/skills-context.md` file.

## Requirements

- Node.js 20 or later.
- A consumer project where the skills will be installed.
- A compatible agent or tool that loads skills from `.agents/skills/`.

## Available skills

- `code-explanation`: explain existing code based on repository evidence.
- `feature-implementation`: implement a complete capability or significant refactoring.
- `git-workflow`: manage branches, commits, revisions and integrations according to project rules.
- `issue-management`: manage work items through the provider configured by the project.
- `quality-verification`: discover and run the project's relevant quality controls.
- `spec-driven-development`: manage Constitution, specification, planning, tasks, implementation and validation.

## Obtain the package

The published npm package is the recommended installation route for consumer
projects. GitHub installation remains available for branch testing.

### From npm (recommended)

Install the published package as a development dependency:

```bash
npm install --save-dev @vinoles/ai-drivers-skills
```

Use the project-local CLI to inspect and install skills:

```bash
npx --no-install ai-drivers list
npx --no-install ai-drivers install --all --language en
```

### From GitHub

Install the package from the default branch:

```bash
npm install --no-save github:TuLogic-Labs/ai-drivers-skills#main
```

To test another branch, replace `<branch-name>`:

```bash
npm install --no-save \
  github:TuLogic-Labs/ai-drivers-skills#<branch-name>
```

The commands below use the `ai-drivers` executable provided by the installed
package. With a local dependency, use `npx --no-install ai-drivers` to ensure
the project-local version is used.

## Install skills

The installer copies the selected skills into the consumer project at:

```text
.agents/
├── skills/
│   ├── code-explanation/
│   ├── feature-implementation/
│   ├── git-workflow/
│   ├── issue-management/
│   ├── quality-verification/
│   └── spec-driven-development/
└── skills-context.md
```

The source package contains the available language directories, but the installer copies only the selected language. The consumer project never receives `locales/` directories.

### Install the complete catalog

Install all six skills in English, which is the default language:

```bash
npx --no-install ai-drivers install --all
```

Install the complete catalog in another language:

```bash
npx --no-install ai-drivers install --all --language es
npx --no-install ai-drivers install --all --language fr
```

### Install a subset of the catalog

Pass one or more skill names after `install`:

```bash
npx --no-install ai-drivers install code-explanation quality-verification
```

This is useful when a project only needs explanation and verification guidance. For an implementation workflow, install the related skills explicitly:

```bash
npx --no-install ai-drivers install \
  feature-implementation \
  quality-verification \
  --language en
```

For specification-driven work:

```bash
npx --no-install ai-drivers install \
  spec-driven-development \
  feature-implementation \
  quality-verification
```

List the available skill names with:

```bash
npx --no-install ai-drivers list
```

## Explore skills

Show the available CLI commands and their short descriptions:

```bash
npx --no-install ai-drivers help
```

Show detailed help for a command:

```bash
npx --no-install ai-drivers help install
npx --no-install ai-drivers help remove
npx --no-install ai-drivers help list
npx --no-install ai-drivers help help
```

Command-oriented aliases are also supported:

```bash
npx --no-install ai-drivers install help
npx --no-install ai-drivers remove help
npx --no-install ai-drivers list help
```

The existing command-specific forms remain available:

```bash
npx --no-install ai-drivers install --help
npx --no-install ai-drivers remove --help
```

Show every catalog skill with a short description:

```bash
npx --no-install ai-drivers help
```

Show the complete documentation for one skill:

```bash
npx --no-install ai-drivers code-explanation help
```

Select the help language explicitly with `--language` or `--lang`:

```bash
npx --no-install ai-drivers code-explanation help --language es
npx --no-install ai-drivers help --lang fr
```

Without an explicit language, help uses the language of each installed skill in
the current project. If a skill is not installed or its translation is not
available, the bundled English documentation is used. General help can
therefore contain descriptions in different languages when the project has a
mixed-language installation.

## Remove an installed skill

Remove one skill from the current project. The CLI asks for confirmation by
default:

```bash
npx --no-install ai-drivers remove code-explanation
```

The skill-oriented alias is also supported:

```bash
npx --no-install ai-drivers code-explanation remove
```

Use `--yes` or `-y` for automation, and `--cwd` to target another project:

```bash
npx --no-install ai-drivers remove code-explanation --yes --cwd /path/to/project
```

Before removing a skill, the CLI displays the exact list of targets. To remove
all installed skills from the catalog, use:

```bash
npx --no-install ai-drivers remove --all
npx --no-install ai-drivers remove --all --yes
```

The list is displayed even with `--yes`. Unknown directories inside
`.agents/skills/` are not included in `--all` and are preserved.

Only `.agents/skills/code-explanation/` is removed. Other skills,
`.agents/skills-context.md`, `docs/constitution.md`, and files outside the
selected skill directory are preserved. Any response other than `y` or `yes`
cancels the operation.

## Installation parameters

### `--all`

Install every skill in the catalog. Do not combine it with skill names unless you intentionally want the complete catalog; otherwise pass the specific names instead.

### `--exclude <skill>`

Exclude one or more skills when installing the complete catalog. Repeat the option or provide comma-separated values:

```bash
npx --no-install ai-drivers install --all \
  --exclude git-workflow \
  --exclude issue-management,code-explanation
```

This option requires `--all`. Skill names are validated against the catalog, empty values fail, and the command fails if all skills are excluded. Exclusions do not remove skills installed by an earlier command.

### `<skill> [skill...]`

Install one or more skills by name. Invalid names are ignored; if no valid skill remains, the command fails. Use `ai-drivers list` to see the catalog.

### `--language <code>` / `--lang <code>`

Select the language for installed Markdown, the generated project context template, and the working-language instruction. Supported translations currently include `en`, `es` and `fr`. BCP 47 forms such as `en-US` and `pt-BR` are accepted for the working-language instruction; when no matching translation exists, installed Markdown and context templates fall back to English. The language base is normalized.

If omitted, English (`en`) is used.

When neither `--context` nor `--context-file` is provided, installation creates
the bundled structured context template at `.agents/skills-context.md` if the
file does not already exist. The template includes guidance for stack,
commands, architecture, APIs, controllers, persistence, migrations, external
integrations, asynchronous work, testing, code quality, security, conventions,
limits, and working language. Replace its placeholders with facts verified in
the repository.

### `--context "..."`

Write project context directly into `.agents/skills-context.md` while installing,
instead of using the bundled template. Example:

```bash
npx --no-install ai-drivers install --all \
  --context "Node.js with TypeScript. Use npm test and npm run check."
```

Use this for short context. For a structured context, prefer `--context-file`.

### `--context-file <path>`

Read project context from an existing file and write it to `.agents/skills-context.md`:

```bash
npx --no-install ai-drivers install --all \
  --context-file ./PROJECT.md
```

The external file is not copied into `.agents/`; only its content is written to `.agents/skills-context.md`.

### `--with-constitution`

Create a generic Constitution draft at `docs/constitution.md` using the selected
language. Templates are currently available in English, Spanish and French;
when a matching translation is unavailable, the installer falls back to
English. The draft includes guidance and placeholders for sections that require
project evidence, and must be reviewed and approved before becoming a project
contract.

The installer preserves an existing `docs/constitution.md` by default. Use
`--force` only when intentionally replacing it with the selected template:

```bash
npx --no-install ai-drivers install --all \
  --language es \
  --with-constitution
```

### `--cwd <path>`

Install into a project other than the current working directory:

```bash
npx --no-install ai-drivers install --all \
  --cwd /path/to/consumer-project
```

### `--force`

Allow existing skill files and project context to be overwritten. Use it deliberately when refreshing an installation. Without user-provided context, `--force` replaces an existing `.agents/skills-context.md` with the selected bundled template.

### `--help`

Display the CLI usage and available options:

```bash
npx --no-install ai-drivers install --help
```

## Project context

`.agents/skills-context.md` is the project-specific contract read by the skills before they act. It should contain facts supported by the repository, not generic instructions copied from another project.

Recommended sections include:

```md
# Project context

## Stack and runtime

- Language and runtime versions.
- Frameworks and important dependencies.

## Commands

- Install: `...`
- Check or typecheck: `...`
- Test: `...`
- Build: `...`
- Lint or static analysis: `...` or `N/A`

## Repository structure

- Source directories and their responsibilities.
- Test and documentation locations.

## Architecture and boundaries

- Architectural style, only when supported by the repository: layered, modular monolith, hexagonal, clean architecture, DDD, event-driven or another documented approach.
- Domain, application, infrastructure and interface boundaries.
- Dependency direction and forbidden dependencies.
- Responsibilities of controllers, handlers, commands, queries, jobs, workers, events, listeners and adapters when they exist.
- Rules for synchronous calls, asynchronous processing and event delivery.

## Conventions

- Naming, module boundaries and documentation rules.
- Branch, commit and review policy.

## Limits

- Security, data, integration and operational constraints.
- Decisions agents must ask about instead of inventing.
```

Example for a small TypeScript project:

```md
# Project context

## Stack and runtime

- Node.js 20 and TypeScript.
- Tests use the Node test runner.

## Commands

- Install: `npm install`
- Check: `npm run check`
- Test: `npm test`
- Build: `npm run build`

## Structure

- `src/` contains package source.
- `docs/` contains project documentation.
- Tests are colocated with the source or use `*.test.ts`.

## Architecture and boundaries

- Style: modular and hexagonal, with domain-oriented modules and event-driven workflows where documented.
- Domain code contains business rules and does not depend on infrastructure.
- Application services coordinate use cases and ports.
- Adapters connect external interfaces, persistence and messaging to the application ports.
- Controllers or handlers translate external input into application requests; they do not contain domain rules.
- Events describe completed facts. Listeners or workers handle asynchronous effects through the configured mechanism.
- Jobs are repeatable units of work and must follow the project's retry and idempotency rules.
- Dependencies flow toward the domain; new cross-boundary dependencies require explicit approval.

## Limits

- Do not add runtime dependencies without approval.
- Do not invent commands that are not present in `package.json` or project documentation.
```

If the file already exists, the installer preserves its existing project context by default and replaces only the working-language section when a language is selected. Do not put secrets in this file. The optional Constitution draft is generated separately at `docs/constitution.md` and is also protected from replacement unless `--force` is used.

Architecture descriptions must be factual. Do not write “DDD”, “hexagonal” or “event-driven” merely because the project may benefit from those ideas. If the architecture is unclear, the agent must inspect the repository and ask before imposing a pattern.

### Complete context examples

The repository includes three equivalent context examples for a hotel-reservation project. They describe the same domain and workflows using different stacks:

- [`context-examples/hotel-reservations/nestjs.md`](context-examples/hotel-reservations/nestjs.md)
- [`context-examples/hotel-reservations/fastapi.md`](context-examples/hotel-reservations/fastapi.md)
- [`context-examples/hotel-reservations/laravel.md`](context-examples/hotel-reservations/laravel.md)

The same architecture is also demonstrated with an e-commerce domain:

- [`context-examples/ecommerce/nestjs.md`](context-examples/ecommerce/nestjs.md)
- [`context-examples/ecommerce/fastapi.md`](context-examples/ecommerce/fastapi.md)
- [`context-examples/ecommerce/laravel.md`](context-examples/ecommerce/laravel.md)

These examples demonstrate how controllers, jobs, workers, events and realtime adapters can be documented without changing the generic behavior expected from the skills.

## Spec-driven development and Constitution

The `spec-driven-development` skill is optional. Install it when a change needs explicit requirements, decisions, planning, task traceability or validation:

```bash
npx --no-install ai-drivers install spec-driven-development \
  feature-implementation \
  quality-verification
```

### Constitution behavior

The Constitution is an optional project document at:

```text
docs/constitution.md
```

If it does not exist, the skill must not create it automatically. It should:

1. Ask whether the user wants a Constitution draft.
2. If the answer is no, record the Constitution as omitted and continue without blocking the specification workflow.
3. If the answer is yes, inspect the repository, context, manifests, scripts, tests and documentation.
4. Present a draft based only on verifiable project evidence.
5. Wait for explicit approval.
6. Create `docs/constitution.md` only after approval.
7. Verify that all commands and controls defined by the Constitution actually exist.

### Change classification

Before starting, the skill classifies the change:

- **Lightweight:** an isolated, clear correction or documentation change with no new contract, data model, security rule, integration or cross-layer behavior.
- **Standard:** related code, tests or configuration within an existing capability.
- **Full SDD:** a new capability, ambiguous or changing requirements, cross-cutting behavior, data/security changes, external effects or a need for explicit traceability.

Lightweight work records its scope, assumptions, risks and validation without creating unnecessary `spec.md`, `plan.md` or `tasks.md` files. If the scope expands or a decision is missing, the workflow escalates to Standard or Full SDD.

The complete SDD flow is:

```text
Constitution → Spec → Clarification → Plan → Tasks → Implementation → Documentation → Validation
```

The project context and repository define the actual commands, architecture, routes and tools. The skill must not invent them.

## Development

```bash
npm install
npm run check
npm run build
npm test
node dist/cli.js list
```

The package is published as `@vinoles/ai-drivers-skills`. Future releases use
the same package name and expose the `ai-drivers` executable through `npx` or
the package manager used by the consumer.
