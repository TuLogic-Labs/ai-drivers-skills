# Spec 001 — Quality, CI and branch governance

Status: approved

## Context and objective

The repository currently has typechecking, a build and tests, but no standard
formatting, linting, local commit validation or continuous integration workflow.
The objective is to establish consistent quality controls and a protected

## Users

- Contributors who develop or modify the package.
- Reviewers who need reliable, visible evidence before merging changes.
- Maintainers who administer the repository and its branch rules.

## User stories

- US-1. As a contributor, I want local formatting and lint checks so that I can
  detect quality problems before opening a pull request.
- US-2. As a reviewer, I want pull requests to expose reproducible quality and
  test checks so that I can make merge decisions using repository evidence.
- US-3. As a maintainer, I want the default branch protected so that changes
  enter through reviewed and validated pull requests.

## Definitions

- **Quality check:** An automated formatting, lint, type, build or test
  validation supported by the repository.
- **Required check:** A CI check configured as a merge prerequisite for the
  default branch.
- **Staged change:** A file selected in Git's index for the next commit.

## Functional requirements

- RF-1: THE SYSTEM SHALL provide a repository-wide editor configuration that
  defines consistent text encoding, line endings, indentation, final newlines
  and trailing whitespace behavior.
- RF-2: WHEN a contributor runs the formatting command, THE SYSTEM SHALL format
  supported source, configuration and documentation files using the repository
  formatting rules.
- RF-3: WHEN a contributor runs the formatting verification command, THE SYSTEM
  SHALL fail if a supported file does not conform to the repository formatting
  rules.
- RF-4: WHEN a contributor runs the lint command, THE SYSTEM SHALL analyze the
  TypeScript source and report violations according to the repository linting
  rules.
- RF-5: WHEN a contributor runs the lint-fix command, THE SYSTEM SHALL apply
  only safe automatic lint corrections supported by the configured linter.
- RF-6: WHEN a contributor commits staged supported files, THE SYSTEM SHALL run
  the configured local formatting and lint validations against those staged
  files and SHALL block the commit when a mandatory validation fails.
- RF-7: WHEN a pull request targets the default branch or a relevant change is
  pushed to it, THE SYSTEM SHALL use a GitHub Actions workflow to run
  reproducible dependency installation, formatting verification, linting,
  typechecking, build and tests on the supported Node.js runtime.
- RF-7a: THE SYSTEM SHALL provide the GitHub Actions workflow as versioned
  repository configuration so that its triggers, permissions, runtime version,
  dependency installation and quality steps are reviewable in pull requests.
- RF-8: IF a required CI check fails, THEN THE SYSTEM SHALL prevent the pull
  request from being merged into the default branch.
- RF-9: IF a contributor attempts to update the default branch directly, THEN
  the repository SHALL reject the update and require the configured pull
  request flow.
- RF-10: WHILE a pull request is open against the default branch, THE SYSTEM
  SHALL require one approving review and the required-check conditions before
  merge for every contributor, including administrators.
- RF-11: THE SYSTEM SHALL document the local quality commands, contribution
  flow, CI checks, branch rules and recovery steps for failed validations.
- RF-12: THE SYSTEM SHALL provide a Makefile convenience interface with help,
  installation, formatting, linting, checking, building, testing and combined
  CI targets that delegate to the canonical npm commands without duplicating
  their implementation.

## Non-functional requirements

- NFR-1: The controls SHALL support Node.js 20 or later and the existing npm
  workflow.
- NFR-2: Quality tooling SHALL remain development-only and SHALL not add runtime
  dependencies to the published package.
- NFR-3: CI SHALL use reproducible dependency installation and expose each
  mandatory validation result clearly.
- NFR-4: The configuration SHALL exclude generated output and dependency
  directories from source quality analysis where appropriate.
- NFR-5: Existing official checks (`npm run check`, `npm run build` and
  `npm test`) SHALL remain valid and passing.

## Edge cases

- Generated `dist/` output must not be treated as authored source by formatting
  or linting controls.
- A commit containing only unsupported or ignored files must not fail because
  no applicable staged task exists.
- A local hook bypass must remain an explicit contributor action and must not
  weaken the CI or protected-branch requirements.
- CI must fail clearly when dependency installation or any mandatory check fails;
  an unavailable external service must not be reported as a successful check.
- Branch protection settings that require repository-administrator permissions
  must be recorded separately if they cannot be applied from the development
  environment.

## Out of scope

- Changes to package runtime behavior or public CLI behavior.
- Changes to the skill catalog or installed skill definitions.
- Commit-message conventions or release automation unless required by the
  approved plan to satisfy the stated pre-commit scope.
- Publishing, deployment or package provenance beyond the requested CI checks.

## Final documentation

- Type: cross-cutting platform and process
- Route: `docs/architecture/platform/quality-and-ci.md`
- Verifiable sources: package scripts, quality-tool configuration, hook
  configuration, CI workflow, branch settings and executed validation results.
- Scope: current quality controls, local workflow, CI behavior, branch
  governance, supported runtime and known administrative limits.

## Completion criteria

- [ ] Formatting, linting, local staged-file validation and CI controls exist and
      are documented.
- [ ] Existing official checks continue to pass.
- [ ] Pull requests receive all mandatory automated checks.
- [ ] The default branch has the approved protection and review requirements, or
      the administrative limitation is explicitly recorded.
- [ ] Final documentation exists at the defined route, reflects delivered
      behavior and has been validated.
- [ ] The Makefile exposes the documented convenience targets and delegates to
      canonical npm commands.

## Validation results

| Requirement | Result      | Evidence or limitation                                                                                                                                         |
| ----------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RF-1        | covered     | `.editorconfig` exists and the formatting check passes.                                                                                                        |
| RF-2        | covered     | `npm run format` formats the supported authored surfaces.                                                                                                      |
| RF-3        | covered     | `npm run format:check` passes on the formatted repository.                                                                                                     |
| RF-4        | covered     | `npm run lint` passes with TypeScript ESLint configuration.                                                                                                    |
| RF-5        | covered     | `npm run lint:fix` executes successfully.                                                                                                                      |
| RF-6        | covered     | The pre-commit hook rejected an intentionally unused staged TypeScript variable and accepted valid staged files.                                               |
| RF-7        | blocked     | The versioned GitHub Actions workflow and equivalent local commands pass, but no hosted run exists until this branch is published or a pull request is opened. |
| RF-8        | blocked     | The `Quality checks` status is required by branch protection, but a failing pull request has not yet executed on GitHub.                                       |
| RF-9        | covered     | GitHub API verification shows pull requests are required, administrator enforcement is enabled, and direct/force pushes are disabled.                          |
| RF-10       | blocked     | The API shows one required approval and required checks for all actors, but an end-to-end merge gate cannot be exercised before a pull request exists.         |
| RF-11       | covered     | `docs/architecture/platform/quality-and-ci.md` documents the delivered controls and limits.                                                                    |
| RF-12       | covered     | `Makefile` exposes help and convenience targets that delegate to canonical npm commands.                                                                       |
| RF-12       | not covered | Makefile convenience targets are approved for addition but have not yet been implemented.                                                                      |

NFR-1, NFR-2, NFR-4 and NFR-5 are covered by the Node.js/npm configuration,
development-only dependencies, ignore rules and passing local checks. NFR-3 is
partially blocked for the same reason as RF-7: the workflow configuration is
reviewable, but hosted execution evidence is pending.

## Open questions

- None. Administrators are subject to the same pull request, review and required
  check rules as other contributors.
