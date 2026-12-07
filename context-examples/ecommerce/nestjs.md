# Project context: E-commerce — NestJS

This example describes an e-commerce platform with the same modular, hexagonal and event-driven architecture used by the other context examples.

## Stack and commands

- Node.js 22, TypeScript 5 and NestJS.
- PostgreSQL for catalog, orders and inventory.
- Redis and BullMQ for asynchronous jobs and workers.
- NestJS WebSocket gateways for order and fulfillment updates.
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

## Project structure

```text
src/
├── modules/
│   ├── catalog/
│   ├── orders/
│   ├── inventory/
│   ├── payments/
│   └── fulfillment/
├── jobs/
├── shared/
└── main.ts
```

## Architecture and boundaries

- Modular, domain-oriented and hexagonal architecture.
- Domain modules contain entities, value objects, invariants and domain events. They do not depend on NestJS, HTTP, WebSockets, queues or persistence adapters.
- Application modules contain commands, queries, handlers, ports and transaction boundaries.
- Infrastructure implements repositories, payment gateways, queues, event publishing and external adapters.
- Controllers and WebSocket gateways are entry points only. They authenticate, validate transport input, invoke an application use case and return or emit a documented response.
- Controllers must not reserve stock, capture payments, create shipments or execute long-running processes inline.

## E-commerce domain

- Products belong to categories and have a price and availability state.
- An order contains immutable line-item snapshots, customer data, totals and a lifecycle status.
- Inventory reservations prevent overselling and must be released when an order expires or is cancelled.
- Payment state is separate from order state and follows the configured provider contract.
- Shipment state is separate from payment and order state.
- Order, payment and inventory transitions are explicit and idempotent.

## HTTP and WebSocket entry points

- `GET /products` and `GET /products/:id` expose catalog queries.
- `POST /orders` accepts an order request and invokes `CreateOrder`.
- `POST /orders/:id/cancel` invokes the cancellation use case.
- `GET /orders/:id` returns the current order projection.
- `OrderGateway` emits authorized order and fulfillment updates.

## Events and asynchronous jobs

- `OrderPlaced`, `InventoryReserved`, `PaymentAuthorized`, `PaymentFailed`, `OrderConfirmed`, `ShipmentCreated` and `OrderCancelled` are facts, not commands.
- Events are published after the required transaction boundary through the configured event bus.
- Event handlers schedule jobs such as `ReserveInventory`, `AuthorizePayment`, `CreateShipment`, `SendOrderConfirmation` and `ReleaseExpiredInventory`.
- Workers execute jobs with configured retry, timeout, backoff and dead-letter rules.
- Jobs are idempotent and reload current state using stable identifiers.
- WebSocket notifications are reactions to events or completed jobs, never direct calls from domain entities.

## Example flow

```text
OrdersController
  → CreateOrder use case
  → store pending order
  → OrderPlaced event
  → reserve inventory job
  → payment authorization job
  → OrderConfirmed event
  → shipment job
  → OrderGateway emits the documented update
```

## Rules and limits

- Do not put business rules in controllers, gateways, jobs or event listeners.
- Do not call payment, inventory and fulfillment modules directly when an event is the integration boundary.
- Preserve idempotency for payment callbacks, inventory reservations and event delivery.
- Do not introduce a provider, queue or transport adapter without an explicit project decision.

## Persistence and migrations

- PostgreSQL stores catalog, order and inventory data.
- The example does not prescribe an ORM or migration tool; the repository must document the selected client and migration commands before agents use them.
- Transaction boundaries protect order, payment and inventory transitions.

## Testing and code quality

- `pnpm test` covers unit behavior and `pnpm test:e2e` covers end-to-end contracts.
- `pnpm lint`, `pnpm typecheck` and `pnpm build` are required quality controls.
- Domain rules, tenant or authorization boundaries, state transitions and event contracts require tests before visual details.

## External integrations and security

- Payment and fulfillment providers are accessed through adapters; provider-specific behavior does not belong in domain modules.
- API and WebSocket entry points authenticate and authorize requests before invoking application use cases.
- Credentials and provider configuration come from the environment and are never committed.

## Verified patterns and limits

- Verified patterns are modular, domain-oriented, hexagonal boundaries and event-driven asynchronous workflows.
- Do not add a persistence adapter, provider, queue, or WebSocket transport without an explicit project decision.
