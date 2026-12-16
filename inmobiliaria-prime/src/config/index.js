// Main config entry point - Single source of truth for project configuration
// Import this in App.jsx and use getTheme() to get the active theme

import { theme as baseTheme, generateCSSVariables } from './theme';
import { themePresets, createTheme } from './themePresets';

// Active theme preset - CHANGE THIS to switch visual identity
// Options: 
//   'reformas'       - Reformas/Construcción (profesional, confianza)
//   'clinica'        - Clínicas dentales/médicas (limpio, clínico)
//   'estetica'       - Estética/Belleza (elegante, premium)
//   'restaurante'    - Restaurantes/Gastronomía (cálido, apetecible)
//   'academia'       - Academias/Educación (dinámico, moderno)
//   'gimnasio'       - Gimnasios/Fitness (enérgico, bold)
//   'inmobiliaria'   - Inmobiliarias (profesional, premium)
//   'despacho'       - Abogados/Consultoría (serio, autoritario)
//   'peluqueria'     - Peluquerías/Barberías (creativo, estiloso)
//   'taller'         - Talleres/Automotor (técnico, fiable)
//   'centrounas'     - Centros de uñas (delicado, femenino)
//   'cafeteria'      - Cafeterías/Bakery (acogedor, artesanal)
//   'hotel'          - Hoteles/Turismo (lujoso, aspiracional)
//   'ecommerce'      - E-commerce/Marcas (bold, conversión)
//   'startup'        - Startups Tech/SaaS (innovador, limpio)
const ACTIVE_PRESET = 'inmobiliaria';

// Optional: Dark mode support
const DARK_MODE_ENABLED = false;

// Create the active theme
export const theme = createTheme(ACTIVE_PRESET);

// Generate CSS variables string for injection into CSS
export const cssVariables = generateCSSVariables(theme);

// Dark mode CSS variables (if enabled)
export const darkModeCSSVariables = DARK_MODE_ENABLED 
  ? generateCSSVariables({
      ...theme,
      colors: {
        ...theme.colors,
        background: theme.colors.backgroundDark,
        surface: theme.colors.surfaceDark,
        text: theme.colors.textInverse,
        textLight: '#e5e7eb',
        textMuted: '#9ca3af',
        border: theme.colors.borderDark,
      },
    })
  : null;

// Export individual theme pieces for direct use in components
export const {
  colors,
  fonts,
  fontSizes,
  spacing,
  borderRadius,
  shadows,
  containers,
  breakpoints,
  transitions,
  zIndex,
  animations,
} = theme;

// Helper to get a theme value with fallback
export function getThemeValue(path, fallback = null) {
  const keys = path.split('.');
  let value = theme;
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return fallback;
    }
  }
  return value;
}

// Helper to create theme-aware class names
export function themeClass(base, variant) {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-light',
    secondary: 'bg-accent text-primary-dark hover:bg-accent-light',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    ghost: 'text-primary hover:bg-primary/10',
  };
  return base + ' ' + (variants[variant] || variants.primary);
}

// Available presets for reference
export const availablePresets = Object.keys(themePresets);

export default theme;