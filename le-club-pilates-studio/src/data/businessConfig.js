// Contenido de LE CLUB – Pilates Studio
// Fuente: CLIENT_BRIEF.md (generado con client-brief-to-config y normalizado para los componentes).

export const businessConfig = {
  identity: {
    name: 'LE CLUB – Pilates Studio',
    tagline: 'Pilates máquina y movimiento consciente en El Puerto de Santa María',
    sector: 'estetica',
    logo: null,
    favicon: '/favicon.svg',
  },

  seo: {
    title: 'LE CLUB – Pilates Studio | Pilates máquina y clases en El Puerto de Santa María',
    description: 'Estudio de pilates en El Puerto de Santa María con máquinas nuevas, clases adaptadas por niveles y atención cercana. Consulta plazas y reserva por WhatsApp.',
    ogImage: '/images/og-image.jpg',
    twitterCard: 'summary_large_image',
    themeColor: '#7c5c6f',
  },

  headerCTA: {
    text: 'Reservar plaza o clase de prueba',
    href: '#contacto',
  },

  contact: {
    phone: '+34 649 95 77 94',
    email: '',
    address: 'Centro Comercial Vistahermosa, Bajos edificio principal, Local 15, 11500 El Puerto de Sta María, Cádiz',
    hours: 'Abierto por la tarde desde las 17:00. Consulta los horarios de las sesiones y las plazas por WhatsApp o teléfono.',
    whatsappUrl: 'https://wa.me/34649957794',
    mapEmbedUrl: 'https://www.google.com/maps?q=JP2X%2B24%20El%20Puerto%20de%20Sta%20Mar%C3%ADa&output=embed',
  },

  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Por qué elegirnos', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Opiniones', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],

  socialLinks: {},

  footerNote: 'Estudio de pilates en El Puerto de Santa María. Consulta horarios y reserva tu plaza por WhatsApp.',

  hero: {
    layout: null,
    badge: 'El Puerto de Santa María · Cádiz',
    title: 'Pilates en El Puerto de Santa María',
    subtitle: 'Un espacio amplio, luminoso y acogedor para moverte con intención. Pilates máquina y clases adaptadas a tu nivel, con un equipo que te acompaña de cerca.',
    primaryCTA: { text: 'Reservar plaza o clase de prueba', href: '#contacto' },
    secondaryCTA: { text: 'Escribir por WhatsApp', href: 'https://wa.me/34649957794' },
    backgroundImage: '/images/hero-pilates.jpg',
    stats: [
      { value: '5,0', label: 'Valoración en Google' },
      { value: '133', label: 'Opiniones de clientes' },
      { value: '17:00', label: 'Apertura de tarde' },
      { value: '4', label: 'Servicios de pilates' },
    ],
    trustIndicators: [
      { icon: 'Sparkles', label: 'Equipo nuevo y cuidado' },
      { icon: 'HeartHandshake', label: 'Trato cercano y atento' },
      { icon: 'Target', label: 'Clases adaptadas a tu nivel' },
      { icon: 'MapPin', label: 'En El Puerto de Santa María' },
    ],
    contactCard: {
      eyebrow: 'Atención personalizada',
      title: 'Empieza cuando quieras',
      text: 'Cuéntanos qué necesitas y te orientamos sobre plazas, niveles y horarios.',
      whatsappText: 'Escribir por WhatsApp',
      phoneText: 'Llamar ahora',
      href: '#contacto',
      linkText: 'O envíanos el formulario de contacto',
    },
  },

  services: {
    title: 'Nuestros servicios',
    subtitle: 'Pilates máquina, clases por niveles y atención cercana en un estudio pensado para tu bienestar.',
    variant: 'featured',
    items: [
      {
        id: 'servicio-1',
        icon: 'Dumbbell',
        title: 'Pilates máquina',
        description: 'Trabaja fuerza, control y postura con máquinas nuevas en un estudio amplio y luminoso.',
        features: ['Máquinas nuevas', 'Sesiones guiadas', 'Adaptado a tu nivel', 'En El Puerto de Santa María'],
      },
      {
        id: 'servicio-2',
        icon: 'Users',
        title: 'Clases adaptadas por niveles',
        description: 'Sesiones pensadas para quien empieza y para quien ya practica, con una exigencia ajustada a cada persona.',
        features: ['Iniciación', 'Distintos niveles', 'Progresión gradual', 'Atención individual'],
      },
      {
        id: 'servicio-3',
        icon: 'Activity',
        title: 'Sesiones dinámicas y variadas',
        description: 'Clases que combinan fuerza, movilidad y equilibrio para que cada sesión sea diferente y estimulante.',
        features: ['Fuerza y control', 'Movilidad', 'Equilibrio', 'Rutinas variadas'],
      },
      {
        id: 'servicio-4',
        icon: 'HeartHandshake',
        title: 'Atención personalizada e iniciación',
        description: 'El equipo te orienta desde la primera clase y ajusta cada ejercicio a tus necesidades.',
        features: ['Primera clase guiada', 'Corrección postural', 'Seguimiento cercano', 'Reserva por WhatsApp'],
      },
    ],
  },

  benefits: {
    title: 'Por qué elegir LE CLUB',
    subtitle: 'Un estudio cuidado en cada detalle y un equipo que se implica en tu progreso.',
    items: [
      { icon: 'Sparkles', title: 'Estudio amplio y luminoso', description: 'Un espacio cuidado, limpio y bien decorado donde entrenar con calma.' },
      { icon: 'Award', title: 'Equipo nuevo', description: 'Máquinas y material recientes para practicar con confianza.' },
      { icon: 'Users', title: 'Equipo cercano', description: 'Trato atento y profesional desde el primer momento.' },
      { icon: 'Target', title: 'Clases a tu medida', description: 'Cada sesión se adapta a tu nivel y a tus necesidades.' },
      { icon: 'Activity', title: 'Sesiones dinámicas', description: 'Rutinas variadas que combinan fuerza, movilidad y equilibrio.' },
      { icon: 'MapPin', title: 'En el centro de El Puerto', description: 'Nos encuentras en Centro Comercial Vistahermosa, Local 15.' },
    ],
    differentiatorsTitle: 'Lo que nos hace diferentes',
    differentiatorsSubtitle: 'Detalles que hacen que entrenar aquí sea una experiencia cómoda y cercana.',
    differentiators: [
      { icon: 'Star', title: '5,0 estrellas en Google', description: '133 clientes valoran positivamente nuestra forma de trabajar.' },
      { icon: 'HeartHandshake', title: 'Atención personalizada', description: 'El equipo corrige y adapta cada ejercicio, con especial cercanía en las clases de Teresa.' },
      { icon: 'Clock', title: 'Apertura de tarde', description: 'Empezamos a las 17:00 y te orientamos sobre los horarios de cada sesión.' },
      { icon: 'MessageCircle', title: 'Reserva directa', description: 'Escríbenos por WhatsApp o llámanos para consultar plazas y reservar.' },
    ],
  },

  gallery: {
    title: 'El estudio',
    subtitle: 'Un vistazo al espacio, las clases y la forma de trabajar de LE CLUB.',
    layout: 'masonry',
    cta: { text: 'Reservar plaza o clase de prueba', href: '#contacto' },
    items: [
      { id: 1, src: '/images/hero-pilates.jpg', alt: 'Práctica de pilates en el estudio', category: 'Pilates', title: 'Pilates en el estudio' },
      { id: 2, src: '/images/espacio-luminoso.jpg', alt: 'Espacio luminoso y limpio para las clases', category: 'Instalaciones', title: 'Un espacio para moverte con calma' },
      { id: 3, src: '/images/sesion-pilates.jpg', alt: 'Sesión de pilates adaptada por niveles', category: 'Clases', title: 'Clases adaptadas a ti' },
      { id: 4, src: '/images/fuerza-control.jpg', alt: 'Trabajo de fuerza y control postural', category: 'Entrenamiento', title: 'Fuerza y control' },
      { id: 5, src: '/images/movilidad.jpg', alt: 'Ejercicios de movilidad y estiramiento', category: 'Movimiento', title: 'Movilidad y estiramiento' },
      { id: 6, src: '/images/equilibrio.jpg', alt: 'Práctica de equilibrio y bienestar', category: 'Bienestar', title: 'Equilibrio y bienestar' },
    ],
  },

  testimonials: {
    title: 'Lo que dicen nuestros clientes',
    subtitle: 'Opiniones reales de quienes ya han probado el estudio en El Puerto de Santa María.',
    layout: 'carousel',
    cta: { label: '¿Quieres probar una clase?', text: 'Reservar plaza o clase de prueba', href: '#contacto' },
    autoPlay: true,
    autoPlayInterval: 6000,
    testimonials: [
      {
        id: 1,
        name: 'Arantzazu Rodriguez',
        role: 'Clienta de LE CLUB',
        rating: 5,
        text: 'Maravilloso descubrimiento para hacer pilates en El Puerto de Santa Maria. Estudio amplio, muy cuidado, bien decorado y limpio. La instructora Teresa encantadora, hace las clases muy dinámicas y variadas.',
        avatar: null,
        project: 'Pilates en El Puerto de Santa María',
        location: 'El Puerto de Santa María',
        fictitious: false,
      },
      {
        id: 2,
        name: 'Pascual navalon valero',
        role: 'Cliente de LE CLUB',
        rating: 5,
        text: 'Estoy encantado con este centro de pilates. Las instalaciones están muy cuidadas, el ambiente es agradable y el trato del equipo es excelente. Las clases están muy bien dirigidas y adaptadas al nivel de cada persona, prestando mucha atención.',
        avatar: null,
        project: 'Clases adaptadas por niveles',
        location: 'El Puerto de Santa María',
        fictitious: false,
      },
      {
        id: 3,
        name: 'Piluca Ybarra Gayán',
        role: 'Clienta de LE CLUB',
        rating: 5,
        text: 'Me apunté para probar pilates máquina y me ha encantado! Tienen diferentes niveles que se adaptan a ti, personal muy profesional, y el centro es muy acogedor y con todo el equipo nuevo. Lo recomiendo sin duda',
        avatar: null,
        project: 'Pilates máquina',
        location: 'El Puerto de Santa María',
        fictitious: false,
      },
    ],
  },

  contactForm: {
    title: 'Reserva tu plaza',
    subtitle: 'Escríbenos por WhatsApp al 649 95 77 94 o completa el formulario. Te responderemos para confirmar horarios y plazas.',
    submitEndpoint: '/api/contact',
    submitLabel: 'Solicitar plaza',
    successMessage: 'Gracias. Te responderemos por WhatsApp o teléfono para confirmar tu plaza.',
    privacyNote: 'Te responderemos por WhatsApp o teléfono para confirmar tu plaza.',
    privacyHref: '',
    formFields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Tu nombre' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'tu@email.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: false, placeholder: '649 95 77 94' },
      {
        name: 'service',
        label: 'Servicio de interés',
        type: 'select',
        required: false,
        options: [
          { value: '', label: 'Selecciona un servicio' },
          { value: 'servicio-1', label: 'Pilates máquina' },
          { value: 'servicio-2', label: 'Clases adaptadas por niveles' },
          { value: 'servicio-3', label: 'Sesiones dinámicas y variadas' },
          { value: 'servicio-4', label: 'Atención personalizada e iniciación' },
          { value: 'otro', label: 'Otro / Asesoramiento' },
        ],
      },
      { name: 'message', label: 'Cuéntanos qué necesitas', type: 'textarea', required: true, placeholder: 'Escribe aquí tu consulta...', rows: 5 },
    ],
  },

  faq: {
    title: 'Preguntas frecuentes',
    subtitle: 'Resolvemos las dudas más habituales antes de tu primera clase.',
    faqs: [
      {
        question: '¿A qué hora abre el estudio?',
        answer: 'Abrimos por la tarde desde las 17:00. Los horarios concretos de cada sesión se consultan y reservan por WhatsApp o teléfono.',
      },
      {
        question: '¿Puedo probar una clase si nunca he hecho pilates?',
        answer: 'Sí. Ofrecemos clases de iniciación y adaptamos los ejercicios a tu nivel y a tus necesidades desde la primera sesión.',
      },
      {
        question: '¿Qué diferencia al pilates máquina de las clases de suelo?',
        answer: 'En pilates máquina trabajas con equipo nuevo que ayuda a guiar el movimiento y a ajustar la intensidad; en las clases de suelo se trabaja fuerza, movilidad y equilibrio con el propio cuerpo.',
      },
      {
        question: '¿Cómo reservo plaza?',
        answer: 'Escríbenos por WhatsApp al 649 95 77 94, llámanos o envía el formulario de contacto. Te confirmamos la plaza y el horario.',
      },
    ],
  },
};

export default businessConfig;
