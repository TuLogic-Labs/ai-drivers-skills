# Spec 005 — Structured project context template

Status: implemented

## Context and objective

AI Drivers installs skills that depend on `.agents/skills-context.md` for
project-specific facts. The current installer can save user-provided context or
add a working-language section, but it does not offer a structured starting
point for documenting the project.

This change makes a localized context template the default bootstrap behavior
when installation has no user-provided context. The template guides the
developer or agent through verified project facts without turning generic
recommendations into project rules.

## Users

- Developers installing AI Drivers into a project.
- Coding agents reading the project context before acting.

## User stories

- US-1. As a developer, I want installation to provide a structured context template when no context is supplied so that I can document the project facts needed by coding agents.
- US-2. As a developer, I want the template to cover testing, APIs, persistence, integrations, and quality controls so that important operational context is not omitted.
- US-3. As a developer, I want unknown details represented as guidance or open questions so that the context does not contain invented technology or commands.
- US-4. As a developer, I want existing context preserved by default so that installing skills does not destroy project-specific documentation.

## Definitions

- **Project context:** factual information about the consuming repository that skills may rely on before acting.
- **Context template:** a localized Markdown draft containing section-specific guidance and placeholders; it is not a Constitution and does not approve project decisions.
- **Supported template language:** English, Spanish, or French; regional variants use the existing base-language and English fallback behavior.

## Functional requirements

- RF-1: WHEN installation does not receive `--context` or `--context-file` and the canonical context file does not exist, THE SYSTEM SHALL create `.agents/skills-context.md` from the localized context template bundled with the AI Drivers package.
- RF-2: WHEN `--context` or `--context-file` is provided, THE SYSTEM SHALL preserve the current behavior and use the user-provided context instead of generating the template.
- RF-3: WHEN a supported template language is selected, THE SYSTEM SHALL use the corresponding localized context template bundled with the AI Drivers package.
- RF-4: WHEN a selected language has no matching template, THE SYSTEM SHALL use the established English fallback.
- RF-5: THE SYSTEM SHALL include guidance and placeholders for project identity, stack and runtime, dependencies and configuration, commands, repository structure, architecture and boundaries, domain modules, APIs and controllers, database and migrations, external integrations, asynchronous work, testing, code quality, security, conventions, limits, and working language.
- RF-6: THE SYSTEM SHALL instruct the user or agent to record only verified project facts and to leave a placeholder or open question when evidence is insufficient.
- RF-7: IF the canonical context file already exists and overwrite has not been explicitly requested, THEN THE SYSTEM SHALL preserve the existing context instead of generating the template.
- RF-8: WHEN `--force` is provided without user-supplied context, THE SYSTEM SHALL replace the canonical context file with the selected template.
- RF-9: THE SYSTEM SHALL keep `--context` and `--context-file` able to provide structured or user-authored context, without forcing the template onto those inputs.

## Non-functional requirements

- NFR-1: Templates SHALL be available in English, Spanish, and French.
- NFR-2: The generated file SHALL be valid Markdown and end with a newline.
- NFR-3: The behavior SHALL work when any valid subset of skills is selected.
- NFR-4: Context examples SHALL document equivalent categories across their stacks without inventing stack-inappropriate tools or rules.
- NFR-5: The CLI help, README, installer tests, and context examples SHALL describe the supported behavior.

## Edge cases

- Installation is used with a subset of skills rather than all skills.
- A regional language has no matching localized template.
- The destination directory does not exist.
- The context file already exists and overwrite is not requested.
- The repository does not provide evidence for one or more template sections.
- A project has no controllers, database, external APIs, asynchronous workers, or other optional categories.
- Existing `--language` behavior is used with an existing context file.

## Out of scope

- Automatically inspecting the repository to fill the template during installation.
- Requiring a separate opt-in flag to create the initial context template.
- Replacing user-authored context supplied with `--context` or `--context-file`.
- Turning context guidance into mandatory architecture or technology choices.
- Creating a Constitution or changing the Constitution approval workflow.
- Requiring every project to have controllers, migrations, external APIs, jobs, or named architectural patterns.

## Final documentation

- Type: installer capability and project context workflow
- Route: `README.md`, CLI help, and `context-examples/`
- Verifiable sources: installer implementation, installer tests, localized templates, and all context examples.
- Scope: option behavior, generated path, template sections, language fallback, preservation behavior, and factuality limits.

## Completion criteria

- [x] All functional and non-functional requirements are covered by implementation or documented verification.
- [x] The generated context template includes guidance for all required categories.
- [x] All context examples are updated consistently for their stacks.
- [x] Existing installer behavior remains covered by tests.
- [x] Official quality controls pass.

## Open questions

- [NEEDS CLARIFICATION] None identified from the approved issue scope.
