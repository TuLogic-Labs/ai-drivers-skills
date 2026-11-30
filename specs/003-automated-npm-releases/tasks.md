# Tasks 003 — Releases automatizados en npm

- [x] **T1. Definir el contrato de versión y GitHub Release.** RF-1, RF-2
  - Done when: la documentación y el plan especifican `package.json.version`,
    tag `vX.Y.Z`, evento `release.published` y rechazo de inconsistencias.
  - Evidence: approved spec and plan define `package.json.version`, `vX.Y.Z`,
    `release.published` and the version gate; `npm run format:check` passed.

- [x] **T2. Crear el workflow de release con gates de calidad.** RF-1, RF-2, RF-3
  - Done when: `.github/workflows/release.yml` solo escucha releases
    publicadas, hace checkout del tag, valida versión y ejecuta `npm ci`,
    `make ci` y `npm pack --dry-run` antes de publicar.
  - Evidence: `.github/workflows/release.yml` created with isolated quality and
    publish jobs; `npm run format:check` passed.

- [x] **T3. Configurar publicación npm con Trusted Publishing/OIDC.** RF-4
  - Done when: npm reconoce el repositorio y workflow configurados como trusted
    publisher, el job tiene `id-token: write` y no requiere un token npm secreto.
  - Evidence: npm reports trusted publisher `github`, repository
    `TuLogic-Labs/ai-drivers-skills`, workflow `release.yml` and publish
    permissions; workflow declares `id-token: write`.

- [x] **T4. Añadir verificación bounded del registry y consumidor.** RF-5, RF-6
  - Done when: el workflow verifica versión exacta y `latest` con límite de
    reintentos, instala la versión en un consumidor temporal y comprueba la CLI
    y una skill.
  - Evidence: release workflow adds a 30-attempt/10-second registry window and
    temporary consumer checks; `npm run format:check` passed.

- [x] **T5. Documentar el release automatizado.** RF-7
  - Done when: `docs/publishing.md` explica versionado, creación de Release,
    OIDC, controles, verificación, rollback y bloqueos sin credenciales.
  - Evidence: `docs/publishing.md` documents `release.published`, version/tag
    validation, Trusted Publishing/OIDC, bounded verification and rollback;
    `npm run format:check` passed.

- [x] **T6. Ejecutar un release de prueba y cerrar trazabilidad.** RF-1–RF-7
  - Done when: una versión nueva se publica mediante GitHub Release, el
    consumidor se verifica, los controles pasan y spec/plan/tasks registran la
    evidencia.
  - Evidence: release `v0.1.1` published `@vinoles/ai-drivers-skills@0.1.1`,
    with npm `latest` pointing to `0.1.1`; `make ci` passed locally; a temporary
    consumer installed the published package, `ai-drivers list` returned the
    six catalog skills, and `code-explanation` was installed without a
    `locales/` directory.
