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

- [x] **T3. Ejecutar controles locales y revisar el tarball.** RF-3, RF-4
  - Done when: format, lint, check y test pasan, y el resultado de
    `npm pack --dry-run` se contrasta con `package.json.files` sin secretos ni
    dependencias instaladas.
  - Evidence: `make ci` passed; `npm pack --dry-run` produced 66 files and
    required package files were present without forbidden paths.

- [x] **T4. Documentar el procedimiento de publicación y consumo.** RF-4, RF-5, RF-6
  - Done when: existe `docs/publishing.md` con fuentes verificables, comandos,
    límites y pasos de publicación inicial y consumo desde npm.
  - Evidence: `docs/publishing.md` created and `npm run format:check` passed.

- [x] **T5. Hacer público el repositorio y verificar su configuración.** RF-1
  - Done when: GitHub informa repositorio público, `main` como rama
    predeterminada y licencia MIT visible.
  - Evidence: `gh repo view` reports `isPrivate: false`, default branch `main`
    and MIT license.

- [x] **T6. Publicar la versión inicial en npm.** RF-5
  - Done when: `@vinoles/ai-drivers-skills@0.1.0` aparece en npm con acceso
    público y tag `latest`, sin exponer credenciales.
  - Evidence: npm aceptó `npm publish --access public` y mostró
    `+ @vinoles/ai-drivers-skills@0.1.0`; posteriormente `npm view` confirmó
    versión `0.1.0`, tag `latest` y metadata pública.

- [x] **T7. Verificar instalación desde npm y cerrar la trazabilidad.** RF-6
  - Done when: un consumidor temporal instala el paquete publicado, `list` y
    una instalación de skill funcionan, y spec/plan/tasks registran evidencias.
  - Evidence: consumer temporal installed `@vinoles/ai-drivers-skills@0.1.0`,
    `ai-drivers list` returned six skills, and `code-explanation` installed
    without a `locales/` directory.

- [x] **T8. Adaptar README a la publicación npm verificada.** RF-7
  - Done when: `README.md` presenta `npm install --save-dev
@vinoles/ai-drivers-skills` y `npx --no-install ai-drivers` como ruta
    principal, conserva GitHub como alternativa, omite el checkout local y no
    afirma que npm sea una publicación futura.
  - Evidence: README presents npm first, keeps GitHub as the alternative, and
    `npm run format:check` passed.
