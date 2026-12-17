// Business data configuration - Centro de Estética XXI (Cáceres)
// Única fuente de contenido del sitio. Codificación UTF-8 sin BOM.

export const businessConfig = {
  identity: {
    name: 'Centro de Estética XXI',
    tagline: 'Belleza real, cuidado personalizado',
    sector: 'estetica',
    logo: null, // Logo por inicial; cambiar a URL cuando se facilite el logotipo.
    favicon: '/favicon.svg',
  },

  seo: {
    title: 'Centro de Estética XXI en Cáceres | Micropigmentación y Tratamientos Faciales',
    description: 'Centro de Estética XXI en Cáceres. Micropigmentación de cejas, tratamientos faciales personalizados, manicura y cuidado estético integral. Atención cercana, puntualidad y 4,9★ en Google. Reserva tu cita por WhatsApp.',
    ogImage: '/og-image.jpg',
    themeColor: '#7c5c6f',
  },

  headerCTA: {
    text: 'Pedir cita',
    href: '#contacto',
  },

  contact: {
    phone: '+34 667 68 16 23',
    email: 'reservas@centroesteticaxxi.es',
    address: 'C. León Leal, 10, Centro-Casco Antiguo, 10002 Cáceres',
    hours: 'Lun-Vie: 10:00 - 14:00 y 17:00 - 20:30 | Atención con cita previa (tarde desde 17:00)',
    whatsappUrl: 'https://wa.me/34667681623',
    mapEmbedUrl: 'https://www.google.com/maps?q=C.+Le%C3%B3n+Leal,+10,+Centro-Casco+Antiguo,+10002+C%C3%A1ceres&output=embed',
  },

  footer: {
    note: 'Estética y belleza en Cáceres · Atención con cita previa',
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
    layout: 'editorial', // editorial | split | centered | minimal
    title: 'Tu belleza, en manos expertas',
    subtitle: 'Centro de estética avanzada en Cáceres liderado por Marisa. Tratamientos faciales, micropigmentación y cuidado personal con asesoramiento personalizado, puntualidad y un ambiente acogedor.',
    badge: 'Cita previa · Atención personalizada',
    backgroundImage: '/images/hero-estetica.jpg',
    primaryCTA: { text: 'Reservar por WhatsApp', href: 'https://wa.me/34667681623' },
    secondaryCTA: { text: 'Llamar ahora', href: 'tel:+34667681623' },
    stats: [
      { value: '4,9', label: 'Valoración en Google' },
      { value: '156', label: 'Reseñas verificadas' },
      { value: '+10', label: 'Años de experiencia' },
      { value: '100%', label: 'Atención personalizada' },
    ],
    trustIndicators: [
      { icon: 'Heart', label: 'Trato cercano y profesional' },
      { icon: 'Clock', label: 'Máxima puntualidad' },
      { icon: 'Star', label: '4,9★ en Google' },
      { icon: 'ShieldCheck', label: 'Espacio acogedor e inclusivo' },
    ],
    contactCard: {
      eyebrow: 'Atención personalizada',
      title: 'Reserva tu cita',
      text: 'Cuéntanos qué tratamiento buscas y te asesoramos sin compromiso.',
      whatsappText: 'Reservar por WhatsApp',
      phoneText: 'Llamar ahora',
      href: '#contacto',
      linkText: 'O escríbenos desde el formulario',
    },
  },

  services: {
    title: 'Nuestros servicios',
    subtitle: 'Tratamientos de estética y belleza diseñados para realzar tu imagen con naturalidad, precisión y cuidado personalizado.',
    variant: 'featured', // featured | cards | list
    items: [
      {
        id: 'servicio-1',
        icon: 'sparkles',
        title: 'Micropigmentación de cejas',
        description: 'Diseño y micropigmentación de cejas con acabado natural, adaptado a tus facciones y estilo.',
        features: ['Diseño personalizado', 'Acabado natural y armonioso', 'Técnica precisa y segura', 'Resultados duraderos'],
      },
      {
        id: 'servicio-2',
        icon: 'eye',
        title: 'Diseño y cuidado de cejas',
        description: 'Perfilado, visagismo y mantenimiento profesional para realzar tu mirada con equilibrio y precisión.',
        features: ['Perfilado profesional', 'Visagismo personalizado', 'Mantenimiento periódico', 'Asesoramiento según tu rostro'],
      },
      {
        id: 'servicio-3',
        icon: 'flower2',
        title: 'Tratamientos faciales personalizados',
        description: 'Diagnóstico de piel y protocolos a medida para cuidar, equilibrar y mejorar la salud de tu rostro.',
        features: ['Diagnóstico de piel', 'Protocolos adaptados a cada necesidad', 'Productos de alta calidad', 'Seguimiento y recomendación profesional'],
      },
      {
        id: 'servicio-4',
        icon: 'hand',
        title: 'Manicura y spa de manos',
        description: 'Manicura profesional y tratamientos hidratantes con parafina para unas manos cuidadas y suaves.',
        features: ['Manicura completa', 'Tratamiento de parafina', 'Hidratación profunda', 'Acabado impecable'],
      },
      {
        id: 'servicio-5',
        icon: 'gem',
        title: 'Tratamientos estéticos integrales',
        description: 'Cuidado corporal y bienestar con atención individualizada para que te sientas bien por dentro y por fuera.',
        features: ['Atención individualizada', 'Bienestar y cuidado corporal', 'Amplia variedad de tratamientos', 'Ambiente relajado y confortable'],
      },
    ],
  },

  benefits: {
    title: 'Por qué elegirnos',
    subtitle: 'Un centro de estética en Cáceres donde la profesionalidad, la cercanía y los resultados marcan la diferencia.',
    differentiatorsTitle: 'Lo que nos hace diferentes',
    differentiatorsSubtitle: 'Detalles que hacen de cada visita una experiencia cómoda, cercana y pensada para ti.',
    items: [
      {
        icon: 'UserCheck',
        title: 'Asesoramiento personalizado',
        description: 'Cada tratamiento se adapta a las necesidades reales de tu piel y a tus objetivos.',
      },
      {
        icon: 'Clock',
        title: 'Puntualidad y cercanía',
        description: 'Un servicio profesional con trato humano, respetando tu tiempo en cada cita.',
      },
      {
        icon: 'Star',
        title: 'Resultados que se notan',
        description: 'Protocolos eficaces y recomendaciones acertadas para lograr el resultado que esperas, o incluso mejor.',
      },
      {
        icon: 'HeartHandshake',
        title: 'Ambiente acogedor e inclusivo',
        description: 'Un espacio cómodo, dirigido por mujeres y amigable con la comunidad LGBTQ+, donde sentirte a gusto.',
      },
    ],
    differentiators: [
      {
        icon: 'Award',
        title: 'Liderado por Marisa',
        description: 'Experiencia, criterio profesional y una atención cercana que marca la diferencia en cada visita.',
      },
      {
        icon: 'Sparkles',
        title: 'Especialistas en cejas y piel',
        description: 'Micropigmentación y tratamientos faciales personalizados con enfoque natural y preciso.',
      },
      {
        icon: 'MessageCircle',
        title: 'Escuchamos tus necesidades',
        description: 'Te asesoramos con honestidad para recomendarte el tratamiento que mejor encaja contigo.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Confianza y calidad',
        description: '156 reseñas verificadas y una valoración de 4,9★ respaldan nuestro compromiso con cada clienta.',
      },
    ],
  },

  gallery: {
    title: 'Nuestro espacio y resultados',
    subtitle: 'Un ambiente cuidado y tratamientos pensados para realzar tu belleza natural con la máxima atención al detalle.',
    layout: 'masonry', // masonry | grid
    cta: { text: 'Reservar por WhatsApp', href: 'https://wa.me/34667681623' },
    items: [
      {
        id: 1,
        src: '/images/gallery-facial.jpg',
        alt: 'Tratamiento facial profesional en cabina de estética',
        category: 'Faciales',
        title: 'Tratamientos faciales',
      },
      {
        id: 2,
        src: '/images/gallery-skincare.jpg',
        alt: 'Cuidado de la piel con productos profesionales',
        category: 'Faciales',
        title: 'Cuidado de la piel',
      },
      {
        id: 3,
        src: '/images/gallery-cejas.jpg',
        alt: 'Diseño y cuidado profesional de cejas',
        category: 'Cejas',
        title: 'Diseño de cejas',
      },
      {
        id: 4,
        src: '/images/gallery-manicura.jpg',
        alt: 'Manicura profesional en centro de estética',
        category: 'Manicura',
        title: 'Manicura y spa de manos',
      },
      {
        id: 5,
        src: '/images/gallery-espacio.jpg',
        alt: 'Ambiente acogedor de centro de estética',
        category: 'Centro',
        title: 'Ambiente acogedor',
      },
      {
        id: 6,
        src: '/images/gallery-bienestar.jpg',
        alt: 'Sesión de belleza y bienestar personalizada',
        category: 'Bienestar',
        title: 'Belleza y bienestar',
      },
    ],
  },

  testimonials: {
    title: 'Lo que dicen nuestras clientas',
    subtitle: 'La confianza de nuestras clientas y una valoración de 4,9★ en Google avalan nuestro trabajo.',
    layout: 'carousel', // carousel | cards
    cta: {
      label: '¿Lista para tu cita?',
      text: 'Reservar por WhatsApp',
      href: 'https://wa.me/34667681623',
    },
    testimonials: [
      {
        id: 1,
        name: 'Sofi Díaz',
        role: 'Clienta verificada en Google',
        avatar: '/images/avatar-soft.jpg',
        rating: 5,
        text: 'Fui a hacerme un tratamiento de parafina para hidratar las manos y manicura. ¡Marisa muy buena profesional, como siempre!',
        project: 'Manicura y spa de manos',
        location: 'Cáceres',
        sourceLabel: 'Reseña en Google',
      },
      {
        id: 2,
        name: 'Inés Madera',
        role: 'Clienta verificada en Google',
        avatar: '/images/avatar-ines.jpg',
        rating: 5,
        text: '100% recomendable por su gran variedad de tratamientos y la buenísima atención recibida. Marisa es una gran profesional, muy acertada en sus recomendaciones y pendiente de las necesidades específicas de la piel. Siempre he obtenido los resultados esperados, ¡e incluso mejor!',
        project: 'Tratamientos faciales personalizados',
        location: 'Cáceres',
        sourceLabel: 'Reseña en Google',
      },
      {
        id: 3,
        name: 'Nuria',
        role: 'Clienta verificada en Google',
        avatar: '/images/avatar-nuria.jpg',
        rating: 5,
        text: 'El ambiente súper agradable. La jefa Marisa es una maravilla de persona y su trabajo lo hace súper bien.',
        project: 'Tratamientos estéticos integrales',
        location: 'Cáceres',
        sourceLabel: 'Reseña en Google',
      },
    ],
  },

  contactForm: {
    title: 'Reserva tu cita en Centro de Estética XXI',
    subtitle: 'Cuéntanos qué necesitas y te asesoraremos con el tratamiento ideal para ti. Atención con cita previa en el centro de Cáceres.',
    submitLabel: 'Enviar consulta',
    successMessage: 'Gracias. Te responderemos para confirmar tu cita.',
    privacyNote: 'Al enviar este formulario aceptas nuestra política de privacidad.',
    privacyHref: '#privacidad',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Tu nombre' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'tu@email.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: false, placeholder: '+34 600 000 000' },
      {
        name: 'service',
        label: 'Servicio de interés',
        type: 'select',
        required: false,
        options: [
          { value: '', label: 'Selecciona un servicio' },
          { value: 'servicio-1', label: 'Micropigmentación de cejas' },
          { value: 'servicio-2', label: 'Diseño y cuidado de cejas' },
          { value: 'servicio-3', label: 'Tratamientos faciales personalizados' },
          { value: 'servicio-4', label: 'Manicura y spa de manos' },
          { value: 'servicio-5', label: 'Tratamientos estéticos integrales' },
          { value: 'otro', label: 'Otro / Asesoramiento' },
        ],
      },
      { name: 'message', label: 'Mensaje', type: 'textarea', required: true, placeholder: 'Cuéntanos qué tratamiento te interesa o qué necesitas...', rows: 5 },
    ],
    submitEndpoint: '/api/contact',
  },

  socialLinks: {},
  legalLinks: [],

  team: {
    title: 'Quién te atiende',
    subtitle: 'Marisa, especialista al frente del centro, te acompaña en cada tratamiento con criterio y cercanía.',
    members: [
      {
        name: 'Marisa',
        role: 'Especialista y directora',
        specialty: 'Micropigmentación de cejas, tratamientos faciales y cuidado estético integral',
        image: null,
      },
    ],
  },
};

export default businessConfig;
