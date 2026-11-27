---
name: feature-implementation
description: "Implement or refactor complete module capabilities following the project's existing contracts and stack."
metadata:
  author: "Felipe Viñoles"
---

## Activation contract

Lee `.agents/skills-context.md` before implementing. References to PHP, Laravel, Inertia, TanStack, `make` or tenancy are examples of possible capabilities: they are only mandatory if context and repository use them. Adapt commands, routes, analysis and conventions to the real project.

Use this skill to implement a full capacity, a new module or a significant refactoring within an existing module or domain.

Do not use it for isolated changes, small corrections, visual settings, trivial modifications or code explanations.

When the work is governed by an active spec in `specs/NNN-*/`, it combines this skill with `spec-driven-development`: `spec-driven-development` defines the process (phases, approvals, one task at a time) and QUÉ; this skill defines the technical HOW of the module. Read `.agents/skills/spec-driven-development/SKILL.md` before you begin.

CQRS, events, jobs and realtime are tools available within the skill, not mandatory requirements for each implementation. Use them only when the domain, issue or existing contracts justify it.

## Mandatory rules

- If there is an active spec that covers this capacity, the spec commands: implements only what is defined in it, follows its `tasks.md` (a task at once, RED/GREEN) and do not add behavior outside spec. Undocumented product decisions are asked, not invented.

- Inspect the existing module code, contracts and patterns before editing. Clearly distinguish between current foundation, existing behavior and planned direction.

- If you implement or modify files under `resources/js`, respect the canon format configuration of the
repository, do not introduce overrides or parallel conventions and execute `make format-frontend-check` before
to deliver. Faced with a bug, fix only authorized files and check again. Consultation
`docs/architecture/platform/frontend-formatting.md`; for changes without frontend, report `N/A`.

- For any code change, run the static analysis configured by the project before delivery.
Corrects errors introduced in the code and its contracts; not hidden by ignores, arbitrary casts or
new baselines. If the project does not have static analysis, register this control as `N/A`.

- Reuse models, enums, requests, policies, audit, events, listeners, jobs, resources, components, hooks and existing tests. Do not invent a parallel architecture or make unnecessary cross-sectional reorganizations.

- Do not correct adjacent architectural problems unless they directly block implementation. Documents debt, inconsistencies or improvements beyond scope creep.

- For a module capacity governed by spec, complete the final documentation defined in your task before
validation. You must reside in `docs/modules/`, contrast with verifiable sources and return your route
and evidence. If the task does not define documentation, stop: Planner must update plan and tasks.

- Keep `tenant_id` in any tenant-owned entity and apply the tenant scope in each query. Backoffice can cross tenants only from its existing surfaces and authorization mechanisms.

- Defines and protects domain invariants before implementing persistence, endpoints or IUs. Invariant criticisms should not depend exclusively on the frontend.

- Identifies concurrence-sensitive operations. When two processes can modify the same state or resource, it uses the existing guarantees of the project —constraints, locks, atomic updates, transactions or status validations — instead of sequential execution.

- Designs idempotence for operations that can be repeated by retry, double submit, webhook, job, event or contest. Do not rely solely on IU to prevent duplicates.

- Unload domain events only for significant events that have already occurred. External effects and listeners that depend on persistent data should be executed after confirming the transaction (`afterCommit`). Never post a state that can still make rollback.

- Do not confuse domain events with transport events or IU. A domain event can cause broadcasting through a listener, but the domain should not depend on Echo, channels or specific needs of the frontend.

- listeners should not link modules using controllers, UI components or internal details of the consumer module. Nor should they rewrite or mutate foreign history without an explicit contract.

- Use asynchronous jobs for slow, external, batch or reintentable work. Keep them idempotent and avoid shrinking simple operations without an operational reason.

- Separate commands that mutate the status of queries that only read. Apply CQRS pragmatically within existing patterns; do not enter command buses, query buses or other new infrastructure by default.

- Realtime is not a default requirement. Just install it when the issue, user experience or module contract requires synchronization between sessions or customers.

- When the IU requires realtime synchronization, it implements the full contract: domain event when applicable, listener/broadcast, safe payload, authorized channel, hook Echo, UI status update, cleanup and testing.

- Use the broadcasting mechanism established by the project. It uses `ShouldBroadcastNow` only when the contract requires immediate propagation and its cost is acceptable; otherwise it uses glued broadcasting.

- Any new visible copy must follow the internationalization system configured by the project. Don't leave
hardcoded texts when the project has i18n.

- For frontend mutations that do not require Inertia navigation, use TanStack Query `useMutation`. The `mutationFn` must reuse `jsonMutation` or other shared HTTP client; do not call `mutationFn` directly from pages or components. TanStack manages state, errors and invalidation, while the HTTP client manages transportation. For mutations that do navigate or depend on redirects Inertia, use `router.post`, `router.put` or the corresponding Inertia method.

## Decision criteria

日本語 Русский
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
Δ Work governed by an active spec Δ Charga `.agents/skills/spec-driven-development/SKILL.md`, follows its current phase and its approvals; this skill brings only the HOW. 日本語
日本語 New aggregate exposed Δ Conserva `id`, adds `ulid` according to the existing architectural contract and exposes the ULID in public contracts. 日本語
Δ New domain rule Δ Defines the invariant first and determines where it should be protected before designing IU or persistence. 日本語
Δ Change within a aggregate LICU Use a quoted transaction and audit using the existing mechanism. 日本語
Δ Operation potentially concurrent Δ Evalúa constraints, locks, atomic updates and valid state transition. 日本語
Δ Operation potentially repeatable Δ Designs idempotence in the case of use and, where appropriate, also in jobs or consumers. 日本語
Another module needs to react IOS Publish a domain event after the commit; do not call your controller, IU or internal implementation directly. 日本語
The reaction depends on persisting data Δ Run the effect `afterCommit`. 日本語
Δ Slow, external, batch, or retentable Ște an idempotent job and publish the result only after completing it correctly. 日本語
日本語 简体字 简体字 繁體字 Français Español العربية أعربية أعربية Русский Русский Русский Writing Operation Δ Models a command/use case; conserves separate reading queries and no side effects. 日本語
Δ Just change presentation or reading Δ Do not add events, listeners or jobs without need. 日本語
The IU Needs Synchronization Δ Use the existing realtime contract, authorized private channel and hook `*Realtime.ts`. 日本語
Δ Broadcast immediately required Δ Use `ShouldBroadcastNow` only when justified; do not convert it into default. 日本語
Δ Frontend display without navigation Inertia Use `useMutation` by TanStack Query and a shared HTTP client; not `fetch` directly in the component. 日本語
Δ Frontend display with redirect or navigation Δ Use the Inertia router and retain your status, scroll and `only` when applicable. 日本語
日本語 简体字 简体字 繁體字 Français Español العربية Русский Rules or contracts do not exist. 日本語
日本語 简体字 繁體字 Français Español العربية Русский The discovery is not refactored unless it blocks implementation. 日本語

## Execution steps

- Read and follow [The Steps] (Zreferences/requirements.mdZ) to implement

## Output contract

After completing a structured summary with:

## Implemented

- behaviour implemented;
Protected invariants;
- major modified files.

## Architecture

- commands / use cases;
- queries;
- transaction boundaries;
- concurrency protections;
idempotency strategy;
- events;
- listeners;
- jobs;
- audition.

### Real time (Realtime)

When applying:

- domain event;
- broadcast event;
- channels;
- payload;
- frontend hook.

If not necessary, explicitly indicate it.

## Backend and frontend

Summarize the surfaces implemented and how they connect.

### Multitenancy (Tenancy) and authorization

It explains the relevant protections added or reused.

### Internationalization (i18n)

Indicates the translations added in:

- `es`;
- `en`;
- `fr`.

##

Includes updated route, contrasted sources and evidence that describes the delivered behavior and
your limits.

## Tests (Testing)

Includes:

- evidence added/modified;
- commands executed;
- outcome;
- external or pre-existing failures, if any.

It includes the static analysis of the project as a separate control when there are code changes and records its result.

Decisions

Documents relevant architectural decisions made during implementation.

## Excluding scope

It explicitly documents any problem found out of reach.

## Reference

- `.agents/skills/spec-driven-development/SKILL.md` — repo SDD flow; mandatory when the work is governed by an active spec in `specs/NNN-*/`.
- `docs/architecture/modular-monolith.md`
- `docs/architecture/contracts/01-architecture-contract.md`
- `docs/architecture/contracts/02-domain-glossary.md`
- `docs/architecture/contracts/modules/<module>/domain.contract.md`
- `docs/architecture/events-broadcast-contract.md`
