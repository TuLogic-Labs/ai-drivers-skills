# Tasks 002 — Publicación pública en GitHub y npm

- [x] **T1. Actualizar metadata pública del paquete.** RF-2
  - Done when: `package.json` contiene enlaces al repositorio, homepage,
    incidencias, autor y keywords sin cambiar la versión ni añadir runtime deps.
  - Evidence: `node` metadata assertion passed; `npm run format:check` passed.

- [x] **T2. Sincronizar contexto, instrucciones y Constitución con los controles reales.** RF-3
  - Done when: `AGENTS.md`, `.agents/skills-context.md` y
    `docs/constitution.md` documentan format, lint, check, build, test, Makefile
    y CI sin afirmar que no existen formatter o linter.
  - Evidence: no quedan afirmaciones obsoletas; `npm run format:check` passed.

- [ ] **T3. Ejecutar controles locales y revisar el tarball.** RF-3, RF-4
  - Done when: format, lint, check y test pasan, y el resultado de
    `npm pack --dry-run` se contrasta con `package.json.files` sin secretos ni
    dependencias instaladas.

- [ ] **T4. Documentar el procedimiento de publicación y consumo.** RF-4, RF-5, RF-6
  - Done when: existe `docs/publishing.md` con fuentes verificables, comandos,
    límites y pasos de publicación inicial y consumo desde npm.

- [ ] **T5. Hacer público el repositorio y verificar su configuración.** RF-1
  - Done when: GitHub informa repositorio público, `main` como rama
    predeterminada y licencia MIT visible.

- [ ] **T6. Publicar la versión inicial en npm.** RF-5
  - Done when: `@vinoles/ai-drivers-skills@0.1.0` aparece en npm con acceso
    público y tag `latest`, sin exponer credenciales.

- [ ] **T7. Verificar instalación desde npm y cerrar la trazabilidad.** RF-6
  - Done when: un consumidor temporal instala el paquete publicado, `list` y
    una instalación de skill funcionan, y spec/plan/tasks registran evidencias.
