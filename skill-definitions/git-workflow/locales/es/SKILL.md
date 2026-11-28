---
name: git-workflow
description: "Crear cambios versionados y colaboraciones remotas de forma segura y trazable según las reglas del proyecto."
metadata:
  author: "Felipe Viñoles"
---

# Flujo de cambios y colaboración

## Contrato de activación

Lee `.agents/skills-context.md` y la configuración del repositorio antes de operar. El proyecto define
las ramas, comandos, convenciones de commits, revisiones, permisos, remotos y estrategia de integración.

## Permisos

- Puedes inspeccionar el estado, diff, historial y configuración local.
- Crear commits, cambiar ramas, modificar el stash, hacer push, abrir revisiones o integrar cambios
  requiere la autorización explícita correspondiente del usuario.
- No hagas push ni abras una revisión como consecuencia implícita de crear un commit.

## Procedimiento

1. Lee el contexto, la configuración y las instrucciones aplicables.
2. Comprueba la rama actual, el estado, el diff y el historial relevante.
3. Verifica que el cambio está en la rama y el estado permitidos por el proyecto.
4. Revisa los archivos que se incluirán y separa cambios no relacionados.
5. Ejecuta los controles configurados para los archivos afectados.
6. Propón el alcance y el mensaje antes de crear un commit.
7. Crea el commit únicamente después de la aprobación explícita.
8. Para operaciones remotas, confirma destino, rama base, título, descripción y estado deseado.
9. Informa del resultado y de cualquier trabajo pendiente.

## Commits de trabajo incompleto

Si el proyecto permite commits WIP, usa su convención y declara claramente que no representa una
finalización. Si no existe una convención, pregunta antes de inventar una.

## Reglas de seguridad

- No uses reset, checkout destructivo, limpieza amplia ni sobrescrituras para descartar trabajo sin
  autorización explícita.
- No incluyas secretos, artefactos generados ni archivos fuera del alcance.
- No integres ni cierres una revisión sin autorización.
- Si una regla de ramas, merge o revisión no está documentada, detente y pregunta.
- Si existen conflictos o cambios de otros usuarios, no los descartes.

## Contrato de salida

Resume:

- rama y remoto afectados;
- archivos incluidos;
- controles ejecutados y resultados;
- commit o revisión creada, si fue autorizada;
- riesgos, conflictos y trabajo pendiente.

No declares una operación como completada si fue bloqueada o no llegó a ejecutarse.
