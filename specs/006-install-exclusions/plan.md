# Plan 006 — Exclude skills from complete installation

## Files and responsibilities

- `src/installer.ts`: accept optional exclusion names, validate the `--all` contract and catalog membership, and derive the selected installation set from the catalog. RF-1, RF-3–RF-8, NFR-2–NFR-3
- `src/cli.ts`: parse repeated `--exclude <skill>` values, prevent excluded values from being interpreted as positional skills, pass them to the installer, and document the option in CLI help. RF-1, RF-2, RF-4, NFR-1
- `src/installer.test.ts`: cover successful single and multiple exclusions, invalid names, use without `--all`, excluding every catalog skill, unchanged complete installation, and compatibility with the existing installer flow. RF-1–RF-8, NFR-4
- `README.md`: document repeated exclusion syntax, the `--all` requirement, validation behavior and the all-excluded failure. NFR-1
- `specs/006-install-exclusions/spec.md`: preserve the approved requirements and final traceability.
- `specs/006-install-exclusions/plan.md`: preserve the implementation and validation decisions for this change.
- `specs/006-install-exclusions/tasks.md`: record task-level execution and evidence.

## Technical flow

1. The CLI scans all `--exclude` flags and collects their following values in order.
2. The CLI splits each exclusion value on commas, trims each resulting name, preserves the resulting order, and rejects empty entries.
3. The CLI treats each exclusion value as a flag argument rather than as an explicit positional skill.
4. The installer receives the normalized exclusions as an optional list. An empty or absent list preserves current behavior.
5. If the list is non-empty and `all` is false, the installer raises an error before creating or copying installation content.
6. If any exclusion is not in `skillNames`, the installer raises an error identifying the invalid values before copying content.
7. For `all: true`, the installer filters `skillNames` by the exclusions and uses the resulting list for the existing copy and context flow.
8. If filtering produces an empty list, the existing no-valid-skills error path stops the operation before copying skills.
9. All existing language, context, Constitution, target directory and force behavior continues to use the selected list and current code paths.

## Interfaces and effects

- `InstallOptions` gains an optional `exclude?: string[]` field so existing callers remain source-compatible.
- The CLI gains the repeatable `--exclude <skill>` installation option.
- Consumer filesystem effects remain unchanged except that excluded skill directories are not copied.
- Invalid requests fail before the target skill directory is created or modified by the installation loop.
- No new runtime dependency or catalog representation is introduced; selection continues to use the catalog source of truth.

## Technical decisions

- **Flexible shell syntax:** support repeated options, comma-separated values and mixed usage; normalize values before catalog validation.
- **Installer-level validation:** validate both the `--all` relationship and catalog membership in `install`, so direct callers and the CLI share the same contract.
- **Explicit errors:** reject unknown exclusions instead of silently ignoring them, preventing a typo from producing an unexpected installation.
- **Catalog filtering:** filter the existing `skillNames` collection instead of maintaining a second list or a fixed skill count, preserving compatibility with future catalog entries.
- **Optional interface field:** keep `exclude` optional so existing tests and callers that construct `InstallOptions` do not need unrelated changes.
- **No cleanup effect:** exclusions affect only the current copy selection; they do not remove previously installed skills.

## Test strategy

- Direct installer call with one and multiple valid exclusions: confirm the returned selection and copied directories omit only the excluded skills. RF-1–RF-2, RF-7.
- Direct installer call with an unknown exclusion: confirm a clear error and no installation loop is entered. RF-3.
- Direct installer call with exclusions and `all: false`: confirm the `--all` contract error. RF-4.
- Direct installer call excluding every catalog entry: confirm the no-valid-skills error. RF-5.
- Existing complete installation without exclusions: confirm the full catalog remains selected. RF-6.
- Existing context, language, Constitution, `--cwd` and `--force` tests remain green; add a focused combined-options case only if needed to prove RF-8 without duplicating existing coverage.
- CLI help and README review: confirm the option is described as repeatable, comma-list compatible and limited to `--all`. NFR-1.
- Run `npm run format:check`, `npm run lint`, `npm run check`, and `npm test`.

## Final documentation

Update `README.md` and the installation help in `src/cli.ts` with evidence from
the approved spec, installer behavior and tests. Explain the repeated option,
the `--all` requirement, validation failures, and that exclusions do not remove
skills installed by an earlier command.
