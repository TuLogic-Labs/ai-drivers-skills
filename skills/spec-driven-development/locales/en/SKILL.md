---
name: spec-driven-development
description: "SDD workflow for specifications, clarification, plans, tasks, implementation, and validation."
license: MIT
metadata:
  author: "Felipe Viñoles"
  version: "1.0"
---

# spec-driven-development — Flujo SDD from this project

Before you begin, read `.agents/skills-context.md` if it exists. The flow is agnostic to the stack; the commands, canon routes and validation tools must leave the context and the current repository.

## Activation Contract

Charge this skill for `docs/constitution.md`, `specs/` or work of specs, plans, tasks, implementation or validation. It governs the SDD flow of this project; it allows tools compatible with this chain of authority.

## Constitution Bootstrap

If `docs/constitution.md` does not exist:

1. It explains that the Constitution is optional and explicitly asks if the user wants you to prepare a draft.
2. If he answers **no**, he registers in the phase response that remains unconstitutional and passes to Spec. Do not block the flow or believe `docs/constitution.md`.
3. If you respond **yes**, read `.agents/skills-context.md` if you exist and then inspect the most valuable sources of the repository: README, manifests, build/test/lint/typecheck configuration, CI and existing documentation.
4. He proposed a draft based solely on evidence of the repository. It includes verifiable principles on scope, architecture, quality, testing, official commands, documentation and limits; do not invent rules or assume a stack.
5. It shows the draft and the doubts open to the user. You do not believe `docs/constitution.md` until you receive explicit approval of the draft.
6. After approval, create `docs/constitution.md` and verify that defined commands and controls actually exist.

If `docs/constitution.md` already exists, read it before proposing or executing any phase. If you contradict the repository or context, stop and ask; do not automatically overwrite it.

## Hard Rules

1. Never phase passes without explicit approval. A lot is only valid after `tasks.md` and identify your tasks or range.
2. The spec sends: if something is not in the spec, it is not implemented.
3. If a decision is missing to continue, stop and ask; do not invent answers.
4. Before modifying any artifact from an issue, verify that the work is in a dedicated branch
created from `develop`; never implement a issue directly about `develop`. Use a trace name
like `<tipo>/<numero>-<slug>` (for example, `refactor/218-money-minor-units`).
5. A change of requirements first enters the spec, then in plan and tasks, and in the end in the code.
6. Each spec lives in `specs/NNN-nombre/` with `spec.md`, `plan.md` and `tasks.md`.
7. Each spec defines final documentation versioned under `docs/`: business modules in `docs/modules/`;
cross-sectional, platform or process work in `docs/architecture/platform/`. The road plan,
verifiable sources and scope; tasks include a documentary unit with evidence.
8. The spec describes WHAT and WHY: without stack, architecture, file names or classes.
9. RFs use EARS (`references/ears.md`) and must be verifiable; without objective criterion it is not approved.
10. Each task lasts 20–30 minutes maximum, indicates its RF and a verifiable "fact when". By default, one
spec does not exceed 10 tasks. Exception: a spec that covers the complete inventory of single diagnostics
static analysis level can exceed 10 tasks if it maintains concrete, traceable and verifiable tasks of 20–30 minutes;
does not apply to other changes or allows to combine levels.
11. Implement a task every time. Apply TDD (RED → GREEN) to observable behavior; for types,
documentation or mechanical refactors, records justified `RED: N/A` and proportional verification.
You never invent a failed test.
12. An infrastructure block is not a success: take it aside and never mark a test as pass if
He didn't run.
13. Run checks with the infrastructure and commands supported by the project.
14. The state lives in the spec: do not save it in memory files or external storage.
15. A transitional state requires plan, verifiable repository and a later task that eliminates it.
16. When a task modifies frontend code, it includes the form/linter configured in validation and
registers its result; if there are no frontend changes, the control is `N/A`.
17. If the task changes code, it includes the static analysis configured in the validation. Type errors
or contracts entered must be corrected; they are not resolved by ignores, arbitrary casts or new
baselines. If there is no static analysis, register control like `N/A`.

Decision Gates

日本語 Русский
|---|---|
ALES Doubt that affects the behavior of the product 日本語 Stop, register in «Open doubts», ask
Δ RF ambiguous, contradictory or unverifiable
Δ New or changing requirements during plan, implementation or validation IOS Back to Spec → Clarification → Plan → Tasks → implementation
UD Over 10 tasks By default, propose to divide the spec. For full inventory of a single PHPStan level, allow more than 10 tasks according to the exception, maintaining duration, traceability and verifiability .
日本語 User approves a batch Δ Register and execute only the authorized range
日本語 Unbearable Task Δ`RED: N/A` justified + proportional verification
日本語 简体字 繁體字 Français Español العربية Русский
日本語 Infrastructure failure or blockage Report separately; do not approve or mark RF as covered.
Δ Contradiction between code, plan and spec Δ Prevalece la spec Δ

## Execution Steps

1. **Constitution** — If `docs/constitution.md` is missing, offer `Constitution Bootstrap`; with explicit rejection, continue Spec without constitution. With acceptance, prepare the draft and wait for its approval before creating it.
2. **Spec** — Draft `spec.md` with `assets/spec-template.md`; RF in EARS.
3. **Clarification** — Review ambiguities, boundary cases and contradictions; record doubts and wait for approval (`references/phases.md`).
4. **Plan** — `plan.md`: files, logic, algorithms, interfaces, technical decisions and test strategy; each section indicates its RF-x. No new requirements: if one is missing, return to Spec.
5. **Treas** — `tasks.md` with `assets/tasks-template.md`, derived only from the approved plan. Expect approval.
6. **Implementation** — By task: RF → RED or `RED: N/A` → Minimum code → GREEN or proportional verification → mark in `tasks.md`. Expect approval except authorized batch. For module capabilities, apply `.agents/skills/feature-implementation/SKILL.md`.
7. ** Final document** — Create or update the defined document: route, sources, current behaviour,
limits and future direction when applying. Mark your task only with proportional evidence.
8. **Validation** — RF, limit cases, completion criteria, final documentation, tests and traceability
spec → plan → tasks → code → docs (Z`references/phases.md`). If you changed `resources/js`, run and register
`make format-frontend-check` as separate control of ESLint/i18n and tests. If you changed PHP, run and
register `make phpstan` in level 8 as separate test control.
9. **Change of requirements** — Spec → clarification → plan → tasks → implementation. Never adapt the code first.

Output Contract

- **Stage closing:** state of spec (`borrador | aprobada | implementada`), state of constitution (`existente | aprobada | omitida`), pending open doubts and the question of approval.
- **Crowse of task:** Covered RF, RED/GREEN or `RED: N/A`, commands and results, pending transitional state and updated marker.
- ** Final validation:** `RF-x → cubierto | no cubierto | bloqueado`, final documentation with route and
evidence, completion criteria and problem classification (`references/phases.md`). Just then,
status `implementada` and summarize the user.

## References

- `references/ears.md` — EARS patterns and RF rules.
- `references/phases.md` — clarification detail, plan, tasks, implementation, validation, changes and execution.
- `assets/spec-template.md` — spec template.
- `assets/tasks-template.md` — task format.
