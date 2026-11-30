# Plan 001 — Quality, CI and branch governance

## Approved requirements covered

This plan derives exclusively from `spec.md` and covers RF-1 through RF-12 and
NFR-1 through NFR-5.

## Files and responsibilities

- `package.json` and `package-lock.json`: development scripts and pinned
  dependency resolution for formatting, linting and staged-file validation.
- `Makefile`: convenience targets that delegate to the canonical npm commands.
- `.editorconfig`: editor-independent text conventions.
- `.prettierrc.json` and `.prettierignore`: formatting rules and generated-file
  exclusions.
- `eslint.config.mjs`: TypeScript linting rules and exclusions.
- `.husky/pre-commit` and package configuration: local staged-file checks.
- `.github/workflows/ci.yml`: versioned GitHub Actions workflow for pull
  requests and pushes to `main`.
- `docs/architecture/platform/quality-and-ci.md`: final documentation of the
  delivered controls and limits.
- Repository branch settings: protected `main`, required pull requests, one
  approval and required CI checks for all actors, including administrators.

Generated `dist/` output will not be edited or committed as source.

## Flow and logic

### Local quality commands

```text
format       -> format supported authored files
format:check -> report files that differ from the configured format
lint         -> analyze authored TypeScript files
lint:fix     -> apply safe automatic lint corrections
```

The staged-file hook will run formatting and linting only against applicable
staged files. A failed task exits non-zero and blocks the commit.

### Continuous integration

```text
pull request to main or push to main
  -> checkout repository
  -> install with the lockfile
  -> format check
  -> lint
  -> official typecheck/audit
  -> build
  -> tests
```

Each step remains visible as a workflow result and the workflow fails when any
mandatory step fails.

### Branch governance

```text
direct update of main -> rejected
pull request          -> required CI + one approval
all requirements met  -> merge permitted
```

The remote branch settings are applied only after verifying repository
permissions and the exact status-check names produced by the workflow.

### Makefile convenience interface

The Makefile will provide a short help target and delegate each operational
target to an existing npm script. It will not contain a second implementation
of formatting, linting, building, testing or CI behavior.

## Technical decisions

### Prettier for formatting

- **Decision:** Use Prettier with a repository configuration and explicit check
  and write scripts.
- **Reason:** It provides deterministic formatting for the TypeScript,
  configuration and Markdown surfaces named in the spec.
- **Rejected alternative:** Relying only on editor settings would not provide a
  reproducible CI check.

### ESLint with TypeScript ESLint

- **Decision:** Use ESLint's flat configuration with the TypeScript ESLint
  recommended configuration and disable formatting-conflicting rules.
- **Reason:** It provides TypeScript-aware static analysis without changing
  runtime code.
- **Rejected alternative:** Adding custom rules before evidence of a project
  need would create unnecessary policy and maintenance burden.

### Husky and lint-staged for pre-commit

- **Decision:** Use a Git pre-commit hook that delegates staged-file work to
  lint-staged.
- **Reason:** It limits local checks to staged files while keeping the command
  reproducible and explicit.
- **Rejected alternative:** Running the complete build and test suite in every
  pre-commit hook would duplicate CI work and slow normal commits.

### GitHub Actions for CI

- **Decision:** Store a GitHub Actions workflow in the repository and use npm's
  lockfile-based installation on Node.js 20.
- **Reason:** GitHub Actions is the repository's requested CI provider and its
  results can be required by branch protection.
- **Rejected alternative:** A local-only workflow would not protect pull
  requests or provide merge-gating evidence.

## Test strategy

- RF-1–RF-6: proportional verification by running the new format, lint and
  staged-file commands, plus a temporary staged-file failure/success check
  without committing test artifacts.
- RF-7–RF-8: validate the workflow syntax and run every equivalent project
  command locally; GitHub-run evidence is required for final CI confirmation.
- RF-9–RF-10: inspect and verify the repository's applied branch settings after
  administrative configuration.
- RF-11 and completion criteria: review the final documentation against the
  actual scripts, configuration, workflow and branch settings.
- RF-12: run `make help` and each Makefile target, confirming that each target
  delegates to the corresponding npm command and returns its result.
- NFR-1–NFR-5: run `npm run check`, `npm run build`, `npm test`, formatting and
  lint controls on the supported Node.js runtime.

## Final documentation

- Route: `docs/architecture/platform/quality-and-ci.md`
- Sources: `package.json`, lockfile, quality configurations, hook, workflow,
  branch settings and validation results.
- Scope: delivered local commands, CI workflow, branch rules, runtime support
  and administrative/infrastructure limits.
