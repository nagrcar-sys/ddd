// Business data configuration - ALL client-specific content goes here
// This file is the ONLY place you need to edit to customize a client's website
// PLACEHOLDERS: Replace all {{PLACEHOLDER}} values with actual client data

export const businessConfig = {
  // Basic identity
  identity: {
    name: 'Clínica Veterinaria San Roque',
    tagline: 'Tu salud, nuestra prioridad',
    sector: 'clinica', // Must match one of: reformas, clinica, estetica, restaurante, academia, gimnasio, inmobiliaria, despacho, peluqueria, taller, centrounas, cafeteria, hotel, ecommerce, startup
    logo: null, // URL or null for initial-based logo
    favicon: '/vite.svg',
  },

  // Header CTA (configurable from businessConfig)
  headerCTA: {
    text: '{{HEADER_CTA_TEXT}}',     // e.g. "Presupuesto gratis", "Reservar cita", "Contactar"
    href: '{{HEADER_CTA_HREF}}',     // e.g. "#contacto", "#servicios", "tel:+34..."
  },

  // Contact information
  contact: {
    phone: '{{PHONE}}',
    email: '{{EMAIL}}',
    address: '{{ADDRESS}}',
    hours: '{{HOURS}}',
    mapEmbedUrl: '{{MAP_EMBED_URL}}', // Generate from address: https://www.google.com/maps/embed/v1/place?key=YOUR_KEY&q=ADDRESS
  },

  // Navigation structure (optional - defaults provided if omitted)
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],

  // Social media links (use empty string '' for unused platforms)
  socialLinks: {
    facebook: '{{FACEBOOK_URL}}',
    instagram: '{{INSTAGRAM_URL}}',
    twitter: '{{TWITTER_URL}}',
    linkedin: '{{LINKEDIN_URL}}',
  },

  // Legal links
  legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal' },
    { label: 'Política de privacidad', href: '#privacidad' },
    { label: 'Política de cookies', href: '#cookies' },
  ],

  // Hero section
  hero: {
    title: '{{HERO_TITLE}}',
    subtitle: '{{HERO_SUBTITLE}}',
    primaryCTA: { text: '{{HERO_PRIMARY_CTA_TEXT}}', href: '{{HERO_PRIMARY_CTA_HREF}}' },
    secondaryCTA: { text: '{{HERO_SECONDARY_CTA_TEXT}}', href: '{{HERO_SECONDARY_CTA_HREF}}' },
    backgroundImage: null, // URL or null for gradient fallback
    stats: [
      { value: '{{HERO_STAT_1_VALUE}}', label: '{{HERO_STAT_1_LABEL}}' },
      { value: '{{HERO_STAT_2_VALUE}}', label: '{{HERO_STAT_2_LABEL}}' },
      { value: '{{HERO_STAT_3_VALUE}}', label: '{{HERO_STAT_3_LABEL}}' },
      { value: '{{HERO_STAT_4_VALUE}}', label: '{{HERO_STAT_4_LABEL}}' },
    ],
    trustIndicators: [
      { icon: '{{HERO_TRUST_1_ICON}}', label: '{{HERO_TRUST_1_LABEL}}' },
      { icon: '{{HERO_TRUST_2_ICON}}', label: '{{HERO_TRUST_2_LABEL}}' },
      { icon: '{{HERO_TRUST_3_ICON}}', label: '{{HERO_TRUST_3_LABEL}}' },
      { icon: '{{HERO_TRUST_4_ICON}}', label: '{{HERO_TRUST_4_LABEL}}' },
    ],
  },

  // Services section (3-6 items)
  services: {
    title: '{{SERVICES_TITLE}}',
    subtitle: '{{SERVICES_SUBTITLE}}',
    variant: 'grid', // 'grid' or 'list'
    items: [
      {
        id: 'servicio-1',
        icon: '{{SERVICE_1_ICON}}', // Lucide icon name: sparkles, wrench, home, building, truck, leaf, paintbrush, hammer, dumbbell, users, zap, apple, activity, target, utensils, chef-hat, ice-cream, wine, book-open, key, trending-up, pie-chart, scale, building-2, etc.
        title: '{{SERVICE_1_TITLE}}',
        description: '{{SERVICE_1_DESCRIPTION}}',
        features: ['{{SERVICE_1_FEATURE_1}}', '{{SERVICE_1_FEATURE_2}}', '{{SERVICE_1_FEATURE_3}}', '{{SERVICE_1_FEATURE_4}}'],
      },
      {
        id: 'servicio-2',
        icon: '{{SERVICE_2_ICON}}',
        title: '{{SERVICE_2_TITLE}}',
        description: '{{SERVICE_2_DESCRIPTION}}',
        features: ['{{SERVICE_2_FEATURE_1}}', '{{SERVICE_2_FEATURE_2}}', '{{SERVICE_2_FEATURE_3}}', '{{SERVICE_2_FEATURE_4}}'],
      },
      {
        id: 'servicio-3',
        icon: '{{SERVICE_3_ICON}}',
        title: '{{SERVICE_3_TITLE}}',
        description: '{{SERVICE_3_DESCRIPTION}}',
        features: ['{{SERVICE_3_FEATURE_1}}', '{{SERVICE_3_FEATURE_2}}', '{{SERVICE_3_FEATURE_3}}', '{{SERVICE_3_FEATURE_4}}'],
      },
      // Add up to 3 more services following the same pattern (servicio-4, servicio-5, servicio-6)
    ],
  },

  // Benefits section
  benefits: {
    title: '{{BENEFITS_TITLE}}',
    subtitle: '{{BENEFITS_SUBTITLE}}',
    items: [
      { icon: '{{BENEFIT_1_ICON}}', title: '{{BENEFIT_1_TITLE}}', description: '{{BENEFIT_1_DESCRIPTION}}' },
      { icon: '{{BENEFIT_2_ICON}}', title: '{{BENEFIT_2_TITLE}}', description: '{{BENEFIT_2_DESCRIPTION}}' },
      { icon: '{{BENEFIT_3_ICON}}', title: '{{BENEFIT_3_TITLE}}', description: '{{BENEFIT_3_DESCRIPTION}}' },
      { icon: '{{BENEFIT_4_ICON}}', title: '{{BENEFIT_4_TITLE}}', description: '{{BENEFIT_4_DESCRIPTION}}' },
      { icon: '{{BENEFIT_5_ICON}}', title: '{{BENEFIT_5_TITLE}}', description: '{{BENEFIT_5_DESCRIPTION}}' },
      { icon: '{{BENEFIT_6_ICON}}', title: '{{BENEFIT_6_TITLE}}', description: '{{BENEFIT_6_DESCRIPTION}}' },
    ],
    differentiators: [
      { icon: '{{DIFF_1_ICON}}', title: '{{DIFF_1_TITLE}}', description: '{{DIFF_1_DESCRIPTION}}' },
      { icon: '{{DIFF_2_ICON}}', title: '{{DIFF_2_TITLE}}', description: '{{DIFF_2_DESCRIPTION}}' },
      { icon: '{{DIFF_3_ICON}}', title: '{{DIFF_3_TITLE}}', description: '{{DIFF_3_DESCRIPTION}}' },
      { icon: '{{DIFF_4_ICON}}', title: '{{DIFF_4_TITLE}}', description: '{{DIFF_4_DESCRIPTION}}' },
    ],
  },

  // Gallery section (6-12 images)
  gallery: {
    title: '{{GALLERY_TITLE}}',
    subtitle: '{{GALLERY_SUBTITLE}}',
    items: [
      { id: 1, src: '{{GALLERY_1_SRC}}', alt: '{{GALLERY_1_ALT}}', category: '{{GALLERY_1_CATEGORY}}', title: '{{GALLERY_1_TITLE}}' },
      { id: 2, src: '{{GALLERY_2_SRC}}', alt: '{{GALLERY_2_ALT}}', category: '{{GALLERY_2_CATEGORY}}', title: '{{GALLERY_2_TITLE}}' },
      { id: 3, src: '{{GALLERY_3_SRC}}', alt: '{{GALLERY_3_ALT}}', category: '{{GALLERY_3_CATEGORY}}', title: '{{GALLERY_3_TITLE}}' },
      { id: 4, src: '{{GALLERY_4_SRC}}', alt: '{{GALLERY_4_ALT}}', category: '{{GALLERY_4_CATEGORY}}', title: '{{GALLERY_4_TITLE}}' },
      { id: 5, src: '{{GALLERY_5_SRC}}', alt: '{{GALLERY_5_ALT}}', category: '{{GALLERY_5_CATEGORY}}', title: '{{GALLERY_5_TITLE}}' },
      { id: 6, src: '{{GALLERY_6_SRC}}', alt: '{{GALLERY_6_ALT}}', category: '{{GALLERY_6_CATEGORY}}', title: '{{GALLERY_6_TITLE}}' },
      // Add up to 6 more items (id: 7-12) following the same pattern
    ],
  },

  // Testimonials section (4-6 items, mark fictitious with "fictitious: true")
  testimonials: {
    title: '{{TESTIMONIALS_TITLE}}',
    subtitle: '{{TESTIMONIALS_SUBTITLE}}',
    items: [
      { id: 1, name: '{{TESTIMONIAL_1_NAME}}', role: '{{TESTIMONIAL_1_ROLE}}', avatar: '{{TESTIMONIAL_1_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_1_TEXT}}', project: '{{TESTIMONIAL_1_PROJECT}}', location: '{{TESTIMONIAL_1_LOCATION}}', fictitious: false },
      { id: 2, name: '{{TESTIMONIAL_2_NAME}}', role: '{{TESTIMONIAL_2_ROLE}}', avatar: '{{TESTIMONIAL_2_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_2_TEXT}}', project: '{{TESTIMONIAL_2_PROJECT}}', location: '{{TESTIMONIAL_2_LOCATION}}', fictitious: false },
      { id: 3, name: '{{TESTIMONIAL_3_NAME}}', role: '{{TESTIMONIAL_3_ROLE}}', avatar: '{{TESTIMONIAL_3_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_3_TEXT}}', project: '{{TESTIMONIAL_3_PROJECT}}', location: '{{TESTIMONIAL_3_LOCATION}}', fictitious: false },
      { id: 4, name: '{{TESTIMONIAL_4_NAME}}', role: '{{TESTIMONIAL_4_ROLE}}', avatar: '{{TESTIMONIAL_4_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_4_TEXT}}', project: '{{TESTIMONIAL_4_PROJECT}}', location: '{{TESTIMONIAL_4_LOCATION}}', fictitious: false },
      // Add up to 2 more (id: 5, 6) following the same pattern
    ],
    autoPlay: true,
    autoPlayInterval: 5000,
  },

  // Contact section
  contactForm: {
    title: '{{CONTACT_TITLE}}',
    subtitle: '{{CONTACT_SUBTITLE}}',
    submitEndpoint: '/api/contact',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Juan Pérez' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'juan@ejemplo.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: false, placeholder: '+34 600 000 000' },
      { name: 'service', label: 'Servicio de interés', type: 'select', required: false, options: [
          { value: '', label: 'Selecciona un servicio' },
          { value: '{{SERVICE_OPTION_1_VALUE}}', label: '{{SERVICE_OPTION_1_LABEL}}' },
          { value: '{{SERVICE_OPTION_2_VALUE}}', label: '{{SERVICE_OPTION_2_LABEL}}' },
          { value: '{{SERVICE_OPTION_3_VALUE}}', label: '{{SERVICE_OPTION_3_LABEL}}' },
          { value: '{{SERVICE_OPTION_4_VALUE}}', label: '{{SERVICE_OPTION_4_LABEL}}' },
          { value: '{{SERVICE_OPTION_5_VALUE}}', label: '{{SERVICE_OPTION_5_LABEL}}' },
          { value: '{{SERVICE_OPTION_6_VALUE}}', label: '{{SERVICE_OPTION_6_LABEL}}' },
          { value: 'otro', label: 'Otro / Asesoramiento' },
        ]},
      { name: 'message', label: 'Mensaje', type: 'textarea', required: true, placeholder: 'Cuéntanos los detalles de tu proyecto...', rows: 5 },
    ],
  },

  // SEO metadata
  seo: {
    title: '{{SEO_TITLE}}',
    description: '{{SEO_DESCRIPTION}}',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
  },
};

export default businessConfig;