// Main config entry point - Single source of truth for project configuration
// Import this in App.jsx and use getTheme() to get the active theme

import { theme as baseTheme, generateCSSVariables } from './theme';
import { themePresets, createTheme } from './themePresets';

// Active theme preset - CHANGE THIS to switch visual identity
// Options: 'reformas', 'clinica', 'estetica', 'restaurante', 'academia', 'gimnasio', 'inmobiliaria', 'despacho', 'peluqueria', 'taller'
const ACTIVE_PRESET = 'clinica';

// Create the active theme
export const theme = createTheme(ACTIVE_PRESET);

// Generate CSS variables string for injection into CSS
export const cssVariables = generateCSSVariables(theme);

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
  return `${base} ${variants[variant] || variants.primary}`;
}

// Available presets for reference
export const availablePresets = Object.keys(themePresets);

export default theme;
