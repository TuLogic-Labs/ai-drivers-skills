# Requisitos en EARS

Los requisitos funcionales deben expresarse, cuando corresponda, utilizando EARS en español.

## Patrones

### Evento

```text
RF-x: CUANDO <evento>, EL SISTEMA <respuesta>.
```

### Condición no deseada

```text
RF-x: SI <condición no deseada>, ENTONCES EL SISTEMA <respuesta>.
```

### Estado

```text
RF-x: MIENTRAS <estado>, EL SISTEMA <respuesta>.
```

### Comportamiento permanente

```text
RF-x: EL SISTEMA <comportamiento permanente>.
```

## Reglas

- Cada requisito funcional tiene un identificador único (`RF-1`, `RF-2`, etc.).
- Cada RF debe ser verificable.
- Un RF describe comportamiento observable, no detalles internos de implementación.
- Evita términos ambiguos como «rápido», «intuitivo», «intenso», «bonito» o «eficiente» sin un criterio objetivo y medible.
- Si un requisito no puede verificarse objetivamente, debe aclararse antes de aprobar la spec.
