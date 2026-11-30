---
name: spec-driven-development
description: "Trigger: SDD, spec-driven, specs/, constitution, spec, plan or tasks in this project. SDD flow: spec, clarification, plan, tasks, implementation and validation."
license: MIT
metadata:
  author: "Felipe Viñoles"
  version: "1.0"
---

# spec-driven-development — SDD flow for this project

Before you start, read `.agents/skills-context.md` if it exists. The flow is agnostic to the stack; the commands, canon routes and validation tools must leave the context and the current repository.

## Activation Contract

Charge this skill for `docs/constitution.md`, `specs/` or work of specs, plans, tasks, implementation or validation. It governs the SDD flow of this project; it allows tools compatible with this chain of authority.

## Change Classification

Before choosing a workflow, classify the requested change from repository evidence:

- **Lightweight:** one isolated correction or documentation change with a clear requirement, no new
  public contract, data model, security rule, integration, or cross-layer behavior.
- **Standard:** a change that affects related code, tests, configuration, or more than one boundary but
  remains within an existing capability.
- **Full SDD:** a new capability, ambiguous or changing requirements, cross-cutting behavior, data or
  security changes, external effects, or any change that needs explicit traceability.

For a lightweight change, record the request, affected area, assumptions, risks, validation command and
result in the response or project change record. Do not create `spec.md`, `plan.md` or `tasks.md` only
to satisfy the full workflow. If the scope expands or a decision is missing, stop and return to the
Standard or Full SDD workflow before editing further.

## Constitution Bootstrap

If `docs/constitution.md` does not exist:

1. It explains that the Constitution is optional and explicitly asks if the user wants you to prepare a draft.
2. If he answers **no**, he registers in the phase response that remains unconstitutional and passes to Spec. Do not block the flow or believe `docs/constitution.md`.
3. If you respond **yes**, read `.agents/skills-context.md` if it exists and then inspects the most valuable sources of the repository: README, manifests, build/test/lint/typecheck configuration, CI and existing documentation.
4. He proposed a draft based solely on evidence of the repository. It includes verifiable principles on scope, architecture, quality, testing, official commands, documentation and limits; do not invent rules or assume a stack.
5. It shows the draft and the doubts open to the user. You do not believe `docs/constitution.md` until you receive explicit approval of the draft.
6. After approval, create `docs/constitution.md` and verify that defined commands and controls actually exist.

If `docs/constitution.md` already exists, read it before proposing or executing any phase. If you contradict the repository or context, stop and ask; do not automatically overwrite it.

## Hard Rules

1. Never advance a phase without explicit approval. A batch is valid only after `tasks.md` is approved and the tasks or range are identified.
2. The spec is authoritative: if something is not in the spec, it is not implemented.
3. If a decision is missing to continue, stop and ask; do not invent answers.
4. Before modifying any artifact from an issue, check the branch policy defined by the
   context and repository. Do not work directly on a protected or unauthorized branch.
5. A change of requirements first enters the spec, then in plan and tasks, and in the end in the code.
6. Each spec lives in `specs/NNN-nombre/` with `spec.md`, `plan.md` and `tasks.md`.
7. Each spec defines the final documentation and its route according to the project conventions. The fixed plan
   route, verifiable sources and scope; tasks include a documentary unit with evidence.
8. The spec describes WHAT and WHY: without stack, architecture, file names or classes.
9. RFs use EARS (`references/ears.md`) and must be verifiable; without objective criterion it is not approved.
10. Each task must be actionable, identify its RF and include a verifiable "done when" condition. If the set is too large to review clearly, split the spec; do not mix unrelated areas.
11. Implement a task every time. Apply TDD (RED → GREEN) to observable behavior; for types,
    documentation or mechanical refactors, records justified `RED: N/A` and proportional verification.
    You never invent a failed test.
12. An infrastructure block is not a success: report it separately and never mark an unexecuted test as passed.
13. Run checks with the infrastructure and commands supported by the project.
14. The state lives in the spec: do not save it in memory files or external storage.
15. A transitional state requires plan, verifiable repository and a later task that eliminates it.
16. When a task modifies frontend code, it includes the form/linter configured in validation and
    registers its result; if there are no frontend changes, the control is `N/A`.
17. If the task changes code, it includes the static analysis configured in the validation. Type errors
    or contracts entered must be corrected; they are not resolved by ignores, arbitrary casts or new
    baselines. If there is no static analysis, register control like `N/A`.

## Decision gates

| Situation                                                            | Action                                                          |
| -------------------------------------------------------------------- | --------------------------------------------------------------- |
| A doubt affects product behavior                                     | Stop, record it as an open question, and ask.                   |
| A requirement is ambiguous, contradictory, or unverifiable           | Clarify it before approving the spec.                           |
| A requirement changes during planning, implementation, or validation | Return to Spec → Clarification → Plan → Tasks → implementation. |
| The scope is too large or diffuse                                    | Propose splitting or reducing it before continuing.             |
| The user approves a batch                                            | Record and execute only the authorized range.                   |
| A task has no observable behavior                                    | Justify `RED: N/A` and use proportional verification.           |
| Infrastructure fails or blocks a check                               | Report it separately; do not mark the requirement covered.      |
| Code, plan, and spec contradict each other                           | The spec takes precedence.                                      |

## Execution Steps

1. **Classify** — Select Lightweight, Standard or Full SDD before choosing artifacts.
2. **Lightweight** — For a qualifying small change, record scope and validation, make the minimal change and report evidence; use the full flow if any classification condition changes.
3. **Constitution** — If `docs/constitution.md` is missing, offer `Constitution Bootstrap`; with explicit rejection, continue Spec without constitution. With acceptance, prepare the draft and wait for its approval before creating it.
4. **Spec** — Draft `spec.md` with `assets/spec-template.md`; RF in EARS.
5. **Clarification** — Review ambiguities, boundary cases and contradictions; record doubts and expect approval (`references/phases.md`).
6. **Plan** — `plan.md`: files, logic, algorithms, interfaces, technical decisions and test strategy; each section indicates its RF-x. No new requirements: if one is missing, return to Spec.
7. **Tasks** — `tasks.md` with `assets/tasks-template.md`, derived only from the approved plan. Expect approval.
8. **Implementation** — By task: RF → RED or `RED: N/A` → Minimal change → GREEN or proportional verification → mark on `tasks.md`. Expect approval except authorized batch. For module capabilities, apply `feature-implementation` if installed.
9. **Final document** — Create or update the defined document: route, sources, current behaviour,
   limits and future direction when applying. Mark your task only with proportional evidence.
10. **Validation** — RF, limit cases, completion criteria, final documentation, tests and traceability
    spec → plan → tasks → code → documentation. Execute context and context-defined controls
    repository; records each control separately from the evidence where appropriate.
11. **Change of requirements** — Spec → clarification → plan → tasks → implementation. Never adapt the code first.

Output Contract

- **Stage closing:** spec status (`draft | approved | implemented`), Constitution status (`existing | approved | omitted`), outstanding questions and the approval request.
- **Task closure:** covered RF, RED/GREEN or `RED: N/A`, commands and results, pending transitional state and updated marker.
- **Final result:** `RF-x → covered | not covered | blocked` table, final documentation route and evidence, completion criteria and problem classification (`references/phases.md`). Only then mark the spec as `implemented` and summarize the result.

## References

- `references/ears.md` — EARS patterns and RF rules.
- `references/phases.md` — clarification detail, plan, tasks, implementation, validation, changes and execution.
- `assets/spec-template.md` — spec template.
- `assets/tasks-template.md` — task format.
