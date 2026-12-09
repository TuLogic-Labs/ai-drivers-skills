# Spec 006 — Exclude skills from complete installation

Status: implemented

## Context and objective

The CLI can install the complete skill catalog with `install --all`, but it
cannot omit skills that are not useful for a consumer project. This change adds
a repeatable `--exclude` option for complete installations while preserving the
catalog as the single source of available skill names.

The behavior must remain compatible with future catalog entries, including
third-party skills with additional provenance metadata.

## Users

- Developers installing the package into consumer projects.
- Automation invoking the local `ai-drivers` CLI.

## User stories

- US-1. As a developer, I want to exclude selected skills from `install --all` so that the project receives only the skills it needs.
- US-2. As an automation author, I want exclusion values to support repeated options and comma-separated lists so that I can express multiple exclusions conveniently in shell commands.
- US-3. As a developer, I want invalid or ambiguous exclusion requests to fail clearly so that a typo does not produce an unexpected installation.
- US-4. As a maintainer, I want exclusion selection to use the catalog so that future first-party or third-party skills work without a fixed list or count.

## Definitions

- **Complete installation:** an installation invoked with `install --all`.
- **Excluded skill:** a valid skill name supplied as the value of `--exclude` and omitted from the selected installation set.
- **Catalog:** the repository's authoritative collection of installable skill names.

## Functional requirements

- RF-1: WHEN `install --all` receives one or more `--exclude <skill>` options, THE SYSTEM SHALL install every catalog skill except the valid excluded skill names.
- RF-2: WHEN multiple skills must be excluded, THE SYSTEM SHALL accept repeated `--exclude <skill>` options, comma-separated skill values, and any combination of both forms.
- RF-3: WHEN an exclusion name is not present in the catalog, THE SYSTEM SHALL fail before copying skills and identify the invalid name or names.
- RF-4: WHEN `--exclude` is provided without `--all`, THE SYSTEM SHALL fail with a message explaining that the option requires `--all`.
- RF-5: WHEN all catalog skills are excluded, THE SYSTEM SHALL fail because no valid skill remains to install.
- RF-6: WHEN `install --all` is used without `--exclude`, THE SYSTEM SHALL preserve the current complete-installation behavior.
- RF-7: THE SYSTEM SHALL derive selection and validation from the catalog rather than from a hard-coded skill count or fixed exclusion list.
- RF-8: THE SYSTEM SHALL leave existing language, context, Constitution, `--cwd`, and `--force` behavior unchanged when exclusions are used.

## Non-functional requirements

- NFR-1: The CLI help and README SHALL document the repeatable `--exclude` option and its requirement for `--all`.
- NFR-2: The behavior SHALL work with future catalog skills regardless of whether their metadata identifies them as first-party or third-party.
- NFR-3: The implementation SHALL use only the repository's existing Node.js and TypeScript tooling and conventions.
- NFR-4: Tests SHALL cover successful exclusion, multiple exclusions, invalid names, use without `--all`, excluding the complete catalog, and unchanged complete installation.

## Edge cases

- A single valid skill is excluded.
- Multiple valid skills are excluded through repeated options.
- An unknown skill is excluded.
- `--exclude` is used without `--all`.
- Every catalog skill is excluded.
- `install --all` is used without exclusions.
- Exclusions are combined with language, context, Constitution, `--cwd`, or `--force` options.
- The catalog gains a future skill or future provenance metadata.

## Out of scope

- Empty exclusion values, such as a leading, trailing or doubled comma, are invalid input.
- Installing only third-party or only first-party skills; that belongs to the catalog evolution work in issue #16.
- Adding third-party skills or provenance metadata; that belongs to issue #15.
- Changing the behavior of explicit skill installation without `--all`.
- Removing installed skills.

## Final documentation

- Type: CLI installation capability
- Route: `README.md` and the CLI help output in `src/cli.ts`
- Verifiable sources: installer implementation, CLI parser, installer tests, README and catalog.
- Scope: repeatable exclusion syntax, validation, complete-installation behavior, limits and future catalog compatibility.

## Completion criteria

- [x] All functional and non-functional requirements are covered by implementation or documented verification.
- [x] Installer and CLI tests cover the defined success and failure cases.
- [x] README and CLI help document the final behavior.
- [x] Official quality controls pass.

## Open questions

- [NEEDS CLARIFICATION] None identified; the issue scope supports repeated options, comma-separated values and explicit errors for invalid or ambiguous requests.
