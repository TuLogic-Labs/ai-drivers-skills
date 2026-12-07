# Plan 005 — Structured project context template

## Files and responsibilities

- `src/installer.ts`: load provided or existing context, generate the package-bundled template when no context is supplied, preserve existing files by default, and replace the template with `--force` when applicable. RF-1–RF-4, RF-7–RF-9, NFR-2–NFR-3
- `src/cli.ts`: preserve the existing context flags and document the new default bootstrap behavior in CLI help. RF-2, RF-9, NFR-5
- `src/installer.test.ts`: cover default generation, localization, fallback, preservation, forced replacement, user-provided context, and existing language behavior. RF-1–RF-9, NFR-1–NFR-3
- `templates/context/locales/{en,es,fr}/skills-context.md`: distribute the localized context templates as package content. RF-1, RF-3, RF-5–RF-6, NFR-1–NFR-2
- `package.json`: include the distributed context templates in the published package. RF-1, NFR-5
- `README.md`: document default context bootstrap, template sections, language fallback, preservation, `--force`, and the distinction from the Constitution. RF-1–RF-9, NFR-5
- `context-examples/{ecommerce,hotel-reservations}/{nestjs,fastapi,laravel}.md`: update equivalent examples with testing, APIs and controllers, persistence and migrations, external integrations, quality controls, security, and verified patterns appropriate to each stack. NFR-4
- `specs/005-context-template/tasks.md`: preserve requirement, plan, task, and validation traceability.

## Technical flow

1. The installer continues to give priority to `--context` and
   `--context-file`; those inputs are written using the current behavior and do
   not get replaced by the template.
2. When neither user-provided context option is present, the installer checks
   for `.agents/skills-context.md` in the consumer project.
3. If the context file exists and `--force` is not set, the installer preserves
   it. If `--language` is supplied, the existing working-language update remains
   available as current behavior.
4. If the context file is absent, or replacement is explicitly requested with
   `--force` and no user context was supplied, the installer reads the bundled
   template matching the selected language and writes it to
   `.agents/skills-context.md`.
5. If the selected language has no bundled template, the installer uses the
   English template through the existing base-language fallback.
6. The installer creates `.agents/` when needed and ensures the generated file
   ends with a newline.

## Interfaces and effects

- Existing CLI flags remain: `--context`, `--context-file`, `--language`, and
  `--force`.
- No new opt-in flag is introduced; template generation is the default only
  when the user has not supplied context and the destination is missing.
- Consumer filesystem effect: creation or deliberate replacement of
  `.agents/skills-context.md`.
- Published package effect: localized context templates are included in the npm
  tarball.
- Constitution generation remains independent and continues to require its own
  explicit option.

## Technical decisions

- **Bundled package templates:** source templates live in a package-level
  distributable directory rather than in a consumer project or a specific
  stack skill.
- **No new flag:** absent user context is the natural bootstrap case, so an
  additional opt-in flag would make the common installation less useful.
- **User input has priority:** `--context` and `--context-file` must never be
  silently replaced by generic content.
- **Preserve by default:** existing project context may contain approved facts
  and must not be overwritten during normal installation.
- **Factual guidance:** every section explains what evidence belongs there and
  leaves placeholders or open questions instead of asserting technologies,
  commands, patterns, or integrations.

## Test strategy

- Installation without context options and without an existing context file:
  confirm the English template is created. RF-1, RF-5–RF-6.
- Installation with `en`, `es`, and `fr`: confirm the selected localized
  template is created. RF-3, NFR-1.
- Regional language without a matching template: confirm English fallback. RF-4.
- Installation with `--context`: confirm the provided content is written and
  the template is not used. RF-2, RF-9.
- Installation with `--context-file`: confirm the provided file content is
  written. RF-2, RF-9.
- Existing context without `--force`: confirm it remains intact, including the
  established working-language behavior. RF-7.
- Existing context with `--force` and no user context: confirm it is replaced by
  the selected template. RF-8.
- Any valid subset of skills: confirm default context generation works. NFR-3.
- Template review: confirm every required section has guidance and unknown
  content uses placeholders or open questions; confirm no stack-specific rule is
  present in the generic templates. RF-5–RF-6.
- Context examples: confirm each stack documents only its own verified commands,
  tools, APIs, persistence, tests, quality controls, and security behavior.
  NFR-4.
- Run `npm run format:check`, `npm run lint`, `npm run check`, and `npm test`.

## Final documentation

Update `README.md`, CLI help, and all six context examples with sources from the
installer, templates, package manifest, tests, and each example's documented
stack. Explain that context is factual project input, while the Constitution is
the separate normative decision document.
