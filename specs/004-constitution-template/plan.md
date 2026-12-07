# Plan 004 — Constitution template bootstrap

## Archivos y responsabilidades

- `src/installer.ts`: aceptar la opción de generar la Constitución, resolver la
  plantilla localizada y escribir el documento en el proyecto consumidor sin
  sobrescribirlo por defecto. RF-1–RF-5, RF-8–RF-9, NFR-2–NFR-3
- `src/cli.ts`: exponer `--with-constitution` en la ayuda y trasladarlo a las
  opciones del instalador. RF-1–RF-2, NFR-4
- `src/installer.test.ts`: verificar generación, idioma, genericidad,
  preservación y repetición de la instalación. RF-1–RF-10, NFR-1–NFR-3
- `skill-definitions/spec-driven-development/assets/constitution-template.md`:
  mantener la plantilla canónica genérica con guía específica para completar
  cada sección. RF-5–RF-7, RF-10
- `skill-definitions/spec-driven-development/locales/{en,es,fr}/assets/constitution-template.md`:
  proporcionar las tres plantillas localizadas y conservar la guía para el
  contenido específico desconocido. RF-3, RF-6–RF-7, RF-10, NFR-1
- `README.md`: documentar la opción, la ruta generada, el carácter de borrador,
  el fallback y la protección de archivos existentes. NFR-4
- `specs/004-constitution-template/tasks.md`: conservar la trazabilidad de
  implementación, documentación y validación.

## Flujo técnico

1. El CLI reconoce `--with-constitution` sin cambiar la selección de skills.
2. El instalador conserva el comportamiento actual cuando la opción no está
   presente.
3. Cuando la opción está presente, el instalador resuelve la plantilla de
   `spec-driven-development` con el idioma normalizado; si no existe una
   traducción para el idioma base, utiliza la plantilla inglesa mediante el
   fallback existente.
4. El instalador crea `docs/` cuando sea necesario y escribe la plantilla en
   `docs/constitution.md`, garantizando una terminación de línea.
5. Si el destino ya existe y `--force` no está activo, el instalador conserva el
   contenido existente. Con `--force`, reemplaza el destino con la plantilla
   seleccionada.
6. Cada plantilla explica qué debe documentarse en cada sección y qué evidencia
   debe respaldarlo. Las secciones que no puedan completarse con evidencia del
   proyecto conservan un placeholder o pregunta abierta, en lugar de afirmar
   una decisión.

## Interfaces y efectos

- CLI: nueva bandera booleana `--with-constitution`.
- Instalador: nueva opción booleana opcional para mantener compatibilidad con
  las llamadas existentes.
- Sistema de archivos del consumidor: creación o reemplazo explícito de
  `docs/constitution.md`.
- No se modifican el contexto del proyecto ni la selección de skills por efecto
  de esta opción.

## Decisiones técnicas

- **Opción explícita:** evita crear un contrato de proyecto como efecto
  inesperado de instalar skills.
- **Plantilla junto a la skill SDD:** mantiene la Constitución dentro del
  contenido distribuible que la define y permite localizarla con el mismo
  mecanismo de traducciones.
- **Protección por defecto:** una Constitución existente puede estar aprobada y
  no debe perderse durante una reinstalación.
- **`--force` reutilizado:** conserva la semántica existente para una sustitución
  deliberada y evita añadir otra bandera de sobrescritura.
- **Borrador explícito:** la instalación proporciona estructura, pero no infiere
  ni aprueba decisiones específicas del proyecto.

## Estrategia de pruebas

- Instalación sin la opción: confirmar que no aparece una Constitución. RF-2.
- Instalación con `en`, `es` y `fr`: confirmar que cada documento usa su idioma,
  contiene la marca de borrador y las secciones requeridas. RF-1, RF-3, RF-5,
  RF-6, NFR-1, NFR-3.
- Idioma regional sin plantilla: confirmar el fallback inglés. RF-4.
- Plantilla instalada con cualquier subconjunto de skills: confirmar que la
  opción sigue funcionando. NFR-2.
- Documento existente sin `--force`: confirmar que permanece intacto. RF-8.
- Documento existente con `--force`: confirmar que se reemplaza por la
  plantilla solicitada. RF-9.
- Revisión del contenido: confirmar que las plantillas no contienen referencias
  a un framework, proveedor o dominio concreto y que cada sección contiene guía
  para completar contenido desconocido. RF-7, RF-10.
- Ejecutar `npm run format:check`, `npm run lint`, `npm run check` y `npm test`.

## Documentación final

Actualizar `README.md` y la ayuda del CLI con la bandera, su uso, la ruta
`docs/constitution.md`, la selección de idioma, el fallback, la protección por
defecto y la necesidad de revisión y aprobación posterior. Fuentes verificables:
`src/cli.ts`, `src/installer.ts`, `src/installer.test.ts` y las plantillas
localizadas.
