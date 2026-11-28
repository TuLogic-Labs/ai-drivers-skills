### 1. Inspeccionar

Lee la solicitud aprobada y localiza, según corresponda:

- spec, plan y tareas activas;
- contexto del proyecto;
- contratos del área afectada;
- arquitectura y glosario;
- configuración y dependencias;
- modelos, estados, validaciones y reglas existentes;
- interfaces públicas y superficies de entrada;
- persistencia e integraciones;
- efectos secundarios y procesos diferidos;
- autorización, seguridad y observabilidad;
- traducciones;
- pruebas relacionadas.

No modifiques nada hasta entender la base existente y sus límites.

### 2. Resumen técnico

Antes de modificar código, informa de forma concisa:

#### Base existente

- módulos o componentes afectados;
- contratos y datos relevantes;
- interfaces de entrada y salida;
- integraciones;
- pruebas existentes;
- herramientas oficiales de validación.

#### Cambios propuestos

- comportamiento;
- reglas e invariantes;
- datos y persistencia;
- interfaces;
- efectos secundarios;
- seguridad y autorización;
- observabilidad;
- traducciones;
- pruebas;
- documentación.

#### Consistencia

Indica qué operaciones pueden ejecutarse en paralelo o repetirse, qué garantías existentes las
protegen y qué transiciones inválidas deben impedirse.

#### Riesgos y contratos desconocidos

Declara cualquier comportamiento no definido por la solicitud, los contratos o el código existente.
No inventes decisiones de producto importantes para continuar silenciosamente.

#### Planificación

Una vez identificadas las bases, los cambios, los límites y los riesgos, prepara un plan detallado.
El plan no puede agregar requisitos nuevos.

### 3. Implementar de forma incremental

Implementa siguiendo este orden conceptual cuando sea aplicable:

`reglas → modelo de datos → lógica → límites → integraciones → superficies → presentación → pruebas`

No es obligatorio utilizar todas las capas. Usa únicamente las que existan o sean necesarias según el
contexto y el alcance aprobado.

### 4. Efectos secundarios

Los efectos externos, procesos diferidos y notificaciones deben respetar el mecanismo configurado por
el proyecto. No introduzcas infraestructura adicional solo porque la capacidad podría beneficiarse de
ella.

Cuando una operación dependa de datos persistidos o pueda repetirse, documenta el orden, la consistencia,
los reintentos y la idempotencia según las garantías existentes.

### 5. Interfaces y presentación

Implementa las superficies requeridas por la solicitud y respeta sus contratos existentes. No impongas
un framework de interfaz, cliente HTTP, patrón de estado, canal o mecanismo de navegación.

Usa las herramientas y convenciones definidas por el contexto. Si no están definidas, inspecciona el
repositorio y pregunta antes de introducir una alternativa.

### 6. Autorización y límites de datos

Verifica explícitamente, cuando aplique:

- identidad y permisos;
- ownership y aislamiento;
- validación de entrada;
- exposición de datos;
- rutas, interfaces e integraciones;
- procesos diferidos y efectos externos.

No aceptes un dato proporcionado por el cliente como prueba suficiente de autorización u ownership.

### 7. Calidad

Añade pruebas para el comportamiento principal, límites, errores y reglas críticas. Ejecuta los
comandos oficiales del proyecto y registra sus resultados. Si una verificación está bloqueada por
infraestructura, regístrala como bloqueada; no la marques como superada.

### 8. Cierre

Antes de finalizar, comprueba que:

- el cambio cumple únicamente el alcance aprobado;
- no se introdujeron tecnologías o comandos no definidos;
- las pruebas y controles tienen evidencia;
- la documentación final está actualizada;
- las decisiones y limitaciones están registradas.
