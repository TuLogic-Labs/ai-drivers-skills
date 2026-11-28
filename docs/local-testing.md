# Probar el paquete sin publicarlo en npm

El paquete puede probarse desde un checkout local o instalarse directamente desde GitHub. Requiere Node.js 20 o superior.

## Desde el checkout local

En este repositorio:

```bash
npm install
npm run check
npm test
npm pack --pack-destination /tmp
```

`npm pack` crea un archivo como `/tmp/vinoles-ai-drivers-skills-0.1.0.tgz`.

En el repositorio consumidor:

```bash
npm install --no-save /tmp/vinoles-ai-drivers-skills-0.1.0.tgz
```

Si se trata de un proyecto de prueba nuevo:

```bash
mkdir /tmp/ai-drivers-consumer
cd /tmp/ai-drivers-consumer
npm init -y
npm install --no-save /tmp/vinoles-ai-drivers-skills-0.1.0.tgz
```

El contexto que leerán las skills se crea directamente en el proyecto consumidor:

```bash
mkdir -p .agents
cat > .agents/skills-context.md <<'EOF'
Proyecto Node.js con TypeScript.
Usa npm y Vitest.
La arquitectura está organizada por módulos.
El análisis estático se ejecuta con npm run check.
EOF
```

Comprueba la CLI e instala skills:

```bash
npx ai-drivers list
npx ai-drivers install code-explanation --language es
npx ai-drivers install --all --language es
```

## Directamente desde GitHub

En el repositorio consumidor:

```bash
npm install --no-save github:TuLogic-Labs/ai-drivers-skills#main
npx ai-drivers list
npx ai-drivers install spec-driven-development --language es
```

También se puede probar una rama concreta:

```bash
npm install --no-save \
  github:TuLogic-Labs/ai-drivers-skills#feat/sdd-constitution-bootstrap
```

Al instalar desde GitHub, npm clona el repositorio y prepara el paquete usando sus scripts de build antes de instalarlo.

## Instalación global

Para instalar globalmente el archivo `.tgz` generado con `npm pack`:

```bash
npm install -g /tmp/vinoles-ai-drivers-skills-0.1.0.tgz
ai-drivers list
ai-drivers install --all
```

También se puede instalar globalmente directamente desde GitHub:

```bash
npm install -g github:TuLogic-Labs/ai-drivers-skills#main
```

En instalaciones globales no hace falta usar `--no-save`.

## Desinstalar una instalación desde GitHub

Si se instaló como dependencia local del proyecto consumidor:

```bash
npm uninstall @vinoles/ai-drivers-skills
```

Si se instaló globalmente:

```bash
npm uninstall -g @vinoles/ai-drivers-skills
```

La desinstalación del paquete no elimina las skills que la CLI ya copió en el proyecto consumidor. Si ya no se necesitan, elimínalas manualmente desde ese proyecto:

```bash
rm -rf .agents/skills
rm -f .agents/skills-context.md
```

Revisa los archivos antes de ejecutar estos comandos: eliminan todo el directorio `.agents/skills` y el contexto compartido del proyecto.

## Probar el bootstrap de la constitución

Después de instalar `spec-driven-development`, abre OpenCode en el proyecto consumidor:

```bash
opencode
```

Solicita:

> Usa la skill `spec-driven-development`. Lee `.agents/skills-context.md` y analiza este repositorio. No existe `docs/constitution.md`; inspecciona README, manifests, configuración de build, tests, CI y documentación. Propón un borrador de constitución basado únicamente en la evidencia encontrada. No crees el archivo hasta que lo apruebe.

Tras revisar el borrador:

> Aprobado. Crea `docs/constitution.md` y verifica que los comandos y controles definidos existan realmente.

Si no se desea una Constitución, la skill debe registrar la decisión y continuar directamente con la Spec:

> No quiero crear una Constitución ahora. Continúa con la Spec sin bloquear el flujo.

El contexto final vive en `.agents/skills-context.md`; `PROJECT.md` es opcional y solo sirve como archivo externo para usar `--context-file`.
