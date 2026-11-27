---
name: issue-management
description: "Create or modify repository issues using the official tool configured by the project."
metadata:
  author: "Felipe Viñoles"
---

Before starting, read `.agents/skills-context.md` if it exists. Use the provider, CLI, board, labels, and format defined there; do not assume GitHub or any specific board.

## Goal

- Create or modify project issues in GitHub.

## Permissions

- Manage issues with the official CLI or API documented by the project.
- Publication must be completed directly through that tool; do not leave a manual action pending.

## Inputs

- A request to create or modify an issue.
- A prompt explaining the issue's scope.
- The language and issue template defined by the project.

## Procedure

1. Analyze the received prompt.
2. For a new issue request, check whether an identical or similar issue already exists and inform the user.
3. Check whether the issue relates to another existing issue and determine whether it should be assigned as a child or dependency.
4. Ask which label or status to apply if the project does not define it.
5. End with a summary of what will be done and ask whether the user agrees. Options: Yes/No, default Yes.
6. Assign the issue to the project only if the repository configures one and the tool supports it.

## Limits

- If no prompt describing the issue's scope is provided, request it from the user.
- Verify that the target repository and project match the local context; if they are undefined, ask.

## Output format

### Summarize what was submitted and its implications

### One detail to watch

## Final check

Confirm that you used the real code, adjusted the vocabulary to the level, and ended with one question.