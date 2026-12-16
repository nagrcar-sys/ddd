# Web Base - Sistema Reutilizable para Webs de Negocios Locales

Sistema completo con **React 18**, **Vite 5**, **Tailwind CSS v4** y **React Router 6** para crear webs profesionales con identidades visuales únicas por cliente.

## 🚀 Inicio Rápido

```bash
# 1. Crear nuevo proyecto desde plantilla
cp -r C:\Users\nagrc\WebProjects\web-base C:\Users\nagrc\WebProjects\mi-nuevo-cliente
cd C:\Users\nagrc\WebProjects\mi-nuevo-cliente

# 2. Rellenar briefing del cliente
# Editar CLIENT_BRIEF.md con todos los datos

# 3. Generar web (usar PROMPT_MAESTRO.md con Codex)
# El agente crea businessConfig.js y configura el tema

# 4. Instalar y ejecutar
npm install
npm run dev
# → Abre http://localhost:5173

# 5. Build producción
npm run build
# → Genera carpeta dist/ optimizada
```

---

## 📁 Nueva Arquitectura Modular

```
web-base/
├── AGENTS.md                 # Instrucciones permanentes para Codex (NO TOCAR)
├── CLIENT_BRIEF.md           # ← LLENAR ESTE ARCHIVO POR CLIENTE
├── PROMPT_MAESTRO.md         # Prompt reutilizable para el agente
├── README.md                 # Esta documentación
├── WORKFLOW.md               # Flujo de trabajo detallado
├── index.html                # HTML base + meta tags SEO
├── package.json
├── vite.config.js
├── .npmrc
└── src/
    ├── config/               # Sistema de temas visuales
    │   ├── index.js          # Tema activo + CSS variables
    │   ├── theme.js          # Tema base + generador CSS vars
    │   └── themePresets.js   # 10 presets por sector
    ├── data/
    │   └── businessConfig.js # ← TODO EL CONTENIDO DEL CLIENTE AQUÍ
    ├── sections/             # Secciones de negocio (reciben config)
    │   ├── Hero.jsx
    │   ├── ServicesBenefits.jsx
    │   ├── Gallery.jsx
    │   ├── Testimonials.jsx
    │   ├── Contact.jsx
    │   └── index.js
    ├── components/
    │   ├── ui/               # Componentes base reutilizables
    │   │   ├── Button.jsx
    │   │   ├── Card.jsx
    │   │   ├── Container.jsx
    │   │   └── Input.jsx
    │   └── layout/           # Estructura de página
    │       ├── Header.jsx
    │       └── Footer.jsx
    ├── App.jsx               # Ensambla secciones desde config
    ├── main.jsx              # Entry point
    └── index.css             # Tailwind v4 + utilities globales
```

---

## ⚙️ Configuración del Negocio

**ÚNICO archivo a editar por cliente**: `src/data/businessConfig.js`

```javascript
export const businessConfig = {
  identity: {
    name: "Mi Negocio",
    tagline: "Mi eslogan",
    sector: "reformas",        // Clave: define el preset visual
    logo: null,
  },
  contact: { ... },
  navigation: [ ... ],
  socialLinks: { ... },
  legalLinks: [ ... ],
  hero: { ... },
  services: { ... },
  benefits: { ... },
  gallery: { ... },
  testimonials: { ... },
  contactForm: { ... },
  seo: { ... },
};
```

---

## 🎨 Sistema Visual Flexible (10 Presets Listos)

| Preset | Sector | Primary | Accent | Heading Font | Uso |
|--------|--------|---------|--------|--------------|-----|
| `reformas` | Reformas/Construcción | `#1e3a5f` | `#c49a6c` | Playfair Display | Profesional, confianza |
| `clinica` | Clínicas/Médico | `#0d9488` | `#f59e0b` | Inter | Limpio, clínico |
| `estetica` | Estética/Belleza | `#7c3aed` | `#ec4899` | Playfair Display | Elegante, premium |
| `restaurante` | Restauración | `#9a3412` | `#eab308` | Cormorant Garamond | Cálido, apetecible |
| `academia` | Educación/Formación | `#2563eb` | `#22c55e` | Inter | Dinámico, moderno |
| `gimnasio` | Fitness/Deportes | `#18181b` | `#ef4444` | Bebas Neue | Enérgico, bold |
| `inmobiliaria` | Inmobiliaria | `#1e293b` | `#f59e0b` | Playfair Display | Premium, confianza |
| `despacho` | Abogados/Consultoría | `#111827` | `#92400e` | Merriweather | Serio, autoridad |
| `peluqueria` | Peluquería/Barbería | `#374151` | `#e11d48` | Playfair Display | Creativo, estilo |
| `taller` | Automotor/Industrial | `#1f2937` | `#ea580c` | Inter | Técnico, fiable |

**Cambiar preset**: Edita `src/config/index.js` → `const ACTIVE_PRESET = "clinica"`

---

## 🧩 Componentes Reutilizables

### UI Básicos (`src/components/ui/`)
```jsx
import Button from "@/components/ui/Button";
import Card, { CardHeader, CardBody, CardFooter } from "@/components/ui/Card";
import { Container, Section, SectionHeader } from "@/components/ui/Container";
import { Input, Textarea, Select } from "@/components/ui/Input";
```

### Layout (`src/components/layout/`)
```jsx
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
```

### Secciones (`src/sections/`)
```jsx
import { HeroSection } from "@/sections/Hero";
import { ServicesSection, BenefitsSection } from "@/sections/ServicesBenefits";
import { GallerySection } from "@/sections/Gallery";
import { TestimonialsSection } from "@/sections/Testimonials";
import { ContactSection } from "@/sections/Contact";
```

Todos reciben `config` como prop desde `businessConfig`.

---

## 🔧 Personalización Avanzada

### Colores Personalizados (sin cambiar preset)
```javascript
// src/config/index.js
export const theme = {
  ...createTheme("reformas"),
  colors: {
    ...createTheme("reformas").colors,
    primary: "#TU_HEX",
    accent: "#TU_ACENTO_HEX",
  },
};
```

### Tipografías Personalizadas
```javascript
// src/config/index.js
fonts: {
  sans: "'Tu Fuente', system-ui, sans-serif",
  heading: "'Tu Heading', Georgia, serif",
},
```
+ Actualiza `<link rel="preload">` en `index.html`

### Añadir Sección Nueva
1. Crea `src/sections/MiSeccion.jsx`
2. Exporta en `src/sections/index.js`
3. Importa en `src/App.jsx`
4. Añade config en `src/data/businessConfig.js`

---

## 📱 Responsive Breakpoints

| Prefijo | Ancho | Dispositivo |
|---------|-------|-------------|
| (default) | < 640px | Móvil |
| `sm:` | ≥ 640px | Móvil grande |
| `md:` | ≥ 768px | Tablet |
| `lg:` | ≥ 1024px | Desktop |
| `xl:` | ≥ 1280px | Desktop grande |
| `2xl:` | ≥ 1536px | Ultra-wide |

---

## ♿ Accesibilidad (WCAG AA)

- ✅ HTML semántico completo
- ✅ ARIA labels en elementos interactivos
- ✅ Navegación por teclado (Tab, Escape, Enter, Espacio)
- ✅ Focus visible en TODOS los elementos
- ✅ Contraste ≥ 4.5:1 (texto), ≥ 3:1 (UI)
- ✅ Alt text en imágenes
- ✅ Labels asociados en formularios
- ✅ Skip link en Header
- ✅ Focus trap en menú móvil

---

## 🚀 Despliegue

### Build Producción
```bash
npm run build
# Genera dist/ con assets hasheados
```

### Preview Local
```bash
npm run preview
# http://localhost:4173
```

### Plataformas
| Plataforma | Comando |
|------------|---------|
| **Netlify** | Arrastra `dist/` a netlify.com/drop |
| **Vercel** | `npx vercel deploy dist --prod` |
| **Cloudflare Pages** | Conecta repo, build: `npm run build`, out: `dist` |
| **GitHub Pages** | Push `dist/` a branch `gh-pages` |
| **Servidor propio** | Copia `dist/*` a `/var/www/html/` |
| **Firebase** | `firebase deploy --only hosting` |
| **Surge.sh** | `npx surge dist/` |

---

## 🔄 Flujo de Trabajo Completo

Ver `WORKFLOW.md` para el procedimiento detallado paso a paso.

### Resumen:
1. **Copiar plantilla** → Nueva carpeta cliente
2. **Rellenar CLIENT_BRIEF.md** → Todos los datos
3. **Ejecutar agente con PROMPT_MAESTRO** → Genera config
4. **npm install && npm run dev** → Revisar en local
5. **Iterar cambios** → Editar businessConfig.js / config/index.js
6. **npm run build** → Genera dist/
7. **Deploy** → Subir dist/ a plataforma elegida

---

## 🐛 Troubleshooting

| Problema | Solución |
|----------|----------|
| `npm install` falla EACCES | Verificar conectividad TCP 443 a registry.npmjs.org |
| Puerto 5173 ocupado | `npm run dev -- --port 3000` |
| Estilos no cargan | Verificar `@import "tailwindcss";` en src/index.css |
| HMR no recarga | Reiniciar `npm run dev` |
| Build falla | `npm run build 2>&1 | Tee-Object build.log` y revisar |
| Icono no existe | Verificar en lucide-react docs, NO inventar nombres |
| Clase Tailwind no existe | Usar `@utility` en CSS o clases estándar |

---

## 📄 Licencia

MIT - Úsalo libremente para proyectos comerciales.

---

## 📝 Créditos

- **React 18** + **Vite 5** + **Tailwind CSS v4** + **React Router 6**
- **Lucide React** para iconos (tree-shakeable)
- **Google Fonts**: Inter, Playfair Display, Cormorant Garamond, Merriweather, DM Sans, Bebas Neue, Oswald, Source Sans Pro
- **Unsplash** para imágenes demo (reemplazar en producción)