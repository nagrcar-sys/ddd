# Centro De Educación Infantil Angélica

Landing editorial (React 18 + Vite 5 + Tailwind CSS v4) para el centro educativo / guardería en Urbanización Las Rapaces, Chiclana de la Frontera (Cádiz).

## Datos verificados
- Teléfono / WhatsApp: `+34 658 11 33 51`
- Dirección: Urbanización Las Rapaces, C. del Buitre, 1, 11130 Chiclana de la Frontera, Cádiz (`9RVF+4C Chiclana de la Frontera`)
- Horario visible: Abierto · Cierre: 17:00 (tramos, verano y flexibilidad se confirman por teléfono o WhatsApp)
- Google Maps: `4,6 ★` · `13 reseñas`

## Desarrollo

```bash
npm install
npm run dev
npm run validate:placeholders
npm run build
```

## Estructura
- `src/data/businessConfig.js`: única fuente de contenido real del centro.
- `src/config/index.js`: tema local aislado (verde bosque, marfil y acentos ámbar/salvia) sobre el preset `academia`, sin modificar `web-base`.
- `src/sections/`: Hero, MetricsBand, Pillars, TrustFamily, Gallery y Contact.
- `src/components/layout/`: Header sticky, Footer y MobileQuickBar.
- `public/gallery/`: huecos identificados (`aulas`, `actividades-verano`, `patio-instalaciones`, `equipo`) listos para fotografía real.

## Pendiente para versión definitiva
1. Fotografías reales del centro en `public/gallery/`.
2. Logo oficial (`identity.logo` en `src/data/businessConfig.js`) y favicon definitivo.
3. Textos legales: Aviso legal, Privacidad y Cookies.
4. Tramos de horario, escuela de verano y flexibilidad horaria.
5. Endpoint de contacto real o derivación del formulario a WhatsApp (actualmente en modo demo en `src/sections/Contact.jsx`).
