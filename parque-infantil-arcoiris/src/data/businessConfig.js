// Contenido de Parque Infantil Arcoiris
// ÚNICA fuente de datos del sitio. Todos los datos son reales y verificados de Google Maps
// o facilitados para esta demo. No añadir datos de negocio no confirmados.
// Para sustituir el emblema tipográfico por el logo oficial: poner la ruta en identity.logo.

export const businessConfig = {
  identity: {
    name: 'PARQUE INFANTIL ARCOIRIS',
    shortName: 'Arco Iris',
    tagline: 'Escuela infantil en El Puerto de Santa María',
    sector: 'guarderia',
    logo: null, // Ej.: '/images/logo-arcoiris.png' cuando el centro facilite el logo oficial
    favicon: '/favicon.svg',
  },

  headerCTA: {
    text: 'Solicitar plaza / Visita',
    href: '#contacto',
  },

  contact: {
    phone: '+34 672 79 62 87',
    telHref: 'tel:+34672796287',
    whatsapp: '+34 672 79 62 87',
    whatsappUrl: 'https://wa.me/34672796287',
    address: 'Calle Ntra. Sra. de los Ángeles, 2, 11500 El Puerto de Santa María, Cádiz',
    plusCode: 'JQ23+6C El Puerto de Sta María',
    hoursShort: 'Abierto · Cierre: 17:00',
    hours: 'Abierto · Cierre a las 17:00. Los tramos concretos y la flexibilidad horaria se confirman por teléfono o WhatsApp.',
    hoursNote: 'Tramos y flexibilidad horaria: confirma por teléfono o WhatsApp.',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Calle%20Ntra.%20Sra.%20de%20los%20%C3%81ngeles%2C%202%2C%2011500%20El%20Puerto%20de%20Santa%20Mar%C3%ADa%2C%20C%C3%A1diz&output=embed',
    googleMapsUrl:
      'https://maps.google.com/?q=Parque+Infantil+Arcoiris%2C+Calle+Ntra.+Sra.+de+los+%C3%81ngeles%2C+2%2C+11500+El+Puerto+de+Santa+Mar%C3%ADa%2C+C%C3%A1diz',
    rating: '4,8',
    reviewCount: 26,
  },

  navigation: [
    { label: 'El centro', href: '#pilares' },
    { label: 'Familias', href: '#familias' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Contacto', href: '#contacto' },
  ],

  hero: {
    badge: '4,8 ★ · 26 reseñas en Google',
    title: 'La tranquilidad de dejarlos donde ya se sienten en casa.',
    subtitle:
      'Escuela infantil en El Puerto de Santa María con adaptación cercana desde bebés de pocos meses, trato familiar y comida casera. Sin agobios, con el cariño de siempre.',
    primaryCTA: {
      text: 'Escribir por WhatsApp',
      href: 'https://wa.me/34672796287',
    },
    secondaryCTA: {
      text: 'Agendar visita',
      href: '#contacto',
    },
    highlights: [
      'Adaptación desde los primeros meses',
      'Comida casera',
      'En el centro de El Puerto',
    ],
    quickCard: {
      eyebrow: 'Información rápida',
      status: 'Abierto · Cierre: 17:00',
      address: 'Calle Ntra. Sra. de los Ángeles, 2',
      city: '11500 El Puerto de Santa María, Cádiz',
      plusCode: 'JQ23+6C El Puerto de Sta María',
      hoursNote: 'Tramos y flexibilidad horaria: consúltanos por teléfono o WhatsApp.',
      whatsappText: 'WhatsApp',
      phoneText: 'Llamar',
      mapText: 'Cómo llegar',
    },
  },

  metrics: {
    eyebrow: 'En un vistazo',
    items: [
      { value: '4,8 ★', label: 'Valoración en Google' },
      { value: '26', label: 'Reseñas de familias' },
      { value: 'Casera', label: 'Comedor y menús' },
      { value: 'Cercana', label: 'Adaptación desde meses' },
      { value: 'El Puerto', label: 'Calle Ntra. Sra. de los Ángeles, 2' },
    ],
  },

  pillars: {
    sectionId: 'pilares',
    eyebrow: 'Cómo acompañamos a los más pequeños',
    title: 'Cuatro cosas que las familias notan desde el primer día',
    subtitle:
      'No hace falta una gran promesa: basta con que el niño esté bien, que la comida sepa a casa y que las familias puedan respirar tranquilas.',
    items: [
      {
        id: 'adaptacion',
        number: '01',
        eyebrow: 'Los primeros días',
        title: 'Adaptación sin agobios',
        description:
          'Elegir guardería puede agobiar. Por eso el acompañamiento empieza por lo más importante: que el pequeño se sienta seguro desde el primer día, también cuando llega con pocos meses.',
        note: 'Una familia cuenta que su hijo entró con 7 meses y fue feliz desde el primer día.',
      },
      {
        id: 'comedor',
        number: '02',
        eyebrow: 'La mesa',
        title: 'Comedor y menús caseros',
        description:
          'Comida casera y un menú completo aparecen una y otra vez entre los motivos por los que las familias recomiendan el centro.',
        note: 'Consulta los menús y los tramos del comedor por teléfono o WhatsApp.',
      },
      {
        id: 'equipo',
        number: '03',
        eyebrow: 'Las personas',
        title: 'Equipo con vocación y trato familiar',
        description:
          'Las familias describen a las profesoras como maravillosas, cariñosas y cercanas: ese «como si fueran familia» es el centro de la experiencia.',
        note: '«Ha sido como dejarlos con un familiar.»',
      },
      {
        id: 'instalaciones',
        number: '04',
        eyebrow: 'El espacio',
        title: 'Instalaciones y juego seguro',
        description:
          'Un espacio preparado para la rutina diaria de los niños, que las propias familias destacan junto al comedor en sus valoraciones.',
        note: 'Conoce las aulas y el patio durante tu visita.',
      },
    ],
  },

  trust: {
    sectionId: 'familias',
    eyebrow: 'Confianza de familias',
    title: 'Lo que cuentan quienes ya han confiado en Arco Iris',
    subtitle:
      'Reseñas reales de Google Maps de familias del centro, con sus nombres y fechas tal como aparecen publicadas.',
    summary: {
      rating: '4,8 ★',
      count: '26 reseñas en Google',
      note: 'Valoración media verificada en Google Maps.',
    },
    reviews: [
      {
        id: 'clara-garijo',
        name: 'Clara Garijo',
        date: 'Hace un mes',
        rating: 5,
        text: 'Mis 3 hijos han ido a Arco Iris, y las 3 experiencias han sido estupendas. Las profesores son maravillosas, tratan a los niños con mucho cariño, como si fueran familia. La comida es casera y el menú súper completo.',
        sourceLabel: 'Reseña en Google',
      },
      {
        id: 'rocio-novillo',
        name: 'Rocio Novillo',
        date: 'Hace 2 meses',
        rating: 5,
        text: 'Encontrar guardería me tenía muy agobiada, hasta que conocí Arcoíris. Mi hijo entró con 7 meses y, aunque pensábamos que la adaptación sería complicada, desde el primer día ha ido feliz.',
        sourceLabel: 'Reseña en Google',
      },
      {
        id: 'maria-rodriguez',
        name: 'Maria Rodriguez',
        date: 'Hace 6 meses',
        rating: 5,
        text: 'La mejor escuela infantil del Puerto de Santa María! Hemos llevado allí a nuestros dos hijos y volveriamos a hacerlo siempre. Ha sido como dejarlos con un familiar. Trato super cercano, comida casera y vocación.',
        sourceLabel: 'Reseña en Google',
      },
    ],
    excerpts: [
      'Desde el primer día sentimos que habíamos acertado.',
      'Los menús del comedor estupendos, y las instalaciones las mejores.',
      'Gracias por estos años y si Dios quiere, volver repetir.',
    ],
    googleReviewsLabel: 'Ver ubicación y reseñas en Google Maps',
    googleReviewsUrl:
      'https://maps.google.com/?q=Parque+Infantil+Arcoiris%2C+Calle+Ntra.+Sra.+de+los+%C3%81ngeles%2C+2%2C+11500+El+Puerto+de+Santa+Mar%C3%ADa%2C+C%C3%A1diz',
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
      'Espacios reservados para la fotografía real del centro: aulas, comedor, patio e instalaciones y equipo.',
    note:
      'Ilustraciones de apoyo hasta incorporar las fotos reales. Cada hueco está identificado (aulas, comedor, patio/instalaciones, equipo) y listo para sustituir sin tocar el diseño.',
    items: [
      {
        id: 'aulas',
        photoSlot: 'aulas',
        src: '/gallery/aulas.svg',
        alt: 'Espacio reservado para fotografía real de las aulas',
        category: 'Aulas',
        title: 'Aulas',
      },
      {
        id: 'comedor',
        photoSlot: 'comedor',
        src: '/gallery/comedor.svg',
        alt: 'Espacio reservado para fotografía real del comedor',
        category: 'Comedor',
        title: 'Comedor y menús caseros',
      },
      {
        id: 'patio',
        photoSlot: 'patio-instalaciones',
        src: '/gallery/patio.svg',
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
        title: 'Equipo y trato familiar',
      },
    ],
  },

  contactForm: {
    sectionId: 'contacto',
    eyebrow: 'Contacto y visita',
    title: 'Hablemos de tu pequeño',
    subtitle:
      'Cuéntanos qué necesitas para solicitar plaza o agendar una visita. También puedes escribirnos por WhatsApp o llamarnos directamente.',
    submitEndpoint: '/api/contact',
    submitLabel: 'Enviar solicitud',
    demoNote:
      'Demo: el envío del formulario requiere conectar un endpoint real. Hasta entonces, gestiona la solicitud por WhatsApp o teléfono.',
    successMessage:
      'Hemos recibido tu mensaje. Te responderemos lo antes posible para confirmar plaza o visita.',
    privacyNote: 'Al enviar este formulario aceptas nuestra política de privacidad (pendiente de revisión final).',
    privacyHref: '#privacidad',
    callCTA: { text: 'Llamar ahora', href: 'tel:+34672796287' },
    whatsappCTA: {
      text: 'Escribir por WhatsApp',
      href: 'https://wa.me/34672796287',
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
        placeholder: '+34 600 000 000',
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
        name: 'reason',
        label: '¿Qué te gustaría?',
        type: 'select',
        required: false,
        options: [
          { value: '', label: 'Selecciona una opción' },
          { value: 'plaza', label: 'Solicitar plaza' },
          { value: 'visita', label: 'Agendar una visita' },
          { value: 'horarios', label: 'Consultar horarios y comedor' },
          { value: 'otro', label: 'Otra consulta' },
        ],
      },
      {
        name: 'message',
        label: 'Cuéntanos un poco más',
        type: 'textarea',
        required: true,
        placeholder: 'Edad del niño, momento de entrada o cualquier duda que tengas...',
        rows: 4,
      },
    ],
  },

  legalLinks: [
    { id: 'aviso-legal', label: 'Aviso legal', href: '#aviso-legal', pending: true },
    { id: 'privacidad', label: 'Privacidad', href: '#privacidad', pending: true },
    { id: 'cookies', label: 'Cookies', href: '#cookies', pending: true },
  ],
  legalNote: 'Aviso legal, privacidad y cookies pendientes de revisión legal final.',

  seo: {
    title: 'Parque Infantil Arcoiris | Escuela infantil en El Puerto de Santa María',
    description:
      'Parque Infantil Arcoiris, escuela infantil en Calle Ntra. Sra. de los Ángeles, 2, El Puerto de Santa María (Cádiz). 4,8 ★ en Google (26 reseñas), adaptación cercana y comida casera. Cierre a las 17:00. Teléfono y WhatsApp: +34 672 79 62 87.',
    ogImage: '/og-image.svg',
    themeColor: '#0F3D4C',
    twitterCard: 'summary_large_image',
  },
};

export default businessConfig;
