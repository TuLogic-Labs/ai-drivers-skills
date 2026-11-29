# Requirements in EARS

Functional requirements should be expressed, where appropriate, using the EARS system.

## Event

```text
RF-x: WHEN <event>, THE SYSTEM <response>.
```

## Undesired condition

```text
RF-x: IF <undesired condition>, THEN THE SYSTEM <response>.
```

## State

```text
RF-x: WHILE <state>, THE SYSTEM <response>.
```

## Permanent behavior

```text
RF-x: THE SYSTEM <permanent behavior>.
```

## Rules

- Each functional requirement has a unique identifier (`RF-1`, `RF-2`, etc.).
- Every RF must be verifiable.
- An RF describes observable behavior, not internal implementation details.
- Avoid ambiguous terms such as “fast”, “intuitive”, “intensive”, “good” or “efficient” without an objective, measurable criterion.
- If a requirement cannot be verified objectively, clarify it before approving the specification.
