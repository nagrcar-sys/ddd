# DESIGN_DECISIONS.md — Parque Infantil Arcoiris

## Contexto y objetivo
Landing editorial para una escuela infantil en El Puerto de Santa María (Cádiz). El objetivo no es «vender» con promesas genéricas, sino transmitir la tranquilidad que transmiten las familias en sus reseñas reales: adaptación desde meses, trato familiar y comida casera, con conversión directa a WhatsApp, teléfono y solicitud de visita.

## Dirección de arte 2026
- **Cálida y humana, sin infantilizar**: se evitan arcoíris saturados, globos, emojis y tarjetas clones con iconos redondos. El nombre sugiere color; el diseño lo traduce en un detalle de 1 px y puntos mínimos, no en una paleta de fiesta.
- **Editorial, no plantilla**: composición asimétrica en pilares (7/5, luego 5/6 desplazados), reseñas con una reseña destacada + dos compactas, cifras en una banda sobria con divisores finos, y galería con pie de foto externo en lugar de overlays sobre la imagen.
- **Marfil + petróleo**: `#FFFDF8` / `#F8F4EC` como base cálida y `#0F3D4C` como color de autoridad y contraste (AA sobre blanco y marfil). El ámbar (`#C98238` / `#DFB46A`) aporta calidez en etiquetas y estrellas; menta (`#86BFAE`) y coral (`#D98B73`) aparecen solo en `rainbow-hairline` y puntos decorativos.
- **Tipografía**: `Fraunces` (serif cálida con `tracking-tight`) para titulares y cifras; `DM Sans` para cuerpo y UI. Cuerpo limitado a `max-w-[62ch]`; `tabular-nums` en valoración, reseñas, teléfono y Plus Code.

## Decisiones técnicas
- **Aislamiento total**: proyecto clonado de `web-base`, sin tocar `web-base`, `centro-estudios-fuente-amarga` ni `le-club-pilates-studio`. `createTheme` del preset compartido ignora un segundo argumento de overrides, por lo que la fusión de la paleta se hace dentro de `parque-infantil-arcoiris/src/config/index.js`.
- **Visibilidad desde el primer paint**: `@theme` en `src/index.css` declara los mismos valores que `cssVariables` para evitar FOUC; ninguna sección usa opacity 0 inicial, animaciones de entrada ni IntersectionObserver que puedan dejar contenido invisible en móvil.
- **Sin desbordamiento horizontal**: `overflow-x: clip` en `html`/`body` y contenedor, `min-w-0` en columnas grid y en todos los campos del formulario, `w-full` en inputs/select/textarea, botones de CTA a ancho completo en móvil.
- **Datos verificados como única fuente**: `src/data/businessConfig.js` concentra dirección, Plus Code, teléfono/WhatsApp, horario conocido (cierre 17:00 + nota de confirmación de tramos), valoración 4,8 ★ / 26 reseñas y tres reseñas literales con autor y fecha. No se inventan email, horarios, certificaciones ni testimonios.
- **Galería honesta**: cuatro slots `data-photo-slot` (`aulas`, `comedor`, `patio-instalaciones`, `equipo`) con ilustraciones SVG locales de apoyo y texto explícito de «foto real pendiente». Sustituir `src` por la foto real no exige tocar layout ni estilos.
- **Formulario en modo demo**: validación cliente y feedback accesible, pero `POST /api/contact` solo funciona si se conecta un endpoint real; el estado de error redirige claramente a WhatsApp y teléfono. No se simula un envío exitoso.
- **Barra rápida móvil**: WhatsApp + Llamar fija abajo en `<640px`, con `pb` suficiente en el footer para no tapar el copyright.
- **Legales**: enlaces presentes y marcados «Pendiente de revisión legal final» (`pending: true`), sin placeholders `{{...}}`.

## Verificación QA realizada
- `npm run validate:placeholders`: OK (`businessConfig.js` e `index.html` limpios).
- `npm run build`: OK, sin errores.
- Navegador (preview local): 0 errores de consola; `scrollWidth === clientWidth` en 375 px y en escritorio; 0 secciones ocultas por opacity/visibility; 5 campos del formulario con `w-full` y `min-w: 0` y etiqueta asociada; 3 reseñas renderizadas; 4 `data-photo-slot` con `loading="lazy"` y `object-fit: cover`; barra móvil no tapa el pie; todas las imágenes y enlaces de contacto apuntan a datos reales.
