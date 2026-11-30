# Spec 003 — Releases automatizados en npm

Status: approved

## Context and objective

El repositorio ejecuta controles de calidad en `main`, pero la publicación de
`@vinoles/ai-drivers-skills` todavía se realiza manualmente. El paquete ya tiene
la versión pública `0.1.0`.

El objetivo es automatizar releases explícitos desde GitHub Actions, publicar
solo versiones nuevas y verificadas en npm mediante Trusted Publishing/OIDC, y
mantener los merges normales a `main` sin efectos de publicación.

## Users

- Mantenedor que crea una nueva release.
- Consumidor que instala una versión publicada desde npm.

## User stories

- US-1. Como mantenedor, quiero que un merge normal a `main` ejecute calidad sin
  publicar npm automáticamente.
- US-2. Como mantenedor, quiero crear una release explícita y publicar la
  versión correspondiente sin administrar tokens npm de larga duración.
- US-3. Como consumidor, quiero que una release publicada pueda verificarse e
  instalarse desde npm.

## Definitions

- **Release explícita:** evento de GitHub elegido como disparador de publicación
  después de que una versión haya sido actualizada en `package.json` y mergeada.
- **Versión de release:** valor semver de `package.json`, asociado a la release
  y a la versión publicada en npm.
- **Trusted Publishing:** autorización de npm basada en la identidad OIDC de un
  workflow GitHub Actions configurado para este repositorio.

## Functional requirements

- RF-1. Cuando se haga push o merge a `main` sin crear una release explícita,
  GitHub Actions deberá ejecutar calidad, pero no deberá publicar npm.
- RF-2. Cuando se dispare una release explícita válida, el workflow deberá
  comprobar que la versión de la release coincide con `package.json.version` y
  rechazar el proceso antes de publicar si no coincide.
- RF-3. Cuando el workflow de release avance a publicación, deberá ejecutar
  `npm ci`, `make ci` y la revisión de `npm pack --dry-run` antes de publicar.
- RF-4. Cuando se publique una versión nueva, npm deberá autorizar el workflow
  mediante Trusted Publishing/OIDC, sin un token npm persistente almacenado en
  GitHub Secrets.
- RF-5. Cuando npm acepte la publicación, el workflow deberá verificar que la
  versión exacta y el tag `latest` estén visibles en el registro, tolerando el
  procesamiento asíncrono de npm con un límite explícito.
- RF-6. Cuando la versión esté visible, deberá verificarse la instalación en un
  consumidor temporal y el funcionamiento de `ai-drivers list` y de una
  instalación de skill.
- RF-7. La documentación de publicación deberá explicar el versionado, el
  disparador, los permisos OIDC, la verificación y el rollback mediante una
  versión nueva.

## Non-functional requirements

- NFR-1. El workflow tendrá permisos mínimos y no expondrá credenciales npm.
- NFR-2. Una versión ya publicada no deberá sobrescribirse ni republicarse.
- NFR-3. El release deberá ser repetible y dejar evidencia en los logs de
  GitHub Actions.
- NFR-4. El flujo no deberá introducir dependencias de runtime ni cambiar el
  instalador.

## Edge cases

- La release y `package.json.version` no coinciden.
- La versión ya existe en npm.
- npm tarda en servir una publicación aceptada.
- Trusted Publishing no está configurado para el repositorio o workflow exacto.
- Un merge a `main` no contiene cambios publicables.

## Out of scope

- Publicar automáticamente cada merge a `main`.
- Elegir e introducir un sistema automático de versionado sin aprobación.
- Sobrescribir versiones existentes.
- Cambiar la arquitectura del instalador.

## Final documentation

- Type: release and package publication process
- Route: `docs/publishing.md`
- Verifiable sources: `package.json`, `.github/workflows/ci.yml`,
  `.github/workflows/release.yml`, `Makefile`, `README.md` and npm registry
  verification output.
- Scope: release trigger, version contract, OIDC permissions, quality gates,
  publication verification and rollback limits.

## Completion criteria

- [x] The release trigger is explicit and documented.
- [x] Normal merges to `main` do not publish npm.
- [x] Version and release identity are checked before publication.
- [x] Quality controls and package contents are checked before publication.
- [x] Trusted Publishing/OIDC works without a persistent npm token.
- [x] Registry visibility and consumer installation are verified.
- [x] `docs/publishing.md` documents the final repeatable process.

## Verification evidence

- Release `v0.1.1` published `@vinoles/ai-drivers-skills@0.1.1`, with npm
  `latest` pointing to `0.1.1`.
- `make ci` passed locally on the release implementation.
- A temporary consumer installed the published package, `ai-drivers list`
  returned the six catalog skills, and `code-explanation` was installed without
  a `locales/` directory.

## Open questions

- Resolved: the explicit trigger is a published GitHub Release.
