import { generateCSSVariables } from './theme';
import { themePresets, createTheme } from './themePresets';

export { themePresets, createTheme, generateCSSVariables };

// Base neutro; la identidad real se define en overrides para aislar este proyecto.
const ACTIVE_PRESET = 'academia';

const overrides = {
  colors: {
    primary: '#23463F',       // verde bosque profundo
    primaryLight: '#2F5C53',
    primaryDark: '#17312C',
    accent: '#C89A62',        // ámbar cálido suave
    accentLight: '#D9B78A',
    accentDark: '#9C6F3D',
    surface: '#F7F3EA',       // crema suave
    surfaceDark: '#EFE8DA',
    background: '#FFFCF7',    // marfil luminoso
    backgroundDark: '#F6F1E7',
    text: '#1F332F',
    textLight: '#3C524D',
    textMuted: '#667874',
    textInverse: '#FFFFFF',
    border: '#E4DDD0',
    borderLight: '#EEE8DD',
    borderDark: '#CFC5B3',
    success: '#3C7A62',
    warning: '#C89A62',
    error: '#B85C4F',
    info: '#2F5C53',
  },
  fonts: {
    sans: "'Source Sans 3', system-ui, -apple-system, sans-serif",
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
    sm: '0 1px 2px 0 rgb(35 70 63 / 0.05)',
    DEFAULT: '0 10px 28px -18px rgb(35 70 63 / 0.16)',
    md: '0 16px 36px -20px rgb(35 70 63 / 0.18)',
    lg: '0 24px 52px -24px rgb(35 70 63 / 0.22)',
    xl: '0 30px 64px -28px rgb(35 70 63 / 0.24)',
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
