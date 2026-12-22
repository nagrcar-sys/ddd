# Parque Infantil Arcoiris

Landing editorial para **PARQUE INFANTIL ARCOIRIS**, escuela infantil en Calle Ntra. Sra. de los Ángeles, 2, El Puerto de Santa María (Cádiz). Proyecto aislado clonado de `web-base`: no modifica la plantilla compartida ni los otros proyectos del repositorio.

## Comandos

```bash
npm install
npm run dev                    # http://localhost:5173
npm run validate:placeholders  # comprueba que no queden {{PLACEHOLDER}}
npm run build                  # genera dist/
npm run preview                # sirve dist/ en local
```

## Dónde editar

| Necesidad | Archivo |
|---|---|
| Textos, datos de contacto, reseñas y fotos | `src/data/businessConfig.js` |
| Colores, tipografías y tokens | `src/config/index.js` y `src/index.css` |
| Secciones | `src/sections/*.jsx` |
| Cabecera, pie y barra móvil | `src/components/layout/*.jsx` |
| Decisiones de diseño | `DESIGN_DECISIONS.md` |
| Briefing y datos verificados | `CLIENT_BRIEF.md` |

## Pendiente para versión definitiva

1. Sustituir los SVG de `public/gallery/` por fotografía real del centro (aulas, comedor, patio/instalaciones, equipo) y actualizar `gallery.items[].src`.
2. Añadir el logo oficial en `public/` y fijar `identity.logo` en `businessConfig.js`.
3. Redactar y publicar aviso legal, privacidad y cookies (hoy marcados como pendientes).
4. Confirmar tramos exactos de horario y comedor; conectar un endpoint real para `/api/contact` o derivar el formulario a WhatsApp/teléfono.
