# Constitución de {{PROJECT_NAME}}

> Borrador generado por AI Drivers. Revisa y aprueba este documento antes de tratarlo como un contrato vinculante del proyecto.

## Propósito

Describe el problema que resuelve el proyecto, a quién sirve y qué resultado pretende ofrecer. Usa evidencia del repositorio y decisiones de producto aprobadas; no deduzcas el propósito solo a partir de nombres de tecnologías.

## Alcance actual

Explica las capacidades que el proyecto posee actualmente y los límites que las separan del trabajo futuro.

### Incluido

- <Capacidad o responsabilidad que el proyecto soporta>

### Excluido

- <Capacidad explícitamente fuera del alcance actual>

## Principios no negociables

Registra los principios que guían las decisiones del proyecto. Cada principio debe explicar el comportamiento que exige y estar respaldado por evidencia del repositorio o una decisión aprobada.

- **Evidencia antes que suposiciones:** las reglas deben estar respaldadas por el repositorio o por una decisión aprobada.
- **Responsabilidades claras:** cada regla y comportamiento pertenece a un límite definido.
- **Seguridad por defecto:** autenticación, autorización, privacidad, validación y protección de datos se aplican cuando corresponda.
- **Simplicidad progresiva:** resolver la necesidad validada sin complejidad especulativa.
- **Cambios trazables:** el comportamiento importante, las decisiones, las pruebas y la documentación deben poder explicarse.
- **La especificación aprobada gobierna:** no implementar comportamientos que no formen parte de un requisito aprobado.

## Reglas arquitectónicas

Describe únicamente reglas arquitectónicas verificadas en el proyecto o aprobadas explícitamente. Si la arquitectura no está clara, deja una pregunta abierta en vez de nombrar un patrón por suposición.

### Límites y responsabilidades

Documenta los módulos, capas, componentes u otros límites existentes. Indica qué responsabilidad tiene cada uno, cómo interactúan y qué dependencias están prohibidas.

### Datos y seguridad

Documenta las reglas verificadas sobre propiedad de datos, control de acceso, validación, secretos, privacidad y aislamiento. Identifica como preguntas abiertas las decisiones de seguridad no resueltas.

### Integraciones y trabajo asíncrono

Documenta eventos, trabajos, colas, reintentos, idempotencia, integraciones externas y observabilidad únicamente cuando existan en el proyecto. En caso contrario, indica que no aplica actualmente o deja una decisión pendiente.

## Convenciones de implementación

Registra las convenciones respaldadas por archivos fuente, configuración, scripts, pruebas o decisiones aprobadas. No agregues comandos que el proyecto no defina.

- Organización y nombres del código: <Describe la convención verificada o deja una pregunta abierta>
- Pruebas y controles de calidad: <Lista los controles existentes y su propósito>
- Manejo de errores y observabilidad: <Describe el comportamiento verificado o deja una pregunta abierta>
- Documentación y revisión: <Describe el proceso verificado o deja una pregunta abierta>
- Comandos oficiales de desarrollo: <Lista los comandos existentes del proyecto>

## Límites actuales y decisiones abiertas

Lista las capacidades deliberadamente fuera del alcance, las restricciones que deben preservarse y las decisiones que los agentes deben preguntar en vez de inventar. Si todavía no hay límites documentados, conserva el placeholder y explica qué evidencia hace falta.

- <Capacidad o comportamiento fuera del alcance actual>
- <Restricción que debe preservarse>
- <Decisión que requiere aclaración explícita>

## Checklist para aceptar cambios

Define las comprobaciones del proyecto para decidir si un cambio es aceptable. Conserva las comprobaciones base siguientes y agrega únicamente las respaldadas por evidencia.

- [ ] El cambio respeta el alcance y los requisitos aprobados.
- [ ] Se mantienen protegidos la seguridad, privacidad, autorización y los límites de datos.
- [ ] Las responsabilidades permanecen en sus límites definidos.
- [ ] La complejidad está justificada por una necesidad validada.
- [ ] El comportamiento crítico tiene pruebas proporcionales o una verificación documentada.
- [ ] Se usan los comandos existentes del proyecto para validar.
- [ ] Se actualizan la documentación y la trazabilidad necesarias.

## Excepciones

Describe cómo se aprueban, registran, revisan y retiran las excepciones. Si no existe un proceso, regístralo como decisión abierta en vez de inventar una autoridad o flujo.

Cada excepción debe documentar:

1. El principio o regla afectado.
2. Por qué es necesaria la excepción.
3. Su alcance y riesgo.
4. Responsable y condición de revisión o retirada.

## Cómo usar esta Constitución

Explica cuándo se consulta este documento, quién puede aprobar cambios y cómo se relaciona con especificaciones, implementación, revisión y validación. Si no está definido quién aprueba, déjalo como pregunta abierta.
