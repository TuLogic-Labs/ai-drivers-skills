---
name: git-workflow
description: "Crear cambios versionados y colaboraciones remotas de forma segura y trazable según las reglas del proyecto."
metadata:
  author: "Felipe Viñoles"
---

# Change and collaboration flow

## Activation contract

Lee `.agents/skills-context.md` and the repository settings before operating. The project defines
branches, commands, commits conventions, revisions, permits, remote and integration strategy.

## Permits

- You can inspect the state, diff, history and local configuration.
- Creating commits, changing branches, changing stash, pushing, opening revisions or integrating changes
  requires the corresponding explicit authorization of the user.
- Do not push or open a review as an implicit consequence of creating a commit.

Procedure

1. Read the applicable context, settings and instructions.
2. Check the current branch, state, diff and relevant history.
3. It verifies that the change is in the branch and the state allowed by the project.
4. Check the files that will be included and separate unrelated changes.
5. Run the controls configured for the affected files.
6. Propell the scope and message before creating a commit.
7. Create the commit only after explicit approval.
8. For remote operations, confirms destination, base branch, title, description and desired status.
9. Report the result and any outstanding work.

## Incomplete workloads

If the project allows commits WIP, use your convention and clearly state that it does not represent a
completion. If there is no convention, ask before inventing one.

## Security rules

- Do not use reset, destructive checkout, extensive cleaning or overwriting to rule out work without
  explicit authorization.
- Do not include secrets, generated artifacts or files out of reach.
- Do not integrate or close a review without authorization.
- If a branch rule, merge or review is not documented, stop and ask.
- If there are conflicts or changes of other users, do not download them.

## Output contract

Summaries:

- affected branch and remote;
- files included;
  Executed controls and results;
- commit or review created, if authorized;
- risks, conflicts and outstanding work.

Do not declare an operation as completed if it was blocked or not executed.
