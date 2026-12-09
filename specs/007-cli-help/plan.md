# Plan 007 — CLI help for skills

## Files and responsibilities

- `src/catalog.ts`: remain the single source of catalog skill names and validation. RF-1, RF-8–RF-9, RF-11
- `src/help.ts`: resolve catalog-backed skill documentation, parse short descriptions, select explicit, installed or fallback language content, and format general and detailed help. RF-1–RF-9, NFR-1–NFR-3
- `src/cli.ts`: route `help`, `<skill> help`, `--language`/`--lang`, and preserve existing `list` and `install --help` routing. RF-1–RF-4, RF-8, RF-10–RF-11
- `src/cli.test.ts`: execute the built CLI and cover general help, detailed help, explicit language, installed-language detection, English fallback, invalid skills and preserved commands. RF-1–RF-11, NFR-4
- `package.json`: include the CLI test in the official `npm test` command if a separate test file is added. NFR-3–NFR-4
- `README.md`: document general and detailed help, language flags, installed-language detection and English fallback. NFR-5
- `specs/007-cli-help/spec.md`: preserve the approved requirements and clarification.
- `specs/007-cli-help/plan.md`: preserve implementation and validation decisions.
- `specs/007-cli-help/tasks.md`: record task execution and evidence.

## Technical flow

1. The CLI recognizes `help` as a top-level command and lists catalog skills with short descriptions.
2. The CLI recognizes `<catalog-skill> help` and requests detailed help for that catalog skill.
3. Help accepts `--language <code>` and `--lang <code>`; the language base follows the existing normalization convention used by the installer.
4. For an explicit language, the help resolver selects `skill-definitions/<skill>/locales/<base>/SKILL.md` when present and otherwise selects English.
5. Without an explicit language, the resolver first checks the current project's `.agents/skills/<skill>/SKILL.md`; this preserves the language selected during installation.
6. If the installed file is absent, the resolver selects the bundled English localized Markdown.
7. General help resolves each skill independently, so a project with mixed installed languages can produce a mixed-language list; each unavailable translation falls back to English.
8. Detailed help prints the resolved Markdown content rather than reconstructing its sections in the CLI.
9. A non-catalog skill fails before any filesystem path is constructed from user input.
10. Existing `list` and `install --help` branches remain unchanged in output and behavior.

## Interfaces and effects

- New CLI forms: `ai-drivers help`, `ai-drivers <skill> help`, and optional `--language`/`--lang` values for help.
- Help reads package skill definitions and, when available, the current consumer project's installed skill file.
- Help has no filesystem write effects and does not require skills to be installed.
- No runtime dependency is introduced.
- The resolver accepts only catalog skill names and fixed package/consumer skill roots.

## Technical decisions

- **Source Markdown as authority:** detailed output reads the distributed `SKILL.md` so documentation is not duplicated or allowed to drift.
- **Installed language priority:** without an explicit language, the current project's installed file is preferred because it reflects the installation choice.
- **Per-skill language resolution:** general help resolves each skill independently, allowing mixed-language installations and avoiding an invented global language rule.
- **English fallback:** missing requested or installed translations use the bundled English content, matching existing installer fallback behavior.
- **Catalog validation before paths:** only catalog names can select a skill definition, preventing arbitrary path access.
- **Separate help module:** filesystem resolution and Markdown description parsing stay out of the CLI argument-routing function.

## Test strategy

- General help: assert every catalog name appears once with a non-empty description. RF-1, RF-7, RF-9.
- Detailed valid help: assert the command prints the selected skill's documented title and activation or workflow content. RF-2–RF-3.
- Explicit Spanish or French help: assert the selected localized content is used. RF-4.
- Installed-language detection: create a consumer `.agents/skills/<skill>/SKILL.md` in a non-English language and assert it is preferred without a language flag. RF-5, RF-7.
- English fallback: request an unavailable language or use no installed skill and assert bundled English content is used. RF-4, RF-6–RF-7.
- Invalid skill: assert non-zero exit and a clear error. RF-8.
- Existing commands: assert `list` remains name-only and `install --help` retains installation options. RF-10–RF-11.
- Run `npm run format:check`, `npm run lint`, `npm run check`, and `npm test`.

## Final documentation

Update `README.md` and the CLI help text with evidence from the approved spec,
catalog, resolver tests and distributed localized Markdown. Document command
forms, explicit language selection, installed-language detection, mixed-language
general help and English fallback.
