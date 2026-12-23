// Main config entry point - Single source of truth for project configuration
import { generateCSSVariables } from './theme';
import { themePresets, createTheme } from './themePresets';

export { themePresets, createTheme, generateCSSVariables };

// Active theme preset - CHANGE THIS to switch visual identity.
const ACTIVE_PRESET = 'academia';

// Identidad oficial Centro de Estudios Fuenteamarga: azul profundo + naranja corporativo.
// Sistema 2026: superficies cálidas estratificadas, editorial humano, contraste alto y ritmo amplio.
const baseTheme = createTheme(ACTIVE_PRESET);

const themeOverrides = {
  colors: {
    primary: '#0B2D71',
    primaryLight: '#1A4594',
    primaryDark: '#082257',
    accent: '#F5821F',
    accentLight: '#FFA44D',
    accentDark: '#B45309',
    surface: '#FAF8F5',
    surfaceDark: '#F1EEEA',
    background: '#FFFCF9',
    backgroundDark: '#F7F4EF',
    text: '#10203A',
    textLight: '#2C3E57',
    textMuted: '#5F7085',
    textInverse: '#FFFFFF',
    border: '#E7E1D9',
    borderLight: '#EFEBE5',
    borderDark: '#D8D0C5',
    success: '#2f855a',
    warning: '#F5821F',
    error: '#c53030',
    info: '#1A4594',
  },
  fonts: {
    sans: "'DM Sans', system-ui, -apple-system, sans-serif",
    heading: "'Fraunces', Georgia, serif",
    brand: "'Fredoka', 'Nunito', 'Poppins', system-ui, sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    DEFAULT: '0.5rem',
    md: '0.625rem',
    lg: '0.875rem',
    xl: '1.25rem',
    '2xl': '1.75rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(16 32 58 / 0.04)',
    DEFAULT: '0 8px 24px -12px rgb(16 32 58 / 0.10)',
    md: '0 12px 30px -14px rgb(16 32 58 / 0.14)',
    lg: '0 20px 44px -18px rgb(16 32 58 / 0.16)',
    xl: '0 28px 60px -24px rgb(16 32 58 / 0.20)',
    none: 'none',
  },
};

// createTheme() solo aplica el preset; fusionamos aquí los overrides del proyecto
// para que colores, tipografías (Fraunces + DM Sans), radios y sombras sean los definitivos.
export const theme = {
  ...baseTheme,
  ...themeOverrides,
  layout: baseTheme.layout,
  colors: { ...baseTheme.colors, ...themeOverrides.colors },
  fonts: { ...baseTheme.fonts, ...themeOverrides.fonts },
  borderRadius: { ...baseTheme.borderRadius, ...themeOverrides.borderRadius },
  shadows: { ...baseTheme.shadows, ...themeOverrides.shadows },
};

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
