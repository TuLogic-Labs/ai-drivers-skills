# Project context: E-commerce — Laravel

This example describes an e-commerce platform with the same modular, hexagonal and event-driven architecture used by the other context examples.

## Stack and commands

- PHP 8.3 and Laravel 11.
- PostgreSQL with Eloquent and migrations.
- Redis queues and Laravel workers for asynchronous jobs.
- Laravel broadcasting and Reverb for order and fulfillment updates.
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

## Project structure

```text
app/
├── Domain/
│   ├── Catalog/
│   ├── Orders/
│   ├── Inventory/
│   ├── Payments/
│   └── Fulfillment/
├── Application/
├── Infrastructure/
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
- Domain modules contain entities, value objects, invariants and domain events. They do not depend on HTTP controllers, queue workers, broadcasting or persistence details.
- Application modules contain commands, queries, handlers, ports and transaction boundaries.
- Infrastructure implements repositories, payment gateways, queues, event publishing and external adapters.
- HTTP controllers and broadcast channels are entry points only. They validate transport input, authorize the request, invoke an application use case and return or broadcast a documented response.
- Controllers must not reserve stock, capture payments, create shipments or execute long-running processes inline.

## E-commerce domain

- Products belong to categories and have a price and availability state.
- An order contains immutable line-item snapshots, customer data, totals and a lifecycle status.
- Inventory reservations prevent overselling and must be released when an order expires or is cancelled.
- Payment state is separate from order state and follows the configured provider contract.
- Shipment state is separate from payment and order state.
- Order, payment and inventory transitions are explicit and idempotent.

## HTTP and realtime entry points

- `GET /products` and `GET /products/{product}` expose catalog queries.
- `POST /orders` accepts an order request and invokes `CreateOrder`.
- `POST /orders/{order}/cancel` invokes the cancellation use case.
- `GET /orders/{order}` returns the current order projection.
- Broadcast channels expose authorized order and fulfillment updates.

## Events and asynchronous jobs

- `OrderPlaced`, `InventoryReserved`, `PaymentAuthorized`, `PaymentFailed`, `OrderConfirmed`, `ShipmentCreated` and `OrderCancelled` are facts, not commands.
- Events are dispatched after the required transaction boundary through the configured event mechanism.
- Listeners dispatch jobs such as `ReserveInventory`, `AuthorizePayment`, `CreateShipment`, `SendOrderConfirmation` and `ReleaseExpiredInventory`.
- Queue workers execute jobs with configured retry, timeout, backoff and failed-job rules.
- Jobs are idempotent and reload current state using stable identifiers.
- Broadcast notifications are reactions to events or completed jobs, never direct calls from domain objects.

## Example flow

```text
OrderController
  → CreateOrder use case
  → store pending order
  → OrderPlaced event
  → reserve inventory job
  → payment authorization job
  → OrderConfirmed event
  → shipment job
  → broadcast channel publishes the documented update
```

## Rules and limits

- Do not put business rules in controllers, jobs, listeners or broadcast channels.
- Do not call payment, inventory and fulfillment modules directly when an event is the integration boundary.
- Preserve idempotency for payment callbacks, inventory reservations and event delivery.
- Do not introduce a provider, queue or broadcast adapter without an explicit project decision.

## Persistence and migrations

- PostgreSQL stores catalog, order and inventory data through Eloquent.
- Laravel migrations manage schema changes; `php artisan migrate` applies them.
- Constraints and transaction boundaries protect order, payment and inventory transitions.

## Testing and code quality

- `php artisan test` covers the test suite and `php artisan test --testsuite=Feature` covers feature behavior.
- `./vendor/bin/pint --test` is the configured formatting check.
- Domain rules, authorization boundaries, state transitions and event contracts require tests before visual details.

## External integrations and security

- Payment and fulfillment providers are accessed through infrastructure adapters; provider-specific behavior does not belong in domain modules.
- Controllers and broadcast channels authorize requests before invoking application use cases or publishing updates.
- Credentials and provider configuration come from the environment and are never committed.

## Verified patterns and limits

- Verified patterns are modular, domain-oriented, hexagonal boundaries and event-driven asynchronous workflows.
- Do not add a persistence adapter, provider, queue, or broadcast transport without an explicit project decision.
