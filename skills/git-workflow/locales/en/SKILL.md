---
name: git-workflow
description: "Create commits and pull requests safely and traceably according to the project's conventions."
metadata:
  author: "Felipe Viñoles"
---

# Synchronize the repository and branches with local changes

Before starting, read `.agents/skills-context.md` if it exists. Its commands and rules take priority over this skill's examples. Replace `make`, Sail, linters, or specific tools with the equivalents defined by the project.

## Goal

- Commit the work currently in the stash.

## Permissions

- The agent may perform the Git operations required for the approved commit. Pushing, pulling, changing branches, modifying the stash, or creating a pull request requires an explicit request from the user.

## Inputs

- A request to create a commit.

## Procedure

1. Read the files to be committed.
2. If the work is governed by an active `specs/NNN-*/tasks.md`, review that list before proposing or creating the commit. If no applicable spec exists, continue without this gate.
3. If all applicable tasks are complete, continue normally. If tasks remain, show them and stop. Continue only after explicit confirmation to create a WIP commit.
4. For a confirmed WIP, use the conventional subject `wip(<scope>): ...`. State that it does not represent completion and summarize the pending tasks and their reasons.
5. Summarize commits by block when necessary and request one explicit confirmation before creating the commit; never assume approval by default.
6. If staged changes include files under `resources/js`, run `make format-frontend-check` before creating the commit. If it fails, stop: do not create the commit until the authorized formatting is corrected and the check is repeated.
7. Run the configured Makefile linters (`linters`, `duster-fix`, `lint-i18n`) when the changes could affect them.
8. Do not push after committing unless the user explicitly requests it.
9. Finish with a summary stating whether there was a problem or everything succeeded.

## Limits

- If there is no code to commit, inform the user. If there is a lot of code, check whether it should be split into blocks and propose those blocks.
- Do not commit when there are no changes.
- Only verify changes on the current branch.
- Run Makefile linters only when the changes may affect them.
- Do not run the entire test suite locally if it may be very heavy.

## Output format

### Summarize what was committed and its implications

### One detail to watch

## Final check

Confirm that you used the real code, adjusted the vocabulary to the level, included an example, and ended with one question.

## Pull Requests

- Pull requests for an issue always target `develop`.
- The initial state must be draft.
- Pull requests based on `develop` are merged with squash and merge.
- Pull requests from `develop` target `main`.
- Pull requests based on `main` use a merge commit.
- Even when the work is not fully implemented, the pull request must still be created as a draft.