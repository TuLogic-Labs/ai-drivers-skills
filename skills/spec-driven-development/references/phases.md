# Detalle de fases

Complemento de `SKILL.md`. Aquí vive el detalle operativo de cada fase del flujo:

**Constitución → Spec → Clarificación → Plan → Tareas → Implementación → Validación → Cambio**

---

## Constitución opcional

Si no existe `docs/constitution.md`, el inicio del flujo no debe bloquearse automáticamente. Pregunta si el usuario quiere preparar un borrador:

- Con respuesta afirmativa, inspecciona el repositorio, presenta el borrador y espera aprobación antes de crear la Constitución.
- Con respuesta negativa, registra la Constitución como `omitida` y continúa con la Spec.
- Si existe, léela y respétala; si contradice el repositorio o el contexto, detente y pregunta.

La ausencia de Constitución no elimina las aprobaciones obligatorias de la Spec, el plan, las tareas ni las fases posteriores.

---

## Clarificación

Antes de crear el plan, revisa la spec buscando:

- Requisitos ambiguos.
- Comportamientos no definidos.
- Casos límite sin resolver.
- Contradicciones.
- Dependencias entre requisitos.
- Términos que puedan interpretarse de varias formas.
- Decisiones necesarias que no estén documentadas.

Las dudas deben registrarse en `spec.md`:

```md
## Dudas abiertas

- [NECESITA ACLARACIÓN] <duda>
```

No inventes una respuesta para desbloquear la implementación. Si una decisión afecta al comportamiento esperado del producto, detente y pregunta al usuario.

Una vez resuelta una duda:

1. Actualiza la spec.
2. Elimina la marca `[NECESITA ACLARACIÓN]`.
3. Verifica nuevamente la coherencia de la spec.
4. Espera aprobación explícita antes de crear el plan.

---

## Plan (`plan.md`)

El plan describe **CÓMO** se implementará la spec aprobada. No agregues requisitos nuevos durante la planificación. Si descubres que falta un requisito o una decisión de producto, vuelve a la fase de Spec o Clarificación.

### El plan debe incluir

#### Archivos y responsabilidades

Identifica los archivos, módulos o componentes que se crearán o modificarán y describe su responsabilidad.

#### Lógica y funciones

Identifica la lógica relevante y separa, cuando corresponda, funciones puras de infraestructura y efectos secundarios.

Los valores variables del entorno, como la fecha actual (`"hoy"`), deben recibirse como parámetros cuando formen parte de la lógica que necesita ser determinista o verificable.

#### Algoritmos

Describe en pseudocódigo los algoritmos o flujos relevantes antes de implementarlos.

#### Interfaces

Define las interfaces necesarias entre componentes, módulos o capas.

#### Decisiones técnicas

Para cada decisión técnica relevante documenta:

- Decisión tomada.
- Motivo.
- Alternativa considerada.
- Motivo por el que se descartó.

No introduzcas arquitectura nueva si el proyecto ya tiene una solución equivalente.

#### Estrategia de tests

Define:

- Qué comportamiento debe probarse.
- Qué tipo de test corresponde.
- Qué RF cubre cada test.
- Qué comandos deben utilizarse para ejecutar la verificación.

Cada parte del plan debe indicar explícitamente qué requisitos funcionales (`RF-x`) cubre.

#### Documentación final

El plan define qué documento final se crea o actualiza, su ruta, fuentes verificables y alcance. Las
capacidades de negocio usan `docs/modules/`; el trabajo transversal, de plataforma o proceso usa
`docs/architecture/platform/`. El documento describe comportamiento actual, límites y dirección futura
solo cuando exista, sin duplicar los contratos canónicos.

---

## Tareas (`tasks.md`)

Las tareas deben derivarse exclusivamente del plan aprobado. No introduzcas requisitos, decisiones de producto ni arquitectura nueva desde `tasks.md`.

### Formato

Usa el formato y las reglas de `../assets/tasks-template.md`:

```md
- [ ] **T1. <Descripción>.** RF-x, RF-y
    - Hecho cuando: <comprobación verificable>.
```

### Reglas

- Cada tarea debe durar aproximadamente **20–30 minutos como máximo**.
- Ordena las tareas según sus dependencias.
- Cada tarea indica los requisitos funcionales que cubre.
- Cada tarea tiene una condición de finalización verificable.
- Toda spec incluye una tarea documental que identifica ruta, fuentes y evidencia de lectura estructural.
- Una tarea representa una unidad de trabajo concreta.
- Evita tareas genéricas como «implementar backend» o «hacer frontend».
- Por defecto, si aparecen más de **10 tareas**, propón dividir la spec antes de continuar. Excepción: una spec
  que cubra el inventario completo de diagnósticos de un único nivel PHPStan puede superar 10 tareas; cada tarea
  debe seguir siendo concreta, trazable, verificable y durar como máximo 20–30 minutos. No aplica a otros cambios
  ni permite combinar niveles en una spec.

Antes de comenzar la implementación, espera la aprobación explícita de `tasks.md`. El usuario puede autorizar un lote de tareas solo si identifica las tareas o el rango; registra esa autorización y no ejecutes tareas fuera de él.

---

## Estrategia de ejecución y verificación

Los tests y comandos de verificación deben ejecutarse utilizando la infraestructura soportada por el proyecto. Prioriza, según corresponda:

1. Comandos definidos en el `Makefile`.
2. Laravel Sail.
3. Ejecución dentro del contenedor correspondiente.
4. Otros mecanismos explícitamente documentados por el proyecto.
5. Valida si conviene lanzar toda la suite o solo el módulo afectado.

No sustituyas el flujo soportado por ejecuciones locales arbitrarias si el proyecto define una forma específica de ejecutar sus comandos.

Si la infraestructura impide ejecutar una verificación:

- No marques el test como exitoso.
- No asumas que el código funciona.
- Registra el bloqueo de infraestructura por separado.
- Distingue claramente un bloqueo de infraestructura de un fallo del producto.

---

## Implementación

Implementa **una sola tarea cada vez**. No implementes trabajo correspondiente a tareas posteriores aunque parezca conveniente hacerlo en el mismo cambio, salvo que el usuario haya aprobado explícitamente un lote que las incluya.

Un estado transitorio solo puede introducirse si el plan lo declara, el repositorio conserva una verificación válida y una tarea posterior contiene su eliminación explícita.

Cuando la tarea sea una capacidad completa de módulo, aplica `.agents/skills/feature-implementation/SKILL.md` para el CÓMO técnico del módulo (tenancy, CQRS, eventos, jobs, realtime, i18n, pruebas); `spec-driven-development` sigue mandando sobre el QUÉ y el proceso.

### Flujo por tarea

1. Selecciona la siguiente tarea pendiente de `tasks.md`.
2. Identifica los RF asociados.
3. Revisa la parte correspondiente de `spec.md` y `plan.md`.
4. Escribe primero los tests correspondientes cuando exista comportamiento observable que probar.
5. Si la tarea es de tipos, documentación o un refactor mecánico sin comportamiento observable, registra `RED: N/A`, explica por qué no corresponde un test fallido y selecciona una verificación proporcional.
6. Ejecuta los tests o la verificación proporcional mediante el flujo soportado por el proyecto.
7. Confirma el fallo esperado (**RED**) cuando aplique; nunca inventes un test fallido.
8. Implementa únicamente el código necesario para completar la tarea.
9. Ejecuta nuevamente los tests o la verificación proporcional.
10. Confirma que los tests pasan (**GREEN**) cuando aplique, o registra el resultado de la verificación proporcional.
11. Ejecuta cualquier verificación adicional definida en el plan.
12. Marca la tarea como completada en `tasks.md`.
13. Detente y espera la aprobación explícita del usuario antes de continuar, salvo que exista un lote autorizado.

### Restricciones

Durante la implementación:

- No agregues comportamiento que no esté definido en la spec.
- No cambies requisitos para adaptar la spec al código.
- No introduzcas refactors no relacionados salvo que sean imprescindibles para completar la tarea.
- No reorganices arquitectura de forma transversal sin que esté contemplado en el plan.
- Reutiliza patrones, componentes y abstracciones existentes cuando sean compatibles con la spec.
- Si descubres una contradicción entre código, plan y spec, la spec tiene prioridad.
- Si cumplir la spec requiere una decisión no documentada, detente y solicita aclaración.

---

## Documentación final

Antes de validar, crea o actualiza la documentación definida en el plan. Contrasta sus afirmaciones contra las
fuentes verificables, separa comportamiento actual de dirección futura y declara los límites relevantes.
Marca la tarea documental únicamente tras verificar la ruta, referencias y contenido.

## Validación

Cuando todas las tareas estén completas, realiza una validación completa antes de considerar implementada la spec.

### Validar requisitos

Verifica cada requisito funcional (`RF-x`) individualmente contra la implementación. Para cada RF determina:

```text
RF-x → cubierto | no cubierto | bloqueado
```

No marques un RF como cubierto únicamente porque exista código relacionado. Debe existir una comprobación verificable de su comportamiento.

### Validar casos límite

Verifica todos los casos límite definidos en `spec.md`.

### Validar criterios de finalización

Comprueba uno por uno los criterios de finalización definidos en la spec.

### Validar tests

Ejecuta la estrategia de tests definida en `plan.md` mediante la infraestructura soportada por el proyecto.

### Validar documentación final

Comprueba que el documento exista en la ruta aprobada, describa la realidad entregada, identifique límites y
conserve referencias verificables. Para módulos de negocio, la ruta es `docs/modules/`; para trabajo
transversal, de plataforma o proceso, es `docs/architecture/platform/`.

### Validar coherencia

Comprueba que exista coherencia entre:

```text
spec.md
   ↓
plan.md
   ↓
tasks.md
   ↓
implementación
   ↓
tests
```

Cada requisito debe poder trazarse desde la spec hasta su implementación y verificación.

### Clasificación de problemas

Registra por separado:

- Fallos del producto.
- Fallos de tests.
- Requisitos no cubiertos.
- Desviaciones respecto al plan.
- Bloqueos o problemas de infraestructura.

Un problema de infraestructura no debe presentarse como un fallo funcional del producto. Un test que no pudo ejecutarse tampoco debe presentarse como exitoso.

### Finalización

No declares la spec como implementada mientras:

- Exista algún RF sin cubrir.
- Existan criterios de finalización pendientes.
- Falte la documentación final o su evidencia de validación.
- Existan desviaciones sin resolver.
- Existan dudas abiertas que afecten al comportamiento.
- La validación requerida no haya podido completarse.

Cuando toda la validación sea satisfactoria:

1. Actualiza el estado de `spec.md` a `implementada`.
2. Informa al usuario del resultado de la validación.

---

## Cambios de requisitos

Si durante la planificación, implementación o validación aparece un nuevo requisito o cambia uno existente, **no modifiques directamente el código para adaptarlo**. Detén el flujo actual.

El cambio debe seguir este orden:

```text
Cambio solicitado
        ↓
     spec.md
        ↓
  Clarificación
        ↓
     plan.md
        ↓
    tasks.md
        ↓
 implementación
        ↓
   validación
```

### Procedimiento

1. Identifica qué requisitos existentes son afectados.
2. Actualiza `spec.md`.
3. Añade, modifica o elimina los RF correspondientes.
4. Resuelve cualquier duda introducida por el cambio.
5. Solicita aprobación explícita de la spec actualizada.
6. Actualiza `plan.md`.
7. Solicita aprobación explícita del plan actualizado.
8. Actualiza `tasks.md`.
9. Solicita aprobación explícita de las tareas actualizadas.
10. Continúa la implementación desde la primera tarea afectada.

No adaptes retroactivamente la documentación para justificar código ya implementado.

---

## Fuente de verdad

La cadena de autoridad del proceso es:

```text
Constitución
     ↓
   Spec
     ↓
   Plan
     ↓
  Tareas
     ↓
  Código
```

Las reglas de nivel superior tienen prioridad sobre las de nivel inferior:

- La **Constitución** define las reglas generales del proyecto.
- La **Spec** define el comportamiento esperado.
- El **Plan** define cómo se implementará.
- Las **Tareas** dividen el plan en unidades ejecutables.
- El **Código** implementa las decisiones anteriores.

El código nunca debe convertirse en la fuente de verdad de un requisito. **La spec manda sobre la implementación.**
