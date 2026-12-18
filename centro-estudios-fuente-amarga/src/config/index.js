// Main config entry point - Single source of truth for project configuration
import { generateCSSVariables } from './theme';
import { themePresets, createTheme } from './themePresets';

export { themePresets, createTheme, generateCSSVariables };

// Active theme preset - CHANGE THIS to switch visual identity.
// Available presets:
//   'reformas'      - Reformas/Construcción
//   'clinica'       - Clínica médica/salud
//   'dental'        - Clínica dental
//   'fisioterapia'  - Fisioterapia/rehabilitación
//   'veterinaria'   - Veterinaria/mascotas
//   'estetica'      - Estética/belleza premium
//   'peluqueria'    - Peluquería/barbería
//   'centrounas'    - Centro de uñas
//   'academia'      - Academia/formación (base)
//   'restaurante'   - Restaurante/gastronomía
//   'cafeteria'     - Cafetería/panadería
//   'hotel'         - Hotel/alojamiento
//   'inmobiliaria'  - Inmobiliaria
//   'despacho'      - Despacho/asesoría legal
//   'psicologia'    - Psicología/terapia
//   'fotografia'    - Fotografía/estudio creativo
//   'ecommerce'     - E-commerce/marca producto
//   'startup'       - Startup/SaaS
const ACTIVE_PRESET = 'academia';

// Identidad oficial Academia Fuenteamarga: azul marino + naranja.
export const theme = createTheme(ACTIVE_PRESET, {
  colors: {
    primary: '#0B2D71',
    primaryLight: '#1A4594',
    primaryDark: '#082257',
    accent: '#F5821F',
    accentLight: '#FFA44D',
    accentDark: '#D96C0A',
    surface: '#F8FAFC',
    surfaceDark: '#EEF3F8',
    background: '#FFFFFF',
    backgroundDark: '#F8FAFC',
    text: '#10203A',
    textLight: '#2C3E57',
    textMuted: '#5F7085',
    textInverse: '#FFFFFF',
    success: '#2f855a',
    warning: '#F5821F',
    error: '#c53030',
    info: '#1A4594',
  },
});

export const cssVariables = generateCSSVariables(theme);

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
  layout,
} = theme;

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

export const availablePresets = Object.keys(themePresets);

export default theme;
