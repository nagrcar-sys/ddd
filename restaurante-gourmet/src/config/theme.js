// Theme configuration - Define all visual design tokens here
// This file controls the complete visual identity of the project

export const theme = {
  // Color palette - Change these to completely transform the visual identity
  colors: {
    // Primary brand color - used for main CTAs, headers, active states
    primary: '#1e3a5f',
    primaryLight: '#2d5a8a',
    primaryDark: '#152d4a',
    
    // Accent color - used for secondary CTAs, highlights, decorative elements
    accent: '#c49a6c',
    accentLight: '#d4b08a',
    accentDark: '#a67c52',
    
    // Surface colors
    surface: '#f8f9fa',
    surfaceDark: '#e8eaed',
    background: '#ffffff',
    backgroundDark: '#f0f2f5',
    
    // Text colors
    text: '#1a1a2e',
    textLight: '#3a3a4e',
    textMuted: '#6b7280',
    textInverse: '#ffffff',
    
    // Semantic colors
    success: '#10b981',
    successLight: '#34d399',
    warning: '#f59e0b',
    warningLight: '#fbbf24',
    error: '#ef4444',
    errorLight: '#f87171',
    info: '#3b82f6',
    infoLight: '#60a5fa',
    
    // Border colors
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    borderDark: '#d1d5db',
  },
  
  // Typography
  fonts: {
    sans: "'Inter', system-ui, sans-serif",
    heading: "'Playfair Display', Georgia, serif",
    mono: "'JetBrains Mono', monospace",
  },
  
  // Font sizes - fluid scale using clamp
  fontSizes: {
    xs: 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
    sm: 'clamp(0.875rem, 0.825rem + 0.25vw, 1rem)',
    base: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',
    lg: 'clamp(1.125rem, 1.05rem + 0.375vw, 1.25rem)',
    xl: 'clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem)',
    '2xl': 'clamp(1.5rem, 1.35rem + 0.75vw, 2rem)',
    '3xl': 'clamp(1.875rem, 1.6rem + 1.375vw, 2.5rem)',
    '4xl': 'clamp(2.25rem, 1.9rem + 1.75vw, 3rem)',
    '5xl': 'clamp(3rem, 2.5rem + 2.5vw, 4rem)',
    '6xl': 'clamp(3.75rem, 3rem + 3.75vw, 5rem)',
    '7xl': 'clamp(4.5rem, 3.5rem + 5vw, 6rem)',
  },
  
  // Spacing scale
  spacing: {
    0: '0',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    32: '8rem',
  },
  
  // Border radius
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    DEFAULT: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    full: '9999px',
  },
  
  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  },
  
  // Container max widths
  containers: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1440px',
    full: '100%',
  },
  
  // Breakpoints
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  // Transitions
  transitions: {
    fast: '150ms ease',
    DEFAULT: '200ms ease',
    slow: '300ms ease',
    slower: '500ms ease',
  },
  
  // Z-index scale
  zIndex: {
    hide: -1,
    base: 0,
    dropdown: 100,
    sticky: 200,
    fixed: 300,
    modalBackdrop: 400,
    modal: 500,
    popover: 600,
    tooltip: 700,
    toast: 800,
  },
  
  // Animation durations
  animations: {
    fadeIn: '0.6s ease-out',
    slideUp: '0.6s ease-out',
    slideInLeft: '0.6s ease-out',
    slideInRight: '0.6s ease-out',
    scaleIn: '0.3s ease-out',
  },
};

// Helper to generate CSS variables from theme
export function generateCSSVariables(theme) {
  const cssVars = [];
  
  // Colors
  Object.entries(theme.colors).forEach(([key, value]) => {
    cssVars.push(`  --color-${key}: ${value};`);
  });
  
  // Fonts
  Object.entries(theme.fonts).forEach(([key, value]) => {
    cssVars.push(`  --font-${key}: ${value};`);
  });
  
  // Font sizes
  Object.entries(theme.fontSizes).forEach(([key, value]) => {
    cssVars.push(`  --font-size-${key}: ${value};`);
  });
  
  // Spacing
  Object.entries(theme.spacing).forEach(([key, value]) => {
    cssVars.push(`  --spacing-${key}: ${value};`);
  });
  
  // Border radius
  Object.entries(theme.borderRadius).forEach(([key, value]) => {
    cssVars.push(`  --radius-${key}: ${value};`);
  });
  
  // Shadows
  Object.entries(theme.shadows).forEach(([key, value]) => {
    cssVars.push(`  --shadow-${key}: ${value};`);
  });
  
  // Containers
  Object.entries(theme.containers).forEach(([key, value]) => {
    cssVars.push(`  --container-${key}: ${value};`);
  });
  
  // Transitions
  Object.entries(theme.transitions).forEach(([key, value]) => {
    cssVars.push(`  --transition-${key}: ${value};`);
  });
  
  // Z-index
  Object.entries(theme.zIndex).forEach(([key, value]) => {
    cssVars.push(`  --z-${key}: ${value};`);
  });
  
  return `:root {\n${cssVars.join('\n')}\n}`;
}

// Export default theme for direct use
export default theme;