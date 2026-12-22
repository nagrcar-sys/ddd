# CLIENT_BRIEF.md — Centro De Educación Infantil Angélica

**Proyecto**: Landing editorial de presentación y captación de visitas/solicitud de plaza  
**Sector**: Centro educativo / Guardería  
**Ubicación**: Urbanización Las Rapaces, Chiclana de la Frontera (Cádiz)  
**Fecha**: 2026-12-22  
**Estado**: Datos reales verificados; pendiente de material del centro para versión definitiva

---

## DATOS DEL NEGOCIO (verificados)

### Identidad
- **Nombre**: Centro De Educación Infantil Angélica
- **Sector**: Centro educativo / Guardería
- **Tratamiento editorial**: «Angélica» / «el centro»
- **Logo oficial**: pendiente de facilitar por el centro. Mientras tanto se usa un emblema tipográfico provisional en `Header` y `/favicon.svg` (activable en `identity.logo`).
- **Favicon**: `/favicon.svg` (emblema provisional)

### Contacto
- **Teléfono / WhatsApp**: +34 658 11 33 51 (`tel:+34658113351`, `https://wa.me/34658113351`)
- **Dirección**: Urbanización Las Rapaces, C. del Buitre, 1, 11130 Chiclana de la Frontera, Cádiz
- **Plus Code**: `9RVF+4C Chiclana de la Frontera`
- **Horario visible**: Abierto · Cierre: 17:00
- **Tramos, escuela de verano y flexibilidad horaria**: NO confirmados; indicar explícitamente que se confirman por teléfono o WhatsApp.
- **Valoración Google**: 4,6 ★ · 13 reseñas
- **Email**: no facilitado (no inventar)
- **Google Maps URL**: `https://maps.google.com/?q=Centro+De+Educaci%C3%B3n+Infantil+Ang%C3%A9lica%2C+Urbanizaci%C3%B3n+Las+Rapaces%2C+C.+del+Buitre%2C+1%2C+11130+Chiclana+de+la+Frontera%2C+C%C3%A1diz`

### Navegación
- El centro (`#pilares`), Familias (`#familias`), Galería (`#galeria`), Contacto (`#contacto`)
- CTA cabecera: «Solicitar plaza / Visita» → `#contacto`

---

## RESEÑAS REALES DE GOOGLE MAPS (autor, fecha y texto literal)

1. **Carolina MB** · Hace 2 años · 5★  
   «Todo un acierto haber confiado en vosotras este verano. Las peques encantadas, ilusionadas cada día con una nueva actividad y llenas de cariño. ¡Muchas gracias y hasta pronto!»  
   *(Con respuesta del centro agradeciendo la confianza para el próximo verano; resumen incluido sin inventar texto literal.)*
2. **Julia Ruz de alba** · Hace 3 años · 5★  
   «La mejor guardería, un trato magnífico tanto a los peques como a las familias… encantada con todo lo que hacéis y la dedicación que le ponéis.»
3. **JOSE CARLOS GUTIERREZ QUIROS** · Hace 6 años · 5★  
   «Ver a mi sobrino siempre sonreir cuando va a su guarde es la mayor satisfaccion. Gracias por todo.»

**Extractos destacados** (usados como citas, sin atribuir a una persona concreta):
- «El equipo de trabajadoras y directora son de lo mejor.»
- «Todo un acierto haber confiado en vosotras este verano.»

---

## IDENTIDAD VISUAL

- **Dirección**: serena, cercana y de confianza familiar; editorial 2026, sin plantillas genéricas ni cajas idénticas con iconos redondos.
- **Fondo**: crema / marfil suave (`#FFFCF7`, `#F7F3EA`).
- **Autoridad y legibilidad**: verde bosque profundo (`#23463F`).
- **Acento**: ámbar cálido (`#C89A62`) y salvia (`#8FB3A2`) muy contenidos en hairlines, badges y puntos discretos.
- **Tipografía**: Fraunces (display cálido, `tracking-tight`) + Source Sans 3 (cuerpo), `max-w-[62ch]` y `tabular-nums` en métricas.
- **Regla crítica**: todas las secciones, tarjetas y reseñas visibles por defecto (`opacity: 1` inicial), sin parpadeo blanco en móvil ni `overflow-x` horizontal.

---

## ESTRUCTURA DE 7 SECCIONES

1. **Header sticky**: marca, navegación, teléfono y CTA «Solicitar plaza / Visita», menú móvil con foco atrapado y cierre con Escape.
2. **Hero editorial**: titular sobre confianza del equipo, dirección y trato cercano (con guiño a verano y continuidad), micro-prueba `4,6 ★ · 13 reseñas en Google`, doble CTA (WhatsApp + Agendar visita) y tarjeta rápida con cierre 17:00, ubicación en Las Rapaces y accesos.
3. **Banda de métricas**: `4,6 ★`, `13`, `Cercano`, `Verano`, `Las Rapaces`.
4. **Pilares asimétricos**: Equipo y dirección implicados, Actividades diarias y de verano, Trato a familias y adaptación, Entorno residencial en Las Rapaces.
5. **Confianza y familias**: tres reseñas reales + citas destacadas + enlace a Google Maps.
6. **Galería**: cuatro huecos identificados (`aulas`, `actividades-verano`, `patio-instalaciones`, `equipo`), `aspect-[4/3]`, `object-cover`, `loading="lazy"`, sin overlays que tapen texto; ilustraciones de apoyo hasta recibir fotos reales.
7. **Contacto + mapa + formulario**: dirección, horario, accesos WhatsApp/Llamar, iframe de Google Maps, formulario de solicitud con `min-w-0`, `w-full`, validación y aviso claro de demo sin endpoint, barra rápida móvil y enlaces legales marcados como pendientes.

---

## ENLACES LEGALES (pendientes de textos definitivos)

- Aviso legal (`#aviso-legal`) — **pendiente**
- Privacidad (`#privacidad`) — **pendiente**
- Cookies (`#cookies`) — **pendiente**

---

## PENDIENTE PARA VERSIÓN DEFINITIVA

1. Fotografías reales del centro para los 4 huecos de `public/gallery/`.
2. Logo oficial (`identity.logo` en `src/data/businessConfig.js`) y favicon definitivo.
3. Textos legales (Aviso legal, Privacidad, Cookies) y política de formulario.
4. Tramos concretos de horario, escuela de verano y flexibilidad horaria.
5. Endpoint real o derivación del formulario a WhatsApp (actualmente en modo demo).
