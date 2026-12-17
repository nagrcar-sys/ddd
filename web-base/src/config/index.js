// Main config entry point - Single source of truth for project configuration
import { generateCSSVariables } from './theme';
import { themePresets, createTheme } from './themePresets';

export { themePresets, createTheme, generateCSSVariables };

// Active theme preset - CHANGE THIS to switch visual identity.
// Available presets (no gimnasios/talleres):
//   'reformas'      - Reformas/ConstrucciÃ³n
//   'clinica'       - ClÃ­nica mÃ©dica/salud
//   'dental'        - ClÃ­nica dental
//   'fisioterapia'  - Fisioterapia/rehabilitaciÃ³n
//   'veterinaria'   - Veterinaria/mascotas
//   'estetica'      - EstÃ©tica/belleza premium
//   'peluqueria'    - PeluquerÃ­a/barberÃ­a
//   'centrounas'    - Centro de uÃ±as
//   'academia'      - Academia/formaciÃ³n
//   'restaurante'   - Restaurante/gastronomÃ­a
//   'cafeteria'     - CafeterÃ­a/panaderÃ­a
//   'hotel'         - Hotel/alojamiento
//   'inmobiliaria'  - Inmobiliaria
//   'despacho'      - Despacho/asesorÃ­a legal
//   'psicologia'    - PsicologÃ­a/terapia
//   'fotografia'    - FotografÃ­a/estudio creativo
//   'ecommerce'     - E-commerce/marca producto
//   'startup'       - Startup/SaaS
const ACTIVE_PRESET = 'reformas';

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
