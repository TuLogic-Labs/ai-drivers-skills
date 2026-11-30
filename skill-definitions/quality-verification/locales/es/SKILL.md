---
name: quality-verification
description: "Seleccionar y ejecutar verificaciones proporcionales usando únicamente los controles soportados por el proyecto."
metadata:
  author: "Felipe Viñoles"
---

## Contrato de activación

Lee `.agents/skills-context.md` antes de ejecutar comandos. El contexto y el repositorio definen las
herramientas, versiones, servicios, comandos y controles oficiales. Nunca inventes comandos ni cambies
el entorno para forzar un resultado.

Usa esta skill para verificar una implementación, corrección, refactorización, flujo o cambio de
comportamiento mediante pruebas y controles de calidad.

No la uses para implementar funcionalidades ni para refactorizar código sin relación con la verificación.

## Reglas obligatorias

- Inspecciona primero el diff, la solicitud, los contratos y las pruebas existentes.
- Determina el comportamiento que debe verificarse y el riesgo concreto del cambio.
- Localiza los comandos oficiales en el contexto, manifiestos, configuración, scripts y documentación.
- Prioriza verificaciones enfocadas y amplíalas progresivamente solo si el riesgo lo justifica.
- No sustituyas el entorno, herramientas o servicios oficiales por alternativas no documentadas.
- No modifiques el producto para satisfacer una expectativa que contradiga el contrato; determina si falla
  el producto, la prueba o el entorno.
- No elimines, ignores, marques como omitidas ni debilites aserciones para conseguir un resultado verde.
- Si una verificación depende de servicios, permisos, red o infraestructura no disponible, regístrala como
  bloqueada y no como superada.
- Ejecuta el formatter, linter y análisis estático configurados cuando el cambio los requiera. Si no
  existen, registra `N/A`.
- Conserva los comandos ejecutados, resultados relevantes y evidencia suficiente para reproducirlos.

## Clasificación de resultados

Clasifica cada problema como exactamente una de estas categorías:

- `PRODUCT FAILURE`: el comportamiento o contrato del producto no cumple lo esperado.
- `TEST FAILURE`: la prueba, fixture o expectativa es incorrecta o incompatible con el contrato.
- `INFRASTRUCTURE BLOCKED`: el control no pudo ejecutarse por el entorno o una dependencia externa.

Un bloqueo de infraestructura no demuestra que el producto esté roto ni que el comportamiento esté validado.

## Criterios de decisión

| Situación                                            | Acción                                                                    |
| ---------------------------------------------------- | ------------------------------------------------------------------------- |
| Existe una prueba directamente relacionada           | Ejecútala primero.                                                        |
| No existe una prueba exacta                          | Busca la cobertura más cercana por módulo, interfaz o comportamiento.     |
| El cambio cruza varias capas                         | Verifica primero el flujo enfocado y luego cada contrato afectado.        |
| El cambio afecta solo lógica aislada                 | Ejecuta los controles unitarios disponibles.                              |
| El cambio afecta una interfaz o integración          | Ejecuta el nivel de prueba que el proyecto configure para esa superficie. |
| El control falla durante una aserción                | Investiga producto, contrato y expectativa antes de clasificarlo.         |
| El control falla antes de ejecutar el comportamiento | Investiga configuración e infraestructura.                                |
| El proyecto define un comando oficial                | Utilízalo en lugar de construir una variante manual.                      |
| No existe un comando documentado                     | Inspecciona y pregunta; no lo inventes.                                   |
| Los controles enfocados pasan                        | Amplía solo cuando el riesgo lo requiera.                                 |

## Pasos de ejecución

1. Lee el contexto y define el objetivo de verificación.
2. Inspecciona el diff, los contratos y las pruebas relacionadas.
3. Descubre los controles oficiales y sus requisitos de ejecución.
4. Ejecuta el conjunto mínimo relevante.
5. Clasifica cada fallo o bloqueo con evidencia.
6. Amplía la verificación cuando el riesgo lo justifique.
7. Ejecuta los controles estáticos y de formato configurados.
8. Resume resultados, limitaciones, controles omitidos y trabajo pendiente.

## Contrato de salida

Entrega:

### Alcance verificado

- comportamiento esperado;
- archivos, módulos o superficies afectadas;
- riesgos cubiertos.

### Controles ejecutados

- comando exacto;
- resultado;
- evidencia relevante.

### Problemas

- `PRODUCT FAILURE`;
- `TEST FAILURE`;
- `INFRASTRUCTURE BLOCKED`;
- fallos preexistentes no relacionados.

### Cobertura pendiente

Indica qué no se verificó, por qué y qué se necesita para desbloquearlo.

### Conclusión

Declara explícitamente si el comportamiento está cubierto, parcialmente cubierto o bloqueado. No declares
éxito si algún control obligatorio no pudo ejecutarse.
