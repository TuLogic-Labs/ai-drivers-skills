# Formato de tareas (`tasks.md`)

```md
- [ ] **T1. <Descripción>.** RF-x, RF-y
    - Hecho cuando: <comprobación verificable>.
```

## Reglas

- Duración aproximada de 20–30 minutos como máximo.
- Orden según dependencias.
- Indicar los requisitos funcionales que cubre.
- Condición de finalización verificable.
- Una unidad de trabajo concreta; nada de «implementar backend» o «hacer frontend».
- Por defecto, si aparecen más de 10 tareas, proponer dividir la spec. Excepción: el inventario completo de
  diagnósticos de un único nivel PHPStan puede requerir más de 10 tareas; cada una debe seguir siendo concreta,
  trazable, verificable y durar 20–30 minutos como máximo. La excepción no aplica a otros cambios ni permite
  combinar niveles en una spec.
- Las tareas se derivan exclusivamente del plan aprobado: sin requisitos ni decisiones nuevas.
- Esperar aprobación explícita de `tasks.md` antes de empezar la implementación.
- Incluir una tarea documental antes de validación, con ruta, fuentes y lectura estructural verificable.
- Para módulos de negocio, usar `docs/modules/`; para trabajo transversal, de plataforma o proceso, usar
  `docs/architecture/platform/`.
