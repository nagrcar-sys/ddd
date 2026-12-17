// Business data configuration - SINGLE source of truth for client content.
// Replace {{PLACEHOLDER}} values with real data. Keep keys stable (used by sections/components).
export const businessConfig = {
  identity: {
    name: '{{BUSINESS_NAME}}',
    tagline: '{{BUSINESS_TAGLINE}}',
    sector: '{{SECTOR_PRESET}}', // reformas, clinica, dental, fisioterapia, veterinaria, estetica, peluqueria, centrounas, academia, restaurante, cafeteria, hotel, inmobiliaria, despacho, psicologia, fotografia, ecommerce, startup
    logo: null, // URL or null for initial-based logo
    favicon: '/vite.svg',
  },

  seo: {
    title: '{{SEO_TITLE}}',
    description: '{{SEO_DESCRIPTION}}',
    ogImage: '/og-image.jpg',
    themeColor: '#1e3a5f',
  },

  headerCTA: {
    text: '{{HEADER_CTA_TEXT}}', // e.g. "Pedir cita", "Reservar mesa", "Solicitar información"
    href: '{{HEADER_CTA_HREF}}', // e.g. "#contacto", "tel:+34..."
  },

  contact: {
    phone: '{{PHONE}}',
    email: '{{EMAIL}}',
    address: '{{ADDRESS}}',
    hours: '{{HOURS}}',
    whatsappUrl: '{{WHATSAPP_URL}}',
    mapEmbedUrl: '{{MAP_EMBED_URL}}',
  },

  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Por qué elegirnos', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Opiniones', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],

  hero: {
    layout: null, // null = use preset layout (split|centered|editorial|minimal)
    title: '{{HERO_TITLE}}',
    subtitle: '{{HERO_SUBTITLE}}',
    badge: '{{HERO_BADGE}}',
    backgroundImage: '{{HERO_IMAGE_URL}}',
    primaryCTA: { text: '{{HERO_CTA_PRIMARY_TEXT}}', href: '{{HERO_CTA_PRIMARY_HREF}}' },
    secondaryCTA: { text: '{{HERO_CTA_SECONDARY_TEXT}}', href: '{{HERO_CTA_SECONDARY_HREF}}' },
    stats: [
      { value: '{{STAT_1_VALUE}}', label: '{{STAT_1_LABEL}}' },
      { value: '{{STAT_2_VALUE}}', label: '{{STAT_2_LABEL}}' },
      { value: '{{STAT_3_VALUE}}', label: '{{STAT_3_LABEL}}' },
      { value: '{{STAT_4_VALUE}}', label: '{{STAT_4_LABEL}}' },
    ],
    trustIndicators: [
      { icon: 'Shield', label: '{{TRUST_1}}' },
      { icon: 'Clock', label: '{{TRUST_2}}' },
      { icon: 'Award', label: '{{TRUST_3}}' },
      { icon: 'HeartHandshake', label: '{{TRUST_4}}' },
    ],
    contactCard: {
      eyebrow: '{{HERO_CARD_EYEBROW}}',
      title: '{{HERO_CARD_TITLE}}',
      text: '{{HERO_CARD_TEXT}}',
      whatsappText: '{{HERO_CARD_WHATSAPP_TEXT}}',
      phoneText: '{{HERO_CARD_PHONE_TEXT}}',
      href: '#contacto',
      linkText: 'O escríbenos desde el formulario',
    },
  },

  services: {
    title: '{{SERVICES_TITLE}}',
    subtitle: '{{SERVICES_SUBTITLE}}',
    variant: null, // null = use preset (cards|featured|list)
    items: [
      { id: 1, icon: 'Sparkles', title: '{{SERVICE_1_TITLE}}', description: '{{SERVICE_1_DESC}}', features: ['{{SERVICE_1_FEATURE_1}}', '{{SERVICE_1_FEATURE_2}}', '{{SERVICE_1_FEATURE_3}}'] },
      { id: 2, icon: 'Heart', title: '{{SERVICE_2_TITLE}}', description: '{{SERVICE_2_DESC}}', features: ['{{SERVICE_2_FEATURE_1}}', '{{SERVICE_2_FEATURE_2}}', '{{SERVICE_2_FEATURE_3}}'] },
      { id: 3, icon: 'Star', title: '{{SERVICE_3_TITLE}}', description: '{{SERVICE_3_DESC}}', features: ['{{SERVICE_3_FEATURE_1}}', '{{SERVICE_3_FEATURE_2}}', '{{SERVICE_3_FEATURE_3}}'] },
      { id: 4, icon: 'Shield', title: '{{SERVICE_4_TITLE}}', description: '{{SERVICE_4_DESC}}', features: ['{{SERVICE_4_FEATURE_1}}', '{{SERVICE_4_FEATURE_2}}', '{{SERVICE_4_FEATURE_3}}'] },
    ],
  },

  benefits: {
    title: '{{BENEFITS_TITLE}}',
    subtitle: '{{BENEFITS_SUBTITLE}}',
    items: [
      { icon: 'BadgeCheck', title: '{{BENEFIT_1_TITLE}}', description: '{{BENEFIT_1_DESC}}' },
      { icon: 'Users', title: '{{BENEFIT_2_TITLE}}', description: '{{BENEFIT_2_DESC}}' },
      { icon: 'Clock', title: '{{BENEFIT_3_TITLE}}', description: '{{BENEFIT_3_DESC}}' },
      { icon: 'HeartHandshake', title: '{{BENEFIT_4_TITLE}}', description: '{{BENEFIT_4_DESC}}' },
      { icon: 'Sparkles', title: '{{BENEFIT_5_TITLE}}', description: '{{BENEFIT_5_DESC}}' },
      { icon: 'MapPin', title: '{{BENEFIT_6_TITLE}}', description: '{{BENEFIT_6_DESC}}' },
    ],
    differentiatorsTitle: '{{DIFFERENTIATORS_TITLE}}',
    differentiatorsSubtitle: '{{DIFFERENTIATORS_SUBTITLE}}',
    differentiators: [
      { icon: 'Award', title: '{{DIFF_1_TITLE}}', description: '{{DIFF_1_DESC}}' },
      { icon: 'Target', title: '{{DIFF_2_TITLE}}', description: '{{DIFF_2_DESC}}' },
      { icon: 'Shield', title: '{{DIFF_3_TITLE}}', description: '{{DIFF_3_DESC}}' },
      { icon: 'MessageCircle', title: '{{DIFF_4_TITLE}}', description: '{{DIFF_4_DESC}}' },
    ],
  },

  gallery: {
    title: '{{GALLERY_TITLE}}',
    subtitle: '{{GALLERY_SUBTITLE}}',
    layout: null, // null = use preset (grid|masonry)
    cta: { text: '', href: '' },
    items: [
      { id: 1, src: '{{GALLERY_1_URL}}', alt: '{{GALLERY_1_ALT}}', category: '{{GALLERY_1_CATEGORY}}', title: '{{GALLERY_1_TITLE}}' },
      { id: 2, src: '{{GALLERY_2_URL}}', alt: '{{GALLERY_2_ALT}}', category: '{{GALLERY_2_CATEGORY}}', title: '{{GALLERY_2_TITLE}}' },
      { id: 3, src: '{{GALLERY_3_URL}}', alt: '{{GALLERY_3_ALT}}', category: '{{GALLERY_3_CATEGORY}}', title: '{{GALLERY_3_TITLE}}' },
      { id: 4, src: '{{GALLERY_4_URL}}', alt: '{{GALLERY_4_ALT}}', category: '{{GALLERY_4_CATEGORY}}', title: '{{GALLERY_4_TITLE}}' },
      { id: 5, src: '{{GALLERY_5_URL}}', alt: '{{GALLERY_5_ALT}}', category: '{{GALLERY_5_CATEGORY}}', title: '{{GALLERY_5_TITLE}}' },
      { id: 6, src: '{{GALLERY_6_URL}}', alt: '{{GALLERY_6_ALT}}', category: '{{GALLERY_6_CATEGORY}}', title: '{{GALLERY_6_TITLE}}' },
    ],
  },

  testimonials: {
    title: '{{TESTIMONIALS_TITLE}}',
    subtitle: '{{TESTIMONIALS_SUBTITLE}}',
    layout: null, // null = use preset (carousel|cards)
    cta: { label: '{{TESTIMONIALS_CTA_LABEL}}', text: '{{TESTIMONIALS_CTA_TEXT}}', href: '#contacto' },
    testimonials: [
      { id: 1, name: '{{TESTIMONIAL_1_NAME}}', role: '{{TESTIMONIAL_1_ROLE}}', rating: 5, text: '{{TESTIMONIAL_1_TEXT}}', avatar: null, date: '{{TESTIMONIAL_1_DATE}}', project: '{{TESTIMONIAL_1_PROJECT}}' },
      { id: 2, name: '{{TESTIMONIAL_2_NAME}}', role: '{{TESTIMONIAL_2_ROLE}}', rating: 5, text: '{{TESTIMONIAL_2_TEXT}}', avatar: null, date: '{{TESTIMONIAL_2_DATE}}', project: '{{TESTIMONIAL_2_PROJECT}}' },
      { id: 3, name: '{{TESTIMONIAL_3_NAME}}', role: '{{TESTIMONIAL_3_ROLE}}', rating: 5, text: '{{TESTIMONIAL_3_TEXT}}', avatar: null, date: '{{TESTIMONIAL_3_DATE}}', project: '{{TESTIMONIAL_3_PROJECT}}' },
    ],
  },

  contactForm: {
    title: '{{CONTACT_TITLE}}',
    subtitle: '{{CONTACT_SUBTITLE}}',
    submitLabel: '{{CONTACT_SUBMIT_LABEL}}',
    successMessage: '{{CONTACT_SUCCESS_MESSAGE}}',
    privacyNote: 'Al enviar este formulario aceptas nuestra política de privacidad.',
    privacyHref: '#privacidad',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Tu nombre' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: true, placeholder: '600 000 000' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'tu@email.com' },
      { name: 'message', label: 'Cuéntanos qué necesitas', type: 'textarea', required: true, placeholder: 'Escribe aquí tu consulta...', rows: 5 },
    ],
    submitEndpoint: '/api/contact',
  },

  socialLinks: {
    instagram: '{{INSTAGRAM_URL}}',
    facebook: '{{FACEBOOK_URL}}',
    google: '{{GOOGLE_REVIEWS_URL}}',
  },

  team: {
    title: '{{TEAM_TITLE}}',
    subtitle: '{{TEAM_SUBTITLE}}',
    members: [],
  },

  faq: {
    title: 'Preguntas frecuentes',
    subtitle: 'Resolvemos las dudas más habituales antes de tu visita o reserva.',
    faqs: [
      { question: '{{FAQ_1_QUESTION}}', answer: '{{FAQ_1_ANSWER}}' },
      { question: '{{FAQ_2_QUESTION}}', answer: '{{FAQ_2_ANSWER}}' },
      { question: '{{FAQ_3_QUESTION}}', answer: '{{FAQ_3_ANSWER}}' },
      { question: '{{FAQ_4_QUESTION}}', answer: '{{FAQ_4_ANSWER}}' },
    ],
  },

  legal: { privacy: null, terms: null, cookies: null },
  legalLinks: [
    { label: 'Privacidad', href: '#privacidad' },
    { label: 'Términos', href: '#terminos' },
    { label: 'Cookies', href: '#cookies' },
  ],
};
