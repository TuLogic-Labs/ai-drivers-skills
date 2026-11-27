---
name: feature-implementation
description: "Implementar o refactorizar capacidades completas de un módulo siguiendo los contratos existentes del proyecto y su stack."
metadata:
  author: "Felipe Viñoles"
---

## Contrato de activacion

Lee `.agents/skills-context.md` antes de implementar. Las referencias a PHP, Laravel, Inertia, TanStack, `make` o tenancy son ejemplos de capacidades posibles: solo son obligatorias si el contexto y el repositorio las usan. Adapta comandos, rutas, análisis y convenciones al proyecto real.

Usa esta skill para implementar una capacidad completa, un módulo nuevo o una refactorización significativa dentro de un módulo o dominio existente.

No la uses para cambios aislados, correcciones pequeñas, ajustes exclusivamente visuales, modificaciones triviales o explicaciones de código.

 Cuando el trabajo esté regido por una spec activa en `specs/NNN-*/`, combina esta skill con `spec-driven-development`: `spec-driven-development` define el proceso (fases, aprobaciones, una tarea a la vez) y el QUÉ; esta skill define el CÓMO técnico del módulo. Lee `.agents/skills/spec-driven-development/SKILL.md` antes de empezar.

CQRS, eventos, jobs y realtime son herramientas disponibles dentro de la skill, no requisitos obligatorios de cada implementación. Úsalos únicamente cuando el dominio, la issue o los contratos existentes lo justifiquen.

## Reglas obligatorias

- Si existe una spec activa que cubra esta capacidad, la spec manda: implementa solo lo definido en ella, sigue su `tasks.md` (una tarea a la vez, RED/GREEN) y no agregues comportamiento fuera de spec. Las decisiones de producto no documentadas se preguntan, no se inventan.

- Inspecciona el código, los contratos y los patrones existentes del módulo antes de editar. Distingue claramente entre foundation actual, comportamiento existente y dirección planificada.

- Si implementas o modificas archivos bajo `resources/js`, respeta la configuración canónica de formato del
  repositorio, no introduzcas overrides o convenciones paralelas y ejecuta `make format-frontend-check` antes
  de entregar. Ante un fallo, corrige solo archivos autorizados y vuelve a verificar. Consulta
  `docs/architecture/platform/frontend-formatting.md`; para cambios sin frontend, reporta `N/A`.

- Para cualquier cambio de código, ejecuta el análisis estático configurado por el proyecto antes de entregar.
  Corrige errores introducidos en el código y sus contratos; no los ocultes con ignores, casts arbitrarios ni
  nuevos baselines. Si el proyecto no tiene análisis estático, registra este control como `N/A`.

- Reutiliza modelos, enums, requests, policies, auditoría, eventos, listeners, jobs, resources, componentes, hooks y pruebas existentes. No inventes una arquitectura paralela ni hagas reorganizaciones transversales innecesarias.

- No corrijas problemas arquitectónicos adyacentes salvo que bloqueen directamente la implementación. Documenta deuda, inconsistencias o mejoras fuera de alcance en lugar de introducir scope creep.

- Para una capacidad de módulo regida por spec, completa la documentación final definida en su tarea antes
  de validación. Debe residir en `docs/modules/`, contrastarse con fuentes verificables y devolver su ruta
  y evidencia. Si la tarea no define documentación, detente: Planner debe actualizar plan y tareas.

- Mantén `tenant_id` en toda entidad tenant-owned y aplica el scope del tenant en cada consulta. El Backoffice puede cruzar tenants únicamente desde sus superficies y mecanismos de autorización existentes.

- Define y protege las invariantes del dominio antes de implementar persistencia, endpoints o UI. Las invariantes críticas no deben depender exclusivamente del frontend.

- Identifica operaciones sensibles a concurrencia. Cuando dos procesos puedan modificar el mismo estado o recurso, utiliza las garantías existentes del proyecto —constraints, locks, atomic updates, transacciones o validaciones de estado— en lugar de asumir ejecución secuencial.

- Diseña idempotencia para operaciones que puedan repetirse por retry, doble submit, webhook, job, evento o concurrencia. No confíes únicamente en la UI para impedir duplicados.

- Despacha eventos de dominio solo para hechos significativos que ya hayan ocurrido. Los efectos externos y listeners que dependan de datos persistidos deben ejecutarse después de confirmar la transacción (`afterCommit`). Nunca publiques estado que todavía pueda hacer rollback.

- No confundas eventos de dominio con eventos de transporte o UI. Un evento de dominio puede provocar broadcasting mediante un listener, pero el dominio no debe depender de Echo, canales ni necesidades específicas del frontend.

- Los listeners no deben acoplar módulos mediante controllers, componentes UI o detalles internos del módulo consumidor. Tampoco deben reescribir o mutar historia ajena sin un contrato explícito.

- Usa jobs asíncronos para trabajo lento, externo, en lote o reintentable. Mantenlos idempotentes y evita encolar operaciones simples sin una razón operacional.

- Separa comandos que mutan estado de queries que solo leen. Aplica CQRS de forma pragmática dentro de los patrones existentes; no introduzcas command buses, query buses u otra infraestructura nueva por defecto.

- Realtime no es un requisito por defecto. Solo impleméntalo cuando la issue, la experiencia de usuario o el contrato del módulo requieran sincronización entre sesiones o clientes.

- Cuando la UI requiera sincronización realtime, implementa el contrato completo: evento de dominio cuando corresponda, listener/broadcast, payload seguro, canal autorizado, hook Echo, actualización de estado de UI, cleanup y pruebas.

- Usa el mecanismo de broadcasting establecido por el proyecto. Utiliza `ShouldBroadcastNow` únicamente cuando el contrato requiera propagación inmediata y su coste sea aceptable; en caso contrario, utiliza broadcasting encolado.

- Toda nueva copia visible debe seguir el sistema de internacionalización configurado por el proyecto. No dejes
  textos hardcodeados cuando el proyecto tenga i18n.

- Para mutaciones frontend que no requieran navegación Inertia, usa `useMutation` de TanStack Query. La `mutationFn` debe reutilizar `jsonMutation` u otro cliente HTTP compartido; no llames `fetch` directamente desde páginas o componentes. TanStack gestiona estado, errores e invalidación, mientras que el cliente HTTP gestiona el transporte. Para mutaciones que sí navegan o dependen de redirects Inertia, usa `router.post`, `router.put` o el método Inertia correspondiente.

## Criterios de decision

| Situación                                      | Acción                                                                                                                |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Trabajo regido por una spec activa             | Carga `.agents/skills/spec-driven-development/SKILL.md`, sigue su fase actual y sus aprobaciones; esta skill aporta solo el CÓMO.    |
| Nuevo aggregate expuesto                       | Conserva `id`, agrega `ulid` según el contrato arquitectónico existente y expone el ULID en contratos públicos.       |
| Nueva regla de dominio                         | Define primero la invariante y determina dónde debe protegerse antes de diseñar UI o persistencia.                    |
| Cambio dentro de un aggregate                  | Usa una transacción acotada y audita mediante el mecanismo existente.                                                 |
| Operación potencialmente concurrente           | Evalúa constraints, locks, atomic updates y transición válida de estado.                                              |
| Operación potencialmente repetible             | Diseña idempotencia en el caso de uso y, cuando corresponda, también en jobs o consumidores.                          |
| Otro módulo necesita reaccionar                | Publica un evento de dominio después del commit; no llames directamente a su controller, UI o implementación interna. |
| La reacción depende de datos persistidos       | Ejecuta el efecto `afterCommit`.                                                                                      |
| Trabajo lento, externo, en lote o reintentable | Encola un job idempotente y publica el resultado únicamente después de completarlo correctamente.                     |
| Operación de escritura                         | Modela un comando/caso de uso; conserva las queries de lectura separadas y sin efectos secundarios.                   |
| Solo cambia presentación o lectura             | No agregues eventos, listeners ni jobs sin necesidad.                                                                 |
| La UI necesita sincronización                  | Usa el contrato realtime existente, canal privado autorizado y hook `*Realtime.ts`.                                   |
| Broadcast inmediato requerido                  | Usa `ShouldBroadcastNow` solo cuando esté justificado; no lo conviertas en el default.                                |
| Mutación frontend sin navegación Inertia       | Usa `useMutation` de TanStack Query y un cliente HTTP compartido; no `fetch` directo en el componente.                |
| Mutación frontend con redirect o navegación    | Usa el router de Inertia y conserva sus opciones de estado, scroll y `only` cuando correspondan.                      |
| Regla o contrato no existe                     | Declara el riesgo y pide la mínima definición necesaria antes de inventarlo.                                          |
| Problema adyacente fuera de alcance            | Documenta el hallazgo; no lo refactorices salvo que bloquee la implementación.                                        |

## Pasos de ejecucion

- Lee y sigue [Los pasos](references/requirements.md) para implementar

## Contrato de salida

Al finalizar entrega un resumen estructurado con:

### Implementado

- comportamiento implementado;
- invariantes protegidas;
- archivos principales modificados.

### Arquitectura

- commands / use cases;
- queries;
- transaction boundaries;
- concurrency protections;
- idempotency strategy;
- events;
- listeners;
- jobs;
- audit.

### Tiempo real (Realtime)

Cuando aplique:

- domain event;
- broadcast event;
- channels;
- payload;
- frontend hook.

Si no fue necesario, indícalo explícitamente.

### Backend y frontend

Resume las superficies implementadas y cómo se conectan.

### Multitenancy (Tenancy) y autorizacion

Explica las protecciones relevantes añadidas o reutilizadas.

### Internacionalizacion (i18n)

Indica las traducciones añadidas en:

- `es`;
- `en`;
- `fr`.

### Documentación final

Incluye la ruta actualizada, fuentes contrastadas y evidencia de que describe el comportamiento entregado y
sus límites.

### Pruebas (Testing)

Incluye:

- pruebas añadidas/modificadas;
- comandos ejecutados;
- resultado;
- fallos externos o preexistentes, si existen.

Incluye el análisis estático del proyecto como control separado cuando haya cambios de código y registra su resultado.

### Decisiones

Documenta decisiones arquitectónicas relevantes tomadas durante la implementación.

### Alcance excluido

Documenta explícitamente cualquier problema encontrado que haya quedado fuera de alcance.

## Referencias

- `.agents/skills/spec-driven-development/SKILL.md` — flujo SDD del repo; obligatorio cuando el trabajo está regido por una spec activa en `specs/NNN-*/`.
- `docs/architecture/modular-monolith.md`
- `docs/architecture/contracts/01-architecture-contract.md`
- `docs/architecture/contracts/02-domain-glossary.md`
- `docs/architecture/contracts/modules/<module>/domain.contract.md`
- `docs/architecture/events-broadcast-contract.md`
