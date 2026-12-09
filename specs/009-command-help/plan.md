# Plan 009 — CLI command help

## Files and responsibilities

- `src/command-help.ts`: define the supported command catalog, short descriptions, detailed usage text and command lookup. RF-1–RF-8, RF-10, NFR-1–NFR-2
- `src/cli.ts`: route `help <command>` and `<command> help`, render command entries in general help, and reuse command documentation for `install --help` and `remove --help` without changing command behavior. RF-1–RF-11
- `src/cli.test.ts`: cover general command listing, detailed help for every command, invalid commands, compatibility forms and existing skill help. RF-1–RF-10, NFR-3
- `README.md`: document general command discovery and detailed command help examples. NFR-4
- `specs/009-command-help/spec.md`: preserve approved requirements and clarification.
- `specs/009-command-help/plan.md`: preserve implementation and validation decisions.
- `specs/009-command-help/tasks.md`: record task execution and evidence.

## Technical flow

1. The command catalog defines `install`, `remove`, `list` and `help` with a short description and detailed help text.
2. `ai-drivers help` renders a Commands section from the command catalog, then renders the existing Skills section from the skill-help resolver.
3. `ai-drivers help <command>` resolves the requested command from the command catalog and prints its detailed documentation.
4. An unknown command produces a clear error before any skill-help resolution or filesystem operation.
5. The existing `install --help` branch renders the install command documentation from the same source.
6. The existing `remove --help` branch renders the remove command documentation from the same source.
7. `ai-drivers <command> help` routes `install`, `remove` and `list` to the same command documentation as `help <command>`.
8. `list`, `ai-drivers <skill> help` and all installation/removal execution paths retain their existing behavior.

## Interfaces and effects

- New public forms: `ai-drivers help install`, `ai-drivers help remove`, `ai-drivers help list`, `ai-drivers help help`, `ai-drivers install help`, `ai-drivers remove help` and `ai-drivers list help`.
- General help output gains a Commands section before the Skills section.
- Command help is read-only and has no filesystem effects.
- No runtime dependency or new command behavior is introduced.

## Technical decisions

- **Command catalog source:** keep command descriptions and detailed help in a dedicated module rather than embedding them in argument-routing branches.
- **Single documentation source:** existing `--help` forms reuse the command catalog to prevent drift between aliases.
- **Stable command set:** explicitly catalog the four current top-level commands; adding a future command requires adding its help metadata.
- **Existing skill resolver retained:** skill descriptions and detailed Markdown continue to use `src/help.ts` and its language behavior.
- **English command documentation:** command text follows the current CLI language; skill localization remains independent and unchanged.

## Test strategy

- General help: assert Commands and Skills sections, all four command names, descriptions and all catalog skills. RF-1–RF-2, RF-10.
- Detailed command help: assert `help install`, `help remove`, `help list` and `help help` contain their usage and relevant options. RF-3–RF-7.
- Invalid command: assert a non-zero result and clear error for `help unknown-command`. RF-8.
- Compatibility: assert `install --help`, `remove --help`, `list` and skill-specific help remain available. RF-9.
- Language interaction: assert `help --language es` still returns localized skill descriptions while Commands remains available. RF-1, RF-9.
- Command aliases: assert `install help`, `remove help` and `list help` match their `help <command>` output. RF-11.
- Run `npm run format:check`, `npm run lint`, `npm run check`, and `npm test`.

## Final documentation

Update `README.md` and the CLI help examples with evidence from the command
catalog, CLI tests and existing command options. Document both general command
discovery and `help <command>` usage while retaining skill-help examples.
