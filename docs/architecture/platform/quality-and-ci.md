# Quality, CI and branch governance

## Current behavior

The repository is a Node.js package that supports Node.js 20 or later. Quality
tooling is development-only and does not add runtime dependencies to the
published package.

The repository uses the following local controls:

| Command                | Purpose                                                               |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run format`       | Format supported authored files with Prettier.                        |
| `npm run format:check` | Fail when supported files are not formatted.                          |
| `npm run lint`         | Run ESLint with TypeScript ESLint recommended rules.                  |
| `npm run lint:fix`     | Apply safe automatic ESLint fixes.                                    |
| `npm run check`        | Run TypeScript no-emit checking and the skill genericity audit.       |
| `npm run build`        | Emit generated TypeScript output into `dist/`.                        |
| `npm test`             | Build the package and run the installer test with Node's test runner. |

The same operations are available through the Makefile. Run `make help` to list
the targets and their descriptions:

| Make target         | Delegates to                                    |
| ------------------- | ----------------------------------------------- |
| `make install`      | `npm install`                                   |
| `make format`       | `npm run format`                                |
| `make format-check` | `npm run format:check`                          |
| `make lint`         | `npm run lint`                                  |
| `make lint-fix`     | `npm run lint:fix`                              |
| `make check`        | `npm run check`                                 |
| `make build`        | `npm run build`                                 |
| `make test`         | `npm test`                                      |
| `make ci`           | All format, lint, check, build and test targets |

The Makefile is a convenience interface only; npm scripts remain the canonical
implementation of each operation.

## Formatting and linting

- `.editorconfig` defines UTF-8 text, LF line endings, final newlines, two-space
  indentation and trailing-whitespace behavior.
- `.prettierrc.json` defines the repository formatting rules.
- `.prettierignore` excludes generated output, installed consumer skills,
  dependencies, coverage output and package archives.
- `eslint.config.mjs` uses ESLint flat configuration with the recommended
  TypeScript ESLint rules and disables rules that conflict with Prettier.
- Generated `dist/` output and dependency directories are excluded from ESLint.
- Markdown frontmatter uses double quotes so the installer preserves the
  existing skill metadata contract; TypeScript uses single quotes.

## Local pre-commit validation

Husky installs the repository's Git hooks through the `prepare` script. The
`.husky/pre-commit` hook delegates to lint-staged.

lint-staged runs:

- Prettier and ESLint on staged JavaScript and TypeScript files.
- Prettier on staged JSON, Markdown and YAML files.

The hook blocks a commit when an applicable formatter or lint task fails. A
contributor may bypass a local hook only through Git's explicit bypass behavior;
that does not bypass CI or protected-branch requirements.

## GitHub Actions

`.github/workflows/ci.yml` runs on pull requests targeting `main` and pushes to
`main`. It uses GitHub-hosted Ubuntu runners, Node.js 20, npm dependency caching
and `npm ci`.

The workflow exposes one required job named **Quality checks** with these steps:

1. Checkout the repository.
2. Set up Node.js 20 with npm caching.
3. Install dependencies from the lockfile.
4. Check formatting.
5. Run ESLint.
6. Run `npm run check`.
7. Build the package.
8. Run the tests.

The workflow grants only `contents: read` permissions. Each step is visible in
the pull request checks, and a failed step fails the job.

## `main` branch governance

The GitHub repository `TuLogic-Labs/ai-drivers-skills` has branch protection
configured for `main` with the following rules:

- Pull requests are required before merging.
- One approving review is required.
- Stale approvals are dismissed when new commits are pushed.
- The `Quality checks` status check is required.
- The branch must be up to date before merging.
- Administrator enforcement is enabled.
- Direct pushes, force pushes and branch deletion are not allowed.

Therefore administrators follow the same pull request, review and CI rules as
other contributors. The settings were verified through the GitHub REST API after
they were applied.

## Verification

The local equivalents of the CI controls have passed on the implementation
branch:

```text
npm run format:check
npm run lint
npm run check
npm run build
npm test
```

The GitHub-hosted workflow requires the branch or a pull request to be published
before its hosted run can provide remote execution evidence. The required check
name is already registered in branch protection as `Quality checks`.

## Sources and limits

This document is derived from:

- `package.json` and `package-lock.json`;
- `.editorconfig`, `.prettierrc.json` and `.prettierignore`;
- `eslint.config.mjs`;
- `.husky/pre-commit` and the `lint-staged` package configuration;
- `.github/workflows/ci.yml`;
- the applied GitHub branch protection settings for `main`;
- the commands executed during issue validation.

The document does not claim a successful hosted GitHub Actions run until the
workflow is executed by GitHub after the branch is published or a pull request
is opened.
