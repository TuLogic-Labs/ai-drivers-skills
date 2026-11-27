### Inspect

Read the issue and locate, as appropriate:

- spec active in `specs/NNN-*/` (`spec.md`, `plan.md`, `tasks.md`) when it exists; if it exists, its flow sends (see `.agents/skills/spec-driven-development/SKILL.md`);
- module contract;
- general architecture;
- domain glossary;
- migration;
- models and aggregates;
- enums and states;
- existing invariants;
- requests;
policies and authorization;
- routes;
- controllers;
- commands/uses;
- queries;
- resources and public contracts;
- audit;
- events and listeners;
- jobs;
- broadcasting and channels;
- hooks realtime;
- translations;
factories and seeders;
- related backend/frontend tests.

Do not start changing until you understand what foundation already exists.

##2. Implementation summary (Implementation Brief)

Before modifying code, report concisely:

existing base

- Models / aggregates:
- Enums / states:
- Requests/ policies:
- Commands / use cases:
- Queries:
- Events / listeners:
- Jobs:
- Audit:
- Realtime:
- UI patterns:
- Existing tests:

### Proposed changes

- Invariants:
- Schema / migrations:
- Commands:
- Queries:
- Events:
- Listeners:
- Jobs:
- Audit:
- HTTP / Inertia:
- Realtime:
- Frontend:
- I18n:
- Tests:

### Transaction Boundaries

Indicate which operations require transaction and where each transaction limit ends.

### Concurrence and idempotency (Concurrency / Idempotency)

Indica:

- which operations can be carried out concurrently;
- which operations can be repeated;
- what protection will you use;
- What state transitions should be prevented.

### Unknown risks and contracts

Declares any behavior not defined by the issue, the contracts or the existing code.

Do not invent important product decisions to continue silently.

Planning

Once the existing bases are identified, the proposed changes, the transactional limits, the risks of concurrence and the unknown contracts, prepare a detailed plan for their implementation.

### 3. Implement the domain first (Domain First)

Implement following this conceptual order:

`invariantes → modelo/schema → comando/query → transacción → efectos → superficie → UI`

It starts with the invariants and limits of the domain.

Then implement, as applied:

1. schema and constraints;
2. models / aggregate;
3. enums and states;
4. command or query;
5. Transactional limit;
6. attendance/idempotence protection;
7. audit;
8. domain events;
9. listeners/jobs;
10. broadcasting;
11. HTTP/Inertia;
12. frontend;
13. translations;
14. tests.

It is not mandatory for an implementation to use all these layers.

##4. Events and side effects (Events and Side Effects)

Events represent significant domain facts, not simple internal calls.

Conceptual example:

`Command → Transaction → Domain Event → afterCommit → Listener/Job → Broadcast`

Do not use a broadcast as a substitute for the domain event when other modules also need to react to the fact.

Do not attach the domain to Echo or the frontend.

When a listener produces an external effect or depends on persistent information, run after the commit.

## 5. Real time (Realtime)

Implement realtime only when there is an explicit need for synchronization.

When applying:

- uses `broadcastAs()` in lowercases with segments separated by points: `dominio.entidad.accion`;
- uses private channels defined by the existing contract, such as `backoffice.{ulid}` or `tenant.{ulid}`;
- do not expose internal IDs if the public contract uses ULIDs;
- uses existing resources or DTOs to build secure payloads;
- do not send sensitive or unnecessary data;
- listens to events through `.on('.evento')`;
- encapsulates subscription on a hook `*Realtime.ts`;
- performs cleanup using `Echo.leave()`;
- avoid duplicating state when TanStack Query or other mechanism is either the source of truth;
- proof of channel authorization and payload contract.

The domain event and the broadcast event can be different objects when they have different responsibilities.

## 6. Backend and frontend

Implement the full slice required by the issue.

Backend, as applied:

migration;
- model;
- enum;
- request;
policy;
- command/use case;
- query;
- controller;
- resource;
- event;
- listener;
- job;
- auditor;
- route;
- factory;
- seeder;
- tests.

Frontend, as applicable:

- page;
- component;
- form;
- types;
- pros;
- hooks;
HTTP/Inertia integration;
- mutations without navigation Inertia via `useMutation` by TanStack Query and a shared HTTP client, without `fetch` directly in components;
- realtime;
- loading state;
- empty state;
- state error;
- success/error feedback;
- translations.

Use existing requests and policies.

Keep controllers thin.

Avoid domain logic in controllers or React components.

Avoid N+1 and carry only the necessary relationships in administrative queries.

## 7. Authorization and multitenancy (Tenancy)

It explicitly verifies:

- tenant isolation;
- ownership of resources;
policies;
Backoffice access;
- routes;
- queries;
- jobs;
- listeners;
- broadcasting channels.

A job, listener or event cannot become a way to skip the tenant insulation.

Do not accept a `tenant_id` provided by the customer as sufficient proof of ownership.

## 8. Auditoria

It audits significant changes through the existing mechanism.

The audit should allow for identification, as appropriate:

- actor;
- tenant;
- entity;
- action;
- previous status;
- later status;
- timestamp;
- relevant context.

Do not invent a second audit system if one already exists in the project.

## 9. Tests (Testing)

Run first-focused tests and expand the scope when necessary.

Cover as apply:

- invariant;
- happy path;
authorization;
- tenant isolation;
- invalid transitions;
- attendance;
- idempotence;
- rollback;
- events;
- `afterCommit`;
- listeners;
jobs and retries;
- audit;
- HTTP/Inertia;
- queries;
- Resources contracts;
- Channel authorization;
- payload of broadcast;
- frontend;
- realtime;
- translations.

## 10. Documentation (Documentation)

- Once the module is implemented, it documents the same within `/docs/modules/dominio-module.md`.

It also executes the quality tools established by the project.

Clearly separates:

- regressions introduced by implementation;
pre-existing failures;
- infrastructure or environment failures.

Do not modify any other code within reach only to get a green suite.
