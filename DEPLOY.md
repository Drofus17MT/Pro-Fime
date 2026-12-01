# Despliegue y seguridad — Fundación PROFIME

## Arquitectura

- **Frontend único**: React + Vite en `vite-project/`. No hay backend, base de datos ni sesiones.
- **Deploy**: `.cpanel.yml` ejecuta `npm ci` → `lint` → `check` (assets) → `build` y copia `dist/*` a `public_html`.
- **CDN/anti-bots**: Cloudflare delante del origen cPanel (ver sección Cloudflare).

## Requisitos en cPanel

1. **Node.js >= 20.19** (Vite 8 / React Router 7 lo exigen). Configurarlo en *Setup Node.js App* o pedirlo al proveedor si el hosting compartido no lo expone.
2. **Dominio**: confirmar el document root en *Domains* (por defecto `public_html`). Si el dominio usa otra raíz, ajustar las rutas de `.cpanel.yml`.
3. **SSL**: certificado válido con *SSL/TLS Status* (AutoSSL). Después activar *Domains → Force HTTPS Redirect*. El HSTS de `.htaccess` solo se envía con HTTPS.
4. **Indexes**: *Advanced → Indexes → No Indexing* en la raíz (el `.htaccess` también lo fuerza).
5. **ModSecurity**: mantenerlo activo para todos los dominios.
6. **Backups**: *Backup Wizard* con copia externa a la cuenta antes del primer despliegue limpio.

## Limpieza única del sitio legado (hacer UNA vez, con backup previo)

El deploy ya no depende de residuos antiguos: `dist/` contiene todo lo necesario.
Después de verificar el primer deploy correcto, retirar del `public_html` los restos del sitio anterior:

```sh
cd /home/vaqttcihl79p/public_html
rm -rf pages js styles.css
# images/ y Boletinespdf/ de la raíz ahora viven dentro de dist (se republican solos);
# solo borrarlos si NO hay otros dominios/subdominios que los usen.
```

Las URLs antiguas (`/pages/*.html`) siguen funcionando: el `.htaccess` publicado las redirige 301 a las rutas React.

## Verificación posterior a cada deploy

- `curl -I https://profime.org/` → 200
- `curl -I https://profime.org/eventos` → 200 (fallback SPA al recargar)
- `curl -I https://profime.org/pages/boletines.html` → 301 a `/boletines`
- Abrir en navegador: slider, modo oscuro (cambia logo), menú móvil, gráficas de Alumnos Beneficiados, galerías de diplomados 4/17/18 y boletines recientes.
- Revisar *Metrics → Errors* y *Raw Access* si algo falla.

## Cloudflare (mitigación de bots, sin coste para el origen)

El filtrado general de bots NO se hace en el hosting: cPanel solo ofrece herramientas parciales.
Con Cloudflare delante (nameservers ya apuntando o por configurar):

1. **Bot Fight Mode** (o Super Bot Fight Mode): activar en *Security → Bots*. Es la medida que "confirma humanos" a escala sin tocar el origen.
2. **WAF**: reglas gestionadas de Cloudflare activas; revisar falsos positivos si usas `www.google.com/maps` embebido.
3. **Cache Everything** en assets estáticos (`/assets/*`, `/images/*`, `/Boletinespdf/*`): reduce aún más las peticiones al origen.
4. **Origin certificates**: modo *Full (strict)* para que Cloudflare→cPanel también vaya cifrado y validado.
5. **Under Attack Mode**: activarlo solo temporalmente ante oleadas reales (añade un reto JS a todo el sitio; perjudica SEO y accesibilidad si se deja permanente).

### Límite honesto

No existe un bloqueo total de bots. Un CAPTCHA en el frontend sin validación de servidor es decorativo.
Si en el futuro se añade un formulario real, usar **Cloudflare Turnstile** con un pequeño endpoint PHP que verifique el token en `https://challenges.cloudflare.com/turnstile/v0/siteverify` (secreto solo en el servidor).

## Comprobaciones locales

```sh
cd vite-project
npm ci
npm run lint    # ESLint
npm run check   # assets referenciados existen con el case exacto
npm run build   # genera dist/ autónomo
```
