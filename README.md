# xoloapp-web

Sitio de **Xolo App** (xoloapp.ai). Astro estático, ES / EN, sin CMS: el contenido vive en `src/content` con esquemas.
Parte de la landing `/xolo-app` de xolo-web (xolomarketing.com/xolo-app), con dominio y rutas propias.

## Desarrollo

```bash
nvm use            # Node 22
npm install
npm run dev        # http://localhost:4321  ·  /en/ para inglés
npm run build      # genera dist/ (HTML estático)
npm run check      # verificación de tipos y de contenido
```

## Páginas

| ES | EN |
|---|---|
| `/` | `/en/` |
| `/funciones/<funcion>/` (16) | `/en/features/<feature>/` |
| `/giros/<giro>/` (13) | `/en/industries/<industry>/` |
| `/giros/<giro>/guia/` | `/en/industries/<industry>/guide/` |
| `/blog/` y `/blog/<articulo>/` | `/en/blog/` y `/en/blog/<article>/` |
| `/aviso-de-privacidad/`, `/terminos/`, `/eliminar-datos/` | `/en/privacy-notice/`, `/en/terms/`, `/en/data-deletion/` |

## Contenido (`src/content`)

Una carpeta por colección y, dentro, una por idioma (`es/`, `en/`). Los esquemas están en `src/content.config.ts`;
si falta un campo o sobra uno mal escrito, `npm run build` falla y dice cuál.

| Colección | Qué es |
|---|---|
| `sitio` | Datos generales: menú, pie, contacto, enlaces a la app, cookies |
| `funciones` | Una por función: renglón del menú, tarjeta del inicio y su página |
| `grupos-funciones` | Atiende, Organiza, Crece |
| `giros` | Página de cada giro |
| `guias` | «Ya viene listo» y guía de primeros pasos de cada giro |
| `legal` | Aviso de privacidad, términos y eliminación de datos (Markdown, ES y EN; copia de los de la app del 4 dic 2026) |
| `blog` | Artículos en Markdown; la misma `clave` une un artículo con su traducción |

Las páginas leen todo por `src/lib/contenido.ts`. Para pasar a un CMS se cambia el `loader` de cada colección
en `content.config.ts`; las páginas no cambian.

**Todavía no está en colecciones:** el cuerpo del inicio (`src/components/landing/CuerpoEs.astro` y `CuerpoEn.astro`)
y los textos fijos de las páginas de giro, guía y función (el bloque `t` de cada componente).

## Pendientes

- **Imágenes:** todo `public/placeholders/` es provisional y se genera con `python3 tools/placeholders.py`. Para poner la real,
  se guarda con el mismo nombre o se cambia la ruta en el contenido.
- **Enlaces a la app:** apuntan a `https://app.xolomarketing.com` (la app en producción). Si la app se muda a `xoloapp.ai`,
  se cambian en `src/content/sitio/*.json`.
- **Contacto:** WhatsApp `+52 999 136 3411` y `contact@xoloapp.ai` en `src/content/sitio/*.json` y en los legales.
- **Legales:** al cambiar los de la app (`packages/textos/src/es/legal.json` en xolo-atiende), hay que actualizar los de aquí y su traducción.

## Buscadores

Mientras `PUBLIC_INDEXAR` no valga `si`, todas las páginas llevan `noindex` y `robots.txt` bloquea todo.

Se aloja en **Vercel** (`vercel.json`): cada push a `main` publica. En Vercel, `PUBLIC_INDEXAR=si` va solo en el entorno Production, para que las vistas previas nunca se indexen. Al agregar o cambiar la variable hay que volver a publicar.
Ver `.env.example`.
