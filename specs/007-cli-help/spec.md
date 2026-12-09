# Spec 007 — CLI help for skills

Status: implemented

## Context and objective

The CLI can list skill names, but it does not help users discover what each
skill does or how to use it. This change adds a general help command and a
detailed help command for an individual catalog skill.

Help content must come from the catalog and the distributed skill Markdown,
not from a second hard-coded description list. The design must continue to work
when future first-party or third-party skills are added to the catalog.

## Users

- Developers discovering which skills to install.
- Developers and agents learning how to apply an installed or available skill.

## User stories

- US-1. As a developer, I want `ai-drivers help` to list every catalog skill with a short description so that I can choose what to install.
- US-2. As a developer, I want `<skill> help` to show the skill's documented purpose and usage so that I can apply it correctly.
- US-3. As a developer, I want to select the help language explicitly so that the documentation is understandable in my preferred language.
- US-4. As a developer, I want help without an explicit language to respect the language of an installed skill so that discovery matches the project installation.
- US-5. As a developer, I want an unknown skill to fail clearly so that I do not mistake an invalid name for a valid help result.
- US-6. As a maintainer, I want help to derive its content from the catalog and distributed Markdown so that new skills and future third-party skills do not require duplicated help data.

## Definitions

- **General help:** the catalog-wide output invoked by `ai-drivers help`.
- **Detailed skill help:** the documented Markdown content for one catalog skill invoked by `ai-drivers <skill> help`.
- **Catalog skill:** a skill name declared by the repository catalog and backed by distributable skill content.

## Functional requirements

- RF-1: WHEN the command is `ai-drivers help`, THE SYSTEM SHALL list every catalog skill exactly once with its short description.
- RF-2: WHEN the command is `ai-drivers <skill> help` and `<skill>` is in the catalog, THE SYSTEM SHALL display the skill's detailed distributed documentation.
- RF-3: THE detailed skill help SHALL include the documented purpose, activation guidance, workflow, limits and examples when those sections exist in the source Markdown.
- RF-4: WHEN `--language <code>` or `--lang <code>` is provided to a help command, THE SYSTEM SHALL use the matching localized skill Markdown when available and fall back to English when it is unavailable.
- RF-5: WHEN no language option is provided and the requested skill is installed in the current project, THE SYSTEM SHALL use the installed `.agents/skills/<skill>/SKILL.md` language.
- RF-6: WHEN no language option is provided and the requested skill is not installed in the current project, THE SYSTEM SHALL use the bundled English skill Markdown.
- RF-7: WHEN general help is requested without an explicit language, THE SYSTEM SHALL resolve each skill description using that skill's installed language independently, with English fallback when the skill is not installed or its language content is unavailable.
- RF-8: WHEN a requested help skill is not in the catalog, THE SYSTEM SHALL fail with a clear error and a non-zero exit code.
- RF-9: THE SYSTEM SHALL derive skill names from the catalog and descriptions or detailed content from the distributed skill definitions rather than duplicating skill documentation in the CLI.
- RF-10: THE SYSTEM SHALL preserve the existing `install --help` behavior and installation option documentation.
- RF-11: THE SYSTEM SHALL preserve the existing `list` behavior.

## Non-functional requirements

- NFR-1: Help output SHALL be readable in a terminal and use the existing CLI language and formatting conventions.
- NFR-2: Help resolution SHALL only access catalog-backed skill paths and SHALL not allow arbitrary path input.
- NFR-3: The implementation SHALL use the repository's existing Node.js and TypeScript tooling without adding a runtime dependency.
- NFR-4: Tests SHALL cover general help, valid detailed help, explicit language, installed-language detection, English fallback, invalid skill help, and preservation of `list` and installation help.
- NFR-5: README SHALL document both help commands, language selection and default language detection.

## Edge cases

- The catalog contains a future skill with its own distributed Markdown.
- A skill's Markdown contains sections in a different order or omits optional examples.
- The requested skill name is not in the catalog.
- An explicit language has no translation for the requested skill.
- The requested skill is installed in the current project in Spanish, French or English.
- The requested skill is not installed and no language is specified.
- The general help catalog contains skills installed in different languages.
- `install --help` is requested and must remain installation-specific.
- `list` is requested and must remain name-only output.
- Help is requested before any skill has been installed in the consumer project.

## Out of scope

- Generating or rewriting skill documentation.
- Help for arbitrary files outside catalog skill definitions.
- Changing the activation contracts or content of existing skills.
- Installing, removing or filtering skills.

## Final documentation

- Type: CLI discovery and documentation capability
- Route: `README.md` and the CLI help output
- Verifiable sources: CLI implementation, catalog, distributed skill Markdown, CLI tests and README.
- Scope: general catalog help, detailed skill help, language selection and fallback, invalid names, output boundaries and preserved commands.

## Completion criteria

- [x] General and detailed help commands are implemented.
- [x] Explicit language selection and installed-language detection are implemented.
- [x] CLI tests cover valid and invalid help requests and preserved commands.
- [x] README and CLI help document the final behavior.
- [x] Official quality controls pass.

## Open questions

- [NEEDS CLARIFICATION] None; general help uses each installed skill's language independently, with English fallback per skill.
