---
name: feature-implementation
description: "Implement a complete capability or significant refactoring while respecting the project contracts and patterns."
metadata:
  author: "Felipe Viñoles"
---

## Activation contract

Read `.agents/skills-context.md` before implementing. Context and repository define language,
framework, architecture, commands, tools, routes, conventions and project limits.

Use this skill to implement a full capacity or significant refactoring within
an existing module, component or area.

Do not use it for isolated changes, small corrections, trivial adjustments, code explanations or
work that does not require understanding several related contracts.

If the work is governed by an active spec, the spec defines what should be done and this skill only guide
the technical analysis of HOW to do it.

## Mandatory rules

- Inspects the repository, context, contracts, tests and existing patterns
  to edit. Distinguish current behavior, scope requested and future direction.
- Implement only the behavior defined by the issue, spec or application approved. Decisions
  of missing product wonders; they are not invented.
- Reuses abstractions, modules, components, services, persistence, integrations and tests
  existing. Do not introduce a parallel architecture without an explicit decision.
- Defines the invariants and domain rules that actually exist before modifying the state or its
  surfaces. Protect them in the appropriate layer according to project contracts.
- Identify concurrent, repeatable, external or asynchronous operations when the change includes them.
  Use the guarantees that already exist in the project and document the decision; do not impose a technology.
- Keep separate the responsibilities of reading, writing, transport, presentation and effects
  when the existing design distinguishes them. Don't introduce patterns by name.
- When the project has internationalization, it uses its mechanism and does not add hardcoded texts.
- Keep the authorization, isolation, validation, observability and security required by the contracts
  existing. Do not assume multitenancy, roles, channels or security limits that are not documented.
- If a part of the change requires a tool or integration that the context does not define, stop and
  ask or register the decision pending.
- For code changes, run the static analysis configured by the project. If it doesn't exist,
  register `N/A`; do not invent commands or make errors with arbitrary exceptions.
- Add or update evidence proportional to final behavior and documentation when the process or
  the spec requires it.
- Do not correct adjacent problems unless they block the scope directly. Record the debt out
  scope instead of introducing creep scope.

## Decision criteria

| Situation                                     | Action                                                                                              |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| An active spec exists                         | Follow its phases, approvals, requirements, and tasks; this skill provides technical analysis only. |
| A contract or product decision is missing     | State the uncertainty and ask before implementing it.                                               |
| An equivalent pattern exists                  | Reuse it and preserve its conventions.                                                              |
| No equivalent pattern exists                  | Propose the smallest option compatible with the context and wait for the required decision.         |
| The change crosses several layers             | Define the complete flow, boundaries, and tests before editing.                                     |
| The change may be repeated or run in parallel | Explain the consistency and idempotency protection supported by the project.                        |
| The change requires external effects          | Respect the delivery, retry, and observability mechanisms configured by the project.                |
| Only presentation or reading changes          | Do not add persistence, effects, or unnecessary infrastructure.                                     |
| A tool or command is undocumented             | Do not run it: inspect, ask, or mark the control as blocked.                                        |
| There is an adjacent problem                  | Document it and leave it out unless it blocks the approved scope.                                   |

## Execution steps

1. Read the context and locate the issue, spec or application approved.
2. It inspects the structure, contracts, dependencies, configuration and relevant tests.
3. It provides a summary of the existing base, proposed changes, risks and outstanding decisions.
4. Define the technical flow and its limits without adding new requirements.
5. Implement a small and verifiable unit every time.
6. Run tests and controls with the tools the project supports.
7. It only corrects problems introduced or blockers within reach.
8. Update the required documentation and traceability.

## Output contract

Deliver a structured summary with:

## Implemented

- behaviour implemented;
  Protected rules and invariants;
- major modified files.

## Design and contracts

- affected areas;
- limits of responsibility;
- external integrations and effects;
- decisions of consistency, concurrence or idempotence when applicable;
- outstanding decisions and excluded scope.

## Validation

- evidence added or modified;
- executed official commands and results;
- static and formatter/linter analysis configured;
- infrastructure blockages or pre-existing failures separated from product failures.

Documentation

- route of final documentation;
- contrasted sources;
- limits and current behavior described.

## Reference

- `references/requirements.md` — agnostic technical checklist to implement a capacity.
