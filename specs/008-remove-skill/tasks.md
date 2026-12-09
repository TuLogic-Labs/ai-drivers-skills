# Tasks 008 — Remove an installed skill safely

- [x] **T1. Add CLI acceptance tests for safe removal behavior.** RF-1–RF-10, NFR-4
  - Done when: tests cover affirmative confirmation, cancellation, `--yes`, `-y`, canonical and alias commands, unknown and uninstalled skills, `--cwd`, and preservation of context, Constitution, other skills and nested unrelated files; new behavior tests are initially RED or existing behavior is recorded as covered where applicable.

- [x] **T2. Implement catalog validation and narrow filesystem removal.** RF-1, RF-2, RF-4–RF-10, NFR-1–NFR-3
  - Done when: a dedicated removal module validates catalog names, rejects uninstalled targets, removes only the selected `.agents/skills/<skill>/` directory recursively, and leaves unrelated files untouched.

- [x] **T3. Integrate removal commands, confirmation and automation flags into the CLI.** RF-1–RF-9, NFR-2, NFR-5
  - Done when: canonical and alias forms work, confirmation accepts only `y`/`yes`, all other responses cancel, `--yes`/`-y` bypass the prompt, `--cwd` selects the target project, errors return non-zero status, and CLI help documents the behavior.

- [x] **T4. Update README documentation for safe removal.** NFR-5
  - Done when: `README.md` documents both command forms, confirmation, cancellation, `--yes`/`-y`, `--cwd`, and the files that are preserved.

- [x] **T5. Validate the implementation and record traceability evidence.** RF-1–RF-10, NFR-1–NFR-5
  - Done when: `npm run format:check`, `npm run lint`, `npm run check`, and `npm test` pass; final documentation and this task list record the implemented behavior and validation results.

- [x] **T6. Add tests for removal previews and `--all`.** RF-11–RF-14, NFR-4, NFR-6
  - Done when: tests assert the preview for individual and complete removal, confirm `--yes` still displays it, remove multiple installed catalog skills, preserve unknown directories, and fail clearly when none are installed.

- [x] **T7. Implement catalog-backed complete removal and preview output.** RF-11–RF-14, NFR-1–NFR-3
  - Done when: `remove --all` selects only installed catalog skills, prints the complete list before confirmation or deletion, preserves unrelated directories, and handles an empty selection safely.

- [x] **T8. Update removal documentation and validate the scope extension.** NFR-5–NFR-6
  - Done when: README and CLI help document `--all` and preview behavior, all official quality controls pass, and this task list records the new evidence.

## Validation evidence

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run check`: passed, including the skill genericity audit.
- `npm test`: passed, including CLI removal and installer tests.
- `make ci`: passed.
- Removal preview and `--all` extension: covered by CLI tests and documentation.
- `make ci`: passed after the scope extension.
