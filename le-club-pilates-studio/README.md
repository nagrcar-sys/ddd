# LE CLUB – Pilates Studio

Web profesional para LE CLUB – Pilates Studio, en El Puerto de Santa María (Cádiz).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve dist/ en local
```

## Estructura

- `CLIENT_BRIEF.md`: briefing real del cliente.
- `src/data/businessConfig.js`: único lugar donde se edita el contenido visible (textos, imágenes, contacto, servicios y opiniones).
- `src/config/index.js`: tema activo (`estetica`).
- `src/config/themePresets.js`: presets visuales disponibles.
- `src/sections/` y `src/components/`: presentación; reciben la configuración por props.
- `public/images/`: fotografías del sitio, servidas localmente.

## Contacto y reservas

- Teléfono y WhatsApp: **+34 649 95 77 94** (`https://wa.me/34649957794`).
- Dirección: Centro Comercial Vistahermosa, Bajos edificio principal, Local 15, 11500 El Puerto de Sta María, Cádiz.
- El horario de las sesiones y las plazas se consultan y reservan por WhatsApp o teléfono.
- No se ha facilitado una dirección de correo electrónico; el sitio no muestra ni inventa ninguna.

## Formulario en Netlify

El formulario envía `POST /api/contact` a la función `netlify/functions/contact.mjs`.

Antes de activar la entrega de mensajes, configura las variables de entorno indicadas en `netlify/env.example` (y `.env.example`) en **Netlify → Site settings → Environment variables**. Sin un backend configurado, la función acepta el envío y lo registra en los logs, pero no entrega el mensaje.

## Validación

```bash
npm run validate:placeholders
npm run build
```
