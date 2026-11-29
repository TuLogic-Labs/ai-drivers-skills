# Project context: E-commerce — FastAPI

This example describes an e-commerce platform with the same modular, hexagonal and event-driven architecture used by the other context examples.

## Stack and commands

- Python 3.12 and FastAPI.
- PostgreSQL with SQLAlchemy and Alembic.
- Redis and Celery workers for asynchronous jobs.
- FastAPI WebSocket endpoints for order and fulfillment updates.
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

## Project structure

```text
app/
├── modules/
│   ├── catalog/
│   ├── orders/
│   ├── inventory/
│   ├── payments/
│   └── fulfillment/
├── jobs/
├── shared/
└── main.py
tests/
```

## Architecture and boundaries

- Modular, domain-oriented and hexagonal architecture.
- Domain modules contain entities, value objects, invariants and domain events. They do not depend on FastAPI, WebSockets, Celery or SQLAlchemy.
- Application modules contain commands, queries, handlers, ports and transaction boundaries.
- Infrastructure implements repositories, payment gateways, Celery tasks, event publishing and external adapters.
- Routers and WebSocket endpoints are entry points only. They validate transport input, authorize the request, invoke an application use case and serialize the response.
- Routers must not reserve stock, capture payments, create shipments or execute long-running processes inline.

## E-commerce domain

- Products belong to categories and have a price and availability state.
- An order contains immutable line-item snapshots, customer data, totals and a lifecycle status.
- Inventory reservations prevent overselling and must be released when an order expires or is cancelled.
- Payment state is separate from order state and follows the configured provider contract.
- Shipment state is separate from payment and order state.
- Order, payment and inventory transitions are explicit and idempotent.

## HTTP and WebSocket entry points

- `GET /products` and `GET /products/{product_id}` expose catalog queries.
- `POST /orders` accepts an order request and invokes `CreateOrder`.
- `POST /orders/{order_id}/cancel` invokes the cancellation use case.
- `GET /orders/{order_id}` returns the current order projection.
- `OrderWebSocket` sends authorized order and fulfillment updates.

## Events and asynchronous jobs

- `OrderPlaced`, `InventoryReserved`, `PaymentAuthorized`, `PaymentFailed`, `OrderConfirmed`, `ShipmentCreated` and `OrderCancelled` are facts, not commands.
- Events are published after the required transaction boundary through the configured event bus.
- Event handlers enqueue tasks such as `reserve_inventory`, `authorize_payment`, `create_shipment`, `send_order_confirmation` and `release_expired_inventory`.
- Celery workers execute tasks with configured retry, timeout, backoff and failure rules.
- Tasks are idempotent and reload current state using stable identifiers.
- WebSocket notifications are reactions to events or completed tasks, never direct calls from domain objects.

## Example flow

```text
OrdersRouter
  → CreateOrder use case
  → store pending order
  → OrderPlaced event
  → reserve inventory task
  → payment authorization task
  → OrderConfirmed event
  → shipment task
  → OrderWebSocket sends the documented update
```

## Rules and limits

- Do not put business rules in routers, WebSocket endpoints, tasks or event handlers.
- Do not call payment, inventory and fulfillment modules directly when an event is the integration boundary.
- Preserve idempotency for payment callbacks, inventory reservations and event delivery.
- Do not introduce a provider, queue or transport adapter without an explicit project decision.
