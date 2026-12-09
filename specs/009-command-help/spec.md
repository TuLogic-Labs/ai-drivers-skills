# Spec 009 — CLI command help

Status: implemented

## Context and objective

`ai-drivers help` currently explains catalog skills but does not provide a
discoverable overview of the CLI commands. Users need to know what `install`,
`remove`, `list` and `help` do, as well as which options each management
command supports.

This change extends the existing help capability without changing command
behavior. Command descriptions and detailed command usage must have a
maintainable source that can also back the existing command-specific help
forms.

## Users

- Developers discovering the CLI before installing or managing skills.
- Developers using command-specific help to understand available options.

## User stories

- US-1. As a developer, I want general help to show both commands and skills so that I can discover the complete CLI surface.
- US-2. As a developer, I want `ai-drivers help <command>` to explain a command's purpose and options so that I can use it without reading the source.
- US-3. As a developer, I want existing `install --help` and `remove --help` forms to remain available so that current usage continues to work.
- US-4. As a maintainer, I want command help content to come from a maintainable command-help source so that the general and specific outputs do not drift.
- US-5. As a developer, I want `<command> help` aliases so that command-specific help follows the same syntax as skill-specific help.

## Definitions

- **Command help:** documentation for a top-level CLI command, including its purpose, usage and relevant options.
- **General help:** output from `ai-drivers help`, containing command entries and skill entries.
- **Command catalog:** the source-of-truth metadata and documentation for the supported top-level commands.

## Functional requirements

- RF-1: WHEN `ai-drivers help` is invoked, THE SYSTEM SHALL display a Commands section containing `install`, `remove`, `list` and `help`.
- RF-2: WHEN general help lists a command, THE SYSTEM SHALL display a brief description of that command's purpose.
- RF-3: WHEN `ai-drivers help <command>` is invoked for a supported command, THE SYSTEM SHALL display that command's usage, purpose and relevant options.
- RF-4: THE command help for `install` SHALL document `--all`, `--exclude`, `--language`, `--context`, `--context-file`, `--with-constitution`, `--cwd`, `--force` and `--help`.
- RF-5: THE command help for `remove` SHALL document `--all`, `--yes`, `-y`, `--cwd` and `--help`.
- RF-6: THE command help for `list` SHALL explain that it prints the catalog skill names.
- RF-7: THE command help for `help` SHALL explain general help, command-specific help and skill-specific help.
- RF-8: WHEN `ai-drivers help <command>` receives an unsupported command, THE SYSTEM SHALL fail clearly with a non-zero exit code.
- RF-9: THE SYSTEM SHALL preserve `ai-drivers install --help`, `ai-drivers remove --help`, `ai-drivers <skill> help` and `ai-drivers list` behavior.
- RF-10: THE Commands and Skills sections SHALL use their respective maintainable sources rather than duplicating skill or command descriptions in unrelated routing code.
- RF-11: WHEN `ai-drivers <command> help` is invoked for `install`, `remove` or `list`, THE SYSTEM SHALL display the same detailed documentation as `ai-drivers help <command>`.

## Non-functional requirements

- NFR-1: Command help SHALL be readable in a terminal and use the existing CLI formatting conventions.
- NFR-2: The implementation SHALL use existing Node.js and TypeScript tooling without adding runtime dependencies.
- NFR-3: Tests SHALL cover general command listing, every supported command's detailed help, invalid commands and preserved help/list forms.
- NFR-4: README SHALL document general command help and command-specific help examples.

## Edge cases

- `ai-drivers help install` and `ai-drivers install --help` are both requested.
- `ai-drivers help remove` and `ai-drivers remove --help` are both requested.
- `ai-drivers help list` is requested.
- `ai-drivers help help` is requested.
- `ai-drivers help <unknown-command>` is requested.
- `ai-drivers install help`, `ai-drivers remove help` and `ai-drivers list help` are requested.
- `ai-drivers help --language es` continues to localize skill descriptions while command help remains structurally available.
- A future command is added to the command catalog.

## Out of scope

- Adding new CLI commands or changing existing command behavior.
- Replacing detailed help for individual skills.
- Localizing command documentation; existing skill-language behavior remains unchanged.
- Changing installation, removal or catalog selection semantics.

## Final documentation

- Type: CLI discovery and documentation capability
- Route: `README.md` and CLI help output
- Verifiable sources: command-help source, CLI routing, CLI tests and existing command behavior.
- Scope: general command listing, detailed command help, compatibility forms and invalid commands.

## Completion criteria

- [x] General help lists commands and skills.
- [x] Detailed help exists for all supported commands and aliases.
- [x] Existing help and list forms remain compatible.
- [x] README and CLI help document the new behavior.
- [x] Official quality controls pass.

## Open questions

- [NEEDS CLARIFICATION] None identified from issue #33; command documentation remains in the current CLI language and skill language behavior is unchanged.
