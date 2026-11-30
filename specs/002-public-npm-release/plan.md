# Plan 002 — Publicación pública en GitHub y npm

## Archivos y responsabilidades

- `package.json`: completar metadata pública del paquete sin añadir
  dependencias de runtime. RF-2
- `.agents/skills-context.md`: reflejar los scripts npm, Makefile y CI actuales.
  RF-3
- `AGENTS.md`: corregir las instrucciones de calidad obsoletas. RF-3
- `docs/constitution.md`: actualizar los controles oficiales documentados. RF-3
- `docs/publishing.md`: documentar requisitos, contenido, publicación inicial y
  verificación desde npm. RF-4, RF-5, RF-6
- `README.md`: presentar npm como ruta principal de instalación una vez que la
  versión publicada sea verificable y mantener GitHub como única alternativa
  pública; el checkout local queda documentado en `docs/local-testing.md`.
  RF-7
- `specs/002-public-npm-release/`: conservar la trazabilidad de la
  especificación, plan, tareas y resultados. RF-1–RF-6
- Configuración externa de GitHub/npm: cambiar visibilidad, publicar y verificar
  el consumidor sin guardar credenciales. RF-1, RF-5, RF-6

## Flujo técnico

1. Actualizar la metadata del manifiesto con enlaces explícitos al repositorio,
   página, incidencias, autor y keywords.
2. Contrastar los documentos de contexto con `package.json`, `Makefile`, CI y
   los comandos reales; corregir únicamente afirmaciones obsoletas.
3. Ejecutar los controles locales y `npm pack --dry-run`; revisar que el tarball
   solo contenga los archivos permitidos por `files` y los archivos siempre
   incluidos por npm.
4. Cambiar la visibilidad del repositorio mediante la configuración oficial de
   GitHub, verificando que `main` y MIT permanezcan disponibles.
5. Con una sesión npm autenticada sobre el scope `@vinoles`, ejecutar la primera
   publicación con acceso público.
6. Instalar la versión publicada en un consumidor temporal y comprobar `list` y
   una instalación de skill.
7. Actualizar el README con la ruta npm verificada y comprobar que los ejemplos
   usan el paquete y binario reales.

## Interfaces y efectos

- Manifiesto npm: metadata, `files`, `bin`, scripts y versión `0.1.0`.
- CLI consumidor: `npx --no-install ai-drivers list` e `install`.
- GitHub: visibilidad pública y rama predeterminada `main`.
- npm: registro oficial, scope `@vinoles`, tag `latest` y acceso público.
- Las credenciales se proporcionan por la sesión npm del mantenedor; no se
  escriben en archivos del repositorio.

## Decisiones técnicas

- **Mantener la versión `0.1.0`:** es la versión existente y la issue solicita
  la primera publicación; no se introduce versionado adicional.
- **Usar `npm publish --access public`:** los paquetes scoped requieren declarar
  acceso público en la primera publicación.
- **Conservar `files` como frontera de distribución:** limita el paquete a
  `dist`, skills, ejemplos, README y licencia, sin incluir `.agents`, `docs`,
  `specs`, secretos ni dependencias instaladas.
- **No automatizar el release:** el alcance explícito es una primera publicación
  verificable, no un pipeline de releases posteriores.

## Estrategia de pruebas

- `npm run format:check`: formato configurado por el proyecto. RF-3.
- `npm run lint`: análisis estático configurado por el proyecto. RF-3.
- `npm run check`: TypeScript y auditoría de genericidad. RF-3.
- `npm test`: build y prueba del instalador. RF-3.
- `npm pack --dry-run`: contenido y ausencia de archivos privados. RF-4.
- `gh repo view ...`: visibilidad, rama y licencia públicas. RF-1.
- `npm view ...`: existencia, versión y acceso del paquete publicado. RF-5.
- Consumidor temporal con `npm install` y CLI: instalación desde npm. RF-6.
- Revisión estructural y `npm run format:check`: README coherente con npm,
  GitHub y `ai-drivers`; `docs/local-testing.md` conserva la prueba local.
  RF-7.

## Documentación final

Crear `docs/publishing.md` con los prerrequisitos, comandos, contenido del
paquete, publicación inicial, verificación del consumidor y límites. Sus fuentes
serán `package.json`, `README.md`, `Makefile`, `.github/workflows/ci.yml`,
`src/cli.ts`, `src/installer.ts` y el resultado de `npm pack --dry-run`.
