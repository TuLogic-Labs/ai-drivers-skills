# Tasks 006 — Exclude skills from complete installation

- [x] **T1. Add installer acceptance tests for exclusion selection and validation.** RF-1–RF-8, NFR-4
  - Done when: tests cover one and multiple valid exclusions, unknown exclusions, exclusions without `all`, excluding every catalog skill, and complete installation without exclusions; new behavior tests are initially RED or the existing behavior is recorded as covered where applicable.

- [x] **T2. Implement catalog-based exclusion validation and filtering in the installer.** RF-1, RF-3–RF-8, NFR-2–NFR-3
  - Done when: `install` rejects invalid exclusion names and exclusions without `all`, filters the catalog for valid complete installations, fails when no skill remains, and preserves existing installation options and filesystem behavior.

- [x] **T3. Parse repeated `--exclude` options and update CLI help.** RF-1, RF-2, RF-4, NFR-1
  - Done when: the CLI collects repeated exclusion values without treating them as positional skills, passes them to the installer, and `install --help` documents the repeatable option and its `--all` requirement.

- [x] **T4. Update README documentation for exclusions.** NFR-1
  - Done when: `README.md` documents repeated `--exclude` syntax, the `--all` requirement, validation failures, the all-excluded failure, and that exclusions do not remove previously installed skills.

- [x] **T5. Validate the implementation and record traceability evidence.** RF-1–RF-8, NFR-1–NFR-4
  - Done when: `npm run format:check`, `npm run lint`, `npm run check`, and `npm test` pass; the final documentation and this task list record the implemented behavior and validation results.

## Validation evidence

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run check`: passed, including the skill genericity audit.
- `npm test`: passed, including the TypeScript build and installer tests.
- `node dist/cli.js install --help`: passed; repeated `--exclude` and its `--all` requirement are documented.
- CLI integration verification: passed; installing with two exclusions copied the remaining four catalog skills and omitted both excluded directories.
