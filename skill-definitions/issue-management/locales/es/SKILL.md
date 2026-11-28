---
name: issue-management
description: "Crear o modificar elementos de seguimiento usando la herramienta oficial configurada por el proyecto."
metadata:
  author: "Felipe Viñoles"
---

## Contrato de activación

Lee `.agents/skills-context.md` y la configuración del repositorio antes de gestionar trabajo. El
contexto define el proveedor, CLI o API, proyecto, estados, etiquetas, plantillas, idioma y permisos.
No asumas un proveedor concreto.

## Objetivo

Crear o modificar un elemento de seguimiento de forma trazable, sin publicar trabajo en el destino
equivocado ni inventar metadatos.

## Entradas

- Solicitud de crear o modificar un elemento.
- Alcance, comportamiento esperado y contexto disponible.
- Plantilla, idioma, estado y etiquetas definidos por el proyecto.

Si falta el alcance o el destino, pregunta antes de operar.

## Procedimiento

1. Lee el contexto y verifica el destino configurado.
2. Analiza la solicitud y separa objetivo, alcance, criterios y dudas.
3. Busca elementos existentes equivalentes o relacionados.
4. Determina relaciones, dependencias, prioridad, estado y etiquetas según las reglas del proyecto.
5. Presenta un resumen de lo que se va a crear o modificar y espera aprobación.
6. Ejecuta la operación mediante la herramienta oficial.
7. Comprueba el resultado y conserva el identificador o enlace devuelto.

## Límites

- No publiques en otro proveedor, proyecto o repositorio por defecto.
- No inventes estados, etiquetas, relaciones ni responsables.
- No cierres, reasignes o modifiques elementos no incluidos en la solicitud aprobada.
- Si la herramienta no puede ejecutar una operación, regístrala como bloqueada.

## Contrato de salida

Resume:

- elemento creado o modificado;
- destino y herramienta utilizados;
- alcance y metadatos aplicados;
- enlaces o identificadores;
- dudas, bloqueos y trabajo pendiente.
