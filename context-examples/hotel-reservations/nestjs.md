# Project context: Hotel reservations — NestJS

This example describes the same simple hotel-reservation project as the FastAPI and Laravel examples in this directory.

## Stack and commands

- Node.js 22, TypeScript 5 and NestJS.
- PostgreSQL for persistence.
- Redis and BullMQ for asynchronous jobs and workers.
- NestJS WebSocket gateways for realtime notifications.
- Package manager: pnpm.

```text
pnpm install
pnpm start:dev
pnpm test
pnpm test:e2e
pnpm lint
pnpm typecheck
pnpm build
pnpm worker
```

Only commands present in `package.json` are authoritative.

## Project structure

```text
src/
├── modules/
│   └── reservations/
│       ├── domain/
│       ├── application/
│       ├── infrastructure/
│       └── interfaces/
├── jobs/
├── shared/
└── main.ts
```

## Architecture and boundaries

- Modular, domain-oriented and hexagonal architecture.
- `domain/` contains reservation rules, entities, value objects and domain events. It does not depend on NestJS, HTTP, WebSockets, queues or PostgreSQL.
- `application/` contains use cases, commands, handlers, ports and transaction boundaries.
- `infrastructure/` implements repositories, event publishing, BullMQ queues and external adapters.
- `interfaces/` contains HTTP controllers and WebSocket gateways.
- Controllers and gateways are entry points only. They authenticate, validate transport input, map it to an application request and return or emit a transport response. They do not contain business rules or long-running processes.
- Jobs and workers perform long-running or retryable work. They call application services and never duplicate domain rules.

## Hotel reservation domain

- A room belongs to a room type and has a unique identifier.
- A reservation has a guest, room, check-in date, check-out date and status.
- A reservation interval is `[checkIn, checkOut)`; overlapping active reservations for the same room are forbidden.
- A reservation can be created, confirmed, cancelled, checked in and checked out according to its state rules.
- Cancellation and availability rules are enforced in the domain/application layer, not in controllers or jobs.

## HTTP and WebSocket entry points

- `POST /reservations` accepts a reservation request and invokes the `CreateReservation` use case.
- `GET /rooms/availability` invokes a read use case for available rooms.
- `POST /reservations/:id/cancel` invokes the cancellation use case.
- `ReservationGateway` emits documented reservation updates to authorized subscribers.
- Controllers and gateways must return quickly; they must not send confirmation emails, generate invoices or perform other long-running work inline.

## Events and asynchronous jobs

- `ReservationCreated`, `ReservationConfirmed`, `ReservationCancelled` and `ReservationCheckedIn` are facts, not commands.
- After the reservation transaction reaches its required consistency boundary, the configured event bus publishes the event.
- Event handlers schedule jobs such as `SendReservationConfirmation`, `UpdateAvailabilityProjection` and `PublishReservationNotification`.
- BullMQ workers execute those jobs with the configured retry, timeout, backoff and dead-letter rules.
- Jobs must be idempotent and use reservation identifiers to reload current state instead of trusting stale payloads.
- WebSocket notifications are emitted as reactions to completed events or jobs, never from arbitrary domain code.

## Example flow

```text
ReservationsController
  → CreateReservation use case
  → transaction validates and stores the reservation
  → ReservationCreated event
  → event handler schedules confirmation and notification jobs
  → BullMQ worker executes the jobs
  → ReservationConfirmed or notification event
  → ReservationGateway emits the documented update
```

## Rules and limits

- Do not put domain rules in controllers, gateways, queue processors or event listeners.
- Do not call unrelated modules directly when an event is the documented integration boundary.
- Preserve reservation overlap, authorization, idempotency and retry guarantees.
- Do not introduce a new queue, event bus or transport adapter without an explicit project decision.

## Persistence and migrations

- PostgreSQL stores rooms, room types, guests and reservations.
- The example does not prescribe an ORM or migration tool; the repository must document the selected client and migration commands before agents use them.
- Reservation overlap and state transitions require transaction and integrity rules at the configured persistence boundary.

## Testing and code quality

- `pnpm test` covers unit behavior and `pnpm test:e2e` covers end-to-end contracts.
- `pnpm lint`, `pnpm typecheck` and `pnpm build` are required quality controls.
- Reservation overlap, authorization, state transitions, idempotency and event contracts require tests.

## External integrations and security

- Confirmation and notification providers are accessed through application or infrastructure adapters; provider-specific behavior does not belong in the domain.
- Controllers and gateways authenticate and authorize requests before invoking use cases or emitting updates.
- Credentials and provider configuration come from the environment and are never committed.

## Verified patterns and limits

- Verified patterns are modular, domain-oriented, hexagonal boundaries and event-driven asynchronous workflows.
- Do not add a new ORM, migration tool, queue, event bus, or transport adapter without an explicit project decision.
