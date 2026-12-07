# Tasks 004 — Constitution template bootstrap

- [x] **T1. Crear las plantillas genéricas localizadas.** RF-5–RF-7, RF-10, NFR-1, NFR-3
  - Done when: existen plantillas en inglés, español y francés con marca de borrador, todas las secciones requeridas, guía específica para completar cada sección y placeholders o preguntas abiertas para decisiones desconocidas; ninguna contiene referencias a un framework, proveedor o dominio concreto.

- [x] **T2. Añadir la opción de generación al instalador y al CLI.** RF-1–RF-5, RF-8–RF-9, NFR-2–NFR-3
  - Done when: `--with-constitution` genera `docs/constitution.md`, respeta el idioma y fallback existentes, no altera instalaciones sin la opción, preserva el archivo existente sin `--force` y lo reemplaza con `--force`.

- [x] **T3. Cubrir el comportamiento del instalador con pruebas automatizadas.** RF-1–RF-10, NFR-1–NFR-3
  - Done when: las pruebas verifican ausencia sin la opción, generación localizada, fallback, uso con un subconjunto de skills, preservación, reemplazo forzado, terminación de línea y genericidad de las plantillas.

- [x] **T4. Documentar la nueva opción y sus límites.** NFR-4
  - Done when: la ayuda del CLI y `README.md` explican la bandera, la ruta generada, idiomas, fallback, protección por defecto y que el documento queda como borrador pendiente de revisión y aprobación.

- [x] **T5. Ejecutar validación y registrar evidencia.** RF-1–RF-10, NFR-1–NFR-4
  - Done when: `npm run format:check`, `npm run lint`, `npm run check` y `npm test` terminan correctamente, se actualiza el estado de las tareas y la spec registra la documentación final y los resultados.

## Validation evidence

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run check`: passed, including the skill genericity audit.
- `npm test`: passed, including the TypeScript build and installer test.
