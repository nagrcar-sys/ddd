// Business data configuration - ALL client-specific content goes here
// This file is the ONLY place you need to edit to customize a client's website
//
// ⚠️ PLANTILLA DE PRUEBA / TEMPLATE — NO USAR EN PRODUCCIÓN
// Este archivo contiene DATOS DE EJEMPLO ("Reformas Elite") para verificar la arquitectura.
// Para uso real: reemplazar TODOS los valores con datos del cliente real.
// Ver CLIENT_BRIEF.md para instrucciones completas.

export const businessConfig = {
  // Basic identity
  identity: {
    name: 'Reformas Elite',
    tagline: 'Transformamos espacios, creamos hogares',
    sector: 'reformas', // Used for theme preset selection
    logo: null, // URL or null for initial-based logo
    favicon: '/vite.svg',
  },

  // Header CTA (configurable from businessConfig)
  headerCTA: {
    text: 'Presupuesto gratis',
    href: '#contacto',
  },

  // Contact information
  contact: {
    phone: '+34 900 123 456',
    email: 'info@reformaselite.es',
    address: 'Calle Principal 123, 28001 Madrid',
    hours: 'Lun-Vie: 9:00 - 19:00 | Sáb: 10:00 - 14:00',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!1d-3.7038!2d40.4168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzAwLjQiTiAzwrAwMicxMy4zIlc!5e0!3m2!1ses!2ses!4v1234567890',
  },

  // Navigation structure
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],

  // Social media links
  socialLinks: {
    facebook: 'https://facebook.com/reformaselite',
    instagram: 'https://instagram.com/reformaselite',
    twitter: 'https://twitter.com/reformaselite',
    linkedin: '',
  },

  // Legal links
  legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal' },
    { label: 'Política de privacidad', href: '#privacidad' },
    { label: 'Política de cookies', href: '#cookies' },
  ],

  // Hero section
  hero: {
    title: 'Transformamos tu espacio con excelencia',
    subtitle: 'Más de 15 años de experiencia nos avalan. Calidad, confianza y resultados que superan expectativas.',
    primaryCTA: { text: 'Solicitar presupuesto', href: '#contacto' },
    secondaryCTA: { text: 'Ver nuestros trabajos', href: '#galeria' },
    backgroundImage: null, // URL or null for gradient fallback
    stats: [
      { value: '500+', label: 'Proyectos completados' },
      { value: '98%', label: 'Clientes satisfechos' },
      { value: '15+', label: 'Años de experiencia' },
      { value: '24/7', label: 'Atención disponible' },
    ],
    trustIndicators: [
      { icon: 'Shield', label: 'Garantía por escrito' },
      { icon: 'Truck', label: 'Servicio a domicilio' },
      { icon: 'Clock', label: 'Cumplimos plazos' },
      { icon: 'Star', label: 'Calidad premium' },
    ],
  },

  // Services section
  services: {
    title: 'Nuestros servicios',
    subtitle: 'Soluciones completas para tu hogar y negocio. Cada proyecto recibe la misma dedicación y excelencia.',
    variant: 'grid', // 'grid' or 'list'
    items: [
      {
        id: 'servicio-1',
        icon: 'sparkles',
        title: 'Reformas integrales',
        description: 'Transformamos tu espacio completamente, desde el diseño hasta la ejecución final, cuidando cada detalle.',
        features: ['Diseño 3D incluido', 'Gestión de licencias', 'Acabados premium', 'Plazo garantizado'],
      },
      {
        id: 'servicio-2',
        icon: 'wrench',
        title: 'Reparaciones y mantenimiento',
        description: 'Servicio rápido y eficaz para cualquier incidencia en tu hogar o negocio. Disponibles 24/7 para urgencias.',
        features: ['Presupuesto sin compromiso', 'Materiales de calidad', 'Garantía 12 meses', 'Limpieza incluida'],
      },
      {
        id: 'servicio-3',
        icon: 'home',
        title: 'Reformas de baños y cocinas',
        description: 'Especialistas en las estancias más importantes. Diseño funcional, materiales duraderos y estilo atemporal.',
        features: ['Fontanería y electricidad', 'Muebles a medida', 'Electrodomésticos', 'Accesibilidad'],
      },
      {
        id: 'servicio-4',
        icon: 'building',
        title: 'Rehabilitación de fachadas',
        description: 'Mejora la eficiencia energética y estética de tu edificio. Aislamiento térmico, impermeabilización y acabados.',
        features: ['Aislamiento SATE', 'Impermeabilización', 'Pintura especializada', 'Certificación energética'],
      },
      {
        id: 'servicio-5',
        icon: 'paintbrush',
        title: 'Pintura y decoración',
        description: 'Pintura interior/exterior, alisado de paredes, empapelado y técnicas decorativas. Acabados impecables.',
        features: ['Pinturas ecológicas', 'Alisado de gotelé', 'Empapelado premium', 'Asesoría de color'],
      },
      {
        id: 'servicio-6',
        icon: 'hammer',
        title: 'Carpintería y ebanistería',
        description: 'Muebles a medida, armarios empotrados, suelos de madera y restauración. Artesanía con tecnología moderna.',
        features: ['Diseño personalizado', 'Maderas certificadas', 'Herrajes premium', 'Instalación propia'],
      },
    ],
  },

  // Benefits section
  benefits: {
    title: 'Por qué elegirnos',
    subtitle: 'No somos la opción más barata. Somos la opción más segura.',
    items: [
      {
        icon: 'Shield',
        title: 'Garantía total',
        description: 'Todos nuestros trabajos incluyen garantía por escrito de 12 a 24 meses según el tipo de servicio.',
      },
      {
        icon: 'Award',
        title: 'Calidad certificada',
        description: 'Trabajamos con materiales homologados y cumplimos todas las normativas vigentes de construcción.',
      },
      {
        icon: 'Users',
        title: 'Equipo propio',
        description: 'No subcontratamos. Contamos con plantilla fija de especialistas formados en nuestra metodología.',
      },
      {
        icon: 'Clock',
        title: 'Plazos reales',
        description: 'Nos comprometemos por escrito con fechas de inicio y fin. Si no cumplimos, te compensamos.',
      },
      {
        icon: 'Heart',
        title: 'Atención personal',
        description: 'Un único interlocutor durante todo el proyecto. Disponible por WhatsApp, teléfono y email.',
      },
      {
        icon: 'TrendingUp',
        title: 'Valor añadido',
        description: 'Mejoramos la eficiencia energética y revalorizamos tu inmueble en cada intervención.',
      },
    ],
    differentiators: [
      {
        icon: 'CheckCircle',
        title: 'Presupuesto cerrado',
        description: 'Sin sorpresas. El precio final es el que firmamos. Cualquier cambio se negocia antes.',
      },
      {
        icon: 'MessageCircle',
        title: 'Comunicación constante',
        description: 'Informes semanales con fotos del avance. Decides tú cuándo visitar la obra.',
      },
      {
        icon: 'Shield',
        title: 'Seguro RC y decenal',
        description: 'Cobertura completa para tu tranquilidad. Documentación entregada antes de empezar.',
      },
      {
        icon: 'Award',
        title: 'Financiación a medida',
        description: 'Hasta 60 meses sin intereses. Gestionamos la documentación por ti.',
      },
    ],
  },

  // Gallery section
  gallery: {
    title: 'Nuestros proyectos',
    subtitle: 'Cada imagen cuenta una historia de transformación. Calidad visible en cada detalle.',
    items: [
      {
        id: 1,
        src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
        alt: 'Reforma integral de salón moderno',
        category: 'Reformas integrales',
        title: 'Salón contemporáneo',
      },
      {
        id: 2,
        src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
        alt: 'Cocina moderna con isla central',
        category: 'Cocinas',
        title: 'Cocina con isla',
      },
      {
        id: 3,
        src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        alt: 'Baño elegante con ducha a ras de suelo',
        category: 'Baños',
        title: 'Baño spa',
      },
      {
        id: 4,
        src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
        alt: 'Fachada rehabilitada con aislamiento SATE',
        category: 'Fachadas',
        title: 'Fachada SATE',
      },
      {
        id: 5,
        src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
        alt: 'Dormitorio principal reformado',
        category: 'Reformas integrales',
        title: 'Suite principal',
      },
      {
        id: 6,
        src: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80',
        alt: 'Oficina en casa integrada',
        category: 'Carpintería',
        title: 'Home office',
      },
    ],
  },

  // Testimonials section
  testimonials: {
    title: 'Lo que dicen nuestros clientes',
    subtitle: 'Más de 500 proyectos avalan nuestra trayectoria. Estas son algunas experiencias reales.',
    items: [
      {
        id: 1,
        name: 'María González',
        role: 'Propietaria, Restaurante La Terraza',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
        rating: 5,
        text: 'Reformaron nuestro restaurante en 3 semanas sin cerrar ni un solo día. La coordinación fue impecable y el resultado superó nuestras expectativas. Nuestros clientes notan la diferencia.',
        project: 'Reforma integral hostelería',
        location: 'Madrid',
      },
      {
        id: 2,
        name: 'Carlos Ruiz',
        role: 'Gerente, Clínica Dental Smile',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
        rating: 5,
        text: 'Necesitábamos adaptar la clínica a nuevas normativas sanitarias. Cumplieron plazos, presupuesto y la calidad de los acabados es excelente. Muy recomendables para sector sanitario.',
        project: 'Adaptación normativa clínica',
        location: 'Barcelona',
      },
      {
        id: 3,
        name: 'Ana Martínez',
        role: 'Dueña, Peluquería Estilo & Arte',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
        rating: 5,
        text: 'Transformaron un local antiguo en una peluquería moderna y funcional. La iluminación, los espejos, el flujo de trabajo... todo pensado al detalle. Mis clientas no dejan de elogiar el espacio.',
        project: 'Nuevo local comercial',
        location: 'Valencia',
      },
      {
        id: 4,
        name: 'Roberto Sánchez',
        role: 'Director, Inmobiliaria Prime Homes',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
        rating: 5,
        text: 'Trabajamos con ellos para poner a punto pisos antes de venta. La revalorización media es del 15-20%. Rápidos, limpios y con acabados que enamoran en las fotos. Clave para nuestro negocio.',
        project: 'Home staging y reformas express',
        location: 'Sevilla',
      },
      {
        id: 5,
        name: 'Laura Fernández',
        role: 'Propietaria, Taller AutoRápido',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80',
        rating: 5,
        text: 'Ampliación del taller con zona de recepción y oficinas. Gestionaron licencias industriales complejas sin que yo tuviera que preocuparme. Profesionales de principio a fin.',
        project: 'Ampliación nave industrial',
        location: 'Bilbao',
      },
      {
        id: 6,
        name: 'Javier López',
        role: 'Gerente, Reforma Hogar SL',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
        rating: 5,
        text: 'Como empresa del sector, valoramos la seriedad. Subcontratamos trabajos de carpintería y pintura. Cumplen plazos, materiales de primera y comunicación fluida. Seguiremos colaborando.',
        project: 'Colaboración B2B carpintería',
        location: 'Zaragoza',
      },
    ],
    autoPlay: true,
    autoPlayInterval: 5000,
  },

  // Team section
  team: {
    title: 'Nuestro equipo',
    subtitle: 'Plantilla fija, no subcontratados. Especialistas formados en nuestra metodología. Un interlocutor único para tu proyecto.',
    members: [
      {
        name: 'Antonio Vargas',
        role: 'Director Técnico / Fundador',
        specialty: 'Ingeniero de Edificación. 20 años dirigiendo obras complejas. Especialista en rehabilitación energética, patologías estructurales y normativa CTE.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/antoniovargas-directortecnico' },
      },
      {
        name: 'Carmen Ruiz',
        role: 'Jefa de Obra / Coordinadora Proyectos',
        specialty: 'Arquitecta técnica. Gestión de 15+ obras simultáneas. Control de plazos, calidad, seguridad y comunicación con cliente. Certificada PMP.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/carmenruiz-jefaobra' },
      },
      {
        name: 'Roberto Márquez',
        role: 'Maestro Carpintero / Ebanista',
        specialty: '30 años en carpintería de alta decoración. Muebles a medida, armarios empotrados, suelos madera, restauración patrimonio. Formación dual Alemania.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/robertomarquez-ebanista' },
      },
      {
        name: 'Patricia Domínguez',
        role: 'Interiorista / Diseñadora 3D',
        specialty: 'Grado Diseño Interior + Máster Visualización Arquitectónica. Planos 2D, renders fotorrealistas, realidad virtual para visita previa. Selección materiales y paletas.',
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4d3e?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/patriciadominguez-interiorista' },
      },
    ],
  },

  // FAQ section
  faq: {
    title: 'Preguntas frecuentes',
    subtitle: 'Resolvemos tus dudas antes de empezar. Si no está aquí, llámanos al +34 900 123 456 o escríbenos.',
    faqs: [
      {
        question: '¿Cómo funciona el proceso desde que contacto hasta la entrega?',
        answer: '1) Visita gratuita y toma de requerimientos (48h). 2) Presupuesto cerrado y detallado por partidas (5-7 días). 3) Firma y planificación (licencias, materiales, calendario). 4) Ejecución con informes semanales y fotos. 5) Revisión final, acta de recepción y entrega documentación (garantías, certificados, manuales).',
      },
      {
        question: '¿El presupuesto es realmente cerrado? ¿No hay sorpresas?',
        answer: 'Sí, cerrado por escrito. Incluye: mano de obra, materiales, gestión de residuos, licencias menores, limpieza final e IVA. Solo varía si TÚ solicitas cambios (siempre presupuestados y firmados antes) o aparecen imprevistos ocultos (tuberías rotas, estructura dañada) que documentamos y autorizas.',
      },
      {
        question: '¿Gestionáis licencias y permisos?',
        answer: 'Completamente. Licencia de obra menor/mayor, declaraciones responsables, comunicación previa, proyectos técnicos, certificados fin de obra, cédulas habitabilidad, eficiencia energética. Tú solo firmas; nosotros tramitamos.',
      },
      {
        question: '¿Qué garantía ofrecéis?',
        answer: 'Garantía por escrito 12-24 meses según partida (fontanería/electricidad 24m, acabados 12m, estructural 10 años vía seguro decenal). Seguro RC y decenal vigentes. Documentación entregada antes de empezar. Respondemos en <48h ante cualquier incidencia.',
      },
      {
        question: '¿Podéis trabajar en horario comercial / fines de semana?',
        answer: 'Sí. Adaptamos horarios a tu actividad: obras en horario nocturno, festivos, fines de semana o por fases para que no cierres tu negocio. Comercios, restaurantes, clínicas, oficinas: experiencia contrastada.',
      },
      {
        question: '¿Hacéis reformas de baños/cocinas sin obra mayor?',
        answer: 'Sí, "reforma exprés" 5-10 días: cambio bañera por ducha, alicatado, mueble, grifería, mampara, pintura. Sin mover tabiques ni instalaciones principales. Ideal para alquiler/venta. Presupuesto fijo, fecha fija.',
      },
      {
        question: '¿Qué pasa si hay un imprevisto durante la obra?',
        answer: 'Lo documentamos con fotos/vídeo, te lo explicamos claro, te damos opciones con precios y TÚ decides. No avanzamos sin tu ok escrito (WhatsApp/email vale). El 95% de imprevistos se resuelven en <24h sin parar la obra.',
      },
      {
        question: '¿Ofrecéis financiación?',
        answer: 'Sí, hasta 60 meses sin intereses (sujeto a entidad financiera). Gestionamos papeleo: solo firmas. También aceptamos pago por hitos (inicio, 50%, 80%, fin) sin intereses. Factura oficial con IVA desglosado.',
      },
    ],
  },

  // Contact section
  contactForm: {
    title: 'Hablemos de tu proyecto',
    subtitle: 'Cuéntanos qué necesitas y te contactaremos en menos de 24h para agendar una visita sin compromiso.',
    submitEndpoint: '/api/contact',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Juan Pérez' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'juan@ejemplo.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: false, placeholder: '+34 600 000 000' },
      { name: 'service', label: 'Servicio de interés', type: 'select', required: false, options: [
        { value: '', label: 'Selecciona un servicio' },
        { value: 'reformas', label: 'Reformas integrales' },
        { value: 'banos-cocinas', label: 'Baños y cocinas' },
        { value: 'fachadas', label: 'Fachadas y aislamiento' },
        { value: 'pintura', label: 'Pintura y decoración' },
        { value: 'carpinteria', label: 'Carpintería a medida' },
        { value: 'mantenimiento', label: 'Mantenimiento y reparaciones' },
        { value: 'otro', label: 'Otro / Asesoramiento' },
      ]},
      { name: 'message', label: 'Mensaje', type: 'textarea', required: true, placeholder: 'Cuéntanos los detalles de tu proyecto...', rows: 5 },
    ],
  },

  // SEO metadata
  seo: {
    title: 'Reformas Elite - Transformamos espacios, creamos hogares',
    description: 'Más de 15 años de experiencia en reformas integrales. Calidad, confianza y resultados que superan expectativas. Presupuesto sin compromiso.',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
  },
};

export default businessConfig;