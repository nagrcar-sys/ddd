// Contenido de Centro De Educación Infantil Angélica
// ÚNICA fuente de datos del sitio. Datos reales verificados de Google Maps / briefing del usuario.
// No inventar datos no confirmados (tramos, verano, precios, plazas, etc.).

export const businessConfig = {
  identity: {
    name: 'Centro De Educación Infantil Angélica',
    shortName: 'Angélica',
    tagline: 'Centro educativo infantil en Chiclana de la Frontera',
    sector: 'guarderia',
    logo: null, // Ej.: '/images/logo-angelica.png' cuando el centro facilite el logo oficial
    favicon: '/favicon.svg',
  },

  seo: {
    title: 'Centro De Educación Infantil Angélica | Guardería en Chiclana de la Frontera',
    description:
      'Centro de educación infantil en Urbanización Las Rapaces (Chiclana de la Frontera, Cádiz). Equipo cercano, actividades diarias y de verano, y confianza de familias. 4,6 ★ en Google (13 reseñas). Tel./WhatsApp: +34 658 11 33 51.',
    ogImage: '/og-image.svg',
    themeColor: '#23463F',
    twitterCard: 'summary_large_image',
  },

  headerCTA: {
    text: 'Solicitar plaza / Visita',
    href: '#contacto',
  },

  contact: {
    phone: '+34 658 11 33 51',
    telHref: 'tel:+34658113351',
    whatsapp: '+34 658 11 33 51',
    whatsappUrl: 'https://wa.me/34658113351',
    address: 'Urbanización Las Rapaces, C. del Buitre, 1, 11130 Chiclana de la Frontera, Cádiz',
    plusCode: '9RVF+4C Chiclana de la Frontera',
    hoursShort: 'Abierto · Cierre: 17:00',
    hours:
      'Abierto · Cierre a las 17:00. Los tramos, la escuela de verano y la flexibilidad horaria se confirman por teléfono o WhatsApp.',
    hoursNote:
      'Tramos, escuela de verano y flexibilidad horaria: confirma por teléfono o WhatsApp.',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Urbanizaci%C3%B3n%20Las%20Rapaces%2C%20C.%20del%20Buitre%2C%201%2C%2011130%20Chiclana%20de%20la%20Frontera%2C%20C%C3%A1diz&output=embed',
    googleMapsUrl:
      'https://maps.google.com/?q=Centro+De+Educaci%C3%B3n+Infantil+Ang%C3%A9lica%2C+Urbanizaci%C3%B3n+Las+Rapaces%2C+C.+del+Buitre%2C+1%2C+11130+Chiclana+de+la+Frontera%2C+C%C3%A1diz',
    rating: '4,6',
    reviewCount: 13,
  },

  navigation: [
    { label: 'El centro', href: '#pilares' },
    { label: 'Familias', href: '#familias' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Contacto', href: '#contacto' },
  ],

  hero: {
    badge: '4,6 ★ · 13 reseñas en Google',
    title: 'Un lugar de confianza para sus primeros pasos.',
    subtitle:
      'Centro de educación infantil en Urbanización Las Rapaces (Chiclana de la Frontera) donde las familias encuentran equipo cercano, dirección implicada y peques ilusionados cada día, también en verano.',
    primaryCTA: {
      text: 'Escribir por WhatsApp',
      href: 'https://wa.me/34658113351',
    },
    secondaryCTA: {
      text: 'Agendar visita',
      href: '#contacto',
    },
    highlights: [
      'Equipo y dirección cercanos',
      'Actividades diarias y de verano',
      'Trato familiar en Las Rapaces',
    ],
    quickCard: {
      eyebrow: 'Información práctica',
      status: 'Abierto · Cierre: 17:00',
      address: 'Urbanización Las Rapaces, C. del Buitre, 1',
      city: '11130 Chiclana de la Frontera, Cádiz',
      plusCode: '9RVF+4C Chiclana de la Frontera',
      hoursNote:
        'Tramos, escuela de verano y flexibilidad horaria: consúltanos por teléfono o WhatsApp.',
      whatsappText: 'WhatsApp',
      phoneText: 'Llamar',
      mapText: 'Cómo llegar',
    },
  },

  metrics: {
    eyebrow: 'En un vistazo',
    items: [
      { value: '4,6 ★', label: 'Valoración en Google' },
      { value: '13', label: 'Reseñas de familias' },
      { value: 'Cercano', label: 'Equipo y dirección' },
      { value: 'Verano', label: 'Actividades que ilusionan' },
      { value: 'Las Rapaces', label: 'Chiclana de la Frontera' },
    ],
  },

  pillars: {
    sectionId: 'pilares',
    eyebrow: 'Cómo cuidamos su día a día',
    title: 'Cuatro motivos por los que las familias confían en Angélica',
    subtitle:
      'Lo importante se nota en lo sencillo: un equipo implicado, peques con ganas de volver y familias que se sienten acompañadas desde el primer momento.',
    items: [
      {
        id: 'equipo',
        number: '01',
        eyebrow: 'Las personas',
        title: 'Equipo y dirección implicados',
        description:
          'Las familias destacan a las trabajadoras y a la dirección por su dedicación y cercanía. Un equipo que está presente, escucha y acompaña a cada niño con atención real.',
        note: '“El equipo de trabajadoras y directora son de lo mejor.”',
      },
      {
        id: 'actividades',
        number: '02',
        eyebrow: 'Cada día',
        title: 'Actividades diarias y de verano',
        description:
          'Peques ilusionados con una nueva actividad cada día. También en verano, con propuestas que les mantienen motivados y llenos de cariño.',
        note: '“Todo un acierto haber confiado en vosotras este verano.”',
      },
      {
        id: 'familias',
        number: '03',
        eyebrow: 'La relación',
        title: 'Trato a familias y adaptación',
        description:
          'Un trato magnífico tanto a los peques como a las familias. La confianza se construye con comunicación cercana y una adaptación pensada para que todos estén tranquilos.',
        note: 'Consulta los tramos y la adaptación por teléfono o WhatsApp.',
      },
      {
        id: 'entorno',
        number: '04',
        eyebrow: 'El entorno',
        title: 'En Las Rapaces, cerca de tu día a día',
        description:
          'En Urbanización Las Rapaces, Chiclana de la Frontera: un entorno residencial cómodo para las rutinas de las familias, con acceso fácil para entradas y salidas.',
        note: 'Conoce el centro y su entorno en una visita sin compromiso.',
      },
    ],
  },

  trust: {
    sectionId: 'familias',
    eyebrow: 'Confianza de familias',
    title: 'Lo que dicen las familias de Angélica',
    subtitle:
      'Reseñas reales de Google Maps, con sus nombres y fechas tal como aparecen publicadas.',
    summary: {
      rating: '4,6 ★',
      count: '13 reseñas en Google',
      note: 'Valoración media verificada en Google Maps.',
    },
    reviews: [
      {
        id: 'carolina-mb',
        name: 'Carolina MB',
        date: 'Hace 2 años',
        rating: 5,
        text: 'Todo un acierto haber confiado en vosotras este verano. Las peques encantadas, ilusionadas cada día con una nueva actividad y llenas de cariño. ¡Muchas gracias y hasta pronto!',
        response:
          'Respuesta del centro: agradeció la confianza de la familia y las invitó a volver el próximo verano.',
        sourceLabel: 'Reseña en Google',
      },
      {
        id: 'julia-ruz-de-alba',
        name: 'Julia Ruz de alba',
        date: 'Hace 3 años',
        rating: 5,
        text: 'La mejor guardería, un trato magnífico tanto a los peques como a las familias… encantada con todo lo que hacéis y la dedicación que le ponéis.',
        sourceLabel: 'Reseña en Google',
      },
      {
        id: 'jose-carlos-gutierrez-quiros',
        name: 'JOSE CARLOS GUTIERREZ QUIROS',
        date: 'Hace 6 años',
        rating: 5,
        text: 'Ver a mi sobrino siempre sonreir cuando va a su guarde es la mayor satisfaccion. Gracias por todo.',
        sourceLabel: 'Reseña en Google',
      },
    ],
    excerpts: [
      'El equipo de trabajadoras y directora son de lo mejor.',
      'Todo un acierto haber confiado en vosotras este verano.',
    ],
    googleReviewsLabel: 'Ver ubicación y reseñas en Google Maps',
    googleReviewsUrl:
      'https://maps.google.com/?q=Centro+De+Educaci%C3%B3n+Infantil+Ang%C3%A9lica%2C+Urbanizaci%C3%B3n+Las+Rapaces%2C+C.+del+Buitre%2C+1%2C+11130+Chiclana+de+la+Frontera%2C+C%C3%A1diz',
    cta: {
      label: '¿Quieres conocer el centro?',
      text: 'Agendar una visita',
      href: '#contacto',
    },
  },

  // Slots listos para fotografía real: sustituye `src` manteniendo `photoSlot`, `category`, `title` y `alt`.
  gallery: {
    sectionId: 'galeria',
    eyebrow: 'El centro',
    title: 'Un vistazo a su día a día',
    subtitle:
      'Espacios reservados para la fotografía real del centro: aulas, actividades de verano, patio e instalaciones y equipo.',
    note:
      'Imágenes de apoyo hasta incorporar las fotos reales. Cada hueco está identificado (aulas, actividades-verano, patio-instalaciones, equipo) y listo para sustituir sin tocar el diseño.',
    items: [
      {
        id: 'aulas',
        photoSlot: 'aulas',
        src: '/gallery/aulas.svg',
        alt: 'Espacio reservado para fotografía real de las aulas',
        category: 'Aulas',
        title: 'Aulas preparadas para aprender jugando',
      },
      {
        id: 'actividades-verano',
        photoSlot: 'actividades-verano',
        src: '/gallery/actividades-verano.svg',
        alt: 'Espacio reservado para fotografía real de actividades de verano',
        category: 'Actividades de verano',
        title: 'Actividades que ilusionan cada día',
      },
      {
        id: 'patio-instalaciones',
        photoSlot: 'patio-instalaciones',
        src: '/gallery/patio-instalaciones.svg',
        alt: 'Espacio reservado para fotografía real del patio y las instalaciones',
        category: 'Patio e instalaciones',
        title: 'Patio e instalaciones',
      },
      {
        id: 'equipo',
        photoSlot: 'equipo',
        src: '/gallery/equipo.svg',
        alt: 'Espacio reservado para fotografía real del equipo',
        category: 'Equipo',
        title: 'Equipo y dirección cercanos',
      },
    ],
  },

  contactForm: {
    sectionId: 'contacto',
    eyebrow: 'Contacto y visita',
    title: 'Hablemos de tu peque',
    subtitle:
      'Cuéntanos qué necesitas para solicitar plaza o agendar una visita. También puedes escribirnos por WhatsApp o llamarnos directamente.',
    submitEndpoint: '/api/contact',
    submitLabel: 'Enviar solicitud',
    demoNote:
      'Demo: el envío del formulario requiere conectar un endpoint real. Hasta entonces, gestiona la solicitud por WhatsApp o teléfono.',
    successMessage:
      'Hemos recibido tu mensaje. Te responderemos lo antes posible para confirmar plaza o visita.',
    privacyNote:
      'Al enviar este formulario aceptas nuestra política de privacidad (pendiente de revisión final).',
    privacyHref: '#privacidad',
    callCTA: { text: 'Llamar ahora', href: 'tel:+34658113351' },
    whatsappCTA: {
      text: 'Escribir por WhatsApp',
      href: 'https://wa.me/34658113351',
    },
    fields: [
      {
        name: 'name',
        label: 'Nombre completo',
        type: 'text',
        required: true,
        autoComplete: 'name',
        placeholder: 'Tu nombre y apellidos',
      },
      {
        name: 'phone',
        label: 'Teléfono',
        type: 'tel',
        required: true,
        autoComplete: 'tel',
        placeholder: '600 000 000',
      },
      {
        name: 'email',
        label: 'Email (opcional)',
        type: 'email',
        required: false,
        autoComplete: 'email',
        placeholder: 'tu@email.com',
      },
      {
        name: 'childAge',
        label: 'Edad del peque (opcional)',
        type: 'text',
        required: false,
        autoComplete: 'off',
        placeholder: 'Ej.: 2 años',
      },
      {
        name: 'reason',
        label: '¿Qué te gustaría hacer?',
        type: 'select',
        required: true,
        fullWidth: true,
        options: [
          { value: '', label: 'Selecciona una opción' },
          { value: 'visita', label: 'Agendar una visita' },
          { value: 'plaza', label: 'Solicitar información de plaza' },
          { value: 'verano', label: 'Escuela de verano (confirmar disponibilidad)' },
          { value: 'horarios', label: 'Consultar tramos y flexibilidad horaria' },
          { value: 'otro', label: 'Otra consulta' },
        ],
      },
      {
        name: 'message',
        label: 'Mensaje',
        type: 'textarea',
        required: true,
        rows: 4,
        placeholder: 'Cuéntanos brevemente qué necesitas (plaza, visita, edades, horarios...).',
      },
    ],
  },

  socialLinks: {
    instagram: '',
    facebook: '',
    google:
      'https://maps.google.com/?q=Centro+De+Educaci%C3%B3n+Infantil+Ang%C3%A9lica%2C+Urbanizaci%C3%B3n+Las+Rapaces%2C+C.+del+Buitre%2C+1%2C+11130+Chiclana+de+la+Frontera%2C+C%C3%A1diz',
  },

  legal: { privacy: null, terms: null, cookies: null },
  legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal', pending: true },
    { label: 'Privacidad', href: '#privacidad', pending: true },
    { label: 'Cookies', href: '#cookies', pending: true },
  ],

  seoSchema: {
    '@context': 'https://schema.org',
    '@type': 'ChildCare',
    name: 'Centro De Educación Infantil Angélica',
    telephone: '+34658113351',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Urbanización Las Rapaces, C. del Buitre, 1',
      addressLocality: 'Chiclana de la Frontera',
      addressRegion: 'Cádiz',
      postalCode: '11130',
      addressCountry: 'ES',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.6',
      reviewCount: '13',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        description: 'Abierto · Cierre: 17:00 (confirmar tramos por teléfono o WhatsApp)',
      },
    ],
  },
};
