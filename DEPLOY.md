# Despliegue y seguridad — Fundación PROFIME

## Arquitectura y fuente de verdad

- **Frontend único**: React + Vite en `vite-project/`. No hay backend, base de datos ni sesiones.
- `vite-project/index.html` es la entrada de desarrollo. **El HTML publicable es únicamente `vite-project/dist/index.html`**, generado por `npm run build`.
- El `index.html`, `pages/`, `js/` y `styles.css` de la raíz pertenecen al sitio legado; React no los importa.
- Las imágenes y los PDF activos están en `vite-project/public/`. Vite los copia a `dist/` y el despliegue los publica en `/images/` y `/Boletinespdf/`.
- **CDN/antibots**: Cloudflare delante del origen cPanel (ver sección Cloudflare).

La separación obligatoria en cPanel es:

```text
/home/vaqttcihl79p/repositories/Pro-Fime/   # checkout privado de Git
    .git/
    .cpanel.yml
    vite-project/

/home/vaqttcihl79p/public_html/             # único document root público
    index.html                              # copia generada por Vite
    .htaccess
    assets/
    images/
    Boletinespdf/
```

Así, publicar `dist/index.html` ya no modifica el `index.html` legado versionado dentro del checkout. `node_modules/` y `dist/` están ignorados por Git, por lo que instalar y compilar tampoco debe dejar cambios pendientes.

## Preparación única en cPanel

1. Hacer un respaldo externo de `public_html` con *Backup Wizard* o el sistema de copias del proveedor.
2. En *Domains*, confirmar que el document root del dominio es `/home/vaqttcihl79p/public_html`. Si es otro, ajustar sólo las rutas de destino de `.cpanel.yml`.
3. En *Git Version Control*, clonar `git@github.com:Drofus17MT/Pro-Fime.git`, rama `main`, con **Repository Path** `/home/vaqttcihl79p/repositories/Pro-Fime`. No volver a usar `public_html` como Repository Path.
4. No borrar todavía el checkout o los archivos antiguos. Primero hay que comprobar el nuevo despliegue.
5. Confirmar SSL con *SSL/TLS Status* y después activar *Domains → Force HTTPS Redirect*. Mantener ModSecurity activo y desactivar *Indexes*; el `.htaccess` también impide listados.

## Opción A — despliegue Git con build en cPanel

Esta opción necesita **Node.js 20.19 o superior y npm disponibles en cPanel**. No se da por supuesto que un hosting compartido los incluya.

Comprobarlo desde *Terminal*:

```sh
node --version
npm --version
command -v node
command -v npm
```

Si `npm` está en otra ruta, sustituir `npm` por su ruta absoluta en las cuatro primeras tareas de `.cpanel.yml`. Si Node no existe o es anterior a 20.19, usar la opción B; *Setup Node.js App* no es necesario para servir los archivos estáticos ya compilados.

### Publicar una revisión

1. Comprobar localmente y enviar `main` a GitHub. Un push por sí solo **no publica** en cPanel.
2. En cPanel → *Git Version Control* → *Manage*, actualizar el checkout privado desde el remoto (*Update from Remote* o *Pull*, según la versión de cPanel).
3. Confirmar que HEAD sea el commit deseado y que no haya cambios sin confirmar:

   ```sh
   cd /home/vaqttcihl79p/repositories/Pro-Fime
   git status --short
   ```

   El comando no debe mostrar archivos. No editar el código directamente en el checkout de cPanel.

4. Pulsar **Deploy HEAD Commit**. `.cpanel.yml` ejecuta `npm ci` → `lint` → `check` → `build` y copia el contenido de `dist/` a `public_html/`.
5. Si el botón está deshabilitado, revisar que `.cpanel.yml` exista en la raíz del checkout privado, que su sintaxis sea válida y que `git status --short` no muestre cambios.

El despliegue sólo sustituye `public_html/assets/` completo para retirar bundles hash antiguos. Después copia los recursos generados y `.htaccess`; no borra `public_html`, `.well-known/` ni directorios de otros dominios. No modifica manualmente ningún archivo de `dist/`.

## Opción B — build local si cPanel no tiene Node

En la PC, desde `vite-project/`:

```sh
npm ci
npm test
npm run lint
npm run check
npm run build
```

Publicar manualmente **el contenido de `vite-project/dist/`**, no la carpeta `dist` misma:

- `dist/index.html` → `public_html/index.html`.
- `dist/assets/`, `dist/images/`, `dist/Boletinespdf/` y los demás archivos → las mismas rutas dentro de `public_html/`.
- `dist/.htaccess` → `public_html/.htaccess`; activar «mostrar archivos ocultos» en File Manager.

Antes de copiar, respaldar el destino. Se puede sustituir únicamente `public_html/assets/` para evitar bundles anteriores. No subir `src/`, `node_modules/`, `package.json`, `vite.config.js` ni el checkout Git al document root. Con esta opción no hay que pulsar *Deploy HEAD Commit*: sin Node, las tareas de compilación del `.cpanel.yml` fallarían.

## Comprobaciones locales

```sh
cd vite-project
npm ci
npm test        # regresiones de interfaz
npm run lint    # ESLint
npm run check   # assets referenciados con el case exacto
npm run build   # genera dist/ autónomo
npm run preview -- --host 127.0.0.1 --port 4173
```

Con el preview activo, abrir `http://127.0.0.1:4173/`, `/eventos` y `/boletines`, recargar esas rutas y comprobar imágenes y PDF. El preview valida el build local; el fallback de Apache en producción lo proporciona `public_html/.htaccess`.

## Verificación posterior a cada publicación

- `curl -I https://profime.org/` → 200 y portada React, no el sitio legado.
- `curl -I https://profime.org/eventos` → 200 al entrar o recargar directamente.
- `curl -I https://profime.org/boletines` → 200; probar «Cargar boletín», «Abrir PDF» y «Descargar».
- `curl -I https://profime.org/pages/boletines.html` → 301 a `/boletines`.
- Abrir en navegador: slider, modo oscuro, menú móvil, gráficas, galerías de diplomados 4/17/18 y boletines recientes.
- Confirmar que `/vite-project/` no sea accesible y que no se publiquen `src/`, `node_modules/` ni manifests.
- Revisar *Metrics → Errors* y *Raw Access* si algo falla. Si aparece HTTP 500 tras copiar `.htaccess`, restaurar el respaldo y revisar el error antes de reintentar.

## Limpieza legada — sólo con autorización y respaldo

No forma parte del despliegue automático. Después de verificar la portada React y todas las rutas, los candidatos a retirar del **document root antiguo** son:

```text
public_html/pages/
public_html/js/
public_html/styles.css
public_html/vite-project/   # únicamente si era el checkout antiguo
```

No borrar `public_html/images/` ni `public_html/Boletinespdf/`: son los recursos activos copiados desde `dist/`. Tampoco borrar `public_html/.well-known/`, `.git/`, otros dominios ni todo `public_html` sin una revisión específica. Las copias `images/` y `Boletinespdf/` de la raíz del repositorio local están ignoradas y no las usa Vite, pero su eliminación local también requiere autorización.

Las URLs antiguas `/pages/*.html` siguen funcionando mediante redirecciones 301 aunque se retiren esos HTML físicos.

## Cloudflare (mitigación de bots, sin coste para el origen)

El filtrado general de bots no se hace en el hosting: cPanel sólo ofrece herramientas parciales. Con Cloudflare delante:

1. **Bot Fight Mode** (o Super Bot Fight Mode): activar en *Security → Bots*.
2. **WAF**: reglas gestionadas activas; revisar falsos positivos con el mapa embebido.
3. **Caché** para `/assets/*`, `/images/*` y `/Boletinespdf/*`.
4. **Full (strict)** para cifrar y validar la conexión Cloudflare → cPanel.
5. **Under Attack Mode** sólo temporalmente ante oleadas reales; un reto permanente puede perjudicar SEO y accesibilidad.

### Límite honesto

No existe un bloqueo total de bots. Un CAPTCHA en el frontend sin validación de servidor es decorativo. Si en el futuro se añade un formulario real, usar **Cloudflare Turnstile** con verificación del token en el servidor; el secreto nunca debe incluirse en React.
