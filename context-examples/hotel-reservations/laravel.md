# Project context: Hotel reservations — Laravel

This example describes the same simple hotel-reservation project as the NestJS and FastAPI examples in this directory.

## Stack and commands

- PHP 8.3 and Laravel 11.
- PostgreSQL with Eloquent and migrations.
- Redis queues and Laravel workers for asynchronous jobs.
- Laravel broadcasting and Reverb for realtime notifications.
- Dependency manager: Composer.

```text
composer install
php artisan serve
php artisan test
php artisan test --testsuite=Feature
./vendor/bin/pint --test
php artisan about
php artisan migrate
php artisan queue:work
```

Only commands documented by the repository are authoritative.

## Project structure

```text
app/
├── Domain/
│   └── Reservations/
├── Application/
│   └── Reservations/
├── Infrastructure/
│   └── Reservations/
├── Http/Controllers/
├── Jobs/
├── Events/
├── Listeners/
└── Broadcasts/
database/
routes/
```

## Architecture and boundaries

- Modular, domain-oriented and hexagonal architecture within the Laravel application.
- `Domain/` contains reservation rules, entities, value objects and domain events. It does not depend on HTTP controllers, queue workers, broadcasting or persistence details.
- `Application/` contains use cases, commands, ports and transaction boundaries.
- `Infrastructure/` implements repositories, event publishing, queues and external adapters.
- HTTP controllers and broadcast channels are entry points only. They validate transport input, authorize the request, call an application use case and return or broadcast a response. They do not contain business rules or long-running processes.
- Jobs execute long-running or retryable work through application services and do not duplicate domain rules.

## Hotel reservation domain

- A room belongs to a room type and has a unique identifier.
- A reservation has a guest, room, check-in date, check-out date and status.
- A reservation interval is `[checkIn, checkOut)`; overlapping active reservations for the same room are forbidden.
- A reservation can be created, confirmed, cancelled, checked in and checked out according to its state rules.
- Cancellation and availability rules are enforced in the domain/application layer, not in controllers, jobs or listeners.

## HTTP and realtime entry points

- `POST /reservations` accepts a reservation request and invokes the `CreateReservation` use case.
- `GET /rooms/availability` invokes a read use case for available rooms.
- `POST /reservations/{reservation}/cancel` invokes the cancellation use case.
- Broadcast channels expose documented reservation updates to authorized subscribers.
- Controllers must return quickly; they must not send confirmation emails, generate invoices or perform other long-running work inline.

## Events and asynchronous jobs

- `ReservationCreated`, `ReservationConfirmed`, `ReservationCancelled` and `ReservationCheckedIn` are facts, not commands.
- After the reservation transaction reaches its required consistency boundary, Laravel events are dispatched through the configured mechanism.
- Listeners schedule jobs such as `SendReservationConfirmation`, `UpdateAvailabilityProjection` and `PublishReservationNotification`.
- Queue workers execute those jobs with the configured retry, timeout, backoff and failed-job rules.
- Jobs must be idempotent and use reservation identifiers to reload current state instead of trusting stale payloads.
- Broadcast notifications are emitted as reactions to completed events or jobs, never from arbitrary domain code.

## Example flow

```text
ReservationController
  → CreateReservation use case
  → transaction validates and stores the reservation
  → ReservationCreated event
  → listener dispatches confirmation and notification jobs
  → queue worker executes the jobs
  → ReservationConfirmed or notification event
  → broadcast channel publishes the documented update
```

## Rules and limits

- Do not put domain rules in controllers, jobs, listeners or broadcast channels.
- Do not call unrelated modules directly when an event is the documented integration boundary.
- Preserve reservation overlap, authorization, idempotency and retry guarantees.
- Do not introduce a new queue, event bus or broadcast adapter without an explicit project decision.

## Persistence and migrations

- PostgreSQL stores rooms, room types, guests and reservations through Eloquent.
- Laravel migrations manage schema changes; `php artisan migrate` applies them.
- Reservation overlap and state transitions require transaction and integrity rules at the configured persistence boundary.

## Testing and code quality

- `php artisan test` covers the test suite and `php artisan test --testsuite=Feature` covers feature behavior.
- `./vendor/bin/pint --test` is the configured formatting check.
- Reservation overlap, authorization, state transitions, idempotency and event contracts require tests.

## External integrations and security

- Confirmation and notification providers are accessed through application or infrastructure adapters; provider-specific behavior does not belong in the domain.
- Controllers and broadcast channels authorize requests before invoking use cases or publishing updates.
- Credentials and provider configuration come from the environment and are never committed.

## Verified patterns and limits

- Verified patterns are modular, domain-oriented, hexagonal boundaries and event-driven asynchronous workflows.
- Do not add a new ORM, migration tool, queue, event bus, or broadcast adapter without an explicit project decision.
