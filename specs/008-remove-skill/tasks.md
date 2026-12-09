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

## Validation evidence

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run check`: passed, including the skill genericity audit.
- `npm test`: passed, including CLI removal and installer tests.
- `make ci`: passed.
