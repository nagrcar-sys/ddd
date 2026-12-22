// Configuración visual aislada de Parque Infantil Arcoiris.
// Se apoya en el preset `academia` sin modificar web-base ni sus presets compartidos.
import { generateCSSVariables } from './theme';
import { themePresets, createTheme } from './themePresets';

export { themePresets, createTheme, generateCSSVariables };

const ACTIVE_PRESET = 'academia';

// Identidad 2026: marfil cálido, azul petróleo y acento ámbar muy contenido.
// Acentos arcoíris (ámbar, menta, coral) se usan solo en detalles de 1px y badges discretos.
// `createTheme` de web-base no acepta overrides: se fusionan aquí para no modificar el preset compartido.
const overrides = {
  colors: {
    primary: '#0F3D4C',
    primaryLight: '#1A586A',
    primaryDark: '#092B36',
    accent: '#C98238',
    accentLight: '#DCA062',
    accentDark: '#9A5C1F',
    surface: '#F8F4EC',
    surfaceDark: '#EFE9DE',
    background: '#FFFDF8',
    backgroundDark: '#F6F1E8',
    text: '#132E37',
    textLight: '#2A4953',
    textMuted: '#5B737B',
    textInverse: '#FFFFFF',
    border: '#E4DCCF',
    borderLight: '#F0EAE0',
    borderDark: '#CFC4B4',
    success: '#2F7A5A',
    warning: '#C98238',
    error: '#B44C3E',
    info: '#1A586A',
  },
  fonts: {
    sans: "'DM Sans', system-ui, -apple-system, sans-serif",
    heading: "'Fraunces', Georgia, serif",
    mono: "'JetBrains Mono', monospace",
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    DEFAULT: '0.5rem',
    md: '0.625rem',
    lg: '0.875rem',
    xl: '1.125rem',
    '2xl': '1.5rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(15 61 76 / 0.05)',
    DEFAULT: '0 8px 24px -14px rgb(15 61 76 / 0.14)',
    md: '0 14px 32px -16px rgb(15 61 76 / 0.16)',
    lg: '0 20px 44px -20px rgb(15 61 76 / 0.20)',
    xl: '0 28px 60px -26px rgb(15 61 76 / 0.24)',
    none: 'none',
  },
};

const base = createTheme(ACTIVE_PRESET);

export const theme = {
  ...base,
  ...overrides,
  colors: { ...base.colors, ...overrides.colors },
  fonts: { ...base.fonts, ...overrides.fonts },
  borderRadius: { ...base.borderRadius, ...overrides.borderRadius },
  shadows: { ...base.shadows, ...overrides.shadows },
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
