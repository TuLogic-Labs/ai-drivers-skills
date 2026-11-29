# Project context

This is an example for a NestJS application with event-driven workflows, asynchronous jobs and WebSocket delivery. Replace every value with facts verified in the consumer repository before using this file.

## Stack and runtime

- Runtime: Node.js 22.
- Language: TypeScript 5.
- Framework: NestJS.
- Package manager: pnpm.
- Persistence: PostgreSQL through the project's configured data-access layer.
- Background jobs: the configured queue and worker system.
- Realtime transport: WebSockets through the configured NestJS gateway and adapter.

## Commands

- Install: `pnpm install`
- Development: `pnpm start:dev`
- Unit tests: `pnpm test`
- End-to-end tests: `pnpm test:e2e`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Build: `pnpm build`
- Workers: `pnpm worker`

Only run commands that exist in `package.json` or are documented by the project.

## Repository structure

```text
src/
├── modules/                # Business modules and use cases
├── domain/                 # Domain entities, value objects and domain events
├── application/            # Application services, commands and queries
├── infrastructure/         # Persistence, queues, event bus and external adapters
├── interfaces/             # HTTP controllers, WebSocket gateways and message handlers
├── jobs/                   # Asynchronous job definitions and workers
└── shared/                 # Shared technical utilities only
```

The actual repository structure takes precedence over this example.

## Architecture and boundaries

- Style: modular architecture with domain-oriented modules, hexagonal boundaries and event-driven workflows.
- Controllers and WebSocket gateways are entry points only. They validate transport input, authenticate when required, map input to an application request and return or emit the appropriate transport response. They do not contain business rules or long-running processes.
- Application services coordinate use cases and define the transaction or consistency boundary.
- Domain entities, value objects and domain services contain business rules and do not depend on NestJS, HTTP, WebSockets, queues or persistence adapters.
- Infrastructure adapters implement persistence, queues, event publishing, external services and other ports defined by the application or domain layers.
- Dependencies point toward the domain and application contracts. New cross-boundary dependencies require explicit approval.

## Asynchronous processing

- Long-running, retryable or resource-intensive work is executed through asynchronous jobs and workers.
- A controller must enqueue a job and return the response appropriate to the API contract; it must not execute the long-running process inline.
- Jobs must be safe to retry and must follow the project's idempotency, timeout, backoff and failure handling rules.
- Workers coordinate application services; they do not duplicate domain rules or transport concerns.
- Job payloads contain stable identifiers and the minimum data needed to reload current state.

## Events and reactions

- Events represent facts that have already happened, such as `OrderPlaced` or `DocumentGenerated`.
- Application or domain events are published through the configured event bus after the required consistency boundary is satisfied.
- Reactions to events are implemented by listeners, handlers or jobs, not by adding direct calls between unrelated modules.
- Event handlers must define their retry, idempotency, ordering and failure behavior.
- A reaction that requires asynchronous work publishes or schedules a job instead of blocking the original request.

## WebSockets

- WebSocket gateways are transport adapters and entry points; they do not own business workflows.
- Realtime notifications are emitted as a reaction to an event or to a completed job, not from arbitrary domain code.
- Event payloads sent to clients must use the project's documented public contract and authorization rules.
- Connections, rooms, subscriptions and delivery failures must follow the configured adapter and observability rules.

## Example flow

```text
HTTP controller
  → application command
  → persist the accepted state change
  → publish a domain/application event
  → event handler schedules an asynchronous job
  → worker executes the long-running process
  → worker publishes a completion event
  → WebSocket listener emits the documented client notification
```

The exact flow, event names and consistency guarantees must come from the repository. Do not invent missing events, jobs or transport contracts.

## Repository workflow

- Issues: the provider and CLI configured by the project.
- Branches: `main` and work branches using the documented naming convention.
- Commits: Conventional Commits, if configured by the project.
- Pull requests: follow the repository review and validation policy.

## Rules and limits

- Read existing documentation and module contracts before modifying code.
- Do not put business logic in controllers, gateways, jobs or event listeners when it belongs in the domain or application layer.
- Do not introduce a new queue, event bus, WebSocket adapter or architectural pattern without repository evidence and explicit approval.
- Do not add dependencies without justification.
- Run focused checks first, then expand validation according to risk.
- Record infrastructure blocks separately from product failures.
