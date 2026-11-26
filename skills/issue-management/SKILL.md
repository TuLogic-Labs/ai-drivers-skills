---
name: issue-management
description: "Crear o modificar issues del repositorio usando la herramienta oficial configurada por el proyecto."
metadata:
  author: "Felipe Viñoles"
---

Antes de empezar, lee `.agents/skills-context.md` si existe. Usa el proveedor, CLI, tablero, etiquetas y formato definidos allí; no asumas GitHub ni un tablero concreto.

## Objetivo

- Crear o modificar issues del proyecto en githu

## Permisos

- Gestionar las issues con la CLI o API oficial documentada por el proyecto.
- La publicación debe completarse directamente mediante esa herramienta; no se debe dejar una acción manual pendiente.

## Entradas

- Peticion de crear o modificar una issue.
- Recibe un prompt explicando el alcance de la issue.
- Respeta el idioma y plantilla de issues definidos por el proyecto.

## Procedimiento

1. Analiza el prompt recibido.
2. Para la petición de crear una nueva issue, revisar si ya existe una definida que sea igual, o que se parezca y avisarle al usuario de su existencia.
3. Revisar si la issue tiene relación con otra definida y ver si la asignamos como hija o con dependencia.
4. Preguntar qué etiqueta o estado se debe aplicar si el proyecto no lo define.
5. Termina con un resumen informando lo que se va hacer, y preguntale al usuario si esta conforme, Opciones (Si/No) por Defecto Si.
6. Asignar la issue al proyecto solo si el repositorio lo configura y la herramienta lo permite.

## Límites

- Si no recibes un prompt con el alcance de la issue pideselo al usuario
- Verificar que el repositorio y proyecto destino coincidan con el contexto local; si no están definidos, preguntar.

## Formato de salida

### Resumir lo que se ha subido y sus implicaciones

### Un detalle a vigilar

## Comprobación final

Confirma que has usado el código real, ajustado el vocabulario al nivel y terminado con una sola pregunta.
