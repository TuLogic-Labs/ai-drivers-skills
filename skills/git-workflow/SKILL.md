---
name: git-workflow
description: "Crear commits y pull requests de forma segura y trazable según las convenciones del proyecto."
metadata:
  author: "Felipe Viñoles"
---

# Sincronizar el repositorio y ramas con los cambios locales

Antes de empezar, lee `.agents/skills-context.md` si existe. Sus comandos y reglas tienen prioridad sobre los ejemplos de esta skill. Sustituye `make`, Sail, linters o herramientas específicas por los equivalentes definidos por el proyecto.

## Objetivo

- Hacer commits del trabajo realizado que está en el stash.

## Permisos

- El agente puede ejecutar las operaciones de Git necesarias para el commit aprobado. Para push, pull, cambios de rama, reset, operaciones sobre el stash o pull request necesita una solicitud explícita del usuario.

## Entradas

- Peticion de hacer commit

## Procedimiento

1. Lee los archivos a commitear.
2. Si el trabajo está regido por una `specs/NNN-*/tasks.md` activa, revisa esa lista antes de proponer o
   crear el commit. Si no hay una spec aplicable, continúa sin esta puerta.
3. Si todas las tareas aplicables están completas, continúa normalmente. Si hay tareas pendientes, muéstralas
   y detente. Solo continúa tras la confirmación explícita del usuario de crear un commit WIP.
4. Para un WIP confirmado, usa obligatoriamente el asunto convencional `wip(<scope>): ...`. Declara que no
   representa finalización y conserva en el resumen las tareas pendientes y sus motivos.
5. Resume los commits por bloques si es necesario y solicita una única confirmación explícita antes de crear
   el commit; no asumas aprobación por defecto.
6. Si los cambios preparados incluyen código bajo `resources/js`, ejecuta `make format-frontend-check` antes
   de crear el commit. Si falla, detente: no crees el commit hasta corregir el formato dentro del alcance
   autorizado y repetir la comprobación. No reformatees masivamente archivos frontend no relacionados; el hook
   local, cuando está activado, aplica Prettier a los archivos frontend preparados.
7. Corre los linters del Makefile (`linters`, `duster-fix`, `lint-i18n`) cuando los cambios puedan afectarlos.
8. No hagas push después del commit salvo que el usuario lo haya solicitado explícitamente.
9. Termina con un resumen informando si hay un problema o si todo fue bien.

## Límites

- Si no hay código para hacer commit, avisar al usuario, si hay mucho codigo verificar si se deben hacer el bloques y hacer la propuesta de los bloques.
- Si no hay cambios no se hace commits
- Solo verifica los cambios en la rama donde estes parado
- Correr los linters del make file (linters, duster-fix, lint-i18n) si los cambios hechos pueden llegar afectarlos, si no, no los corras.
- Si se commitea frontend, `make format-frontend-check` es obligatorio aunque el hook local haya aplicado formato a los archivos staged.
- Si los linters falla corregir lo que sea necesario.
- No hacer push una vez hecho los commits al menos que el usuario te lo pida explicitamente
- No ejecutes toda la suits de test en local que puede ser muy pesada

## Formato de salida

### Resumir lo que se ha subido y sus implicaciones

### Un detalle a vigilar

## Comprobación final

Confirma que has usado el código real, ajustado el vocabulario al nivel, incluido un ejemplo y terminado con una sola pregunta.

## Pull Requests

- Cuendo se crea una pull request de una issue siempre va como base de develop
- El estado inicial debe ser en draft
- Las pull requests con base de develop se mergean con squash and merge
- Las pull requests desde develop siempre van con base a main
- Las pull requests con base de main se hacen con merge commit
- Aunque el trabajo realizado aun no conteple toda la implementación la pr se debe crear igualmente en draft
