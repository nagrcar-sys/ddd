// Theme presets for different sectors.
// Each preset defines visual identity + layout variants so niches feel distinct.

import { theme as baseTheme } from './theme';

export const themePresets = {
  reformas: {
    name: 'Reformas',
    layout: { hero: 'split', services: 'cards', gallery: 'grid', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#1e3a5f', primaryLight: '#2d5a8a', primaryDark: '#152d4a',
      accent: '#c49a6c', accentLight: '#d4b08a', accentDark: '#a67c52',
      surface: '#f8f9fa', background: '#ffffff', text: '#1a1a2e', textMuted: '#6b7280',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Playfair Display', Georgia, serif" },
    borderRadius: { DEFAULT: '0.5rem', lg: '0.75rem', xl: '1rem' },
    shadows: { DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.1)', lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)' },
  },

  clinica: {
    name: 'Clínica',
    layout: { hero: 'centered', services: 'cards', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#0f766e', primaryLight: '#14b8a6', primaryDark: '#115e59',
      accent: '#38bdf8', accentLight: '#7dd3fc', accentDark: '#0284c7',
      surface: '#f0fdfa', background: '#ffffff', text: '#132a2a', textMuted: '#567070',
    },
    fonts: { sans: "'Source Sans 3', system-ui, sans-serif", heading: "'Source Sans 3', system-ui, sans-serif" },
    borderRadius: { DEFAULT: '0.75rem', lg: '1rem', xl: '1.25rem' },
    shadows: { DEFAULT: '0 1px 3px 0 rgb(15 118 110 / 0.08)', lg: '0 10px 24px -8px rgb(15 118 110 / 0.16)' },
  },

  dental: {
    name: 'Dental',
    layout: { hero: 'centered', services: 'cards', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#0e7490', primaryLight: '#22a6c3', primaryDark: '#155e75',
      accent: '#a3e635', accentLight: '#bef264', accentDark: '#65a30d',
      surface: '#f2fbfd', background: '#ffffff', text: '#102a33', textMuted: '#5a7280',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'DM Sans', system-ui, sans-serif" },
    borderRadius: { DEFAULT: '0.875rem', lg: '1.25rem', xl: '1.5rem' },
    shadows: { DEFAULT: '0 2px 8px 0 rgb(14 116 144 / 0.08)', lg: '0 14px 30px -10px rgb(14 116 144 / 0.18)' },
  },

  fisioterapia: {
    name: 'Fisioterapia',
    layout: { hero: 'split', services: 'featured', gallery: 'grid', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#1d6f62', primaryLight: '#2d8f80', primaryDark: '#16544a',
      accent: '#f59e0b', accentLight: '#fbbf24', accentDark: '#d97706',
      surface: '#f4faf8', background: '#ffffff', text: '#162925', textMuted: '#5f746f',
    },
    fonts: { sans: "'Plus Jakarta Sans', system-ui, sans-serif", heading: "'Plus Jakarta Sans', system-ui, sans-serif" },
    borderRadius: { DEFAULT: '0.75rem', lg: '1rem', xl: '1.25rem' },
    shadows: { DEFAULT: '0 4px 10px -2px rgb(29 111 98 / 0.10)', lg: '0 14px 28px -8px rgb(29 111 98 / 0.18)' },
  },

  veterinaria: {
    name: 'Veterinaria',
    layout: { hero: 'split', services: 'cards', gallery: 'masonry', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#2f855a', primaryLight: '#48a06f', primaryDark: '#276749',
      accent: '#f6ad55', accentLight: '#fbd38d', accentDark: '#dd7a1f',
      surface: '#f6fbf7', background: '#ffffff', text: '#1d2d22', textMuted: '#617a68',
    },
    fonts: { sans: "'Nunito Sans', system-ui, sans-serif", heading: "'Nunito Sans', system-ui, sans-serif" },
    borderRadius: { DEFAULT: '1rem', lg: '1.25rem', xl: '1.75rem' },
    shadows: { DEFAULT: '0 6px 16px -4px rgb(47 133 90 / 0.12)', lg: '0 16px 30px -10px rgb(47 133 90 / 0.18)' },
  },

  estetica: {
    name: 'Estética',
    layout: { hero: 'editorial', services: 'featured', gallery: 'masonry', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#7c5c6f', primaryLight: '#9a768b', primaryDark: '#5f4555',
      accent: '#d4a373', accentLight: '#e6c39d', accentDark: '#b88352',
      surface: '#fbf7f5', background: '#fffdfb', text: '#2a2025', textMuted: '#766a72',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Cormorant Garamond', Georgia, serif" },
    borderRadius: { DEFAULT: '0.375rem', lg: '0.5rem', xl: '0.75rem' },
    shadows: { DEFAULT: '0 8px 24px -10px rgb(124 92 111 / 0.18)', lg: '0 18px 40px -14px rgb(124 92 111 / 0.24)' },
  },

  peluqueria: {
    name: 'Peluquería',
    layout: { hero: 'editorial', services: 'list', gallery: 'masonry', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#2f2a28', primaryLight: '#4a4340', primaryDark: '#1f1b1a',
      accent: '#c96b5c', accentLight: '#df8f82', accentDark: '#a94e42',
      surface: '#faf7f5', background: '#ffffff', text: '#1f1b1a', textMuted: '#6d6562',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Playfair Display', Georgia, serif" },
    borderRadius: { DEFAULT: '0.25rem', lg: '0.375rem', xl: '0.5rem' },
    shadows: { DEFAULT: '0 6px 18px -8px rgb(47 42 40 / 0.18)', lg: '0 16px 34px -12px rgb(47 42 40 / 0.24)' },
  },

  centrounas: {
    name: 'Centro de uñas',
    layout: { hero: 'editorial', services: 'featured', gallery: 'masonry', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#b85c7a', primaryLight: '#d27d98', primaryDark: '#944761',
      accent: '#e8c4b8', accentLight: '#f3ddd5', accentDark: '#d5a393',
      surface: '#fdf8f7', background: '#fffaf9', text: '#2b2023', textMuted: '#7a6a70',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Cormorant Garamond', Georgia, serif" },
    borderRadius: { DEFAULT: '1rem', lg: '1.5rem', xl: '2rem' },
    shadows: { DEFAULT: '0 8px 20px -8px rgb(184 92 122 / 0.16)', lg: '0 18px 36px -12px rgb(184 92 122 / 0.22)' },
  },

  academia: {
    name: 'Academia',
    layout: { hero: 'minimal', services: 'cards', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#0B2D71', primaryLight: '#1A4594', primaryDark: '#082257',
      accent: '#F5821F', accentLight: '#FFA44D', accentDark: '#B45309',
      surface: '#FAF8F5', surfaceDark: '#F1EEEA', background: '#FFFCF9', backgroundDark: '#F7F4EF',
      text: '#10203A', textLight: '#2C3E57', textMuted: '#5F7085',
      border: '#E7E1D9', borderLight: '#EFEBE5', borderDark: '#D8D0C5',
    },
    fonts: { sans: "'DM Sans', system-ui, -apple-system, sans-serif", heading: "'Fraunces', Georgia, serif" },
    borderRadius: { DEFAULT: '0.5rem', md: '0.625rem', lg: '0.875rem', xl: '1.25rem', '2xl': '1.75rem' },
    shadows: { sm: '0 1px 2px 0 rgb(16 32 58 / 0.04)', DEFAULT: '0 8px 24px -12px rgb(16 32 58 / 0.10)', md: '0 12px 30px -14px rgb(16 32 58 / 0.14)', lg: '0 20px 44px -18px rgb(16 32 58 / 0.16)' },
  },

  restaurante: {
    name: 'Restaurante',
    layout: { hero: 'split', services: 'featured', gallery: 'masonry', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#8a3a1d', primaryLight: '#b04f2a', primaryDark: '#6a2b14',
      accent: '#d4a24c', accentLight: '#e6c177', accentDark: '#b8862f',
      surface: '#fbf6f0', background: '#fffaf5', text: '#2a1d18', textMuted: '#75655d',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Cormorant Garamond', Georgia, serif" },
    borderRadius: { DEFAULT: '0.375rem', lg: '0.625rem', xl: '0.875rem' },
    shadows: { DEFAULT: '0 6px 16px -6px rgb(138 58 29 / 0.16)', lg: '0 16px 30px -10px rgb(138 58 29 / 0.22)' },
  },

  cafeteria: {
    name: 'Cafetería',
    layout: { hero: 'editorial', services: 'featured', gallery: 'masonry', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#5f4633', primaryLight: '#7a5b43', primaryDark: '#463323',
      accent: '#c89b6d', accentLight: '#ddb88f', accentDark: '#a9784e',
      surface: '#faf6f1', background: '#fffaf6', text: '#2d1f16', textMuted: '#74675d',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Playfair Display', Georgia, serif" },
    borderRadius: { DEFAULT: '0.75rem', lg: '1rem', xl: '1.5rem' },
    shadows: { DEFAULT: '0 6px 16px -6px rgb(95 70 51 / 0.14)', lg: '0 16px 30px -10px rgb(95 70 51 / 0.2)' },
  },

  hotel: {
    name: 'Hotel',
    layout: { hero: 'editorial', services: 'featured', gallery: 'masonry', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#1f2933', primaryLight: '#3a4752', primaryDark: '#11181f',
      accent: '#bfa06a', accentLight: '#d6bd8e', accentDark: '#9c7f4f',
      surface: '#f8f7f4', background: '#ffffff', text: '#1c232b', textMuted: '#66707a',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Cormorant Garamond', Georgia, serif" },
    borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem' },
    shadows: { DEFAULT: '0 8px 24px -10px rgb(0 0 0 / 0.16)', lg: '0 20px 42px -14px rgb(0 0 0 / 0.22)' },
  },

  inmobiliaria: {
    name: 'Inmobiliaria',
    layout: { hero: 'minimal', services: 'cards', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#1e293b', primaryLight: '#334155', primaryDark: '#0f172a',
      accent: '#b98b4b', accentLight: '#d2ab72', accentDark: '#936a32',
      surface: '#f7f8fa', background: '#ffffff', text: '#101827', textMuted: '#5f6b7a',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Playfair Display', Georgia, serif" },
    borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem' },
    shadows: { DEFAULT: '0 4px 10px -2px rgb(15 23 42 / 0.10)', lg: '0 14px 28px -8px rgb(15 23 42 / 0.16)' },
  },

  despacho: {
    name: 'Despacho',
    layout: { hero: 'minimal', services: 'list', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#1f2937', primaryLight: '#374151', primaryDark: '#111827',
      accent: '#8b5e34', accentLight: '#ad7b4f', accentDark: '#6f4624',
      surface: '#f8f7f5', background: '#ffffff', text: '#17202a', textMuted: '#5f6b76',
    },
    fonts: { sans: "'Source Sans 3', system-ui, sans-serif", heading: "'Libre Baskerville', Georgia, serif" },
    borderRadius: { DEFAULT: '0.25rem', lg: '0.375rem', xl: '0.5rem' },
    shadows: { DEFAULT: '0 2px 6px -1px rgb(17 24 39 / 0.10)', lg: '0 10px 20px -6px rgb(17 24 39 / 0.14)' },
  },

  psicologia: {
    name: 'Psicología',
    layout: { hero: 'centered', services: 'cards', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#5f7f73', primaryLight: '#7ea79a', primaryDark: '#466157',
      accent: '#d8b4a0', accentLight: '#e8d0c2', accentDark: '#bf8f76',
      surface: '#f7f9f8', background: '#ffffff', text: '#24302c', textMuted: '#687874',
    },
    fonts: { sans: "'DM Sans', system-ui, -apple-system, sans-serif", heading: "'Fraunces', Georgia, serif" },
    borderRadius: { DEFAULT: '1rem', lg: '1.5rem', xl: '2rem' },
    shadows: { DEFAULT: '0 8px 20px -10px rgb(95 127 115 / 0.14)', lg: '0 16px 32px -12px rgb(95 127 115 / 0.20)' },
  },

  fotografia: {
    name: 'Fotografía',
    layout: { hero: 'editorial', services: 'featured', gallery: 'masonry', testimonials: 'carousel', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#1f1f1f', primaryLight: '#3d3d3d', primaryDark: '#0f0f0f',
      accent: '#c7a17a', accentLight: '#dcc2a6', accentDark: '#a77e57',
      surface: '#f7f5f2', background: '#fcfbf9', text: '#1d1d1d', textMuted: '#6f6a66',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Playfair Display', Georgia, serif" },
    borderRadius: { DEFAULT: '0.125rem', lg: '0.25rem', xl: '0.375rem' },
    shadows: { DEFAULT: '0 8px 20px -10px rgb(0 0 0 / 0.18)', lg: '0 20px 40px -14px rgb(0 0 0 / 0.24)' },
  },

  ecommerce: {
    name: 'E-commerce',
    layout: { hero: 'minimal', services: 'cards', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#0f172a', primaryLight: '#1e293b', primaryDark: '#020617',
      accent: '#f97316', accentLight: '#fb923c', accentDark: '#ea580c',
      surface: '#f8fafc', background: '#ffffff', text: '#0f172a', textMuted: '#475569',
    },
    fonts: { sans: "'DM Sans', system-ui, sans-serif", heading: "'Space Grotesk', system-ui, sans-serif" },
    borderRadius: { DEFAULT: '0.75rem', lg: '1rem', xl: '1.25rem' },
    shadows: { DEFAULT: '0 4px 6px -1px rgb(15 23 42 / 0.1)', lg: '0 10px 20px -4px rgb(15 23 42 / 0.15)' },
  },

  startup: {
    name: 'Startup Tech',
    layout: { hero: 'minimal', services: 'cards', gallery: 'grid', testimonials: 'cards', benefits: 'grid', contact: 'split' },
    colors: {
      primary: '#312e81', primaryLight: '#4338ca', primaryDark: '#1e1b4b',
      accent: '#06b6d4', accentLight: '#22d3ee', accentDark: '#0891b2',
      surface: '#f8fafc', background: '#ffffff', text: '#0f172a', textMuted: '#64748b',
    },
    fonts: { sans: "'Inter', system-ui, sans-serif", heading: "'Space Grotesk', 'Inter', system-ui, sans-serif" },
    borderRadius: { DEFAULT: '0.75rem', lg: '1rem', xl: '1.25rem' },
    shadows: { DEFAULT: '0 4px 14px 0 rgb(49 46 129 / 0.12)', lg: '0 12px 28px -4px rgb(49 46 129 / 0.18)' },
  },
};

const DEFAULT_LAYOUT = { hero: 'split', services: 'cards', gallery: 'grid', testimonials: 'carousel', benefits: 'grid', contact: 'split' };

export function createTheme(presetName = 'reformas') {
  const preset = themePresets[presetName] || themePresets.reformas;
  return {
    ...baseTheme,
    ...preset,
    layout: { ...DEFAULT_LAYOUT, ...(baseTheme.layout || {}), ...(preset.layout || {}) },
    colors: { ...baseTheme.colors, ...(preset.colors || {}) },
    fonts: { ...baseTheme.fonts, ...(preset.fonts || {}) },
    borderRadius: { ...baseTheme.borderRadius, ...(preset.borderRadius || {}) },
    shadows: { ...baseTheme.shadows, ...(preset.shadows || {}) },
  };
}

export default themePresets;
