# Project context: Hotel reservations — FastAPI

This example describes the same simple hotel-reservation project as the NestJS and Laravel examples in this directory.

## Stack and commands

- Python 3.12 and FastAPI.
- PostgreSQL with SQLAlchemy and Alembic.
- Redis and Celery workers for asynchronous jobs.
- FastAPI WebSocket endpoints for realtime notifications.
- Dependency and environment manager: uv.

```text
uv sync
uv run fastapi dev app/main.py
uv run pytest
uv run pytest tests/e2e
uv run ruff check .
uv run mypy app
uv run alembic upgrade head
uv run celery -A app.infrastructure.worker worker
```

Only commands documented by the repository are authoritative.

## Project structure

```text
app/
├── modules/
│   └── reservations/
│       ├── domain/
│       ├── application/
│       ├── infrastructure/
│       └── interfaces/
├── jobs/
├── shared/
└── main.py
tests/
```

## Architecture and boundaries

- Modular, domain-oriented and hexagonal architecture.
- `domain/` contains reservation rules, entities, value objects and domain events. It does not depend on FastAPI, WebSockets, Celery or SQLAlchemy.
- `application/` contains use cases, commands, queries, ports and transaction boundaries.
- `infrastructure/` implements SQLAlchemy repositories, event publishing, Celery tasks and external adapters.
- `interfaces/` contains FastAPI routers, dependency wiring and WebSocket endpoints.
- Routers and WebSocket endpoints are entry points only. They validate transport input, authorize the request, call an application use case and serialize the response. They do not contain business rules or long-running processes.
- Celery tasks execute long-running or retryable work through application services and do not duplicate domain rules.

## Hotel reservation domain

- A room belongs to a room type and has a unique identifier.
- A reservation has a guest, room, check-in date, check-out date and status.
- A reservation interval is `[checkIn, checkOut)`; overlapping active reservations for the same room are forbidden.
- A reservation can be created, confirmed, cancelled, checked in and checked out according to its state rules.
- Cancellation and availability rules are enforced in the domain/application layer, not in routers or Celery tasks.

## HTTP and WebSocket entry points

- `POST /reservations` accepts a reservation request and invokes the `CreateReservation` use case.
- `GET /rooms/availability` invokes a read use case for available rooms.
- `POST /reservations/{reservation_id}/cancel` invokes the cancellation use case.
- `ReservationWebSocket` sends documented reservation updates to authorized subscribers.
- Routers and WebSocket endpoints must return quickly; they must not send confirmation emails, generate invoices or perform other long-running work inline.

## Events and asynchronous jobs

- `ReservationCreated`, `ReservationConfirmed`, `ReservationCancelled` and `ReservationCheckedIn` are facts, not commands.
- After the reservation transaction reaches its required consistency boundary, the configured event bus publishes the event.
- Event handlers enqueue tasks such as `send_reservation_confirmation`, `update_availability_projection` and `publish_reservation_notification`.
- Celery workers execute those tasks with the configured retry, timeout, backoff and failure rules.
- Tasks must be idempotent and use reservation identifiers to reload current state instead of trusting stale payloads.
- WebSocket notifications are emitted as reactions to completed events or tasks, never from arbitrary domain code.

## Example flow

```text
ReservationsRouter
  → CreateReservation use case
  → transaction validates and stores the reservation
  → ReservationCreated event
  → event handler enqueues confirmation and notification tasks
  → Celery worker executes the tasks
  → ReservationConfirmed or notification event
  → ReservationWebSocket sends the documented update
```

## Rules and limits

- Do not put domain rules in routers, WebSocket endpoints, Celery tasks or event handlers.
- Do not call unrelated modules directly when an event is the documented integration boundary.
- Preserve reservation overlap, authorization, idempotency and retry guarantees.
- Do not introduce a new queue, event bus or transport adapter without an explicit project decision.

## Persistence and migrations

- PostgreSQL stores rooms, room types, guests and reservations through SQLAlchemy.
- Alembic manages schema migrations; `uv run alembic upgrade head` applies them.
- Reservation overlap and state transitions require transaction and integrity rules at the configured persistence boundary.

## Testing and code quality

- `uv run pytest` covers unit behavior and `uv run pytest tests/e2e` covers end-to-end contracts.
- `uv run ruff check .` and `uv run mypy app` are required quality controls.
- Reservation overlap, authorization, state transitions, idempotency and event contracts require tests.

## External integrations and security

- Confirmation and notification providers are accessed through application or infrastructure adapters; provider-specific behavior does not belong in the domain.
- Routers and WebSocket endpoints validate and authorize requests before invoking use cases or sending updates.
- Credentials and provider configuration come from the environment and are never committed.

## Verified patterns and limits

- Verified patterns are modular, domain-oriented, hexagonal boundaries and event-driven asynchronous workflows.
- Do not add a new ORM, migration tool, queue, event bus, or transport adapter without an explicit project decision.
