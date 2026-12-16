// Theme presets for different sectors
// Each preset defines a complete visual identity

import { theme as baseTheme } from './theme';

export const themePresets = {
  // Reformas / Construccion - Professional, trustworthy, solid
  reformas: {
    name: 'Reformas',
    colors: {
      primary: '#1e3a5f',
      primaryLight: '#2d5a8a',
      primaryDark: '#152d4a',
      accent: '#c49a6c',
      accentLight: '#d4b08a',
      accentDark: '#a67c52',
      surface: '#f8f9fa',
      background: '#ffffff',
      text: '#1a1a2e',
      textMuted: '#6b7280',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Playfair Display', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
  },

  // Clinica Dental / Medica - Clean, clinical, trustworthy
  clinica: {
    name: 'Clinica',
    colors: {
      primary: '#0d9488',
      primaryLight: '#14b8a6',
      primaryDark: '#0f766e',
      accent: '#f59e0b',
      accentLight: '#fbbf24',
      accentDark: '#d97706',
      surface: '#f0fdfa',
      background: '#ffffff',
      text: '#1a1a2e',
      textMuted: '#525252',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Inter', system-ui, sans-serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
      lg: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    },
  },

  // Estetica / Belleza - Elegant, sophisticated, premium
  estetica: {
    name: 'Estetica',
    colors: {
      primary: '#7c3aed',
      primaryLight: '#8b5cf6',
      primaryDark: '#6d28d9',
      accent: '#ec4899',
      accentLight: '#f472b6',
      accentDark: '#db2777',
      surface: '#faf5ff',
      background: '#ffffff',
      text: '#1a1a2e',
      textMuted: '#6b7280',
    },
    fonts: {
      sans: "'DM Sans', system-ui, sans-serif",
      heading: "'Playfair Display', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.75rem',
      lg: '1rem',
      xl: '1.5rem',
    },
    shadows: {
      DEFAULT: '0 4px 14px 0 rgb(124 58 237 / 0.15)',
      lg: '0 10px 25px -3px rgb(124 58 237 / 0.2)',
    },
  },

  // Restaurante / Gastronomia - Warm, appetizing, inviting
  restaurante: {
    name: 'Restaurante',
    colors: {
      primary: '#9a3412',
      primaryLight: '#c2410c',
      primaryDark: '#7c2d12',
      accent: '#eab308',
      accentLight: '#facc15',
      accentDark: '#ca8a04',
      surface: '#fffbeb',
      background: '#fefce8',
      text: '#1a1a2e',
      textMuted: '#78716c',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Cormorant Garamond', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 4px 6px -1px rgb(154 52 18 / 0.15)',
      lg: '0 10px 15px -3px rgb(154 52 18 / 0.2)',
    },
  },

  // Academia / Educacion - Limpia, cercana y de confianza
  academia: {
    name: 'Academia',
    colors: {
      primary: '#1e5a8a',
      primaryLight: '#2f7fb8',
      primaryDark: '#123c5e',
      accent: '#f0b35b',
      accentLight: '#f7cb84',
      accentDark: '#c78a3b',
      surface: '#f4f9fd',
      background: '#ffffff',
      text: '#1a1a2e',
      textMuted: '#526b80',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Inter', system-ui, sans-serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 4px 6px -1px rgb(30 90 138 / 0.12)',
      lg: '0 10px 18px -3px rgb(30 90 138 / 0.16)',
    },
  },

  // Gimnasio / Fitness - Energetic, bold, motivational
  gimnasio: {
    name: 'Gimnasio',
    colors: {
      primary: '#18181b',
      primaryLight: '#27272a',
      primaryDark: '#09090b',
      accent: '#ef4444',
      accentLight: '#f87171',
      accentDark: '#dc2626',
      surface: '#fafafa',
      background: '#ffffff',
      text: '#09090b',
      textMuted: '#525252',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Bebas Neue', 'Oswald', sans-serif",
    },
    borderRadius: {
      DEFAULT: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
    },
    shadows: {
      DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.2)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.3)',
    },
  },

  // Inmobiliaria - Professional, trustworthy, premium
  inmobiliaria: {
    name: 'Inmobiliaria',
    colors: {
      primary: '#1e293b',
      primaryLight: '#334155',
      primaryDark: '#0f172a',
      accent: '#f59e0b',
      accentLight: '#fbbf24',
      accentDark: '#d97706',
      surface: '#f8fafc',
      background: '#ffffff',
      text: '#0f172a',
      textMuted: '#475569',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Playfair Display', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
  },

  // Despacho profesional / Abogados - Serious, authoritative, classic
  despacho: {
    name: 'Despacho',
    colors: {
      primary: '#111827',
      primaryLight: '#1f2937',
      primaryDark: '#030712',
      accent: '#92400e',
      accentLight: '#b45309',
      accentDark: '#78350f',
      surface: '#f9fafb',
      background: '#ffffff',
      text: '#111827',
      textMuted: '#374151',
    },
    fonts: {
      sans: "'Source Sans Pro', system-ui, sans-serif",
      heading: "'Merriweather', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
    },
    shadows: {
      DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
      lg: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    },
  },

  // Peluqueria / Barbershop - Creative, stylish, personal
  peluqueria: {
    name: 'Peluquería',
    colors: {
      primary: '#374151',
      primaryLight: '#4b5563',
      primaryDark: '#1f2937',
      accent: '#e11d48',
      accentLight: '#f43f5e',
      accentDark: '#be123c',
      surface: '#fafafa',
      background: '#ffffff',
      text: '#111827',
      textMuted: '#525252',
    },
    fonts: {
      sans: "'DM Sans', system-ui, sans-serif",
      heading: "'Playfair Display', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.75rem',
      lg: '1rem',
      xl: '1.5rem',
    },
    shadows: {
      DEFAULT: '0 4px 14px 0 rgb(225 29 72 / 0.15)',
      lg: '0 10px 25px -3px rgb(225 29 72 / 0.2)',
    },
  },

  // Taller / Automotor - Technical, reliable, industrial
  taller: {
    name: 'Taller',
    colors: {
      primary: '#1f2937',
      primaryLight: '#374151',
      primaryDark: '#111827',
      accent: '#ea580c',
      accentLight: '#fb923c',
      accentDark: '#c2410c',
      surface: '#fafafa',
      background: '#ffffff',
      text: '#111827',
      textMuted: '#525252',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Inter', system-ui, sans-serif",
    },
    borderRadius: {
      DEFAULT: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
    },
    shadows: {
      DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.15)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.2)',
    },
  },

  // 11. Centro de unas y belleza - Delicate, feminine, trendy
  centrounas: {
    name: 'Centro de Unas',
    colors: {
      primary: '#be185d',
      primaryLight: '#db2777',
      primaryDark: '#9d174d',
      accent: '#f472b6',
      accentLight: '#f9a8d4',
      accentDark: '#ec4899',
      surface: '#fdf2f8',
      background: '#fffafc',
      text: '#1a1a2e',
      textMuted: '#6b7280',
    },
    fonts: {
      sans: "'DM Sans', system-ui, sans-serif",
      heading: "'Cormorant Garamond', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    shadows: {
      DEFAULT: '0 4px 14px 0 rgb(190 24 93 / 0.15)',
      lg: '0 10px 25px -3px rgb(190 24 93 / 0.2)',
    },
  },

  // 12. Cafeteria y Bakery - Cozy, artisanal, warm
  cafeteria: {
    name: 'Cafeteria',
    colors: {
      primary: '#6f4e37',
      primaryLight: '#8b6914',
      primaryDark: '#4a3424',
      accent: '#d4a574',
      accentLight: '#e4c49a',
      accentDark: '#c4956a',
      surface: '#fdf8f3',
      background: '#faf6f1',
      text: '#2d1f12',
      textMuted: '#78716c',
    },
    fonts: {
      sans: "'DM Sans', system-ui, sans-serif",
      heading: "'Playfair Display', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.75rem',
      lg: '1rem',
      xl: '1.5rem',
    },
    shadows: {
      DEFAULT: '0 4px 12px 0 rgb(111 78 55 / 0.12)',
      lg: '0 12px 24px -4px rgb(111 78 55 / 0.18)',
    },
  },

  // 13. Hotel y Turismo - Luxurious, aspirational, serene
  hotel: {
    name: 'Hotel y Turismo',
    colors: {
      primary: '#1c1917',
      primaryLight: '#292524',
      primaryDark: '#0c0a09',
      accent: '#c4a35a',
      accentLight: '#d4b87a',
      accentDark: '#b4934a',
      surface: '#fafaf9',
      background: '#ffffff',
      text: '#1c1917',
      textMuted: '#57534e',
    },
    fonts: {
      sans: "'DM Sans', system-ui, sans-serif",
      heading: "'Playfair Display', Georgia, serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 4px 20px -4px rgb(0 0 0 / 0.1)',
      lg: '0 20px 40px -12px rgb(0 0 0 / 0.15)',
    },
  },

  // 14. E-commerce y Marca de Productos - Bold, conversion-focused, modern
  ecommerce: {
    name: 'E-commerce',
    colors: {
      primary: '#0f172a',
      primaryLight: '#1e293b',
      primaryDark: '#020617',
      accent: '#f97316',
      accentLight: '#fb923c',
      accentDark: '#ea580c',
      surface: '#f8fafc',
      background: '#ffffff',
      text: '#0f172a',
      textMuted: '#475569',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Inter', system-ui, sans-serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 4px 6px -1px rgb(15 23 42 / 0.1)',
      lg: '0 10px 20px -4px rgb(15 23 42 / 0.15)',
    },
  },

  // 15. Startup Tecnologica y SaaS - Innovative, clean, product-led
  startup: {
    name: 'Startup Tech',
    colors: {
      primary: '#312e81',
      primaryLight: '#4338ca',
      primaryDark: '#1e1b4b',
      accent: '#06b6d4',
      accentLight: '#22d3ee',
      accentDark: '#0891b2',
      surface: '#f8fafc',
      background: '#ffffff',
      text: '#0f172a',
      textMuted: '#64748b',
    },
    fonts: {
      sans: "'Inter', system-ui, sans-serif",
      heading: "'Space Grotesk', 'Inter', system-ui, sans-serif",
    },
    borderRadius: {
      DEFAULT: '0.5rem',
      lg: '0.75rem',
      xl: '1rem',
    },
    shadows: {
      DEFAULT: '0 4px 14px 0 rgb(49 46 129 / 0.12)',
      lg: '0 12px 28px -4px rgb(49 46 129 / 0.18)',
    },
  },
};

// Function to merge a preset with the base theme
export function createTheme(presetName = 'reformas') {
  const preset = themePresets[presetName] || themePresets.reformas;
  
  return {
    ...baseTheme,
    ...preset,
    colors: {
      ...baseTheme.colors,
      ...preset.colors,
    },
    fonts: {
      ...baseTheme.fonts,
      ...preset.fonts,
    },
    borderRadius: {
      ...baseTheme.borderRadius,
      ...preset.borderRadius,
    },
    shadows: {
      ...baseTheme.shadows,
      ...preset.shadows,
    },
  };
}

export default themePresets;
