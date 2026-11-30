# Publicación y consumo del paquete

Esta guía describe cómo hacer público el repositorio y publicar la primera
versión de `@vinoles/ai-drivers-skills` en npm. La publicación requiere una
cuenta autorizada sobre el scope `@vinoles`.

## Prerrequisitos

- Repositorio limpio en una rama aprobada para publicar.
- Node.js 20 o posterior.
- Cuenta GitHub con permisos para cambiar la visibilidad del repositorio.
- Cuenta npm autenticada y autorizada para publicar bajo `@vinoles`.
- No guardar tokens, OTP ni archivos `.npmrc` con credenciales en el
  repositorio.

## Verificación local

Desde la raíz del repositorio:

```bash
npm install
make ci
npm pack --dry-run
```

`make ci` ejecuta, en orden, `format:check`, `lint`, `check`, `build` y `test`.
El manifiesto de `npm pack --dry-run` debe revisarse antes de publicar. El
campo `files` de `package.json` limita el paquete a:

- `dist/`;
- `skill-definitions/`;
- `context-examples/`;
- `README.md`;
- `LICENSE`.

No deben aparecer `node_modules/`, `.git/`, `.agents/`, `docs/`, `specs/`,
secretos ni configuración local.

## Hacer público GitHub

Un mantenedor con permisos debe cambiar la visibilidad del repositorio desde
**Settings → Danger Zone → Change repository visibility** y seleccionar
**Public**. Después verificar:

```bash
gh repo view TuLogic-Labs/ai-drivers-skills \
  --json isPrivate,defaultBranchRef,licenseInfo,url
```

El resultado esperado es `isPrivate: false`, rama predeterminada `main`,
licencia MIT y la URL pública del repositorio.

## Publicación inicial en npm

Autenticarse sin escribir credenciales en el proyecto:

```bash
npm login
npm whoami
```

Para un paquete scoped, la primera publicación pública requiere indicar el
acceso explícitamente:

```bash
npm publish --access public
```

La versión inicial de este repositorio es `0.1.0`. No repetir la publicación
de una versión ya existente; para una publicación posterior debe incrementarse
la versión siguiendo la política del proyecto.

## Verificar el paquete publicado

Comprobar el registro y la metadata pública:

```bash
npm view @vinoles/ai-drivers-skills version dist-tags repository homepage bugs
```

Crear un consumidor temporal fuera del checkout del paquete:

```bash
mkdir -p /tmp/ai-drivers-npm-consumer
cd /tmp/ai-drivers-npm-consumer
npm init -y
npm install --save-dev @vinoles/ai-drivers-skills
npx --no-install ai-drivers list
npx --no-install ai-drivers install code-explanation --language en
```

La instalación debe crear `.agents/skills/code-explanation/SKILL.md` sin copiar
un directorio `locales/` al consumidor.

## Límites y bloqueos

- Cambiar la visibilidad de GitHub y publicar en npm son efectos externos; no se
  ejecutan como parte de `npm test` ni de la construcción del paquete.
- La publicación queda bloqueada si la cuenta no tiene acceso al scope
  `@vinoles`, si npm requiere un segundo factor no disponible o si el nombre y
  versión ya están ocupados.
- La autenticación se verifica con `npm whoami`; su resultado no debe registrarse
  con tokens o datos sensibles.
- `npm publish --dry-run --access public` permite revisar el paquete sin
  publicarlo.
