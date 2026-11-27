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
4. Antes de modificar cualquier artefacto de una issue, verifica que el trabajo esté en una rama dedicada
   creada desde `develop`; nunca implementes una issue directamente sobre `develop`. Usa un nombre trazable
   como `<tipo>/<numero>-<slug>` (por ejemplo, `refactor/218-money-minor-units`).
5. Un cambio de requisitos entra primero en la spec, luego en plan y tareas, y al final en el código.
6. Cada spec vive en `specs/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md`.
7. Cada spec define documentación final versionada bajo `docs/`: módulos de negocio en `docs/modules/`;
   trabajo transversal, de plataforma o proceso en `docs/architecture/platform/`. El plan fija ruta,
   fuentes verificables y alcance; las tareas incluyen una unidad documental con evidencia.
8. La spec describe QUÉ y POR QUÉ: sin stack, arquitectura, nombres de archivo ni clases.
9. Los RF usan EARS (`references/ears.md`) y deben ser verificables; sin criterio objetivo no se aprueba.
10. Cada tarea dura 20–30 minutos máximo, indica sus RF y un «Hecho cuando» verificable. Por defecto, una
   spec no excede 10 tareas. Excepción: una spec que cubre el inventario completo de diagnósticos de un único
    nivel de análisis estático puede superar 10 tareas si mantiene tareas concretas, trazables y verificables de 20–30 minutos;
   no se aplica a otros cambios ni permite combinar niveles.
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

| Situación | Acción |
|---|---|
| Duda que afecta el comportamiento del producto | Detener, registrar en «Dudas abiertas», preguntar |
| RF ambiguo, contradictorio o no verificable | Aclarar antes de aprobar la spec |
| Requisito nuevo o cambiante durante plan, implementación o validación | Volver a Spec → Clarificación → Plan → Tareas → implementación |
| Más de 10 tareas | Por defecto, proponer dividir la spec. Para el inventario completo de un único nivel PHPStan, permitir más de 10 tareas conforme a la excepción, manteniendo duración, trazabilidad y verificabilidad |
| Usuario aprueba un lote | Registrar y ejecutar solo el rango autorizado |
| Tarea sin comportamiento observable | `RED: N/A` justificado + verificación proporcional |
| Migración transitoria | Declararla en el plan y asignar su eliminación |
| Fallo o bloqueo de infraestructura | Reportar aparte; no aprobar ni marcar RF como cubierto |
| Contradicción entre código, plan y spec | Prevalece la spec |

## Execution Steps

1. **Constitución** — Si falta `docs/constitution.md`, ofrecer `Constitution Bootstrap`; con rechazo explícito, continuar a Spec sin Constitución. Con aceptación, preparar el borrador y esperar su aprobación antes de crearlo.
2. **Spec** — Redactar `spec.md` con `assets/spec-template.md`; RF en EARS.
3. **Clarificación** — Revisar ambigüedades, casos límite y contradicciones; registrar dudas y esperar aprobación (`references/phases.md`).
4. **Plan** — `plan.md`: archivos, lógica, algoritmos, interfaces, decisiones técnicas y estrategia de tests; cada sección indica sus RF-x. Sin requisitos nuevos: si falta uno, volver a Spec.
5. **Tareas** — `tasks.md` con `assets/tasks-template.md`, derivadas solo del plan aprobado. Esperar aprobación.
6. **Implementación** — Por tarea: RF → RED o `RED: N/A` → código mínimo → GREEN o verificación proporcional → marcar en `tasks.md`. Esperar aprobación salvo lote autorizado. Para capacidades de módulo, aplica `.agents/skills/feature-implementation/SKILL.md`.
7. **Documentación final** — Crear o actualizar el documento definido: ruta, fuentes, comportamiento actual,
   límites y dirección futura cuando aplique. Marcar su tarea solo con evidencia proporcional.
8. **Validación** — RF, casos límite, criterios de finalización, documentación final, tests y trazabilidad
   spec → plan → tareas → código → docs (`references/phases.md`). Si cambió `resources/js`, ejecuta y registra
   `make format-frontend-check` como control separado de ESLint/i18n y de los tests. Si cambió PHP, ejecuta y
   registra `make phpstan` en nivel 8 como control separado de los tests.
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
