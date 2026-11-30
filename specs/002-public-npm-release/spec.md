# Spec 002 — Publicación pública en GitHub y npm

Status: implemented

## Context and objective

El repositorio `TuLogic-Labs/ai-drivers-skills` contiene un paquete npm scoped,
`@vinoles/ai-drivers-skills`, que actualmente puede construirse y empaquetarse,
pero el repositorio es privado y el paquete todavía no existe en el registro
público de npm.

El objetivo es dejar el repositorio y el paquete preparados para una primera
publicación pública, con metadata trazable, documentación coherente y una
verificación de instalación desde npm.

## Users

- Mantenedor que publica el paquete.
- Equipo o consumidor que instala las skills desde npm.

## User stories

- US-1. Como mantenedor, quiero que el repositorio sea público para que el
  código, la licencia y la documentación sean accesibles.
- US-2. Como mantenedor, quiero publicar el paquete scoped como público para que
  los consumidores puedan instalarlo desde npm.
- US-3. Como consumidor, quiero que la metadata y la documentación indiquen el
  origen, comandos y contenido reales del paquete.

## Definitions

- **Primera publicación:** publicación de la versión `0.1.0`, que requiere
  `npm publish --access public` para un paquete scoped.
- **Paquete publicable:** tarball generado por npm que contiene el binario,
  `dist`, las definiciones de skills, ejemplos, README y licencia.

## Functional requirements

- RF-1. Cuando se complete la preparación del repositorio, el repositorio de
  GitHub deberá tener visibilidad pública, conservar `main` como rama
  predeterminada y mostrar la licencia MIT.
- RF-2. Cuando se inspeccione `package.json`, deberá incluir metadata que enlace
  el paquete con el repositorio, su página, el canal de incidencias, autor y
  palabras clave relevantes.
- RF-3. Cuando un agente lea el contexto del proyecto, `.agents/skills-context.md`,
  `AGENTS.md` y `docs/constitution.md` deberán describir los comandos reales de
  formato, lint, check, build, test y CI sin contradicciones.
- RF-4. Cuando se ejecute `npm pack --dry-run`, el contenido del paquete deberá
  incluir únicamente los artefactos y documentación definidos por `files` y no
  secretos, dependencias instaladas ni configuración privada.
- RF-5. Cuando un mantenedor autenticado y autorizado ejecute la primera
  publicación, `@vinoles/ai-drivers-skills@0.1.0` deberá publicarse con acceso
  público en el registro npm oficial.
- RF-6. Cuando un consumidor instale la versión publicada, `ai-drivers list` y
  la instalación de al menos una skill deberán funcionar sin depender del
  checkout del repositorio.
- RF-7. Cuando la versión publicada esté disponible en npm, el README deberá
  presentar la instalación desde npm como ruta principal, conservar GitHub como
  alternativa de prueba, omitir el flujo de checkout local y usar el nombre
  real del paquete y el comando `ai-drivers`.

## Non-functional requirements

- NFR-1. Los controles oficiales de calidad deberán ejecutarse sin modificar
  silenciosamente el comportamiento del paquete.
- NFR-2. La publicación no deberá añadir dependencias de runtime ni cambiar la
  arquitectura del instalador.
- NFR-3. Las credenciales npm no deberán guardarse en el repositorio ni en la
  documentación.
- NFR-4. Las operaciones externas de cambio de visibilidad y publicación
  deberán quedar separadas de los cambios de código y ejecutarse únicamente con
  autorización del mantenedor.

## Edge cases

- El scope `@vinoles` puede no pertenecer a la cuenta npm autenticada.
- El nombre o la versión `@vinoles/ai-drivers-skills@0.1.0` pueden estar
  ocupados entre la preparación y la publicación.
- El entorno puede no tener autenticación npm o permisos para publicar.
- La publicación puede completarse, pero la instalación del consumidor puede
  fallar por un contenido incompleto del tarball.

## Out of scope

- Automatizar releases posteriores.
- Cambiar la arquitectura del instalador.
- Añadir dependencias de runtime.
- Publicar traducciones o paquetes adicionales separados.

## Final documentation

- Type: package publication and consumer setup
- Route: `docs/publishing.md`
- Verifiable sources: `package.json`, `README.md`, `Makefile`,
  `.github/workflows/ci.yml`, `src/installer.ts`, `src/cli.ts` and the npm
  dry-run manifest.
- Scope: publication prerequisites, official controls, package contents,
  initial publication and consumer verification.

## Completion criteria

- [x] The repository is public and keeps `main` as its default branch.
- [x] The package metadata links npm to the public GitHub repository.
- [x] The context and Constitution describe the real quality controls.
- [x] `npm pack --dry-run` has been inspected and documented.
- [x] The first public npm publication is verified.
- [x] Installation from npm is verified in a temporary consumer.
- [x] README documents the published npm installation as the canonical route
      and keeps only GitHub as the alternative public installation route.
- [x] Final documentation exists at `docs/publishing.md`.

## Final validation

| Requirement | Result  | Evidence                                                              |
| ----------- | ------- | --------------------------------------------------------------------- |
| RF-1        | covered | GitHub reports public visibility, `main` and MIT license.             |
| RF-2        | covered | npm metadata exposes repository, homepage, bugs, author and keywords. |
| RF-3        | covered | `make ci` passed and project documents match the configured controls. |
| RF-4        | covered | `npm pack --dry-run` produced the reviewed 66-file tarball.           |
| RF-5        | covered | npm exposes `@vinoles/ai-drivers-skills@0.1.0` with `latest`.         |
| RF-6        | covered | Temporary consumer installed the package and a skill successfully.    |
| RF-7        | covered | README presents npm first, keeps GitHub, and omits local checkout.    |

## Open questions

- Resolved: the personal npm account owning the `@vinoles` scope is authorized
  to publish.
- Resolved: the first public publication should be executed in this work
  session, after the repository changes and quality controls are approved.
- Resolved: the approved scope includes updating `README.md` after npm
  availability is verified, as described by RF-7.
