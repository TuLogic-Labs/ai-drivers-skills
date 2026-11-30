---
name: spec-driven-development
description: "Trigger: SDD, spec-driven, specs/, constitution, spec, plan o tareas en este proyecto. Flujo SDD: spec, clarificación, plan, tareas, implementación y validación."
license: MIT
metadata:
  author: "Felipe Viñoles"
  version: "1.0"
---

# spec-driven-development — Flujo SDD de este proyecto

Antes de comenzar, lee `.agents/skills-context.md` si existe. El flujo es agnóstico al stack; los comandos, rutas canónicas y herramientas de validación deben salir del contexto y del repositorio actual.

## Activation Contract

Cargar este skill para `docs/constitution.md`, `specs/` o trabajo de specs, planes, tareas, implementación o validación. Gobierna el flujo SDD de este proyecto; permite herramientas compatibles con esta cadena de autoridad.

## Constitution Bootstrap

Si `docs/constitution.md` no existe:

1. Explica que la Constitución es opcional y pregunta explícitamente si el usuario quiere que prepares un borrador.
2. Si responde **no**, registra en la respuesta de fase que se continúa sin Constitución y pasa a Spec. No bloquees el flujo ni crees `docs/constitution.md`.
3. Si responde **sí**, lee `.agents/skills-context.md` si existe y después inspecciona las fuentes de mayor valor del repositorio: README, manifests, configuración de build/test/lint/typecheck, CI y documentación existente.
4. Propón un borrador basado únicamente en evidencia del repositorio. Incluye principios verificables sobre alcance, arquitectura, calidad, testing, comandos oficiales, documentación y límites; no inventes reglas ni asumas un stack.
5. Muestra el borrador y las dudas abiertas al usuario. No crees `docs/constitution.md` hasta recibir aprobación explícita del borrador.
6. Tras la aprobación, crea `docs/constitution.md` y verifica que los comandos y controles definidos existan realmente.

Si `docs/constitution.md` ya existe, léela antes de proponer o ejecutar cualquier fase. Si contradice el repositorio o el contexto, detente y pregunta; no la sobrescribas automáticamente.

## Hard Rules

1. Nunca pases de fase sin aprobación explícita. Un lote solo es válido tras aprobar `tasks.md` e identificar sus tareas o rango.
2. La spec manda: si algo no está en la spec, no se implementa.
3. Si falta una decisión para continuar, detente y pregunta; no inventes respuestas.
4. Antes de modificar cualquier artefacto de una issue, verifica la política de ramas definida por el
   contexto y el repositorio. No trabajes directamente sobre una rama protegida o no autorizada.
5. Un cambio de requisitos entra primero en la spec, luego en plan y tareas, y al final en el código.
6. Cada spec vive en `specs/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md`.
7. Cada spec define la documentación final y su ruta según las convenciones del proyecto. El plan fija
   la ruta, las fuentes verificables y el alcance; las tareas incluyen una unidad documental con evidencia.
8. La spec describe QUÉ y POR QUÉ: sin stack, arquitectura, nombres de archivo ni clases.
9. Los RF usan EARS (`references/ears.md`) y deben ser verificables; sin criterio objetivo no se aprueba.
10. Cada tarea debe ser acotada, indica sus RF y un «Hecho cuando» verificable. Si el conjunto es demasiado
    grande para revisarlo con claridad, propón dividir la spec; no mezcles áreas no relacionadas.
11. Implementa una tarea cada vez. Aplica TDD (RED → GREEN) a comportamiento observable; para tipos,
    documentación o refactors mecánicos, registra `RED: N/A` justificado y una verificación proporcional.
    Nunca inventes un test fallido.
12. Un bloqueo de infraestructura no es un éxito: regístralo aparte y nunca marques un test como pass si
    no corrió.
13. Ejecuta las verificaciones con la infraestructura y los comandos soportados por el proyecto.
14. El estado vive en la spec: no lo guardes en archivos de memoria ni en almacenamiento externo.
15. Un estado transitorio requiere plan, repositorio verificable y una tarea posterior que lo elimine.
16. Cuando una tarea modifique código frontend, incluye el formatter/linter configurado en la validación y
    registra su resultado; si no hay cambios frontend, el control es `N/A`.
17. Si la tarea modifica código, incluye el análisis estático configurado en la validación. Los errores de tipos
    o contratos introducidos deben corregirse; no se resuelven mediante ignores, casts arbitrarios ni nuevos
    baselines. Si no existe análisis estático, registra el control como `N/A`.

## Decision Gates

| Situación                                                             | Acción                                                            |
| --------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Duda que afecta el comportamiento del producto                        | Detener, registrar en «Dudas abiertas», preguntar                 |
| RF ambiguo, contradictorio o no verificable                           | Aclarar antes de aprobar la spec                                  |
| Requisito nuevo o cambiante durante plan, implementación o validación | Volver a Spec → Clarificación → Plan → Tareas → implementación    |
| Demasiadas tareas o alcance difuso                                    | Proponer dividir la spec o reducir el alcance antes de continuar. |
| Usuario aprueba un lote                                               | Registrar y ejecutar solo el rango autorizado                     |
| Tarea sin comportamiento observable                                   | `RED: N/A` justificado + verificación proporcional                |
| Migración transitoria                                                 | Declararla en el plan y asignar su eliminación                    |
| Fallo o bloqueo de infraestructura                                    | Reportar aparte; no aprobar ni marcar RF como cubierto            |
| Contradicción entre código, plan y spec                               | Prevalece la spec                                                 |

## Execution Steps

1. **Constitución** — Si falta `docs/constitution.md`, ofrecer `Constitution Bootstrap`; con rechazo explícito, continuar a Spec sin Constitución. Con aceptación, preparar el borrador y esperar su aprobación antes de crearlo.
2. **Spec** — Redactar `spec.md` con `assets/spec-template.md`; RF en EARS.
3. **Clarificación** — Revisar ambigüedades, casos límite y contradicciones; registrar dudas y esperar aprobación (`references/phases.md`).
4. **Plan** — `plan.md`: archivos, lógica, algoritmos, interfaces, decisiones técnicas y estrategia de tests; cada sección indica sus RF-x. Sin requisitos nuevos: si falta uno, volver a Spec.
5. **Tareas** — `tasks.md` con `assets/tasks-template.md`, derivadas solo del plan aprobado. Esperar aprobación.
6. **Implementación** — Por tarea: RF → RED o `RED: N/A` → cambio mínimo → GREEN o verificación proporcional → marcar en `tasks.md`. Esperar aprobación salvo lote autorizado. Para capacidades de módulo, aplica `feature-implementation` si está instalada.
7. **Documentación final** — Crear o actualizar el documento definido: ruta, fuentes, comportamiento actual,
   límites y dirección futura cuando aplique. Marcar su tarea solo con evidencia proporcional.
8. **Validación** — RF, casos límite, criterios de finalización, documentación final, tests y trazabilidad
   spec → plan → tareas → código → documentación. Ejecuta los controles definidos por el contexto y el
   repositorio; registra cada control por separado de las pruebas cuando corresponda.
9. **Cambio de requisitos** — Spec → clarificación → plan → tareas → implementación. Nunca adaptar primero el código.

## Output Contract

- **Cierre de fase:** estado de la spec (`borrador | aprobada | implementada`), estado de Constitución (`existente | aprobada | omitida`), dudas abiertas pendientes y la pregunta de aprobación.
- **Cierre de tarea:** RF cubiertos, RED/GREEN o `RED: N/A`, comandos y resultados, estado transitorio pendiente y marcador actualizado.
- **Validación final:** tabla `RF-x → cubierto | no cubierto | bloqueado`, documentación final con ruta y
  evidencia, criterios de finalización y clasificación de problemas (`references/phases.md`). Solo entonces,
  estado `implementada` y resumen al usuario.

## References

- `references/ears.md` — patrones EARS y reglas de RF.
- `references/phases.md` — detalle de clarificación, plan, tareas, implementación, validación, cambios y ejecución.
- `assets/spec-template.md` — plantilla de spec.
- `assets/tasks-template.md` — formato de tareas.
