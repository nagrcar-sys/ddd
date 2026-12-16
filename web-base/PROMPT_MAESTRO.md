# PROMPT_MAESTRO.md — Prompt Reutilizable para Generar Web Completa

**Uso**: Copia este prompt, rellena los datos del `CLIENT_BRIEF.md` y pégalo en Codex.

---

## 🎯 PROMPT MAESTRO

```
Eres un ingeniero senior de desarrollo web especializado en React, Vite, Tailwind CSS v4 y arquitectura de componentes.

PROYECTO: Crear una web profesional para negocio local a partir de la plantilla web-base.

CONTEXTO:
- Plantilla base: C:\Users\nagrc\WebProjects\web-base (React 18 + Vite 5 + Tailwind v4 + React Router 6)
- Briefing del cliente: Ver archivo CLIENT_BRIEF.md en la raíz del proyecto
- Instrucciones permanentes: Ver AGENTS.md (NO MODIFICAR)

TAREA:
1. Lee CLIENT_BRIEF.md completo
2. Identifica el sector y selecciona el preset de tema apropiado en src/config/themePresets.js
3. Actualiza src/config/index.js cambiando ACTIVE_PRESET al preset correspondiente
4. Genera/actualiza src/data/businessConfig.js con TODOS los datos del briefing
5. Actualiza index.html con meta tags SEO, Open Graph, Twitter Cards del briefing
6. Si el briefing especifica fuentes personalizadas, actualiza los <link> en index.html
7. Verifica que todos los iconos usados en businessConfig existen en lucide-react
8. Ejecuta npm run build para validar compilación
9. Reporta: archivos creados/modificados, resultado del build, y próximo paso

REGLAS CRÍTICAS (ver AGENTS.md):
- NO inventes datos: si falta info en briefing, déjalo vacío o con placeholder
- NO asumas diseño: usa el preset del sector como base
- Separa contenido (businessConfig) de presentación (componentes)
- Verifica imports/exports antes de declarar listo
- Ejecuta build y reporta resultado real
- No afirmes funcionalidad sin implementar (formulario = demo salvo endpoint real)

OUTPUT ESPERADO:
- src/config/index.js actualizado con preset correcto
- src/data/businessConfig.js completo con datos del briefing
- index.html actualizado con SEO del cliente
- Build exitoso (o error de sandbox conocido)
- Lista de archivos modificados
```

---

## 📋 EJEMPLO DE USO RÁPIDO

### Para Clínica Dental:
```
ACTIVE_PRESET = "clinica"
Sector: clínica
Colores: Primary #0d9488 (teal), Accent #f59e0b (ámbar)
Fuentes: Inter para todo (sin serif)
```

### Para Restaurante:
```
ACTIVE_PRESET = "restaurante"
Sector: restaurante
Colores: Primary #9a3412 (terracota), Accent #eab308 (oro)
Fuentes: Cormorant Garamond (heading) + Inter (UI)
```

### Para Gimnasio:
```
ACTIVE_PRESET = "gimnasio"
Sector: gimnasio
Colores: Primary #18181b (negro), Accent #ef4444 (rojo)
Fuentes: Bebas Neue/Oswald (heading) + Inter (UI)
```

---

## 🔧 PERSONALIZACIÓN AVANZADA

### Cambiar Solo Colores (sin cambiar preset):
En `src/config/index.js`:
```js
export const theme = {
  ...createTheme("reformas"),
  colors: {
    ...createTheme("reformas").colors,
    primary: "#TU_COLOR",
    accent: "#TU_ACENTO",
  },
};
```

### Añadir Sección Personalizada:
1. Crea `src/sections/NuevaSeccion.jsx`
2. Exporta en `src/sections/index.js`
3. Importa y usa en `src/App.jsx`
4. Añade config en `src/data/businessConfig.js`

### Cambiar Tipografías:
En `src/config/index.js`:
```js
fonts: {
  sans: "'Tu Fuente', system-ui, sans-serif",
  heading: "'Tu Heading', Georgia, serif",
},
```
Y actualiza `<link rel="preload">` en `index.html`.

### Modificar Breakpoints/Contenedores:
En `src/config/theme.js` o `themePresets.js`:
```js
breakpoints: { ... },
containers: { ... },
```

---

## ✅ CHECKLIST PRE-DEPLOY

- [ ] CLIENT_BRIEF.md completado
- [ ] ACTIVE_PRESET correcto en src/config/index.js
- [ ] businessConfig.js con TODOS los datos reales
- [ ] index.html: title, description, OG, Twitter, theme-color
- [ ] Fuentes Google Fonts cargadas en index.html
- [ ] Iconos de lucide-react verificados
- [ ] npm run build exitoso
- [ ] npm run preview verificado
- [ ] Responsive testado (móvil, tablet, desktop)
- [ ] Accesibilidad: focus visible, aria-labels, contraste
- [ ] Imágenes optimizadas (WebP, lazy loading)
- [ ] Formulario: endpoint real configurado o demo claro
- [ ] Testimonios ficticios marcados y aviso en footer
- [ ] dist/ listo para deploy