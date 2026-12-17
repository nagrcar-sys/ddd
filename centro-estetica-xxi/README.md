# Centro de Estética XXI — Web corporativa

Web de presentación y reservas para **Centro de Estética XXI** (Cáceres), construida sobre `web-base` con el preset visual `estetica` y sus variantes de layout editoriales. Proyecto preparado como pieza de portfolio: contenido real, imágenes locales y SEO completo.

## Datos del negocio

- **Nombre**: Centro de Estética XXI
- **Especialista**: Marisa
- **Dirección**: C. León Leal, 10, Centro-Casco Antiguo, 10002 Cáceres
- **Teléfono / WhatsApp**: +34 667 68 16 23
- **Valoración**: 4,9★ en Google (156 reseñas)
- **Servicios**: micropigmentación y diseño de cejas, tratamientos faciales personalizados, manicura y spa de manos con parafina, tratamientos estéticos integrales
- **CTAs**: `Reservar por WhatsApp` (https://wa.me/34667681623) · `Llamar ahora` (`tel:+34667681623`)

## Stack

React 18 · Vite 5 · Tailwind CSS v4 · React Router 6 · Lucide React.

## Arranque

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera dist/
npm run preview   # vista previa de dist/
```

## Diseño (preset `estetica`, personalizado)

- **Tipografía**: `Playfair Display` para titulares + `DM Sans` para cuerpo (Google Fonts).
- **Paleta**: malva cálido `#7c5c6f` (primario), dorado `#d4a373` (acento), fondos `#fbf7f5` / `#fffdfb`.
- **Ritmo**: radios discretos (`0.375rem` → `0.75rem`) y sombras suaves para un acabado boutique, limpio y editorial.
- **Layouts activos** (definidos en `src/config/themePresets.js` y sobreescribibles desde `businessConfig`):
  - Hero `editorial`: foto de cabina a sangre, tipografía grande, badge, CTAs, indicators de confianza y barra de métricas.
  - Servicios `featured`: tarjeta principal destacada + grid claro con prestaciones.
  - Galería `masonry`: composición asimétrica, filtros por categoría y lightbox.
  - Testimonios `carousel`: fichas con estrellas, avatar, origen de la reseña y CTA.

## Estructura

```
src/
├── config/
│   ├── index.js          # ACTIVE_PRESET = 'estetica' + CSS variables
│   ├── theme.js          # tokens base y generador de CSS vars
│   └── themePresets.js   # presets por sector + layout por sección
├── data/businessConfig.js# ← ÚNICO archivo de contenido del cliente
├── sections/             # Hero, ServicesBenefits, Gallery, Testimonials, Contact
├── components/           # ui (Button, Card, Container, Input) + layout (Header, Footer)
├── lib/utils.js          # helpers y mapa de iconos (con fallback seguro)
├── App.jsx               # ensambla secciones, aplica variantes y metadatos SEO
└── index.css             # Tailwind v4 + utilidades
```

## Contenido e imágenes

Todo el texto, teléfonos, enlaces y rutas de imagen viven en `src/data/businessConfig.js`.
Las imágenes se sirven desde `public/images/` (faciales, cejas, manicura, espacio y avatares) y `public/og-image.jpg`, para que no haya URLs muertas ni dependencias externas. Los archivos de texto están en **UTF-8 sin BOM**.

## SEO

`index.html` incluye `<title>`, `description`, `og:*`, `twitter:*`, `theme-color` y favicon. `src/App.jsx` sincroniza esos valores en tiempo de ejecución desde `businessConfig.seo`, de modo que no queden restos de plantilla.

> El formulario envía a `/api/contact`. Sin endpoint configurado muestra un error explícito (no simula un envío realizado).

## Despliegue

La carpeta `dist/` es el artefacto de producción. El proyecto incluye `netlify.toml` y `public/_redirects` / `public/_headers` para despliegue estático con Netlify.
