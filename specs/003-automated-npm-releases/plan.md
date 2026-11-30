# Plan 003 — Releases automatizados en npm

## Archivos y responsabilidades

- `.github/workflows/release.yml`: escuchar GitHub Releases publicados,
  comprobar versión, ejecutar calidad, publicar con OIDC y verificar npm.
  RF-1–RF-6
- `docs/publishing.md`: documentar el flujo de release, configuración del
  trusted publisher, versionado, límites y rollback. RF-7
- `package.json`: conservar la versión como fuente de verdad y no introducir
  un sistema automático de versionado. RF-2
- `specs/003-automated-npm-releases/`: conservar trazabilidad de requisitos,
  plan, tareas y evidencias.

## Flujo técnico

1. Un merge a `main` continúa usando el workflow de calidad existente y no
   dispara el workflow de release.
2. El mantenedor incrementa `package.json.version`, mergea el cambio a `main` y
   crea una GitHub Release con tag `v<version>` apuntando al commit publicado.
3. `release.yml` hace checkout del tag de la GitHub Release y valida que el tag
   tenga el formato `vX.Y.Z` y coincida exactamente con `package.json.version`.
4. El workflow instala npm `>=11.15.0`, ejecuta `npm ci`, `make ci` y
   `npm pack --dry-run` antes del publish.
5. El job de publicación usa permisos `contents: read` e `id-token: write` y
   `npm publish --access public --provenance`; npm Trusted Publishing vincula el
   repositorio y el archivo exacto del workflow.
6. Tras el publish, el workflow consulta la versión exacta y `latest` con un
   número máximo de intentos y un intervalo definido para tolerar el
   procesamiento asíncrono de npm.
7. Cuando el registro confirma la versión, instala el paquete en un consumidor
   temporal y verifica `ai-drivers list` y una instalación de skill.

## Interfaces y efectos

- GitHub Release event: `release.published` y `tag_name`.
- GitHub Actions OIDC: identidad del repositorio y workflow de release.
- npm registry: paquete `@vinoles/ai-drivers-skills`, versión semver y tag
  `latest`.
- Consumidor temporal: instalación desde el registro público y CLI instalada.
- No se usan tokens npm persistentes en GitHub Secrets.

## Decisiones técnicas

- **GitHub Release como disparador:** requiere una acción explícita y no
  publica cada merge ni cada tag creado accidentalmente.
- **Versión manual en `package.json`:** mantiene una fuente de verdad visible y
  evita introducir una política automática no aprobada.
- **Checkout del tag de release:** garantiza que los artefactos publicados son
  los del commit asociado a la release, no el estado mutable de `main`.
- **Trusted Publishing/OIDC:** elimina credenciales npm de larga duración y
  permite provenance en un repositorio y paquete públicos.
- **Verificación acotada con reintentos:** npm puede aceptar un publish antes
  de servirlo en el registry; reintentar tiene límite para no ocultar fallos.

## Estrategia de pruebas

- Merge/push a `main`: confirmar que solo `.github/workflows/ci.yml` ejecuta
  calidad y no publica. RF-1.
- Tag de release inconsistente: ejecutar el gate de versión y confirmar que
  falla antes de `npm publish`. RF-2.
- GitHub Release válida: ejecutar `npm ci`, `make ci` y `npm pack --dry-run`.
  RF-3.
- Trusted Publishing: verificar que el job obtiene autorización OIDC sin un
  token npm secreto. RF-4.
- Registry: comprobar versión exacta y `latest` dentro del límite de espera.
  RF-5.
- Consumidor temporal: instalar la versión publicada, ejecutar `list` e
  instalar una skill. RF-6.
- Revisión estructural de `docs/publishing.md` y `npm run format:check`. RF-7.

## Documentación final

Actualizar `docs/publishing.md` con fuentes `package.json`, `.github/workflows/ci.yml`,
`.github/workflows/release.yml`, `Makefile`, configuración del trusted publisher
y resultados del registro y consumidor.
