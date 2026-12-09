# Tasks 007 — CLI help for skills

- [x] **T1. Add CLI acceptance tests for general, detailed and localized help.** RF-1–RF-11, NFR-4
  - Done when: tests cover general help, valid detailed help, explicit language, installed-language detection, English fallback, invalid skills, and preserved `list` and `install --help` behavior; new behavior tests are initially RED or existing behavior is recorded as covered where applicable.

- [x] **T2. Implement catalog-backed help resolution and language fallback.** RF-1–RF-9, NFR-1–NFR-3
  - Done when: a dedicated help module resolves only catalog skills, parses descriptions from distributed Markdown, prefers installed Markdown without an explicit language, honors an explicit localized language, and falls back to English without writing files.

- [x] **T3. Integrate help commands and language flags into CLI routing.** RF-1–RF-4, RF-8, RF-10–RF-11
  - Done when: `ai-drivers help`, `ai-drivers <skill> help`, `--language`, and `--lang` work while `list` and `install --help` retain their existing behavior and invalid skills return a non-zero result.

- [x] **T4. Update README and CLI documentation for help.** NFR-1, NFR-5
  - Done when: documentation describes general and detailed help, explicit language selection, installed-language detection, mixed-language general help, and English fallback.

- [x] **T5. Validate the implementation and record traceability evidence.** RF-1–RF-11, NFR-1–NFR-5
  - Done when: `npm run format:check`, `npm run lint`, `npm run check`, and `npm test` pass; final documentation and this task list record the implemented behavior and validation results.

## Validation evidence

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run check`: passed, including the skill genericity audit.
- `npm test`: passed, including installer and CLI help tests.
- `make ci`: passed.
