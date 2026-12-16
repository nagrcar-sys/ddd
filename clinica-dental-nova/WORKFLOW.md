# Flujo reutilizable: Generar web para nuevo negocio

Este documento describe el procedimiento paso a paso para crear una web completa a partir de la plantilla web-base.

## ?? Objetivo

Dado un prompt con datos del negocio ? Generar web completa ? Ejecutar localmente ? Revisar ? Exportar para deploy.

---

## ?? FASE 1: Preparar prompt de negocio

Proporciona la siguiente información (copia y rellena):

`markdown
## DATOS DEL NEGOCIO

**Identidad**
- Nombre: 
- Sector: (restaurante, taller, clínica, inmobiliaria, peluquería, reformas, otro)
- Eslogan/Tagline: 
- Logo: (URL o 'generar inicial')

**Contacto**
- Teléfono: 
- Email: 
- Dirección completa: 
- Horario: 

**Navegación** (opcional, se usan defaults si omitido)
- Secciones: [Inicio, Servicios, Beneficios, Galería, Testimonios, Contacto]
- Anclas personalizadas: 

**Redes sociales** (opcional)
- Facebook: 
- Instagram: 
- Twitter/X: 
- LinkedIn: 

**Colores** (opcional, se generan palette profesional si omitido)
- Color principal (HEX): 
- Color acento (HEX): 
- ¿Modo oscuro?: (sí/no)

**Contenido Hero**
- Título principal: 
- Subtítulo: 
- CTA principal: {texto, href}
- CTA secundario: {texto, href}
- Stats clave (4): [{value, label}, ...]

**Servicios** (3-6)
1. Título: | Descripción: | Icono: | Features: [...]
2. ...

**Beneficios/Diferenciadores** (4-6 c/u)
- Beneficios: [...]
- Diferenciadores: [...]

**Galería** (6-12 imágenes)
- URLs imágenes: [...]
- Categorías: [...]

**Testimonios** (4-6, pueden ser ficticios marcados *)
- Nombre: | Cargo/Empresa: | Foto URL: | Rating (1-5): | Texto: | Proyecto: | Ubicación:

**Formulario contacto**
- Campos extra: 
- Endpoint real: (o 'demo')

**Enlaces legales**
- Aviso legal: 
- Privacidad: 
- Cookies: 
`

---

## ?? FASE 2: Generación automática (Agente)

El agente ejecuta:

`ash
# 1. Crear carpeta del negocio
mkdir C:\Users\nagrc\WebProjects\nuevo-negocio
cd C:\Users\nagrc\WebProjects\nuevo-negocio

# 2. Copiar plantilla base
xcopy C:\Users\nagrc\WebProjects\web-base\* . /E /I /H /Y

# 3. Generar App.jsx personalizado desde prompt
#    (El agente escribe src/App.jsx con businessConfig completo)

# 4. Actualizar index.html (meta tags, title, OG)
# 5. Opcional: Ajustar colores en src/index.css (@theme)
`

**Tiempo estimado**: 30-60 segundos.

---

## ?? FASE 3: Instalación y ejecución local

`ash
cd C:\Users\nagrc\WebProjects\nuevo-negocio

# Instalar dependencias (requiere internet)
npm install

# Servidor desarrollo
npm run dev
# ? Abre http://localhost:5173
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

## ??? FASE 4: Revisión y correcciones

### Cambios típicos solicitados:
| Qué | Cómo solicitar |
|-----|----------------|
| Cambiar color principal | \"Color principal a #2d5a8a\" |
| Cambiar foto hero | \"Usar esta URL: https://...\" |
| Añadir/quitar servicio | \"Añadir servicio 'Limpieza' con features X,Y\" |
| Cambiar texto CTA | \"CTA principal: 'Llamar ahora'\" |
| Reordenar secciones | \"Mover Testimonios antes de Galería\" |
| Cambiar fuente heading | \"Usar 'Montserrat' en vez de Playfair\" |
| Añadir campo formulario | \"Añadir campo 'Presupuesto estimado' select\" |

El agente aplica cambios directamente en src/App.jsx o src/index.css y recarga en caliente (HMR).

---

## ?? FASE 5: Exportar para deploy

`ash
# Build producción
npm run build
# ? Genera carpeta dist/ optimizada

# Verificar build
npm run preview
# ? http://localhost:4173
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
| **Vercel** | 
px vercel deploy dist --prod |
| **Cloudflare Pages** | Conecta repo, build: 
pm run build, out: dist |
| **GitHub Pages** | Push dist/ a branch gh-pages |
| **Servidor propio** | Copia dist/* a /var/www/html/ (Nginx/Apache) |
| **Firebase Hosting** | irebase deploy --only hosting |
| **Surge.sh** | 
px surge dist/ |

---

## ?? FASE 6: Iteración post-deploy

Para cambios tras ver en producción:

1. Modifica src/App.jsx o src/index.css en local
2. 
pm run build
3. Redeploy (arrastrar dist/ o push automático)

---

## ?? Plantilla de prompt lista para copiar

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
CTA1: [Texto] ? [#anchor]
CTA2: [Texto] ? [#anchor]
Stats: 1:[val|label] 2:[val|label] 3:[val|label] 4:[val|label]

SERVICIOS (3-6):
1. [Título] - [Desc] - [icono] - [feat1, feat2, feat3]
2. ...

BENEFICIOS (4-6): [lista]
DIFERENCIADORES (4-6): [lista]

GALERÍA (6-12): [URLs con categorías]

TESTIMONIOS (4-6): 
1. [Nombre] - [Cargo] - [fotoURL] - [?] - [Texto] - [Proyecto] - [Ciudad]
2. ...

CONTACTO: [Campos extra] - [Endpoint real o demo]

LEGALES: [Privacidad URL] [Términos URL] [Cookies URL]
`

---

## ? Comandos rápidos (PowerShell)

`powershell
# Crear nuevo proyecto desde plantilla
function New-WebBusiness {
    param(,  = "C:\Users\nagrc\WebProjects")
     = "\web-base"
     = "\"
    if (Test-Path ) { Write-Error "Ya existe "; return }
    Copy-Item   -Recurse -Force
    Write-Host "Creado: "
    Set-Location 
}

# Uso: New-WebBusiness "mi-nuevo-negocio"

# Build y deploy Netlify drop
function Deploy-NetlifyDrop {
    param( = ".")
    Set-Location 
    npm run build
    Write-Host "Arrastra la carpeta 'dist' a https://app.netlify.com/drop"
}
`

---

## ?? Notas importantes

1. **La plantilla usa Tailwind CSS v4** (nueva sintaxis @theme, @layer en CSS, no 	ailwind.config.js)
2. **React Router v6** para navegación SPA (aunque web es single-page con anchors)
3. **Lucide React** para iconos (tree-shakeable, solo los usados)
4. **Fuentes Google Fonts** (Inter + Playfair Display) precargadas en index.html
5. **Imágenes demo** usan Unsplash (reemplazar por reales en producción)
6. **Testimonios ficticios** marcados con * en prompt ? aviso legal en footer
7. **Formulario demo** simula éxito (cambiar submitEndpoint para real)
8. **Caché npm** configurada en .npmrc ? C:\Users\nagrc\WebProjects\npm-cache

---

## ?? Troubleshooting

| Problema | Solución |
|----------|----------|
| 
pm install falla EACCES | Verificar conectividad TCP 443 a registry.npmjs.org (firewall/proxy) |
| Puerto 5173 ocupado | 
pm run dev -- --port 3000 |
| Estilos no cargan | Verificar src/index.css tiene @import 'tailwindcss'; |
| HMR no recarga | Reiniciar 
pm run dev |
| Build falla | 
pm run build 2>&1 | Tee-Object build.log y revisar log |
| Imágenes no salen en build | Usar rutas relativas /src/assets/... o URLs absolutas |
