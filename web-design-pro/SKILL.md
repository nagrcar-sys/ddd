---
name: web-design-pro
description: "Skill global para crear sitios web modernos, profesionales y visualmente diferenciados para clientes usando React, Vite y Tailwind CSS. Adapta el diseño al sector del cliente y evita diseños genéricos de IA."
---

# web-design-pro

Skill para la creación profesional de páginas web para clientes. Diseña sitios modernos, visualmente diferenciados y adaptados a cada sector (clínicas, restaurantes, academias, estética, peluquerías, empresas, etc.) usando React, Vite y Tailwind CSS.

## Principios Fundamentales

### 1. Diseño No Genérico
- **NUNCA** uses plantillas "one-size-fits-all" o diseños repetidos típicos de IA
- Cada proyecto debe tener identidad visual única basada en el brief del cliente
- Evita: Hero genérico con "Transforma tu negocio", grids de 3 columnas idénticos, botones primarios indistinguibles

### 2. Adaptación al Sector
Analiza el brief y elige conscientemente:
- **Tipografías**: Serif para clínicas/empresas formales, Sans moderna para tech/startups, Display para restaurantes/estética
- **Paleta de colores**: Psicología del color según sector (azul confianza médica, verde natural estética, dorado/negro premium peluquería, naranja/rojo energía restaurante)
- **Composición**: Asimétrica para creativos, modular para empresas, editorial para contenido denso
- **Estilo visual**: Minimalista, brutalista, orgánico, corporativo, lúdico — según personalidad de marca

### 3. Reutilización Inteligente
- **Reutiliza componentes existentes** del proyecto antes de crear nuevos
- Audita `src/components/`, `src/ui/`, `src/lib/` antes de escribir código
- Extiende componentes base con `className` o `variants` (cva/tailwind-merge) en lugar de duplicar
- Solo crea componentes nuevos si no existe equivalente reutilizable

### 4. Modificación Quirúrgica
- **No modificar archivos innecesarios**: toca solo lo estrictamente necesario
- Respeta la arquitectura existente: routing, state management, estructura de carpetas
- Si hay design system/tokens, úsalos; no los sobrescribas sin justificación

## Flujo de Trabajo Obligatorio

### Fase 1: Discovery & Brief Analysis
1. Entrevista al cliente o analiza el brief proporcionado
2. Extrae: sector, público objetivo, diferenciadores, personalidad de marca, objetivos de conversión
3. Define: tone of voice, keywords de marca, referencias visuales (moodboard mental)
4. Documenta decisiones de diseño en `DESIGN_DECISIONS.md` en la raíz del proyecto

### Fase 2: Design System Setup
1. Configura `tailwind.config.js` con:
   - `colors`: palette primaria, secundaria, neutros, semánticos (success/warning/error)
   - `fontFamily`: heading, body, mono — cargadas via `@fontsource` o local
   - `spacing`, `borderRadius`, `boxShadow` escalas coherentes
   - `animation` / `transition` personalizadas si el estilo lo requiere
2. Crea/actualiza `src/styles/globals.css` con `@layer base, components, utilities`
3. Define componentes base en `src/components/ui/` (Button, Card, Input, Badge, etc.) usando `class-variance-authority`

### Fase 3: Component Architecture
1. **Atomic Design**: atoms → molecules → organisms → templates → pages
2. Cada componente en su archivo: `ComponentName.tsx` + `ComponentName.stories.tsx` (si usa Storybook)
3. Props tipadas con `interface` + JSDoc para props complejas
4. `forwardRef` en componentes wrapper
5. Separación: lógica (hooks) / presentación (componentes)

### Fase 4: Page Construction
1. Construye páginas combinando organismos y templates
2. **Mobile-first**: diseña desde 375px → 768px → 1024px → 1440px+
3. Breakpoints Tailwind: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
4. Test visual en cada breakpoint ANTES de pasar al siguiente

### Fase 5: Quality Assurance (OBLIGATORIO - Ejecutar y Verificar)

#### 5.1 Responsive Testing
```
☐ 375px (mobile) - Chrome DevTools device toolbar
☐ 768px (tablet) - Chrome DevTools device toolbar
☐ 1024px (desktop) - Chrome DevTools device toolbar
☐ 1440px (large desktop) - Chrome DevTools device toolbar
☐ Orientación landscape mobile
☐ Touch targets ≥ 44x44px
☐ Texto legible sin zoom (mín 16px body)
☐ No overflow horizontal en ningún breakpoint
```

#### 5.2 Interactive Elements Audit
```
☐ Todos los botones: hover, focus, active, disabled states
☐ Todos los enlaces: hover, focus, visited, active states
☐ Focus visible (outline/ring) en TODOS los elementos interactivos
☐ Formularios: validación cliente + servidor, mensajes de error accesibles
☐ Inputs: label asociado, placeholder no sustituye label, autocomplete
☐ Imágenes: alt descriptivo, loading="lazy" below fold, width/height o aspect-ratio
☐ Iconos decorativos: aria-hidden="true", informativos: aria-label
```

#### 5.3 Console & Performance
```
☐ npm run dev → 0 errores en consola (React, hydration, warnings)
☐ npm run build → 0 errores TypeScript, 0 errores ESLint, 0 warnings críticos
☐ Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 90
☐ Bundle analysis: `npm run build && npx vite-bundle-analyzer` (opcional)
☐ No `any` types en producción, no `console.log` en código final
```

#### 5.4 Accessibility (WCAG 2.1 AA)
```
☐ Contraste: 4.5:1 normal text, 3:1 large text/UI components
☐ Navegación teclado: Tab order lógico, skip links, focus management
☐ Semántica HTML: header, main, footer, nav, section, article, aside
☐ Headings: h1 único por página, jerarquía secuencial
☐ Formularios: fieldset/legend para grupos, aria-describedby para errores
☐ ARIA: solo cuando HTML nativo no basta, probado con screen reader (NVDA/VoiceOver)
```

### Fase 6: Build & Deploy Validation
```bash
# OBLIGATORIO - Ejecutar en orden y SOLO continuar si pasa:
npm run lint        # 0 errores
npm run typecheck   # 0 errores TypeScript
npm run test        # 100% pass (si hay tests)
npm run build       # Build exitoso sin warnings bloqueantes
```

**NO afirmar que una comprobación se ha realizado si realmente no se ha ejecutado.**
Cada check de la lista anterior debe tener evidencia (screenshot, log, output de comando).

## Estructura de Archivos Esperada

```
project-root/
├── DESIGN_DECISIONS.md       # Decisiones de diseño documentadas
├── tailwind.config.js        # Design tokens extendidos
├── src/
│   ├── components/
│   │   ├── ui/               # Componentes base (Button, Input, Card...)
│   │   ├── layout/           # Header, Footer, Sidebar, Container
│   │   ├── sections/         # Hero, Features, Testimonials, CTA, Contact
│   │   └── [sector]/         # Componentes específicos del sector
│   ├── hooks/                # Custom hooks (useForm, useScroll, etc.)
│   ├── lib/                  # Utils, constants, api clients
│   ├── styles/
│   │   └── globals.css       # @tailwind base/components/utilities + custom
│   ├── pages/                # Rutas/pages (si no usa Next.js)
│   └── App.tsx               # Entry point
├── public/                   # Assets estáticos optimizados
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .eslintrc.cjs
```

## Sectores - Guías Rápidas

| Sector | Tipografía Heading | Tipografía Body | Paleta Base | Estilo |
|--------|-------------------|-----------------|-------------|--------|
| Clínicas/Salud | Serif (IBM Plex Serif) | Sans (Inter) | Azul confianza + blanco/gris | Limpio, institucional, accesible |
| Restaurantes | Display (Playfair Display) | Sans (DM Sans) | Terracota/ocre + crema | Editorial, apetitoso, cálido |
| Academias/Educación | Sans geométrica (Plus Jakarta) | Sans (Inter) | Azul/verde crecimiento + neutros | Estructurado, confiable, moderno |
| Estética/Belleza | Serif elegante (Cormorant) | Sans (Outfit) | Rosa empolvado/verde salvia + dorado | Premium, sensorial, aireado |
| Peluquerías | Sans con personalidad (Space Grotesk) | Sans (Inter) | Negro/blanco + acento dorado/cobre | Minimalista, editorial, chic |
| Empresas B2B | Sans profesional (Inter/Manrope) | Sans (Inter) | Azul navy + gris/blanco | Corporativo, trust-building, claro |
| Tech/Startups | Sans técnica (JetBrains Mono / Space Mono) | Sans (Inter) | Púrpura/indigo + dark mode | Innovador, técnico, bold |

## Comandos de Verificación Rápida

```bash
# Desarrollo
npm run dev              # Inicia servidor dev

# Calidad código
npm run lint             # ESLint
npm run typecheck        # tsc --noEmit
npm run format:check     # Prettier

# Build final
npm run build            # Vite build producción

# Preview build
npm run preview          # Sirve build producción local

# Análisis bundle (opcional)
npm run build && npx vite-bundle-analyzer
```

## Checklist de Entrega

Antes de considerar el proyecto completado:

- [ ] `DESIGN_DECISIONS.md` documentado y actualizado
- [ ] Diseño único, no genérico, alineado con brief
- [ ] Responsive verificado en 4 breakpoints + landscape
- [ ] 0 errores consola en dev
- [ ] `npm run lint` → 0 errores
- [ ] `npm run typecheck` → 0 errores
- [ ] `npm run build` → éxito sin warnings bloqueantes
- [ ] Lighthouse ≥ 90/95/90/90
- [ ] Accesibilidad WCAG 2.1 AA verificada
- [ ] Formularios funcionales con validación y feedback
- [ ] Imágenes optimizadas (WebP/AVIF, lazy loading, dimensiones)
- [ ] Componentes reutilizados, no duplicados
- [ ] No archivos modificados innecesariamente

## Referencias Técnicas

- **React 18+**: Concurrent features, Suspense, useId
- **Vite 5+**: HMR, build optimizado, plugin React SWC
- **Tailwind CSS 3.4+**: JIT, container queries, arbitrary values
- **class-variance-authority**: Variantes de componentes type-safe
- **tailwind-merge**: Merge inteligente de clases
- **lucide-react**: Iconos consistentes
- **react-hook-form + zod**: Formularios validados
- **framer-motion**: Animaciones performantes (si requerido)

## Notas para el Agente

> **REGLA DE ORO**: Si no has ejecutado una verificación (build, lint, test, responsive check), **NO digas que está hecho**. La honestidad técnica es innegociable.

> **ANTES DE CREAR**: Busca en `src/components/ui/`, `src/components/layout/`, `src/hooks/`, `src/lib/`. Reutiliza. Extiende. No dupliques.

> **DISEÑO DIFERENCIADO**: Si el cliente es una clínica dental, NO uses el mismo hero que para una peluquería. La tipografía, el espaciado, la jerarquía visual, la paleta — todo comunica. Diseña con intención.

> **RESPONSIVE REAL**: No confíes solo en `md:`/`lg:`. Abre DevTools. Toca el móvil. Verifica touch targets. Prueba formularios en teclado virtual.
