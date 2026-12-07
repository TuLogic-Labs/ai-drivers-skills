# Tasks 005 — Structured project context template

- [x] **T1. Add the bundled localized context templates.** RF-1, RF-3, RF-4, RF-5–RF-6, NFR-1–NFR-2
  - Done when: English, Spanish, and French templates exist in the distributable package content, contain guidance for every required section, use placeholders or open questions for unknown facts, remain stack-agnostic, and end with a newline.

- [x] **T2. Make the installer bootstrap context from the bundled template.** RF-1–RF-4, RF-7–RF-9, NFR-2–NFR-3
  - Done when: installation without user-provided context creates the default English or selected-language template, `--context` and `--context-file` retain priority, existing context is preserved without `--force`, and `--force` replaces it when no user context was supplied.

- [x] **T3. Extend installer tests for context bootstrap and compatibility.** RF-1–RF-9, NFR-1–NFR-3
  - Done when: tests cover default generation, all supported languages, fallback, subset installation, user-provided context, existing-context preservation, forced replacement, working-language behavior, and template guidance.

- [x] **T4. Update CLI help and package documentation.** NFR-5
  - Done when: CLI help and `README.md` document the default context bootstrap, template source, sections, language fallback, preservation, `--force`, and the distinction between project context and Constitution.

- [x] **T5. Update all context examples with stack-specific evidence.** NFR-4, NFR-5
  - Done when: all six examples document applicable testing, APIs and controllers, persistence and migrations, external integrations, quality controls, security, and verified patterns without adding stack-inappropriate rules or tools.

- [x] **T6. Validate the package and record evidence.** RF-1–RF-9, NFR-1–NFR-5
  - Done when: `npm run format:check`, `npm run lint`, `npm run check`, and `npm test` pass, the package preview contains the bundled templates, and this spec and task list record the final validation state.

## Validation evidence

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run check`: passed, including the skill genericity audit.
- `npm test`: passed, including the TypeScript build and installer test.
- `npm pack --dry-run`: passed; the tarball contains all three bundled context templates.
