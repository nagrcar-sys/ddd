# Flujo reutilizable: Generar web para nuevo negocio

Este documento describe el procedimiento paso a paso para crear una web completa a partir de la plantilla web-base.

## 🎯 Objetivo

Dado un briefing con datos del negocio → Generar web completa → Ejecutar localmente → Revisar → Exportar para deploy.

---

## 📋 FASE 1: Preparar briefing del negocio

Proporciona la siguiente información (copia y rellena CLIENT_BRIEF.md):

### Identidad
- **Nombre**: 
- **Sector**: (reformas, clinica, estetica, restaurante, academia, gimnasio, inmobiliaria, despacho, peluqueria, taller, centrounas, cafeteria, hotel, ecommerce, startup)
- **Eslogan/Tagline**: 
- **Logo**: (URL o 'generar inicial')
- **Favicon**: (URL o 'usar default')

### Contacto
- **Teléfono**: 
- **Email**: 
- **Dirección completa**: 
- **Horario**: 
- **Google Maps Embed URL**: (opcional)

### Navegación (opcional - se usan defaults si se omite)
- **Secciones**: [Inicio, Servicios, Beneficios, Galería, Testimonios, Contacto]
- **Anclas personalizadas**: 

### Redes Sociales (opcional)
- **Facebook**: 
- **Instagram**: 
- **Twitter/X**: 
- **LinkedIn**: 

### Colores (opcional - se genera palette profesional si se omite)
- **Color principal (HEX)**: 
- **Color acento (HEX)**: 
- **¿Modo oscuro?**: (sí/no)

### Contenido Hero
- **Título principal**: 
- **Subtítulo**: 
- **CTA principal**: {texto, href}
- **CTA secundario**: {texto, href}
- **Stats clave (4)**: [{value, label}, ...]
- **Indicadores confianza (4)**: [{icon, label}, ...]

### Servicios (3-6)
1. Título: | Descripción: | Icono: (sparkles|wrench|home|building|truck|leaf|paintbrush|hammer) | Features: [...]
2. ...

### Beneficios/Diferenciadores (4-6 c/u)
- **Beneficios**: [...]
- **Diferenciadores**: [...]

### Galería (6-12 imágenes)
- URLs imágenes: [...]
- Categorías: [...]

### Testimonios (4-6, pueden ser ficticios marcados *)
- Nombre: | Cargo/Empresa: | Foto URL: | Rating (1-5): | Texto: | Proyecto: | Ubicación: | Ficticio: (sí/no)

### Formulario contacto
- **Campos extra**: 
- **Endpoint real**: (o 'demo')

### Enlaces legales
- **Aviso legal**: 
- **Privacidad**: 
- **Cookies**: 

---

## ⚙️ FASE 2: Generación automática (Agente)

El agente ejecuta:

`powershell
# 1. Crear carpeta del negocio
 = "mi-nuevo-negocio"
 = "C:\Users\nagrc\WebProjects\web-base"
 = "C:\Users\nagrc\WebProjects\"

if (Test-Path ) { Write-Error "Ya existe "; return }
Copy-Item  -Destination  -Recurse -Force
Write-Host "Creado: "
Set-Location 

# 2. Actualizar preset de tema en src/config/index.js
#    Cambiar ACTIVE_PRESET al sector correspondiente

# 3. Generar src/data/businessConfig.js con TODOS los datos del briefing

# 4. Actualizar index.html (meta tags, title, OG, theme-color)

# 5. Verificar iconos en businessConfig existen en lucide-react
`

**Tiempo estimado**: 30-60 segundos.

---

## 🛠️ FASE 3: Instalación y ejecución local

`powershell
cd C:\Users\nagrc\WebProjects\mi-nuevo-negocio

# Instalar dependencias (requiere internet)
npm install

# Servidor desarrollo
npm run dev
# → Abre http://localhost:5173
`

### Verificación checklist local

- [ ] Header fijo con logo, nav, teléfono, CTA
- [ ] Hero con título, subtítulo, 2 CTAs, stats, trust indicators
- [ ] Servicios en grid 3 columnas (desktop) / 1 (móvil)
- [ ] Beneficios + Diferenciadores en dos secciones
- [ ] Galería con lightbox navegable
- [ ] Testimonials carrusel auto-play + swipe
- [ ] Contacto: info + mapa + formulario validado
- [ ] Footer completo con redes, nav, legal
- [ ] Responsive: móvil (<640), tablet (640-1024), desktop (>1024)
- [ ] Scroll suave, animaciones de entrada
- [ ] Sin errores en consola

---

## 🔍 FASE 4: Revisión y correcciones

### Cambios típicos solicitados:

| Qué | Cómo solicitar |
|-----|----------------|
| Cambiar color principal | "Color principal a #2d5a8a" |
| Cambiar foto hero | "Usar esta URL: https://..." |
| Añadir/quitar servicio | "Añadir servicio 'Limpieza' con features X,Y" |
| Cambiar texto CTA | "CTA principal: 'Llamar ahora'" |
| Reordenar secciones | "Mover Testimonios antes de Galería" |
| Cambiar fuente heading | "Usar 'Montserrat' en vez de Playfair" |
| Añadir campo formulario | "Añadir campo 'Presupuesto estimado' select" |

El agente aplica cambios directamente en src/data/businessConfig.js o src/config/index.js y recarga en caliente (HMR).

---

## 📦 FASE 5: Exportar para deploy

`powershell
# Build producción
npm run build
# → Genera carpeta dist/ optimizada

# Verificar build
npm run preview
# → http://localhost:4173
`

### Contenido de dist/ listo para subir:

`
dist/
+-- index.html
+-- assets/
¦   +-- index-[hash].css
¦   +-- index-[hash].js
¦   +-- [otros assets]
+-- vite.svg
`

### Deploy opciones:

| Plataforma | Comando / Config |
|------------|------------------|
| **Netlify** | Arrastra carpeta dist/ a netlify.com/drop |
| **Vercel** | npx vercel deploy dist --prod |
| **Cloudflare Pages** | Conecta repo, build: npm run build, out: dist |
| **GitHub Pages** | Push dist/ a branch gh-pages |
| **Servidor propio** | Copia dist/* a /var/www/html/ (Nginx/Apache) |
| **Firebase Hosting** | firebase deploy --only hosting |
| **Surge.sh** | npx surge dist/ |

---

## 🔄 FASE 6: Iteración post-deploy

Para cambios tras ver en producción:

1. Modifica src/data/businessConfig.js o src/config/index.js en local
2. npm run build
3. Redeploy (arrastrar dist/ o push automático)

---

## 📋 Plantilla de prompt lista para copiar

`
CREAR WEB NEGOCIO LOCAL

Nombre: [Nombre]
Sector: [Sector]
Tagline: [Eslogan]
Teléfono: [Tel]
Email: [Email]
Dirección: [Dir completa]
Horario: [Horario]

Colores: [Principal HEX] / [Acento HEX] / [Oscuro: sí/no]

HERO:
Título: [Título]
Subtítulo: [Sub]
CTA1: [Texto] → [#anchor]
CTA2: [Texto] → [#anchor]
Stats: 1:[val|label] 2:[val|label] 3:[val|label] 4:[val|label]

SERVICIOS (3-6):
1. [Título] - [Desc] - [icono] - [feat1, feat2, feat3]
2. ...

BENEFICIOS (4-6): [lista]
DIFERENCIADORES (4-6): [lista]

GALERÍA (6-12): [URLs con categorías]

TESTIMONIOS (4-6): 
1. [Nombre] - [Cargo] - [fotoURL] - [★] - [Texto] - [Proyecto] - [Ciudad] - [Ficticio]
2. ...

CONTACTO: [Campos extra] - [Endpoint real o demo]

LEGALES: [Privacidad URL] [Términos URL] [Cookies URL]
`

---

## ⚡ Comandos rápidos (PowerShell)

`powershell
# Crear nuevo proyecto desde plantilla
function New-WebBusiness {
    param(
        [string],
        [string] = "C:\Users\nagrc\WebProjects"
    )
     = "\web-base"
     = "\"
    
    if (Test-Path ) { Write-Error "Ya existe "; return }
    Copy-Item  -Destination  -Recurse -Force
    Write-Host "Creado: "
    Set-Location 
}

# Uso: New-WebBusiness "mi-nuevo-negocio"

# Build y deploy Netlify drop
function Deploy-NetlifyDrop {
    param([string] = ".")
    Set-Location 
    npm run build
    Write-Host "Arrastra la carpeta 'dist' a https://app.netlify.com/drop"
}
`

---

## 📝 Notas importantes

1. **La plantilla usa Tailwind CSS v4** (nueva sintaxis @theme, @layer en CSS, no tailwind.config.js)
2. **React Router v6** para navegación SPA (aunque web es single-page con anchors)
3. **Lucide React** para iconos (tree-shakeable, solo los usados)
4. **Fuentes Google Fonts** precargadas en index.html (Inter, Playfair Display, DM Sans, Cormorant Garamond, Bebas Neue, Source Sans Pro, Merriweather, Space Grotesk)
5. **Imágenes demo** usan Unsplash (reemplazar por reales en producción)
6. **Testimonios ficticios** marcados con ficticio: true → aviso legal en footer
7. **Formulario demo** simula éxito (cambiar submitEndpoint para real)
8. **Caché npm** configurada en .npmrc → C:\Users\nagrc\WebProjects\npm-cache

---

## 🔧 Troubleshooting

| Problema | Solución |
|----------|----------|
| npm install falla EACCES | Verificar conectividad TCP 443 a registry.npmjs.org (firewall/proxy) |
| Puerto 5173 ocupado | npm run dev -- --port 3000 |
| Estilos no cargan | Verificar src/index.css tiene @import "tailwindcss"; |
| HMR no recarga | Reiniciar npm run dev |
| Build falla | npm run build 2>&1 | Tee-Object build.log y revisar log |
| Imágenes no salen en build | Usar rutas relativas /src/assets/... o URLs absolutas |
| "Cannot read directory ../.." | Error de sandbox Codex - funciona en local |
| Icono no encontrado | Verificar nombre en src/lib/utils.js → getAvailableIcons() |

---

## 🎨 Presets disponibles (15 sectores)

| Preset | Sector | Primary | Accent | Heading Font |
|--------|--------|---------|--------|--------------|
| reformas | Reformas/Construcción | #1e3a5f | #c49a6c | Playfair Display |
| clinica | Clínicas dentales/médicas | #0d9488 | #f59e0b | Inter |
| estetica | Estética/Belleza | #7c3aed | #ec4899 | Playfair Display |
| restaurante | Restaurantes | #9a3412 | #eab308 | Cormorant Garamond |
| academia | Academias/Idiomas | #2563eb | #22c55e | Inter |
| gimnasio | Gimnasios/Fitness | #18181b | #ef4444 | Bebas Neue |
| inmobiliaria | Inmobiliarias | #1e293b | #f59e0b | Playfair Display |
| despacho | Abogados/Consultoría | #111827 | #92400e | Merriweather |
| peluqueria | Peluquerías/Barberías | #374151 | #e11d48 | Playfair Display |
| taller | Talleres/Automotor | #1f2937 | #ea580c | Inter |
| centrounas | Centros de uñas | #be185d | #f472b6 | Cormorant Garamond |
| cafeteria | Cafeterías/Bakery | #6f4e37 | #d4a574 | Playfair Display |
| hotel | Hoteles/Turismo | #1c1917 | #c4a35a | Playfair Display |
| ecommerce | E-commerce/Marcas | #0f172a | #f97316 | Inter |
| startup | Startups Tech/SaaS | #312e81 | #06b6d4 | Space Grotesk |

Para cambiar preset: edita ACTIVE_PRESET en src/config/index.js.