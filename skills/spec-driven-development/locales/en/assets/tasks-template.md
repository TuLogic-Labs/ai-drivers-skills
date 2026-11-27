# Task format (`tasks.md`)

```md
- [ ] **T1. <Descripción>.** RF-x, RF-y
    - Hecho cuando: <comprobación verificable>.
```

## Rules

- Approximate duration of 20–30 minutes maximum.
- Order according to units.
- Indicate the functional requirements it covers.
- Verifiable completion condition.
- A concrete work unit; no "implementing backend" or "doing frontend".
- By default, if more than 10 tasks appear, propose to divide the spec. Exception: full inventory of
diagnostics of a single PHPStan level may require more than 10 tasks; each should remain concrete,
traceable, verifiable and last 20–30 minutes at most. The exception does not apply to other changes or permits
combine levels in a spec.
- The tasks are derived exclusively from the approved plan: without new requirements or decisions.
- Expect explicit approval of `tasks.md` before the implementation begins.
- Include a documentary task before validation, with route, sources and verifiable structural reading.
- For business modules, use `docs/modules/`; for cross-sectional, platform or process work, use
`docs/architecture/platform/`.
