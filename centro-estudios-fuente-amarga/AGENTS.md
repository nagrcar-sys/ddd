# AGENTS.md — Instrucciones Permanentes para Codex

Este archivo contiene las instrucciones que Codex debe seguir en **todos** los proyectos derivados de web-base.

---

## 🎯 PRINCIPIOS FUNDAMENTALES

### 1. Inspecciona el Briefing ANTES de Desarrollar
- Lee `CLIENT_BRIEF.md` completo antes de escribir una sola línea de código.
- No asumas valores por defecto sin confirmar.
- Si falta información, pregunta antes de inventar.

### 2. No Asumas que Todas las Webs Tienen el Mismo Diseño
- El sector, público y objetivos dictan la estética.
- Una clínica dental ≠ Una peluquería ≠ Un taller.
- Usa `themePresets` como base, personaliza desde ahí.

### 3. Diseña en Función del Cliente, No de la Plantilla
- La plantilla es técnica, no visual.
- Colores, tipografías, espaciados, radios, sombras → todo configurable.
- Si el briefing pide "minimalista", reduce sombras y radios.
- Si pide "premium", aumenta contraste y usa serif en headings.

### 4. Prioriza Identidad Visual Coherente
- Un solo `theme` por proyecto (en `src/config/index.js`).
- No mezcles presets sin razón.
- CSS variables = única fuente de verdad visual.

---

## 🧱 ARQUITECTURA Y CÓDIGO

### 5. Usa Componentes Reutilizables Cuando Tenga Sentido
- `src/components/ui/` → Botones, Cards, Inputs, Containers (genéricos).
- `src/components/layout/` → Header, Footer (estructura).
- `src/sections/` → Hero, Services, Gallery, etc. (secciones de negocio).
- No crees componentes excesivamente genéricos (difíciles de usar).
- No dupliques lógica: extrae a `src/lib/` o `src/hooks/`.

### 6. Separa Contenido de Presentación
- **Datos** → `src/data/businessConfig.js` (ÚNICO lugar para editar contenido).
- **Componentes** → Reciben `config` como prop.
- **Tema** → `src/config/theme.js` + presets.
- NUNCA hardcodees textos, colores o imágenes en componentes.

### 7. Mantén Responsive Design
- Mobile-first siempre.
- Breakpoints: `sm:640`, `md:768`, `lg:1024`, `xl:1280`, `2xl:1536`.
- Testea en: móvil (<640), tablet (640-1024), desktop (>1024).
- No desbordamientos horizontales jamás.

### 8. Mantén Accesibilidad (WCAG AA)
- HTML semántico (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`).
- ARIA labels en elementos interactivos.
- Navegación por teclado completa (Tab, Escape, Enter, Espacio).
- Contraste mínimo 4.5:1 (texto), 3:1 (elementos UI).
- Focus visible en TODOS los elementos interactivos.
- Alt text en imágenes (vacío si decorativa).
- Labels asociados en formularios (`htmlFor` / `id`).

---

## ⚠️ REGLAS ESTRICTAS - NO VIOLAR

### 9. Comprueba Imports y Exports
- `import X from` → `export default X`
- `import { X } from` → `export const X` / `export function X`
- Verifica que el archivo exporta lo que importas.
- Ejecuta `npm run build` para validar.

### 10. Evita Errores JSX
- Template literals: `` `${var}` `` NO `"${var}"`
- Expresiones en JSX: `{expression}` NO `{ expression }` con barras extrañas.
- Self-closing tags: `<Component />` NO `<Component></Component>` si no hay children.
- Atributos booleanos: `disabled` NO `disabled={true}` (aunque ambos funcionan).

### 11. Verifica Iconos Importados
- `lucide-react` tree-shakeable: solo importa lo que uses.
- `import { IconName } from 'lucide-react'` → verifica en docs que existe.
- NO inventes nombres de iconos (ej. `Tool` no existe, usa `Hammer`).

### 12. No Uses Clases Tailwind Inexistentes
- Usa `@utility` en CSS para clases personalizadas.
- No inventes `btn-primary` si no está definido.
- Verifica en `src/index.css` qué utilities existen.

### 13. No Inventes Información Empresarial
- NO crees testimonios falsos sin marcar `ficticio: true`.
- NO inventes certificaciones, premios, años de experiencia.
- NO pongas direcciones, teléfonos, emails ficticios.
- Si no hay datos reales → deja campo vacío o usa placeholder genérico.

### 14. No Afirmes Funcionalidad Sin Implementar
- "El formulario envía emails" → solo si hay endpoint real.
- "El chat funciona" → solo si hay integración real.
- "SEO optimizado" → solo si meta tags, sitemap, structured data están.
- Distingue claramente: **Demo** vs **Producción**.

### 15. Ejecuta Compilación Cuando Sea Posible
- `npm run build` después de cambios significativos.
- Si falla → lee el error, corrige, vuelve a ejecutar.
- No declares "listo" sin build exitoso (o error de sandbox conocido).

### 16. Informa Errores Reales Sin Ocultarlos
- Si el build falla por sandbox → dilo: "Fallo por restricción de sandbox, código OK".
- Si hay error de sintaxis → muestra el error y la línea.
- Si falta dependencia → dilo.
- No finjas que compila si no se ejecutó.

---

## 🔄 FLUJO DE TRABAJO ESTÁNDAR

### Para Nuevo Cliente:
1. `cp -r web-base nuevo-cliente`
2. Edita `CLIENT_BRIEF.md` con datos del cliente
3. Ejecuta agente con prompt maestro
4. Agente genera `src/data/businessConfig.js` y actualiza `src/config/index.js`
5. `npm install && npm run dev`
6. Revisa en localhost:5173
7. Itera con feedback del cliente
8. `npm run build` → deploy `dist/`

### Para Cambios en Cliente Existente:
1. Edita `src/data/businessConfig.js` (contenido)
2. Edita `src/config/index.js` (tema/preset)
3. Edita `src/index.css` (utilities/componentes globales)
4. HMR recarga en caliente
5. `npm run build` → redeploy

---

## 📁 ESTRUCTURA DE ARCHIVOS CLAVE

```
web-base/
├── CLIENT_BRIEF.md          # ← LLENAR ESTE ARCHIVO
├── AGENTS.md                # ← ESTE ARCHIVO (no tocar)
├── src/
│   ├── config/
│   │   ├── index.js         # Tema activo + CSS variables
│   │   ├── theme.js         # Tema base + generador CSS vars
│   │   └── themePresets.js  # Presets por sector
│   ├── data/
│   │   └── businessConfig.js # ← TODO EL CONTENIDO AQUÍ
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── ServicesBenefits.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   └── index.js
│   ├── components/
│   │   ├── ui/              # Button, Card, Container, Input
│   │   └── layout/          # Header, Footer
│   ├── App.jsx              # Ensambla secciones desde config
│   ├── main.jsx
│   └── index.css            # Tailwind v4 + utilities
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 COMANDOS ÚTILES

```bash
# Desarrollo
npm run dev          # localhost:5173 con HMR

# Producción
npm run build        # Genera dist/
npm run preview      # Preview dist/ en localhost:4173

# Limpieza
rm -rf node_modules dist package-lock.json && npm install
```

---

## 📝 NOTAS PARA EL AGENTE

- Este archivo (`AGENTS.md`) es **inmutable** para el agente. No lo modifiques.
- `CLIENT_BRIEF.md` **sí se modifica** por proyecto.
- `src/data/businessConfig.js` se **regenera** por proyecto.
- `src/config/index.js` se **ajusta** por proyecto (cambiar `ACTIVE_PRESET`).
- Los componentes en `src/sections/` y `src/components/ui/` son **reutilizables** y no deben tocarse salvo para fix bugs o añadir features globales.

---

**Última actualización**: 2026-12-03
**Versión web-base**: 1.0.0