# CLIENT_BRIEF.md — test-reformas (PLANTILLA VACÍA / DE PRUEBA)

> **⚠️ ESTADO: PLANTILLA VACÍA / PROYECTO DE PRUEBA — NO LISTO PARA PRODUCCIÓN**
>
> Este proyecto existe solo para validar la arquitectura base. **No contiene datos reales de cliente**.
> El `src/data/businessConfig.js` actual usa datos de ejemplo ("Reformas Elite") con fines de demo interna.
> **No desplegar tal cual.** Antes de usar en producción hay que reemplazar todo el contenido por datos reales.

- **Estado**: 🟡 Vacío / prueba (sin briefing real completado)
- **Propósito**: Smoke test de la plantilla y referencia de estructura
- **Sector configurado**: `reformas` (preset por defecto en `src/config/index.js`)
- **Contenido actual**: Datos de ejemplo "Reformas Elite" (solo demo) — **reemplazar por completo**

---

## 📋 INSTRUCCIONES PARA USO REAL

Para convertir esto en un proyecto real de cliente:

1. **Rellena este CLIENT_BRIEF.md** con los datos reales del cliente (usa `../web-base/CLIENT_BRIEF.md` como plantilla maestra).
2. **Actualiza `src/config/index.js`** → cambia `ACTIVE_PRESET` al sector del cliente.
3. **Actualiza `src/data/businessConfig.js`** → reemplaza TODOS los datos de ejemplo por datos reales (sin placeholders `{{...}}`).
4. **Ejecuta `npm run build`** → verifica que compila sin errores.
5. **Configura despliegue** → usa la skill `netlify-deploy-setup` antes de publicar.

---

## 📋 PLANTILLA DE BRIEFING (copia y rellena)

> **NOTA**: La plantilla maestra completa está en `../web-base/CLIENT_BRIEF.md`. Cópiala aquí y rellena todos los campos.

### Identidad
- **Nombre**: [Nombre del Negocio]
- **Sector**: [reformas, clinica, estetica, restaurante, academia, gimnasio, inmobiliaria, despacho, peluqueria, taller, centrounas, cafeteria, hotel, ecommerce, startup]
- **Eslogan/Tagline**: [Eslogan breve y memorable]
- **Logo**: [URL del logo o "generar inicial"]
- **Favicon**: [URL o "usar default"]

### Contacto
- **Teléfono**: [+34 XXX XXX XXX]
- **Email**: [contacto@dominio.es]
- **Dirección completa**: [Calle, número, CP, Ciudad]
- **Horario**: [Lun-Vie: XX:XX - XX:XX | Sáb: XX:XX - XX:XX]
- **Google Maps Embed URL**: [Generar desde dirección]

### Navegación (opcional)
- **Secciones**: [Inicio, Servicios, Beneficios, Galería, Testimonios, Contacto]
- **Anclas personalizadas**: [#inicio, #servicios, #beneficios, #galeria, #testimonios, #contacto]

### Redes Sociales (opcional)
- **Facebook**: [URL o vacío]
- **Instagram**: [URL o vacío]
- **Twitter/X**: [URL o vacío]
- **LinkedIn**: [URL o vacío]

---

## 🎨 IDENTIDAD VISUAL

### Colores
- **Color principal**: Usar preset del sector (ver `src/config/themePresets.js`)
- **Color acento**: Del preset
- **¿Modo oscuro?**: [sí/no]

### Tipografías
- **Fuente sans (UI)**: Del preset del sector
- **Fuente heading (títulos)**: Del preset del sector

### Personalidad Visual (elige una)
- [ ] Minimalista y limpia
- [ ] Elegante y premium
- [ ] Dinámica y enérgica
- [ ] Cálida y acogedora
- [ ] Profesional y seria
- [ ] Creativa y artística
- [ ] Técnica e industrial
- [ ] Otra: [descripción]

---

## 🏠 CONTENIDO HERO

- **Título principal**: [Título impactante, < 70 caracteres]
- **Subtítulo**: [Propuesta de valor clara, 1-2 frases]
- **CTA principal**: { texto: "[Acción principal]", href: "#contacto" }
- **CTA secundario**: { texto: "[Acción secundaria]", href: "#galeria" }
- **Imagen de fondo**: [URL o null para gradiente del tema]
- **Stats clave (4)**:
  1. { value: "[Cifra]", label: "[Etiqueta]" }
  2. { value: "[Cifra]", label: "[Etiqueta]" }
  3. { value: "[Cifra]", label: "[Etiqueta]" }
  4. { value: "[Cifra]", label: "[Etiqueta]" }
- **Indicadores de confianza (4)**:
  1. { icon: "[Shield|Truck|Clock|Star|CheckCircle|Award|Users|Heart]", label: "[Texto]" }
  2. { icon: "", label: "" }
  3. { icon: "", label: "" }
  4. { icon: "", label: "" }

---

## 🛠️ SERVICIOS (3-6)

1. **Título**: [Nombre servicio] | **Descripción**: [1 frase beneficios] | **Icono**: [sparkles|wrench|home|building|truck|leaf|paintbrush|hammer|dumbbell|users|zap|apple|activity|target|utensils|chef-hat|ice-cream|wine|book-open|key|trending-up|pie-chart|scale|building-2] | **Features**: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4']
2. **Título**: | **Descripción**: | **Icono**: | **Features**: [...]
3. **Título**: | **Descripción**: | **Icono**: | **Features**: [...]
4. **Título**: | **Descripción**: | **Icono**: | **Features**: [...]
5. **Título**: | **Descripción**: | **Icono**: | **Features**: [...]
6. **Título**: | **Descripción**: | **Icono**: | **Features**: [...]

---

## ✨ BENEFICIOS Y DIFERENCIADORES

### Beneficios (4-6)
1. { icon: "[Shield|Award|Users|Clock|Heart|TrendingUp|UserCheck|Target|Zap|Leaf|Wine|Home]", title: "[Título]", description: "[Descripción beneficio real para el cliente]" }
2. { icon: "", title: "", description: "" }
3. { icon: "", title: "", description: "" }
4. { icon: "", title: "", description: "" }
5. { icon: "", title: "", description: "" }
6. { icon: "", title: "", description: "" }

### Diferenciadores (4-6)
1. { icon: "[CheckCircle|MessageCircle|Shield|Award|Gift|CreditCard|Calendar]", title: "[Título]", description: "[Qué te hace único vs competencia]" }
2. { icon: "", title: "", description: "" }
3. { icon: "", title: "", description: "" }
4. { icon: "", title: "", description: "" }

---

## 🖼️ GALERÍA (6-12 imágenes)

| ID | URL Imagen | Alt | Categoría | Título |
|----|------------|-----|-----------|--------|
| 1 | [URL Unsplash/CDN] | [Texto accesibilidad] | [Categoría] | [Título visible] |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |

---

## 💬 TESTIMONIOS (4-6, marcar con * si son ficticios)

1. **Nombre**: [Nombre real o ficticio] | **Cargo/Empresa**: [Contexto] | **Foto URL**: [URL Unsplash o real] | **Rating (1-5)**: [5] | **Texto**: [Testimonial auténtico, específico, con resultado] | **Proyecto**: [Servicio contratado] | **Ubicación**: [Ciudad] | **Ficticio**: [sí/no]
2. **Nombre**: | **Cargo/Empresa**: | **Foto URL**: | **Rating**: | **Texto**: | **Proyecto**: | **Ubicación**: | **Ficticio**:
3. **Nombre**: | **Cargo/Empresa**: | **Foto URL**: | **Rating**: | **Texto**: | **Proyecto**: | **Ubicación**: | **Ficticio**:
4. **Nombre**: | **Cargo/Empresa**: | **Foto URL**: | **Rating**: | **Texto**: | **Proyecto**: | **Ubicación**: | **Ficticio**:
5. **Nombre**: | **Cargo/Empresa**: | **Foto URL**: | **Rating**: | **Texto**: | **Proyecto**: | **Ubicación**: | **Ficticio**:
6. **Nombre**: | **Cargo/Empresa**: | **Foto URL**: | **Rating**: | **Texto**: | **Proyecto**: | **Ubicación**: | **Ficticio**:

---

## 📝 FORMULARIO DE CONTACTO

- **Título sección**: [Título invitación a contactar]
- **Subtítulo**: [Texto de apoyo: tiempo respuesta, qué pasa después]
- **Endpoint real**: [/api/contact o "demo" para simulación]
- **Campos extra**: [Además de nombre, email, teléfono, servicio, mensaje - especificar cuáles]

---

## ⚖️ ENLACES LEGALES

- **Aviso legal**: #aviso-legal
- **Política de privacidad**: #privacidad
- **Política de cookies**: #cookies
- **[Extra sectorial]**: #[ancla] (ej: #alérgenos para restaurante, #registral para inmobiliaria)

---

## 🎯 OBJETIVOS Y REQUISITOS

### Objetivo principal de la web
- [ ] Generar leads/contactos
- [ ] Vender productos/servicios online
- [ ] Mostrar portfolio/trabajos
- [ ] Informar y generar confianza
- [ ] Captar citas/reservas
- [ ] Otro: [especificar]

### Público objetivo
- **Primario**: [Descripción detallada: edad, género, ubicación, poder adquisitivo, dolor/necesidad]
- **Secundario**: [Descripción]

### Funcionalidades requeridas
- [ ] Formulario de contacto
- [ ] Reservas/Citas online
- [ ] Chat/WhatsApp
- [ ] Blog/Noticias
- [ ] Área privada clientes
- [ ] Multidioma
- [ ] Tienda online
- [ ] Otro: [especificar]

### Requisitos SEO
- Palabras clave principales: [3-5 keywords principales con intención comercial]
- Palabras clave secundarias: [5-10 keywords long-tail, informacionales]
- SEO local: [sí/no, ciudad/región]

### Requisitos Responsive
- Prioridad móvil: [sí/no - revisar analytics sector]
- Breakpoints personalizados: [Standard o especificaciones]

### Restricciones Técnicas
- Hosting previsto: [Vercel / Netlify / AWS / Otro]
- CMS necesario: [No - React estático + formularios serverless / Sí - especificar]
- Integraciones: [WhatsApp Business API, Google Analytics, Meta Pixel, CRM, MLS, Motor reservas, etc.]
- Presupuesto/timeline: [Demo lista → cliente revisa → producción X semanas]

---

## ✅ CHECKLIST DE ENTREGA

- [ ] Briefing completado
- [ ] Imágenes optimizadas (WebP, < 200KB c/u, dimensiones correctas)
- [ ] Textos revisados (ortografía, tono de marca, consistencia)
- [ ] Testimonios con autorización escrita (o marcados ficticios)
- [ ] Datos de contacto verificados (formato correcto, teléfonos funcionales)
- [ ] URLs de redes sociales funcionando
- [ ] Mapa de Google Maps configurado (embed con API key si producción)
- [ ] Endpoint de formulario probado (demo y producción)
- [ ] Legales redactados/revisados (por abogado o plantillas validadas)