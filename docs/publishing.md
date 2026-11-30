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

## Releases automatizados

Los merges normales a `main` ejecutan el workflow de calidad, pero no publican
en npm. La publicación se inicia únicamente cuando se publica una GitHub
Release cuyo tag coincide con la versión del paquete.

### Crear una release

1. Incrementar `version` en `package.json` mediante un cambio revisado. No
   reutilizar una versión ya publicada.
2. Ejecutar los controles locales y mergear el cambio a `main`:

   ```bash
   make ci
   ```

3. Crear y publicar una GitHub Release con un tag `vX.Y.Z` que apunte al commit
   de `main`:

   ```bash
   gh release create v0.1.1 \
     --target main \
     --title v0.1.1 \
     --generate-notes
   ```

El workflow `.github/workflows/release.yml` se activa con `release.published`.
Hace checkout del tag, comprueba que `vX.Y.Z` coincide con
`package.json.version`, ejecuta `npm ci`, `make ci` y `npm pack --dry-run`, y
solo entonces publica.

### Trusted Publishing/OIDC

La relación de confianza se configura una vez en npm con una cuenta autorizada
sobre el scope:

```bash
npm trust github @vinoles/ai-drivers-skills \
  --file release.yml \
  --repository TuLogic-Labs/ai-drivers-skills \
  --allow-publish \
  --yes
```

La configuración debe referirse exactamente a `release.yml` y al repositorio
`TuLogic-Labs/ai-drivers-skills`. El job de publicación usa `id-token: write` y
`npm publish --access public --provenance`; no requiere un token npm persistente
en GitHub Secrets. Trusted Publishing requiere npm 11.15.0 o posterior.

### Verificación del release

Después de publicar, el workflow consulta durante una ventana acotada:

- la versión exacta `@vinoles/ai-drivers-skills@X.Y.Z`;
- el tag `latest` apuntando a `X.Y.Z`;
- la instalación en un consumidor temporal;
- `ai-drivers list` y una instalación de skill sin `locales/`.

npm puede aceptar el publish antes de servirlo en el registry mientras procesa
el paquete. El workflow espera con reintentos limitados y falla si la versión
no aparece dentro de la ventana definida.

### Rollback

Las versiones publicadas no se sobrescriben. Si un release tiene un problema:

1. detener o corregir la GitHub Release si todavía no se publicó;
2. corregir el código en un nuevo cambio revisado;
3. incrementar la versión;
4. crear una nueva GitHub Release y verificar el nuevo paquete.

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
- El workflow no publica en merges normales ni genera versiones
  automáticamente.
