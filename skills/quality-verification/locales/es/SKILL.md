---
name: quality-verification
description: "Seleccionar y ejecutar pruebas enfocadas mediante los comandos soportados por el proyecto y separar regresiones de fallos de infraestructura."
metadata:
  author: "Felipe Viñoles"
---

## Contrato de activacion

Lee `.agents/skills-context.md` antes de ejecutar comandos. Sustituye Laravel Sail, Make, Pest, PHPStan y Playwright por las herramientas equivalentes del proyecto; nunca ejecutes comandos inventados ni cambies el entorno para forzar un resultado.

Usa esta skill para verificar una implementación, bugfix, refactorización, módulo, flujo funcional o cambio de comportamiento mediante pruebas automatizadas y herramientas de calidad.

Úsala especialmente cuando sea necesario:

- seleccionar pruebas Feature relevantes;
- seleccionar pruebas Browser/E2E relevantes;
- verificar un flujo completo;
- ejecutar pruebas mediante Laravel Sail o los comandos soportados del Makefile;
- diagnosticar pruebas fallidas;
- distinguir regresiones del producto de problemas de infraestructura;
- producir evidencia de verificación antes de cerrar una issue.

No la uses para implementar funcionalidades completas ni para realizar refactorizaciones no relacionadas con la verificación.

La ejecución de toda la suite no es el comportamiento por defecto. Empieza por las pruebas más cercanas al cambio y amplía progresivamente cuando exista una razón.

## Reglas obligatorias

- Inspecciona primero el cambio y las pruebas existentes antes de ejecutar comandos.

- Determina qué comportamiento necesita verificarse a partir de la issue, diff, archivos modificados, contratos del módulo y pruebas relacionadas.

- Prioriza pruebas enfocadas sobre suites completas. Ejecuta primero el conjunto mínimo capaz de detectar regresiones directamente relacionadas con el cambio.

- Usa el flujo soportado por el proyecto: Laravel Sail o los comandos equivalentes del Makefile. No sustituyas estas rutas por comandos PHP ejecutados directamente en el host salvo que el proyecto documente explícitamente esa alternativa.

- No cambies arbitrariamente versiones de PHP, Node, navegadores, drivers, imágenes Docker, servicios o configuración del entorno para conseguir que una prueba pase.

- No modifiques código de producto únicamente para satisfacer una prueba cuya expectativa contradiga el comportamiento o contrato actual. Primero determina si falla el producto, la prueba o el entorno.

- No elimines, ignores, marques como skipped ni debilites assertions para conseguir una suite verde.

- No reemplaces pruebas Feature por Unit tests cuando el comportamiento depende de HTTP, autorización, tenancy, base de datos, eventos, jobs, broadcasting u otras integraciones.

- No reemplaces pruebas Browser/E2E por Feature tests cuando el comportamiento que debe verificarse depende realmente de interacción del navegador, JavaScript, navegación, formularios, realtime o integración frontend/backend.

- Distingue siempre entre:
    - `PRODUCT FAILURE`
    - `TEST FAILURE`
    - `INFRASTRUCTURE BLOCKED`

- Un comando que no puede ejecutarse por Docker, Sail, base de datos, Redis, browser driver, puertos, permisos, red, dependencias o servicios externos no demuestra que el producto esté roto.

- Un fallo de infraestructura tampoco equivale a una prueba superada. Regístralo como bloqueado y no declares el comportamiento como verificado.

- No corrijas problemas de infraestructura destructivamente ni alteres el entorno del desarrollador sin necesidad.

- Conserva evidencia de los comandos ejecutados y sus resultados relevantes.

- Si el diff incluye código frontend, ejecuta el formatter/linter configurado como control de calidad separado
  de los tests y registra su resultado. Si no incluye frontend, marca el control como `N/A`.

- Si el diff incluye código, ejecuta el análisis estático configurado como control de calidad separado de los
  tests y registra su resultado. Si falla por errores introducidos en el diff, clasifícalos como fallo del
  producto y corrígelos; no uses ignores, casts arbitrarios ni baselines para silenciarlos. Si no existe,
  marca el control como `N/A`.

## Criterios de decision

| Situación                                                   | Acción                                                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Cambio localizado con Feature tests existentes              | Ejecuta primero esas pruebas específicas.                                                   |
| No existe prueba exacta                                     | Busca la prueba más cercana por módulo, endpoint, comando, policy, evento o comportamiento. |
| Cambio afecta HTTP, autorización, tenancy o persistencia    | Prioriza Feature tests.                                                                     |
| Cambio afecta navegación o comportamiento real del frontend | Evalúa Browser/E2E tests.                                                                   |
| Cambio afecta solo lógica aislada                           | Ejecuta Unit tests relacionados si existen.                                                 |
| Cambio afecta eventos/listeners/jobs                        | Ejecuta las pruebas específicas del flujo y verifica efectos observables.                   |
| Cambio afecta realtime                                      | Verifica contrato backend y, cuando exista cobertura, comportamiento frontend/browser.      |
| Cambio cruza varios componentes                             | Ejecuta primero pruebas enfocadas y amplía progresivamente a la suite del módulo.           |
| Test falla por assertion                                    | Investiga producto, contrato y expectativa antes de clasificarlo.                           |
| Test falla antes de ejecutar comportamiento                 | Investiga infraestructura/setup antes de atribuirlo al producto.                            |
| Sail/Docker no está disponible                              | Registra `INFRASTRUCTURE BLOCKED`; no sustituyas silenciosamente el entorno soportado.      |
| Servicio requerido no está disponible                       | Registra el servicio bloqueante y las pruebas afectadas.                                    |
| Pruebas enfocadas pasan                                     | Amplía la verificación solo cuando el riesgo del cambio lo justifique.                      |
| Suite relacionada pasa                                      | Ejecuta herramientas de calidad aplicables antes de concluir.                               |
| El cambio modifica `resources/js`                           | Ejecuta `make format-frontend-check` además de las pruebas seleccionadas.                    |
| El cambio modifica código PHP                                | Ejecuta `make phpstan` en nivel 8 además de las pruebas seleccionadas.                       |
| Fallo preexistente no relacionado                           | Regístralo por separado; no amplíes el scope salvo que bloquee la verificación.             |

## Pasos de ejecucion

### 1. Inspeccionar

Antes de ejecutar pruebas, identifica:

- issue o comportamiento esperado;
- archivos modificados;
- módulo afectado;
- endpoints afectados;
- commands/use cases;
- queries;
- policies;
- tenant boundaries;
- eventos/listeners;
- jobs;
- broadcasting;
- componentes frontend;
- hooks;
- pruebas existentes;
- configuración de testing;
- flujo Sail documentado por el proyecto.

Cuando exista un diff disponible, úsalo como una de las principales fuentes para seleccionar la superficie de verificación.

No asumas que todo el módulo necesita ejecutarse si el cambio afecta únicamente una parte.

### 2. Definir el alcance de verificacion

Construye un alcance mínimo de verificación.

Clasifica las pruebas candidatas en:

#### Directas

Pruebas que cubren directamente el comportamiento modificado.

#### Relacionadas

Pruebas del mismo aggregate, endpoint, command, policy, listener, job, página o flujo.

#### Regresion

Pruebas de comportamientos vecinos que podrían romperse indirectamente.

#### Navegador / E2E (Browser / E2E)

Pruebas necesarias para validar comportamiento que no puede demostrarse adecuadamente solo desde backend.

Empieza siempre por `Direct`.

Amplía a `Related` y `Regression` según el riesgo y los resultados.

### 3. Resumen de verificacion

Antes de ejecutar, informa de forma concisa:

#### Superficie modificada

- módulo:
- comportamiento:
- backend:
- frontend:
- infraestructura involucrada:

#### Pruebas seleccionadas

- direct:
- related:
- browser/e2e:
- quality tools:

#### Areas de riesgo

Indica especialmente si el cambio afecta:

- tenancy;
- autorización;
- transacciones;
- concurrencia;
- eventos;
- jobs;
- realtime;
- persistencia;
- frontend/backend contract.

### 4. Ejecutar mediante Sail o Makefile

Usa Laravel Sail o el objetivo equivalente del Makefile. Cuando exista un objetivo del Makefile para la prueba requerida, prefiérelo para preservar el flujo del proyecto.

Prefiere comandos equivalentes a:

`./vendor/bin/sail artisan test <target>`

Para pruebas filtradas:

`./vendor/bin/sail artisan test --filter=<test>`

o:

`make test-filter filter=<test>`

Objetivos disponibles del Makefile:

- `make test-backend`;
- `make test-feature`;
- `make test-unit`;
- `make test-frontend`;
- `make test-browser`.

Para Pest, usa los mecanismos de filtrado y paths soportados por la configuración existente del proyecto.

Para Browser/E2E, utiliza el comando y servicio establecidos por el proyecto.

No inventes una segunda forma de ejecutar la suite si el repositorio ya define una.

Cuando exista un script oficial en `composer.json`, `package.json`, Makefile o documentación del proyecto que encapsule el flujo correcto, reutilízalo.

### 5. Clasificar fallos

Cada fallo debe clasificarse antes de intentar corregirlo.

#### Fallo de producto (PRODUCT FAILURE)

Utiliza esta clasificación cuando:

- la aplicación ejecuta el comportamiento;
- el entorno necesario está operativo;
- la prueba demuestra que el resultado real contradice el contrato esperado.

Ejemplos:

- status HTTP incorrecto;
- autorización incorrecta;
- aislamiento tenant roto;
- transición de estado inválida permitida;
- registro esperado no persistido;
- evento esperado no emitido;
- respuesta o Resource incorrecto;
- UI produce un comportamiento funcional incorrecto.

#### Fallo de prueba (TEST FAILURE)

Utiliza esta clasificación cuando existe evidencia de que la prueba está desactualizada, incorrectamente construida o contradice el contrato vigente.

Ejemplos:

- expectation antigua después de un cambio contractual intencional;
- factory inválida;
- fixture incorrecta;
- test que depende de detalles internos que ya no forman parte del contrato;
- selector Browser obsoleto mientras el comportamiento funcional continúa siendo correcto.

No clasifiques automáticamente una assertion fallida como `TEST FAILURE`. Primero compara la expectativa con el contrato actual.

#### Infraestructura bloqueada (INFRASTRUCTURE BLOCKED)

Utiliza esta clasificación cuando la prueba no puede demostrar el comportamiento porque falla una dependencia operacional.

Ejemplos:

- Docker daemon no disponible;
- Sail no puede iniciar;
- contenedor requerido caído;
- MySQL/PostgreSQL no disponible;
- Redis no disponible;
- browser driver no disponible;
- puerto ocupado;
- dependencia externa inaccesible;
- error de permisos;
- dependencia o imagen requerida no puede descargarse;
- entorno Browser/E2E no puede inicializarse.

Describe exactamente qué infraestructura bloqueó la ejecución.

No reportes estas pruebas como `failed` funcionalmente ni como `passed`.

### 6. Diagnosticar antes de corregir

Cuando una prueba falle:

1. identifica la primera causa útil;
2. determina si el código bajo prueba llegó a ejecutarse;
3. comprueba si el entorno requerido estaba disponible;
4. compara el resultado con el contrato actual;
5. clasifica el fallo;
6. solo entonces decide si corresponde modificar producto, prueba o nada.

Evita encadenar cambios especulativos intentando conseguir verde.

Si un primer fallo provoca múltiples errores secundarios, identifica y reporta la causa raíz en lugar de tratar cada error como una regresión independiente.

### 7. Verificacion en navegador

Ejecuta Browser/E2E únicamente cuando aporte cobertura que Feature tests no puedan proporcionar adecuadamente.

Úsalo especialmente para verificar:

- navegación;
- formularios;
- comportamiento JavaScript;
- modales;
- interacción entre componentes;
- validaciones frontend;
- actualización realtime;
- comportamiento después de eventos broadcast;
- integración frontend/backend desde la perspectiva del usuario.

Si Browser/E2E queda bloqueado por infraestructura pero Feature tests pasan, reporta ambos resultados por separado.

Ejemplo conceptual:

`Feature: PASS`

`Browser: INFRASTRUCTURE BLOCKED`

No conviertas el resultado global en `PASS` si una parte requerida de la verificación quedó bloqueada.

### 8. Ampliar la verificacion progresivamente

Utiliza una estrategia progresiva:

`direct tests → related tests → module tests → broader regression`

No ejecutes automáticamente toda la suite desde el principio.

Amplía cuando:

- el cambio afecta infraestructura compartida;
- modifica contratos públicos;
- cambia autorización;
- cambia tenancy;
- toca código utilizado por varios módulos;
- modifica eventos compartidos;
- modifica configuración;
- aparecen regresiones relacionadas;
- la issue exige explícitamente una suite mayor.

### 9. Comprobaciones de calidad

Después de las pruebas funcionales, ejecuta las herramientas de calidad relevantes definidas por el proyecto.

Pueden incluir:

- formatter;
- linter;
- static analysis;
- TypeScript checks;
- frontend tests;
- architecture tests.

Usa únicamente herramientas realmente configuradas en el repositorio.

No introduzcas una nueva herramienta de calidad como parte de esta skill.

## Estados de resultado

La verificación debe terminar en uno de estos estados:

### Verificado (VERIFIED)

Todo el alcance requerido fue ejecutado correctamente y pasó.

### Verificado con fallos no relacionados (VERIFIED WITH UNRELATED FAILURES)

El comportamiento objetivo fue verificado, pero existen fallos preexistentes o no relacionados claramente identificados.

### Fallo de producto (PRODUCT FAILURE)

Existe al menos una regresión del producto demostrada por la verificación requerida.

### Infraestructura bloqueada (INFRASTRUCTURE BLOCKED)

No fue posible completar una parte necesaria de la verificación debido al entorno o infraestructura.

### Verificado parcialmente (PARTIALLY VERIFIED)

Una parte del comportamiento fue demostrada correctamente, pero otra parte requerida no pudo verificarse.

No utilices `VERIFIED` cuando existan pruebas requeridas que no pudieron ejecutarse.

## Contrato de salida

Entrega un reporte estructurado.

### Alcance de verificacion

- comportamiento verificado;
- módulo afectado;
- riesgos considerados.

### Pruebas ejecutadas

Para cada grupo relevante indica:

- comando;
- objetivo;
- resultado.

### Resultados

Resume:

- passed;
- product failures;
- test failures;
- infrastructure blocked.

### Fallos de producto

Para cada fallo:

- test;
- comportamiento esperado;
- comportamiento observado;
- causa identificada o evidencia disponible.

### Infraestructura bloqueada

Para cada bloqueo:

- componente;
- error;
- pruebas afectadas;
- impacto sobre la verificación.

No mezcles esta sección con regresiones del producto.

### Comprobaciones de calidad

Incluye las herramientas ejecutadas y sus resultados.

### Estado final

Usa exactamente uno:

- `VERIFIED`
- `VERIFIED WITH UNRELATED FAILURES`
- `PRODUCT FAILURE`
- `INFRASTRUCTURE BLOCKED`
- `PARTIALLY VERIFIED`

### Riesgo restante

Indica cualquier comportamiento que no haya podido demostrarse y por qué.

## Referencias

- `docs/architecture/modular-monolith.md`
- `docs/architecture/contracts/01-architecture-contract.md`
- `docs/architecture/contracts/modules/<module>/domain.contract.md`
- `docs/architecture/events-broadcast-contract.md`
- `phpunit.xml`
- `composer.json`
- `package.json`
