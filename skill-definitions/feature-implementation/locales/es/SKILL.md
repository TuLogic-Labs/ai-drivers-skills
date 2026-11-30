---
name: feature-implementation
description: "Implementar una capacidad completa o una refactorización significativa respetando los contratos y patrones del proyecto."
metadata:
  author: "Felipe Viñoles"
---

## Contrato de activación

Lee `.agents/skills-context.md` antes de implementar. El contexto y el repositorio definen el lenguaje,
framework, arquitectura, comandos, herramientas, rutas, convenciones y límites del proyecto.

Usa esta skill para implementar una capacidad completa o una refactorización significativa dentro de
un módulo, componente o área existente.

No la uses para cambios aislados, correcciones pequeñas, ajustes triviales, explicaciones de código o
trabajo que no requiera entender varios contratos relacionados.

Si el trabajo está regido por una spec activa, la spec define QUÉ debe hacerse y esta skill solo guía
el análisis técnico de CÓMO hacerlo.

## Reglas obligatorias

- Inspecciona el repositorio, el contexto, los contratos, las pruebas y los patrones existentes antes
  de editar. Distingue comportamiento actual, alcance solicitado y dirección futura.
- Implementa solo el comportamiento definido por la issue, spec o solicitud aprobada. Las decisiones
  de producto que falten se preguntan; no se inventan.
- Reutiliza las abstracciones, módulos, componentes, servicios, persistencia, integraciones y pruebas
  existentes. No introduzcas una arquitectura paralela sin una decisión explícita.
- Define las invariantes y reglas del dominio que realmente existan antes de modificar el estado o sus
  superficies. Protégelas en la capa adecuada según los contratos del proyecto.
- Identifica operaciones concurrentes, repetibles, externas o asíncronas cuando el cambio las incluya.
  Usa las garantías que ya existan en el proyecto y documenta la decisión; no impongas una tecnología.
- Mantén separadas las responsabilidades de lectura, escritura, transporte, presentación y efectos
  secundarios cuando el diseño existente las distinga. No introduzcas patrones por nombre.
- Cuando el proyecto tenga internacionalización, utiliza su mecanismo y no añadas textos hardcodeados.
- Mantén la autorización, aislamiento, validación, observabilidad y seguridad que exijan los contratos
  existentes. No asumas multitenancy, roles, canales ni límites de seguridad que no estén documentados.
- Si una parte del cambio requiere una herramienta o integración que el contexto no define, detente y
  pregunta o registra la decisión pendiente.
- Para cambios de código, ejecuta el análisis estático configurado por el proyecto. Si no existe,
  registra `N/A`; no inventes comandos ni silencies errores con excepciones arbitrarias.
- Añade o actualiza pruebas proporcionales al comportamiento y documentación final cuando el proceso o
  la spec la exijan.
- No corrijas problemas adyacentes salvo que bloqueen directamente el alcance. Registra la deuda fuera
  de alcance en lugar de introducir scope creep.

## Criterios de decisión

| Situación                                          | Acción                                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Existe una spec activa                             | Sigue sus fases, aprobaciones, requisitos y tareas; esta skill aporta el análisis técnico. |
| Falta un contrato o una decisión de producto       | Declara la duda y pregunta antes de implementarla.                                         |
| Existe un patrón equivalente                       | Reutilízalo y conserva sus convenciones.                                                   |
| No existe un patrón equivalente                    | Propón la opción mínima compatible con el contexto y espera la decisión necesaria.         |
| El cambio cruza varias capas                       | Define el flujo completo, sus límites y sus pruebas antes de editar.                       |
| El cambio puede repetirse o ejecutarse en paralelo | Explica la protección de consistencia e idempotencia que ya soporte el proyecto.           |
| El cambio requiere efectos externos                | Respeta el mecanismo de entrega, reintento y observabilidad configurado por el proyecto.   |
| Solo cambia presentación o lectura                 | No añadas persistencia, efectos ni infraestructura innecesaria.                            |
| Una herramienta o comando no está documentado      | No lo ejecutes: inspecciona, pregunta o marca el control como bloqueado.                   |
| Hay un problema adyacente                          | Documenta el hallazgo y déjalo fuera salvo que bloquee el alcance aprobado.                |

## Pasos de ejecución

1. Lee el contexto y localiza la issue, spec o solicitud aprobada.
2. Inspecciona la estructura, contratos, dependencias, configuración y pruebas relevantes.
3. Presenta un resumen de la base existente, cambios propuestos, riesgos y decisiones pendientes.
4. Define el flujo técnico y sus límites sin añadir requisitos nuevos.
5. Implementa una unidad pequeña y verificable cada vez.
6. Ejecuta pruebas y controles con las herramientas que el proyecto soporte.
7. Corrige únicamente problemas introducidos o bloqueantes dentro del alcance.
8. Actualiza la documentación y trazabilidad requeridas.

## Contrato de salida

Entrega un resumen estructurado con:

### Implementado

- comportamiento implementado;
- reglas e invariantes protegidas;
- archivos principales modificados.

### Diseño y contratos

- superficies afectadas;
- límites de responsabilidad;
- integraciones y efectos externos;
- decisiones de consistencia, concurrencia o idempotencia cuando apliquen;
- decisiones pendientes y alcance excluido.

### Validación

- pruebas añadidas o modificadas;
- comandos oficiales ejecutados y resultados;
- análisis estático y formatter/linter configurados;
- bloqueos de infraestructura o fallos preexistentes separados de los fallos del producto.

### Documentación

- ruta de la documentación final;
- fuentes contrastadas;
- límites y comportamiento actual descritos.

## Referencias

- `references/requirements.md` — checklist técnico agnóstico para implementar una capacidad.
