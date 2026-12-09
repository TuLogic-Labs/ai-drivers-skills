# Plan 008 — Remove an installed skill safely

## Files and responsibilities

- `src/remover.ts`: validate catalog membership, list installed catalog skills, locate removal targets, remove only their directories, and report missing targets without touching unrelated files. RF-1, RF-2, RF-4–RF-14, NFR-1–NFR-3
- `src/cli.ts`: route canonical, alias and `--all` commands, parse `--cwd`, `--yes` and `-y`, display the complete preview list, request interactive confirmation, and preserve existing command routing. RF-1–RF-14, NFR-2, NFR-5–NFR-6
- `src/cli.test.ts`: cover confirmed removal, cancellation, automation flags, alias syntax, `--all`, preview output, invalid and uninstalled skills, `--cwd`, unknown directories and preservation boundaries alongside existing CLI tests. RF-1–RF-14, NFR-4
- `README.md`: document removal commands, `--all`, preview listing, confirmation, automation flags, `--cwd`, cancellation and safety boundaries. NFR-5–NFR-6
- `specs/008-remove-skill/spec.md`: preserve the approved requirements and clarification.
- `specs/008-remove-skill/plan.md`: preserve implementation and validation decisions.
- `specs/008-remove-skill/tasks.md`: record task execution and evidence.

## Technical flow

1. The CLI recognizes `remove <skill>` as the canonical form, `<skill> remove` as the alias and `remove --all` as the complete catalog-backed removal form.
2. The CLI extracts the skill name or `--all`, `--cwd` target and optional `--yes`/`-y` bypass.
3. The removal module validates names against the catalog before constructing target paths and lists only installed catalog skills for `--all`.
4. The removal module resolves each fixed target directory `.agents/skills/<skill>` below the resolved `cwd`.
5. The removal module verifies that each target directory exists; otherwise it raises a clear not-installed or no-skills error.
6. The CLI displays the complete resolved list before either prompting or deleting, for both individual and `--all` requests.
7. Without an explicit bypass, the CLI asks one confirmation question through standard input and confirms only case-insensitive `y` or `yes` after trimming.
8. A non-affirmative or empty response returns a successful cancellation without calling the removal operation.
9. A confirmed request calls the removal module for each listed skill, which recursively removes only those skill directories.
10. The CLI reports success or cancellation; existing top-level error handling reports invalid or missing targets with a non-zero exit code.

## Interfaces and effects

- New CLI forms: `ai-drivers remove <skill> [--yes|--cwd <path>]` and `ai-drivers <skill> remove [--yes|--cwd <path>]`.
- `src/remover.ts` exposes an operation accepting a catalog skill and resolved consumer root.
- Interactive confirmation reads one line from standard input and writes a prompt to standard output.
- Confirmed removal has one consumer filesystem effect: recursive deletion of `.agents/skills/<skill>/`.
- No package source, catalog definition, context file, Constitution or unrelated skill directory is modified.

## Technical decisions

- **Canonical plus alias:** provide the clear `remove <skill>` command while accepting the skill-oriented alias requested by the issue.
- **Explicit automation bypass:** `--yes` and `-y` skip only the prompt; they do not bypass catalog or installed-target validation.
- **Conservative confirmation:** only `y` and `yes` confirm; all other responses cancel.
- **Dedicated removal module:** filesystem validation and deletion remain separate from CLI argument parsing and terminal interaction.
- **Catalog-first validation:** reject unknown names before resolving a user-controlled path.
- **Catalog-only `--all`:** remove all installed catalog skills but leave unknown directories for safety.
- **Preview before effects:** resolve and print the complete target list before confirmation, including when `--yes` bypasses the prompt.
- **No cleanup side effects:** do not edit context, Constitution or catalog data after removal.

## Test strategy

- Confirmed canonical removal: create nested files, assert the preview list, respond `y`, and assert only the selected directory is absent. RF-1, RF-3–RF-4, RF-10–RF-11.
- Confirmed alias removal: use `<skill> remove` and assert the same result. RF-2.
- Cancellation: respond with empty, negative and case-varied non-affirmative input and assert the skill and unrelated files remain. RF-6, RF-10.
- Automation: use `--yes` and `-y` without input and assert removal. RF-5.
- All removal: create multiple installed catalog skills and an unknown directory, assert the complete preview list excludes the unknown directory, and confirm deletion of catalog skills only. RF-11–RF-14.
- Invalid and uninstalled skills: assert non-zero errors and no unrelated filesystem changes. RF-7–RF-8.
- Alternate target: use `--cwd` and assert only that project changes. RF-9.
- CLI help and README review: confirm command forms, confirmation, automation and boundaries are documented. NFR-5.
- Run `npm run format:check`, `npm run lint`, `npm run check`, and `npm test`.

## Final documentation

Update `README.md` and CLI help using evidence from the approved spec,
removal tests and filesystem behavior. Document both individual command forms,
`--all`, the preview list, confirmation rule, automation flags, `--cwd`,
cancellation and preserved files.
