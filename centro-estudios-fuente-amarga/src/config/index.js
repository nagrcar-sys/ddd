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
//   'academia'      - Academia/formación (activo)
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

export const theme = createTheme(ACTIVE_PRESET);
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
