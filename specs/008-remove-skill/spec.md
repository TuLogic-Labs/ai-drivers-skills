# Spec 008 — Remove an installed skill safely

Status: implemented

## Context and objective

The CLI can install skills into a consumer project's `.agents/skills/`
directory, but it cannot remove an individual installed skill. This change adds
a safe removal command with confirmation by default and an explicit bypass for
automation.

Removal must be limited to the selected catalog skill directory. It must not
alter project context, other skills, Constitution files or arbitrary paths.

## Users

- Developers managing skills in a consumer project.
- Automation removing a known skill non-interactively.

## User stories

- US-1. As a developer, I want to remove one installed skill by name so that I can reduce the skills available to the project.
- US-2. As a developer, I want a confirmation prompt before deletion so that an accidental command does not remove a skill unexpectedly.
- US-3. As an automation author, I want `--yes` or `-y` to confirm removal non-interactively so that scripts can manage installations.
- US-4. As a developer, I want to target another project with `--cwd` so that I can manage a consumer project without changing directories.
- US-5. As a developer, I want removal to preserve unrelated project files so that cleanup has a narrow and predictable effect.
- US-6. As a developer, I want to see the exact skills that will be removed before confirming so that I understand the operation's scope.
- US-7. As a developer, I want to remove all installed catalog skills at once so that I can reset the project's skill installation without deleting project context.

## Definitions

- **Installed skill:** a catalog skill with a directory at `.agents/skills/<skill>/` in the target project.
- **Canonical removal command:** `ai-drivers remove <skill>`.
- **Removal alias:** `ai-drivers <skill> remove`, accepted for compatibility with the skill-oriented command style.
- **Confirmed removal:** removal after an affirmative `y`/`yes` response or the explicit `--yes`/`-y` option.

## Functional requirements

- RF-1: WHEN `ai-drivers remove <skill>` is invoked for a catalog skill installed in the current project, THE SYSTEM SHALL identify that skill as the removal target.
- RF-2: WHEN `ai-drivers <skill> remove` is invoked for a catalog skill installed in the current project, THE SYSTEM SHALL apply the same removal behavior as the canonical command.
- RF-3: WHEN removal is requested without `--yes` or `-y`, THE SYSTEM SHALL ask for confirmation before deleting files.
- RF-4: WHEN the confirmation response is `y` or `yes` case-insensitively, THE SYSTEM SHALL delete only `.agents/skills/<skill>/` in the target project.
- RF-5: WHEN `--yes` or `-y` is supplied, THE SYSTEM SHALL delete the selected installed skill without prompting.
- RF-6: WHEN the confirmation response is empty, negative or not affirmative, THE SYSTEM SHALL cancel without modifying files and report that removal was canceled.
- RF-7: WHEN the requested skill is not in the catalog, THE SYSTEM SHALL fail with a clear error and a non-zero exit code.
- RF-8: WHEN the requested catalog skill is not installed in the target project, THE SYSTEM SHALL fail with a clear error and a non-zero exit code.
- RF-9: WHEN `--cwd <path>` is supplied, THE SYSTEM SHALL inspect and modify only the corresponding target project's `.agents/skills/` directory.
- RF-10: THE SYSTEM SHALL preserve `.agents/skills-context.md`, other skill directories, `docs/constitution.md`, and files outside the selected skill directory.
- RF-11: WHEN an individual or `--all` removal target is resolved, THE SYSTEM SHALL display the complete list of skills that will be removed before confirmation or deletion.
- RF-12: WHEN `ai-drivers remove --all` is invoked, THE SYSTEM SHALL select all installed skills whose names are in the catalog and SHALL not select unknown directories under `.agents/skills/`.
- RF-13: WHEN `--all` finds no installed catalog skills, THE SYSTEM SHALL fail with a clear error and SHALL not modify the target project.
- RF-14: WHEN `--yes` or `-y` is used with `--all`, THE SYSTEM SHALL still display the removal list before deleting the selected skills.

## Non-functional requirements

- NFR-1: The removal target SHALL be derived from a catalog skill name and a fixed target directory; arbitrary filesystem paths SHALL NOT be accepted.
- NFR-2: The default command SHALL be safe for interactive use and automation SHALL require an explicit confirmation bypass.
- NFR-3: The implementation SHALL use existing Node.js and TypeScript tooling without adding a runtime dependency.
- NFR-4: Tests SHALL cover affirmative confirmation, cancellation, `--yes`, `-y`, unknown skill, uninstalled skill, `--cwd`, alias syntax and preservation of unrelated files.
- NFR-5: README and CLI help SHALL document the canonical command, alias, confirmation behavior and automation option.
- NFR-6: README and CLI help SHALL document `remove --all`, the preview list and the preserved project files.

## Edge cases

- The skill directory contains nested files and localized content.
- The user submits `Y`, `YES`, whitespace or an empty response.
- The command is run with `--yes` or `-y` and no interactive input.
- The skill is valid but not installed.
- The requested name is not in the catalog.
- The target project does not exist yet.
- Other skill directories, context and Constitution files exist beside the target.
- The canonical and alias command forms are both used.
- `remove --all` finds multiple installed catalog skills.
- `remove --all` encounters unknown directories under `.agents/skills/`.
- `remove --all` finds no installed catalog skills.

## Out of scope

- Removing multiple skills in one command.
- Removing arbitrary or unknown directories with `--all`.
- Removing skills from the package catalog or source `skill-definitions/`.
- Automatically updating `.agents/skills-context.md` after removal.
- Removing the project Constitution or any file outside the selected installed skill directory.
- A force-delete option separate from the explicit `--yes`/`-y` confirmation bypass.

## Final documentation

- Type: CLI consumer-project management capability
- Route: `README.md` and the CLI help output
- Verifiable sources: removal implementation, CLI tests, installer behavior, README and catalog.
- Scope: command forms, confirmation, automation, target path, errors and preserved files.

## Completion criteria

- [x] Canonical, alias and `--all` removal commands are implemented.
- [x] Preview listing, confirmation, cancellation, automation and safety boundaries are tested.
- [x] README and CLI help document the final behavior.
- [x] Official quality controls pass.

## Open questions

- [NEEDS CLARIFICATION] None identified; non-affirmative input is cancellation and only `y`/`yes` confirms removal.
