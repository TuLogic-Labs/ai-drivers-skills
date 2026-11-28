# Requirements in EARS

Functional requirements should be expressed, where appropriate, using EARS in Spanish.

# Patterns

## Event

```text
RF-x: CUANDO <evento>, EL SISTEMA <respuesta>.
```

### Undesired condition

```text
RF-x: SI <condición no deseada>, ENTONCES EL SISTEMA <respuesta>.
```

State

```text
RF-x: MIENTRAS <estado>, EL SISTEMA <respuesta>.
```

##Permanent behaviour

```text
RF-x: EL SISTEMA <comportamiento permanente>.
```

## Rules

- Each functional requirement has a unique identifier (`RF-1`, `RF-2`, etc.).
- Every RF must be verified.
- An RF describes observable behavior, not internal implementation details.
- Avoid ambiguous terms as "fast", "intuitive", "intensive", "bonite" or "efficient" without an objective and measurable criterion.
- If a requirement cannot be verified objectively, it must be clarified before the spec is approved.
