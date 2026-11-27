### 1. Inspeccionar

Lee la issue y localiza, según corresponda:

- spec activa en `specs/NNN-*/` (`spec.md`, `plan.md`, `tasks.md`) cuando exista; si existe, su flujo manda (ver `.agents/skills/spec-driven-development/SKILL.md`);
- contrato del módulo;
- arquitectura general;
- domain glossary;
- migraciones;
- modelos y aggregates;
- enums y estados;
- invariantes existentes;
- requests;
- policies y autorización;
- rutas;
- controllers;
- commands/casos de uso;
- queries;
- resources y contratos públicos;
- auditoría;
- eventos y listeners;
- jobs;
- broadcasting y canales;
- hooks realtime;
- traducciones;
- factories y seeders;
- pruebas backend/frontend relacionadas.

No empieces a modificar hasta entender qué foundation ya existe.

### 2. Resumen de implementacion (Implementation Brief)

Antes de modificar código, informa de forma concisa:

#### Base existente

- Models / aggregates:
- Enums / states:
- Requests / policies:
- Commands / use cases:
- Queries:
- Events / listeners:
- Jobs:
- Audit:
- Realtime:
- UI patterns:
- Existing tests:

#### Cambios propuestos

- Invariants:
- Schema / migrations:
- Commands:
- Queries:
- Events:
- Listeners:
- Jobs:
- Audit:
- HTTP / Inertia:
- Realtime:
- Frontend:
- i18n:
- Tests:

#### Limites transaccionales (Transaction Boundaries)

Indica qué operaciones requieren transacción y dónde termina cada límite transaccional.

#### Concurrencia e idempotencia (Concurrency / Idempotency)

Indica:

- qué operaciones pueden ejecutarse concurrentemente;
- qué operaciones pueden repetirse;
- qué protección utilizarás;
- qué transiciones de estado deben impedirse.

#### Riesgos y contratos desconocidos

Declara cualquier comportamiento no definido por la issue, los contratos o el código existente.

No inventes decisiones de producto importantes para continuar silenciosamente.

#### Planificación

Una vez identificadas las bases existentes, los cambios propuestos, los límites transaccionales, los riesgos de concurrencia y los contratos desconocidos, prepara un plan detallado para su implementación.

### 3. Implementar primero el dominio (Domain First)

Implementa siguiendo este orden conceptual:

`invariantes → modelo/schema → comando/query → transacción → efectos → superficie → UI`

Empieza por las invariantes y límites del dominio.

Después implementa, según aplique:

1. schema y constraints;
2. modelos / aggregate;
3. enums y estados;
4. comando o query;
5. límite transaccional;
6. protección de concurrencia/idempotencia;
7. auditoría;
8. eventos de dominio;
9. listeners/jobs;
10. broadcasting;
11. HTTP/Inertia;
12. frontend;
13. traducciones;
14. pruebas.

No es obligatorio que una implementación utilice todas estas capas.

### 4. Eventos y efectos secundarios (Events and Side Effects)

Los eventos representan hechos de dominio significativos, no simples llamadas internas.

Ejemplo conceptual:

`Command → Transaction → Domain Event → afterCommit → Listener/Job → Broadcast`

No utilices un broadcast como sustituto del evento de dominio cuando otros módulos también necesiten reaccionar al hecho.

No acoples el dominio a Echo o al frontend.

Cuando un listener produzca un efecto externo o dependa de información persistida, ejecútalo después del commit.

### 5. Tiempo real (Realtime)

Implementa realtime únicamente cuando exista una necesidad explícita de sincronización.

Cuando aplique:

- usa `broadcastAs()` en minúsculas con segmentos separados por puntos: `dominio.entidad.accion`;
- utiliza los canales privados definidos por el contrato existente, como `backoffice.{ulid}` o `tenant.{ulid}`;
- no expongas IDs internos si el contrato público utiliza ULIDs;
- utiliza Resources o DTOs existentes para construir payloads seguros;
- no envíes datos sensibles o innecesarios;
- escucha eventos mediante `.on('.evento')`;
- encapsula la suscripción en un hook `*Realtime.ts`;
- realiza cleanup mediante `Echo.leave()`;
- evita duplicar estado cuando TanStack Query u otro mecanismo ya sea la fuente de verdad;
- prueba autorización del canal y contrato del payload.

El evento de dominio y el evento de broadcast pueden ser objetos diferentes cuando tengan responsabilidades distintas.

### 6. Backend y frontend

Implementa la slice completa requerida por la issue.

Backend, según aplique:

- migration;
- model;
- enum;
- request;
- policy;
- command/use case;
- query;
- controller;
- resource;
- event;
- listener;
- job;
- audit;
- route;
- factory;
- seeder;
- tests.

Frontend, según aplique:

- página;
- componente;
- formulario;
- tipos;
- props;
- hooks;
- integración HTTP/Inertia;
- mutaciones sin navegación Inertia mediante `useMutation` de TanStack Query y un cliente HTTP compartido, sin `fetch` directo en componentes;
- realtime;
- loading state;
- empty state;
- error state;
- feedback de éxito/error;
- traducciones.

Usa requests y policies existentes.

Mantén controllers delgados.

Evita lógica de dominio en controllers o componentes React.

Evita N+1 y carga únicamente las relaciones necesarias en queries administrativas.

### 7. Autorizacion y multitenancy (Tenancy)

Verifica explícitamente:

- aislamiento tenant;
- ownership de recursos;
- policies;
- acceso Backoffice;
- rutas;
- queries;
- jobs;
- listeners;
- broadcasting channels.

Un job, listener o evento no puede convertirse en una vía para saltarse el aislamiento tenant.

No aceptes un `tenant_id` proporcionado por el cliente como prueba suficiente de ownership.

### 8. Auditoria

Audita cambios significativos mediante el mecanismo existente.

La auditoría debe permitir identificar, cuando corresponda:

- actor;
- tenant;
- entidad;
- acción;
- estado anterior;
- estado posterior;
- timestamp;
- contexto relevante.

No inventes un segundo sistema de auditoría si ya existe uno en el proyecto.

### 9. Pruebas (Testing)

Ejecuta pruebas enfocadas primero y amplía el alcance cuando sea necesario.

Cubre según aplique:

- invariantes;
- happy path;
- autorización;
- aislamiento tenant;
- transiciones inválidas;
- concurrencia;
- idempotencia;
- rollback;
- eventos;
- comportamiento `afterCommit`;
- listeners;
- jobs y retries;
- auditoría;
- HTTP/Inertia;
- queries;
- contratos de Resources;
- autorización de canales;
- payload de broadcast;
- frontend;
- realtime;
- traducciones.

### 10. Documentación (Documentation)

- Una vez implementado el modulo, documenta el mismo dentro de `/docs/modules/dominio-module.md`.

Ejecuta también las herramientas de calidad establecidas por el proyecto.

Separa claramente:

- regresiones introducidas por la implementación;
- fallos preexistentes;
- fallos de infraestructura o entorno.

No modifiques código ajeno al alcance únicamente para conseguir una suite verde.
