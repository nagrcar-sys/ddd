// Business data configuration - ALL client-specific content goes here
// This file is the ONLY place you need to edit to customize a client's website

export const businessConfig = {
  // Basic identity
  identity: {
    name: 'Estética Lumina',
    tagline: 'Tu belleza, nuestra pasión',
    sector: 'estetica', // Used for theme preset selection
    logo: null, // URL or null for initial-based logo
    favicon: '/vite.svg',
  },

  // Contact information
  contact: {
    phone: '+34 911 222 333',
    email: 'info@esteticalumina.es',
    address: 'Av. de la Belleza 45, 28004 Madrid',
    hours: 'Lun-Vie: 10:00 - 20:00 | Sáb: 10:00 - 14:00',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!1d-3.7038!2d40.4168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzAwLjQiTiAzwrAwMicxMy4zIlc!5e0!3m2!1ses!2ses!4v1234567890',
  },

  // Navigation structure
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Tratamientos', href: '#servicios' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Opiniones', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],

  // Social media links
  socialLinks: {
    facebook: 'https://facebook.com/esteticalumina',
    instagram: 'https://instagram.com/esteticalumina',
    twitter: '',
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
    title: 'Descubre tu mejor versión',
    subtitle: 'Tratamientos faciales y corporales personalizados con tecnología de vanguardia. Resultados visibles desde la primera sesión.',
    primaryCTA: { text: 'Reservar cita', href: '#contacto' },
    secondaryCTA: { text: 'Ver tratamientos', href: '#servicios' },
    backgroundImage: null,
    stats: [
      { value: '2.000+', label: 'Clientes satisfechos' },
      { value: '99%', label: 'Resultados visibles' },
      { value: '10+', label: 'Años de experiencia' },
      { value: '5★', label: 'Valoración media' },
    ],
    trustIndicators: [
      { icon: 'Shield', label: 'Productos certificados' },
      { icon: 'Sparkles', label: 'Tecnología avanzada' },
      { icon: 'UserCheck', label: 'Diagnóstico personalizado' },
      { icon: 'Heart', label: 'Trato cercano y honesto' },
    ],
  },

  // Services section
  services: {
    title: 'Nuestros tratamientos',
    subtitle: 'Combina ciencia y belleza con protocolos exclusivos diseñados para ti.',
    variant: 'grid',
    items: [
      {
        id: 'servicio-1',
        icon: 'sparkles',
        title: 'Hydrafacial Premium',
        description: 'Limpieza profunda, exfoliación, extracción e hidratación en un solo tratamiento. Piel luminosa al instante.',
        features: ['Sin dolor ni downtime', 'Apto todo tipo de piel', 'Resultados inmediatos', 'Personalizable'],
      },
      {
        id: 'servicio-2',
        icon: 'zap',
        title: 'Radiofrecuencia Facial',
        description: 'Estimula colágeno y elastina para reafirmar el óvalo facial. Efecto lifting sin cirugía.',
        features: ['Reafirma y tensa', 'Reduce arrugas', 'Mejora textura', 'Sesiones 30 min'],
      },
      {
        id: 'servicio-3',
        icon: 'droplet',
        title: 'Mesoterapia Virtual',
        description: 'Principios activos (ácido hialurónico, vitaminas) sin agujas. Hidratación profunda y revitalización.',
        features: ['Sin agujas ni dolor', 'Ácido hialurónico puro', 'Efecto glow inmediato', 'Protocolos anti-edad'],
      },
      {
        id: 'servicio-4',
        icon: 'scissors',
        title: 'Láser Diodo Depilación',
        description: 'Depilación definitiva segura y eficaz. Tecnología de última generación para todo tipo de piel y vello.',
        features: ['Resultados permanentes', 'Indoloro con enfriamiento', 'Rápido y seguro', 'Homologado médico'],
      },
      {
        id: 'servicio-5',
        icon: 'leaf',
        title: 'Tratamientos Corporales',
        description: 'Reducción de celulitis, flacidez y adiposidad localizada. Protocolos combinados: radiofrecuencia, presoterapia, cavitación.',
        features: ['Plan personalizado', 'Tecnología combinada', 'Resultados medibles', 'Sesiones relajantes'],
      },
      {
        id: 'servicio-6',
        icon: 'eye',
        title: 'Diseño de Cejas y Pestañas',
        description: 'Microblading, laminado de cejas, lifting y tinte de pestañas. Mirada perfecta sin maquillaje diario.',
        features: ['Diseño morfológico', 'Pigmentos hipoalergénicos', 'Duración 12-18 meses', 'Retoque incluido'],
      },
    ],
  },

  // Benefits section
  benefits: {
    title: 'Por qué elegir Estética Lumina',
    subtitle: 'No aplicamos protocolos estándar. Diseñamos tu plan único.',
    items: [
      {
        icon: 'Shield',
        title: 'Seguridad médica',
        description: 'Todos los tratamientos supervisados por médico estético. Productos CE y FDA approved.',
      },
      {
        icon: 'Award',
        title: 'Tecnología punta',
        description: 'Equipos de última generación renovados anualmente. Resultados que marcan la diferencia.',
      },
      {
        icon: 'Users',
        title: 'Equipo experto',
        description: 'Esteticistas tituladas con formación continua en técnicas avanzadas y nuevos protocolos.',
      },
      {
        icon: 'UserCheck',
        title: 'Diagnóstico 3D',
        description: 'Análisis facial computarizado gratis en tu primera visita. Plan 100% personalizado.',
      },
      {
        icon: 'Heart',
        title: 'Honestidad total',
        description: 'Solo recomendamos lo que necesitas. Sin venta agresiva, sin paquetes cerrados obligatorios.',
      },
      {
        icon: 'TrendingUp',
        title: 'Resultados reales',
        description: 'Fotos antes/después reales de nuestras clientas. Sin retoques, sin filtros.',
      },
    ],
    differentiators: [
      {
        icon: 'CheckCircle',
        title: 'Primera consulta gratis',
        description: 'Diagnóstico facial 3D + plan personalizado sin compromiso. Valor: 80€.',
      },
      {
        icon: 'MessageCircle',
        title: 'Seguimiento WhatsApp',
        description: 'Tu esteticista te acompaña entre sesiones. Dudas, cuidados, recordatorios.',
      },
      {
        icon: 'Shield',
        title: 'Garantía de satisfacción',
        description: 'Si no ves mejoría en 3 sesiones, revisamos tu plan gratis. Por escrito.',
      },
      {
        icon: 'CreditCard',
        title: 'Financiación 0% interés',
        description: 'Hasta 12 meses sin intereses. Paga cómodamente tus tratamientos.',
      },
    ],
  },

  // Gallery section
  gallery: {
    title: 'Nuestros resultados',
    subtitle: 'Clientas reales, resultados reales. Sin filtros, sin retoques.',
    items: [
      {
        id: 1,
        src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
        alt: 'Rostro luminoso tras Hydrafacial',
        category: 'Hydrafacial',
        title: 'Piel glow inmediata',
      },
      {
        id: 2,
        src: 'https://images.unsplash.com/photo-1598440949508-7e1f58a9b2a2?w=800&q=80',
        alt: 'Tratamiento facial reafirmante',
        category: 'Radiofrecuencia',
        title: 'Óvalo facial definido',
      },
      {
        id: 3,
        src: 'https://images.unsplash.com/photo-1606937111558-2f1b7b7b5b5b?w=800&q=80',
        alt: 'Pestañas largas y curvadas tras lifting',
        category: 'Pestañas',
        title: 'Mirada despierta',
      },
      {
        id: 4,
        src: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80',
        alt: 'Piernas suaves tras láser diodo',
        category: 'Depilación láser',
        title: 'Piel suave semanas',
      },
      {
        id: 5,
        src: 'https://images.unsplash.com/photo-1598942747491-9e3a9b8b5b5b?w=800&q=80',
        alt: 'Cejas perfectas tras microblading',
        category: 'Cejas',
        title: 'Cejas naturales 18 meses',
      },
      {
        id: 6,
        src: 'https://images.unsplash.com/photo-1600334182766-1f6c9b0b5b5b?w=800&q=80',
        alt: 'Tratamiento corporal reafirmante',
        category: 'Corporal',
        title: 'Silueta redefinida',
      },
    ],
  },

  // Testimonials section
  testimonials: {
    title: 'Lo que dicen nuestras clientas',
    subtitle: 'Más de 2.000 mujeres confían en nosotras. Estas son sus experiencias.',
    items: [
      {
        id: 1,
        name: 'María González',
        role: 'Ejecutiva, 34 años',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
        rating: 5,
        text: 'El Hydrafacial cambió mi piel por completo. Tenía poros dilatados y textura irregular. En 3 sesiones mi piel parece otra. El diagnóstico 3D me ayudó a entender qué necesitaba realmente.',
        project: 'Hydrafacial + Radiofrecuencia',
        location: 'Madrid',
      },
      {
        id: 2,
        name: 'Laura Martín',
        role: 'Profesora, 28 años',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
        rating: 5,
        text: 'Me hice láser diodo en piernas y axilas. Cero dolor, resultados visibles desde la 2ª sesión. El equipo te explica todo, te tranquiliza. 6 sesiones y olvídate de la cuchilla.',
        project: 'Depilación láser diodo',
        location: 'Madrid',
      },
      {
        id: 3,
        name: 'Carmen Ruiz',
        role: 'Empresaria, 45 años',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
        rating: 5,
        text: 'Buscaba reafirmar sin cirugía. La radiofrecuencia + mesoterapia virtual me dio un efecto lifting increíble. Mis amigas me preguntan qué me hice. Lo mejor: cero downtime, voy a trabajar después.',
        project: 'Radiofrecuencia + Mesoterapia',
        location: 'Madrid',
      },
      {
        id: 4,
        name: 'Ana Fernández',
        role: 'Diseñadora, 31 años',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80',
        rating: 5,
        text: 'Microblading de cejas: mejor decisión estética de mi vida. Diseño morfológico perfecto para mi rostro. 14 meses después siguen intactas. Me ahorro 10 min cada mañana.',
        project: 'Microblading cejas',
        location: 'Madrid',
      },
      {
        id: 5,
        name: 'Isabel Torres',
        role: 'Madre, 39 años',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
        rating: 5,
        text: 'Tras el embarazo tenía flacidez y celulitis. El plan corporal combinado (radiofrecuencia + presoterapia) me devolvió la firmeza. 8 sesiones y noto la diferencia en la ropa.',
        project: 'Tratamiento corporal combinado',
        location: 'Madrid',
      },
      {
        id: 6,
        name: 'Patricia López',
        role: 'Abogada, 42 años',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
        rating: 5,
        text: 'Valoro la honestidad: no me vendieron paquetes innecesarios. Me dijeron exactamente qué necesitaba y qué no. Resultados reales, trato exquisito, precio justo. Mi sitio de confianza.',
        project: 'Plan anti-edad personalizado',
        location: 'Madrid',
      },
    ],
    autoPlay: true,
    autoPlayInterval: 5000,
  },

  // Team section
  team: {
    title: 'Nuestro equipo',
    subtitle: 'Esteticistas tituladas, formación continua y pasión por la belleza. Cada una, experta en su área.',
    members: [
      {
        name: 'Marta Sánchez',
        role: 'Directora Técnica / Esteticista Senior',
        specialty: 'Especialista en aparatología avanzada y protocolos anti-edad. 12+ años experiencia. Formadora oficial.',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/martasanchez-estetica' },
      },
      {
        name: 'Laura Jiménez',
        role: 'Especialista Facial / Microneedling',
        specialty: 'Experta en Hydrafacial, radiofrecuencia, mesoterapia virtual y tratamientos de rejuvenecimiento facial.',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/laurajimenez-facial' },
      },
      {
        name: 'Carmen Ruiz',
        role: 'Especialista Corporal / Láser',
        specialty: 'Certificada en láser diodo médico, cavitación, presoterapia y remodelación corporal no invasiva.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/carmenruiz-corporal' },
      },
      {
        name: 'Ana Morales',
        role: 'Especialista Cejas y Pestañas',
        specialty: 'Microblading, laminado, lifting y tinte. Diseño morfológico personalizado. Pigmentos hipoalergénicos.',
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/anamorales-cejas' },
      },
    ],
  },

  // FAQ section
  faq: {
    title: 'Preguntas frecuentes',
    subtitle: 'Resolvemos tus dudas más comunes. Si no encuentras tu respuesta, contáctanos directamente.',
    faqs: [
      {
        question: '¿Duele el Hydrafacial?',
        answer: 'No, es completamente indoloro. Se siente como un masaje refrescante en la piel. No hay rojez ni downtime, puedes maquillarte y volver a tu rutina inmediatamente.',
      },
      {
        question: '¿Cuántas sesiones de láser diodo necesito?',
        answer: 'Generalmente 6-8 sesiones espaciadas 4-6 semanas para resultados óptimos. Depende de tu tipo de piel, vello y zona. En la consulta gratis te damos tu plan personalizado.',
      },
      {
        question: '¿Es seguro el microblading?',
        answer: 'Sí, usamos pigmentos hipoalergénicos certificados CE y agujas estériles de un solo uso. La técnica es superficial (epidermis). Incluimos prueba de alergia previa y retoque a los 30 días.',
      },
      {
        question: '¿Qué es la mesoterapia virtual y duele?',
        answer: 'Es mesoterapia sin agujas: principios activos (ácido hialurónico, vitaminas) penetran por electroporación. Cero dolor, cero hematomas. Efecto glow inmediato, hidratación profunda.',
      },
      {
        question: '¿Ofrecen financiación para tratamientos?',
        answer: 'Sí, financiación hasta 12 meses sin intereses (sujeto a aprobación). Gestionamos la documentación en centro. También packs de sesiones con descuento.',
      },
      {
        question: '¿Puedo combinar tratamientos en una sesión?',
        answer: 'Sí, diseñamos protocolos combinados (ej. radiofrecuencia + mesoterapia virtual). En tu diagnóstico 3D gratis te proponemos el plan óptimo para tu objetivo.',
      },
      {
        question: '¿Qué cuidados necesito tras un tratamiento facial?',
        answer: 'Te damos protocolo escrito personalizado. Generalmente: protección solar SPF50, hidratación, evitar retinol/ácidos 48h. Tu esteticista te hace seguimiento por WhatsApp.',
      },
      {
        question: '¿Atienden hombres?',
        answer: 'Absolutamente. Tenemos protocolos específicos para piel masculina (más gruesa, sebácea): limpieza profunda, anti-edad, depilación láser barba/cuello, tratamiento bolsas/ojeras.',
      },
    ],
  },

  // Contact section
  contactForm: {
    title: 'Reserva tu cita o consúltanos',
    subtitle: 'Primera consulta con diagnóstico 3D gratis. Te respondemos en menos de 2h laborables.',
    submitEndpoint: '/api/contact',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'María López' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'maria@ejemplo.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: true, placeholder: '+34 600 000 000' },
      { name: 'service', label: 'Tratamiento de interés', type: 'select', required: false, options: [
        { value: '', label: 'Selecciona un tratamiento' },
        { value: 'hydrafacial', label: 'Hydrafacial Premium' },
        { value: 'radiofrecuencia', label: 'Radiofrecuencia Facial' },
        { value: 'mesoterapia', label: 'Mesoterapia Virtual' },
        { value: 'laser', label: 'Láser Diodo Depilación' },
        { value: 'corporal', label: 'Tratamientos Corporales' },
        { value: 'cejas-pestanas', label: 'Cejas y Pestañas' },
        { value: 'diagnostico', label: 'Solo diagnóstico gratis' },
        { value: 'otro', label: 'Otro / Asesoramiento' },
      ]},
      { name: 'message', label: 'Cuéntanos tu caso / preferencia de horario', type: 'textarea', required: false, placeholder: 'Quiero mejorar... / Prefiero mañanas / Tengo evento el...', rows: 4 },
    ],
  },

  // SEO metadata
  seo: {
    title: 'Estética Lumina - Tratamientos faciales y corporales Madrid',
    description: 'Hydrafacial, radiofrecuencia, láser diodo, microblading. Diagnóstico 3D gratis. Tecnología médica, resultados reales. Centro estética Madrid centro.',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
  },
};

export default businessConfig;