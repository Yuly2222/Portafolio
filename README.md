# Portafolio de Yuly Dayana Rodríguez Salcedo

Diseño HCI, fotografía e ilustración. [Next.js](https://nextjs.org) (App Router), TypeScript y Tailwind CSS.

| Página | Color | Contenido |
|---|---|---|
| `/` | Todos | Portada, accesos, biografía, recorrido |
| `/diseno` | Amarillo | Proyectos de diseño |
| `/fotografia` | Magenta | Retratos, Festivales, Urbano |
| `/ilustracion` | Cian | Reconocimientos en tarjetas (lista `obras` de `src/data/site.ts`) y lienzo para dibujar |

## Agregar contenido

**Textos:** todo está en [`src/data/site.ts`](src/data/site.ts).

**Imágenes:** copia el archivo (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`) en su carpeta y aparece solo.

```
public/images/
├── hero/                 ← retrato de la biografía (usa la primera imagen)
├── retratos/ festivales/ urbano/
├── ilustracion/
├── diseno/<slug>/        ← una carpeta por proyecto
└── poster/               ← generada, no la edites a mano
```

- Se ordenan por nombre de archivo. Usa `01-`, `02-` para controlar el orden.
- El nombre del archivo es el texto alternativo: `03-retrato-ventana.jpg` se lee "retrato ventana". Con nombres de cámara (`IMG_0063`) se usa "Retratos, imagen 3", así que conviene renombrarlas.

**Proyecto de diseño:** agrega un objeto a `proyectos` en `site.ts` y crea `public/images/diseno/<slug>/`. `problema`, `decisiones`, `resultado` y `enlaces` son opcionales. Su tarjeta en `/diseno` (con la primera imagen) y su página `/diseno/<slug>` se crean solas. Para un caso de estudio largo con diagramas, crea `src/casos/<slug>/index.tsx` con las piezas de `src/casos/partes.tsx` y regístralo en `src/app/diseno/[slug]/page.tsx`.

**Serie de fotos:** agrega `{ slug, label }` a `categories` y crea su carpeta.

**Fotos dentro de los títulos:** cambia la lista en [`scripts/posterizar.mjs`](scripts/posterizar.mjs) y ejecuta `node scripts/posterizar.mjs`.

Los recuadros punteados con recordatorios solo se ven en desarrollo, nunca en el sitio publicado.

## Desarrollo

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

## Variables de entorno

Copia `.env.example` a `.env.local`. En Vercel van en Project Settings → Environment Variables.

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública, para SEO y Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email de contacto |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Perfil de Instagram |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Solo dígitos, con código de país. Vacío lo oculta |
