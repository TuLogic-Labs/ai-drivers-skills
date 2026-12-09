# Tasks 009 — CLI command help

- [x] **T1. Add CLI acceptance tests for command help and compatibility forms.** RF-1–RF-10, NFR-3
  - Done when: tests cover general command and skill sections, detailed help for `install`, `remove`, `list` and `help`, invalid commands, `install --help`, `remove --help`, `list`, skill help and language interaction; new behavior tests are initially RED or existing behavior is recorded as covered where applicable.

- [x] **T2. Create the maintainable command-help catalog.** RF-1–RF-8, RF-10, NFR-1–NFR-2
  - Done when: a dedicated module defines the four command descriptions, usage text and option documentation, supports command lookup and does not introduce filesystem effects or runtime dependencies.

- [x] **T3. Integrate command help into CLI routing and existing help forms.** RF-1–RF-9
  - Done when: general help renders Commands and Skills sections, `help <command>` works for every supported command, invalid commands fail clearly, and existing `--help`, `list` and skill-help behavior remains compatible.

- [x] **T4. Update README documentation for command help.** NFR-4
  - Done when: README documents `ai-drivers help`, `ai-drivers help <command>`, supported commands, and existing skill-specific help.

- [x] **T5. Validate the implementation and record traceability evidence.** RF-1–RF-10, NFR-1–NFR-4
  - Done when: `npm run format:check`, `npm run lint`, `npm run check`, and `npm test` pass; final documentation and this task list record the implemented behavior and validation results.

- [x] **T6. Add tests for command-oriented help aliases.** RF-11, NFR-3
  - Done when: tests assert `install help`, `remove help` and `list help` return the same documentation as `help <command>` without changing command execution behavior.

- [x] **T7. Integrate aliases, update documentation and validate the scope extension.** RF-11, NFR-4
  - Done when: CLI routing supports all command-help aliases, README and CLI usage document them, official quality controls pass, and this task list records the evidence.

## Validation evidence

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run check`: passed, including the skill genericity audit.
- `npm test`: passed, including installer and CLI help tests.
- `make ci`: passed.
- Command-oriented aliases: covered by CLI tests and README documentation.
- `make ci`: passed after the alias extension.
