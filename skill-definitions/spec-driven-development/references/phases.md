# Phase detail

`SKILL.md` Complement. Here lives the operational detail of each phase of the flow:

**Classification → Constitution → Spec → Plan → Tasks → Implementation → Validation → Change**

---

Optional constitution

If there is no `docs/constitution.md`, the flow start should not be automatically blocked. Question if the user wants to prepare a draft:

- With an affirmative response, it inspects the repository, presents the draft and expects approval before creating the Constitution.
- With a negative response, it records the Constitution as `omitted` and continues with the Spec.
- If it exists, read it and respect it; if it contradicts the repository or context, stop and ask.

The absence of the Constitution does not eliminate the mandatory approvals of the Spec, the plan, tasks or subsequent phases.

---

## Change classification

Classify the request before creating SDD artifacts:

- **Lightweight:** isolated correction or documentation change, clear requirement, no new public
  contract, data model, security rule, integration or cross-layer behavior.
- **Standard:** related code, tests or configuration within an existing capability.
- **Full SDD:** new capability, ambiguous or changing requirements, cross-cutting behavior, data or
  security changes, external effects or a need for explicit traceability.

For Lightweight work, record scope, affected area, assumptions, risks and validation in the response
or project change record. Make the smallest change and report the executed evidence. Escalate to
Standard or Full SDD immediately if the scope expands or a decision is missing.

---

## Clarification

Before creating the plan, check the spec looking for:

- Ambiguous requirements.
- Undefined behaviors.
- Unsolved boundary cases.
- Contradictions.
- Units between requirements.
- Terms that can be interpreted in various ways.
- Decisions that are not documented.

The doubts must be recorded in `spec.md`:

```md
## Open questions

- [NEEDS CLARIFICATION] <question>
```

Don't invent an answer to unlock implementation. If a decision affects the expected behavior of the product, stop and ask the user.

Once a doubt has been resolved:

1. Update the spec.
2. Remove the `[NEEDS CLARIFICATION]` marker.
3. Recheck the consistency of the spec.
4. Expects explicit approval before creating the plan.

---

## Plan (`plan.md`)

The plan describes **HOW** the approved spec will be implemented. Do not add new requirements during planning. If you find that a product requirement or decision is missing, return to the Spec or Clarification phase.

### The plan should include

### Archives and Responsibilities

Identify the files, modules or components that will be created or modified and describe your responsibility.

Logic and functions

Identify the relevant logic and separate, where appropriate, pure infrastructure functions and side effects.

Variable values of the environment, such as the current date (`"hoy"`), should be received as parameters when they are part of the logic that needs to be deterministic or verifiable.

###

Describe in pseudocode the relevant algorithms or flows before implementing them.

Interfaces

Define the necessary interfaces between components, modules or layers.

### Technical decisions

For each relevant technical decision it documents:

- Decision taken.
- Motive.
- Alternative considered.
- Motive he got busted.

Do not introduce new architecture if the project already has an equivalent solution.

### Test strategy

Define:

- What behavior should be proved.
- What kind of test corresponds.
- What RF covers every test.
- What commands should be used to execute the verification.

Each part of the plan should explicitly indicate what functional requirements (`RF-x`) cover.

####

The plan defines which final document is created or updated, its route, verifiable sources and scope. The
business capabilities use `docs/modules/`; cross-sectional, platform or process work uses
`docs/architecture/platform/`. The document describes current behavior, limits and future direction
only when it exists, without duplicating canonical contracts.

---

## Tasks (`tasks.md`)

The tasks must be derived exclusively from the approved plan. Do not introduce requirements, product decisions or new architecture from `tasks.md`.

## Format

Use the `../assets/tasks-template.md` format and rules:

```md
- [ ] **T1. <Description>.** RF-x, RF-y
  - Done when: <verifiable check>.
```

## Rules

- Each task should last approximately **20–30 minutes maximum**.
- Order the tasks according to your units.
- Each task indicates the functional requirements it covers.
- Each task has a verifiable completion condition.
- All spec includes a documentary task that identifies route, sources and evidence of structural reading.
- A task represents a concrete unit of work.
- Avoid generic tasks such as "implementing backend" or "doing frontend".
- By default, if more than **10 tasks appear**, propose to divide the spec before proceeding. An exception
  homogeneous can exceed that limit only if each task remains concrete, traceable and verifiable.
  It does not combine levels of analysis or unrelated areas in the same spec.

Before the implementation begins, expect explicit approval of `tasks.md`. The user can authorize a task lot only if he identifies the tasks or the range; registers that authorization and does not perform tasks outside it.

---

Implementation and verification strategy

Verification tests and commands must be executed using the infrastructure supported by the
project. Discover the commands in the context, manifests, scripts, configuration, CI and documentation.
Prioritize the official flow and validate if you want to run the entire suite or only the affected area.

Do not replace the flow supported by arbitrary local executions if the project defines a form
specific to run your commands.

If infrastructure prevents the execution of a verification:

- Don't mark the test as successful.
- Don't assume the code works.
- Sign the infrastructure block separately.
- It clearly distinguishes an infrastructure block from a product failure.

---

## Implementation

Implement **one single task each time**. Do not implement work corresponding to subsequent tasks even if it seems appropriate to do so in the same change, unless the user has explicitly approved a lot that includes them.

A transitional state can only be introduced if the plan declares it, the repository retains valid verification and a subsequent task contains its explicit elimination.

When the task is a complete module capacity, apply `feature-implementation` if installed
for technical analysis; `spec-driven-development` continues to send about the WHAT and the process.

## Flow by task

1. Select the next pending task of `tasks.md`.
2. Identify the associated RFs.
3. Check the corresponding part of `spec.md` and `plan.md`.
4. Write the corresponding tests first when there is observable behavior to test.
5. If the task is of types, documentation or a mechanical refactor without observable behavior, register `RED: N/A`, explain why a failed test does not correspond and select a proportional verification.
6. Execute the tests or proportional verification through the flow supported by the project.
7. Confirm the expected failure (**RED**) when you apply; never invent a failed test.
8. Implement only the necessary code to complete the task.
9. Run the tests again or the proportional check.
10. Confirm that tests pass (**GREEN**) when you apply, or record the results of proportional verification.
11. Execute any additional verification defined in the plan.
12. Mark the task as completed in `tasks.md`.
13. Stop and wait for the explicit approval of the user before continuing, unless there is an authorized batch.

## Restrictions

During implementation:

- Do not add behavior that is not defined in spec.
- Do not change requirements to adapt spec to code.
- Do not introduce unrelated refactors unless they are essential to complete the task.
- Do not reorganize architecture in a transversal way without being contemplated in the plan.
- Reuse existing patterns, components and abstractions when compatible with spec.
- If you discover a contradiction between code, plan and spec, the spec has priority.
- If compliance with the spec requires an undocumented decision, stop and seek clarification.

---

♪ Final documentation

Before validating, creating or updating the documentation defined in the plan. Contrasts his claims against
verifiable sources, separate current behavior from future direction and declare relevant limits.
It marks the documentary task only after verifying the route, references and content.

## Validation

When all tasks are complete, perform a full validation before considering the spec implemented.

## Validate requirements

Verify each functional requirement (`RF-x`) individually against implementation. For each RF determines:

```text
RF-x → cubierto | no cubierto | bloqueado
```

Do not mark an RF as covered only because there is related code. There must be a verifiable check of your behavior.

## Validate cases limit

Verify all limit cases defined in `spec.md`.

## Validate completion criteria

Check one by one the completion criteria defined in the spec.

## Validate tests

Run the test strategy defined in `plan.md` through the infrastructure supported by the project.

## Validate final documentation

Checks that the document exists on the path approved by the plan, describes the reality given,
identify limits and retain verifiable references.

## Validate coherence

Checks for consistency between:

```text
spec.md
   ↓
plan.md
   ↓
tasks.md
   ↓
implementation
   ↓
tests
```

Each requirement must be traced from the spec to its implementation and verification.

### Classification of problems

Register separately:

- Product failures.
- Test failures.
- Uncovered requirements.
- Deviations from the plan.
- Blocks or infrastructure problems.

An infrastructure problem should not be presented as a functional product failure. A test that could not be executed must also be presented as successful.

##

Do not declare the spec as implemented while:

- Exist some uncovered RF.
- Existing completion criteria.
- Stop the final documentation or your validation evidence.
- They exhibit unresolved deviations.
- There are open doubts that affect behavior.
- The required validation could not be completed.

When all validation is satisfactory:

1. Update the status of `spec.md` to `implemented`.
2. Please inform the user of the validation result.

---

## Changes in requirements

If during planning, implementation or validation a new requirement appears or changes an existing one, **do not directly modify the code to adapt it**. Stop the current flow.

The change must follow this order:

```text
Change requested
        ↓
     spec.md
        ↓
  Clarification
        ↓
     plan.md
        ↓
    tasks.md
        ↓
 implementation
        ↓
   validation
```

Procedure

1. Identify what existing requirements are affected.
2. Update `spec.md`.
3. Add, modify or remove the corresponding RFs.
4. Solve any doubts introduced by the change.
5. Request explicit approval of the updated spec.
6. Update `plan.md`.
7. Requests explicit approval of the updated plan.
8. Update `tasks.md`.
9. It requests explicit approval of the updated tasks.
10. Implementation continues from the first task affected.

Do not retroactively adapt the documentation to justify code already implemented.

---

## Source of truth

The chain of authority of the process is:

```text
Constitution
     ↓
   Spec
     ↓
   Plan
     ↓
   Tasks
     ↓
   Code
```

Top-level rules have priority over lower-level rules:

The **Constitution** defines the general rules of the project.

- **Spec** defines the expected behavior.
- **Plan** defines how it will be implemented.
- **Tasks** divide the plan into executable units.
- The **Code** implements previous decisions.

The code should never become the source of truth for a requirement. **The spec is authoritative over the implementation.**
