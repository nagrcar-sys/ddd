// Business data configuration - ALL client-specific content goes here
// This file is the ONLY place you need to edit to customize a client's website

export const businessConfig = {
  // Basic identity
  identity: {
    name: 'Inmobiliaria Prime Homes',
    tagline: 'Tu hogar, nuestra prioridad',
    sector: 'inmobiliaria',
    logo: null,
    favicon: '/vite.svg',
  },

  // Contact information
  contact: {
    phone: '+34 910 888 999',
    email: 'info@primehomes.es',
    address: 'Paseo de la Castellana 150, 28046 Madrid',
    hours: 'Lun-Vie: 9:30 - 20:00 | Sáb: 10:00 - 14:00',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!1d-3.7038!2d40.4168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzAwLjQiTiAzwrAwMicxMy4zIlc!5e0!3m2!1ses!2ses!4v1234567890',
  },

  // Navigation structure
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Comprar', href: '#servicios' },
    { label: 'Vender', href: '#beneficios' },
    { label: 'Alquilar', href: '#galeria' },
    { label: 'Valoración', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],

  // Social media links
  socialLinks: {
    facebook: 'https://facebook.com/primehomes',
    instagram: 'https://instagram.com/primehomes',
    twitter: 'https://twitter.com/primehomes',
    linkedin: 'https://linkedin.com/company/primehomes',
  },

  // Legal links
  legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal' },
    { label: 'Política de privacidad', href: '#privacidad' },
    { label: 'Política de cookies', href: '#cookies' },
    { label: 'Información registral', href: '#registral' },
  ],

  // Hero section
  hero: {
    title: 'Encuentra el lugar donde perteneces',
    subtitle: 'Más de 1.200 familias han confiado en nosotros. Venta, alquiler y valoración con el rigor que tu patrimonio merece.',
    primaryCTA: { text: 'Buscar vivienda', href: '#servicios' },
    secondaryCTA: { text: 'Valorar mi inmueble', href: '#contacto' },
    backgroundImage: null,
    stats: [
      { value: '1.200+', label: 'Operaciones cerradas' },
      { value: '94%', label: 'Ventas en < 60 días' },
      { value: '4.9★', label: 'Satisfacción cliente' },
      { value: '15+', label: 'Años en Madrid' },
    ],
    trustIndicators: [
      { icon: 'Shield', label: 'API Colegiado' },
      { icon: 'Award', label: 'Top 3 Madrid 2023' },
      { icon: 'FileCheck', label: 'Gestión legal incluida' },
      { icon: 'Users', label: 'Equipo senior dedicado' },
    ],
  },

  // Services section
  services: {
    title: 'Servicios inmobiliarios',
    subtitle: 'Cubrimos todo el ciclo de vida de tu inmueble. Un solo interlocutor, cero sorpresas.',
    variant: 'grid',
    items: [
      {
        id: 'venta',
        icon: 'home',
        title: 'Venta de inmuebles',
        description: 'Plan de marketing a medida, home staging, reportaje fotográfico profesional, visita virtual 3D, gestión documental completa.',
        features: ['Precio real de mercado', 'Home staging incluido', 'Visita virtual 3D', 'Gestión notaría/registro'],
      },
      {
        id: 'alquiler',
        icon: 'key',
        title: 'Alquiler garantizado',
        description: 'Selección de inquilinos con scoring financiero, seguro de impago opcional, contrato blindado, gestión de incidencias 24/7.',
        features: ['Scoring inquilinos', 'Seguro impago opcional', 'Contrato actualizado', 'Gestión averías 24/7'],
      },
      {
        id: 'valoracion',
        icon: 'trending-up',
        title: 'Valoración gratuita',
        description: 'Informe comparativo de mercado (CMA) en 48h. Análisis de zona, tendencias, competidores y precio óptimo de salida.',
        features: ['Informe CMA detallado', 'Precio mínimo/máximo/óptimo', 'Tendencias barrio', 'Sin compromiso'],
      },
      {
        id: 'inversion',
        icon: 'pie-chart',
        title: 'Asesoramiento inversión',
        description: 'Análisis rentabilidad (bruta/neta), búsqueda activos off-market, due diligence, plan fiscal, gestión patrimonial.',
        features: ['ROI calculado', 'Off-market access', 'Due diligence', 'Optimización fiscal'],
      },
      {
        id: 'herencias',
        icon: 'scale',
        title: 'Herencias y divorcios',
        description: 'Valoración pericial judicial, partición de herencias, liquidación gananciales, mediación entre partes, tramitación notarial.',
        features: ['Peritación judicial', 'Mediación neutral', 'Trámite notarial', 'Plazos garantizados'],
      },
      {
        id: 'nueva-construccion',
        icon: 'building-2',
        title: 'Nueva construcción',
        description: 'Comercialización promociones, lanzamiento preventa, atención compradores, entrega llaves, post-venta.',
        features: ['Plan lanzamiento', 'Showroom virtual', 'Entrega llaves', 'Garantía decenal'],
      },
    ],
  },

  // Benefits section
  benefits: {
    title: 'Por qué Prime Homes',
    subtitle: 'No vendemos casas. Acompañamos decisiones de vida.',
    items: [
      {
        icon: 'Shield',
        title: 'Rigor legal',
        description: 'Abogado inmobiliario en plantilla. Revisamos cada documento antes de que firmes. Cero riesgos ocultos.',
      },
      {
        icon: 'Award',
        title: 'Marketing premium',
        description: 'Fotografía arquitectura, vídeo dron, visita 3D, portales premium, RRSS segmentadas, open houses exclusivas.',
      },
      {
        icon: 'Users',
        title: 'Equipo senior',
        description: 'Agentes con 10+ años experiencia. Especialistas por zona (Salamanca, Chamberí, Chamartín, Retiro, Centro).',
      },
      {
        icon: 'FileCheck',
        title: 'Transparencia total',
        description: 'Portal cliente 24/7: visitas, ofertas, feedback, documentación, hitos. Tú ves lo que nosotros vemos.',
      },
      {
        icon: 'Heart',
        title: 'Acompañamiento real',
        description: 'Desde la primera visita hasta la firma en notaría (y después). WhatsApp directo con tu agente asignado.',
      },
      {
        icon: 'Target',
        title: 'Resultados medibles',
        description: 'Precio medio venta 98% valoración. Tiempo medio 42 días. 94% exclusivas. Datos auditables.',
      },
    ],
    differentiators: [
      {
        icon: 'CheckCircle',
        title: 'Valoración gratis y sin compromiso',
        description: 'Informe CMA profesional en 48h. Si no te convence, no hay coste ni obligación.',
      },
      {
        icon: 'Shield',
        title: 'Seguro responsabilidad civil',
        description: 'Cobertura 1M€ por error u omisión. Tu patrimonio protegido ante cualquier contingencia.',
      },
      {
        icon: 'Gift',
        title: 'Home staging incluido',
        description: 'Estilismo profesional, alquiler mobiliario, fotografía. Valor 1.500€ gratis en exclusiva.',
      },
      {
        icon: 'Clock',
        title: 'Compromiso por escrito',
        description: 'Si no vendemos en 90 días, reducimos honorarios 50%. Condiciones en contrato.',
      },
    ],
  },

  // Gallery section (Properties showcase)
  gallery: {
    title: 'Propiedades destacadas',
    subtitle: 'Una selección de nuestros últimos éxitos. Cada vivienda, una historia distinta.',
    items: [
      {
        id: 1,
        src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        alt: 'Piso reformado barrio Salamanca',
        category: 'Venta - Salamanca',
        title: 'Joyas Salamanca - 315m²',
      },
      {
        id: 2,
        src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        alt: 'Ático con terraza Chamberí',
        category: 'Venta - Chamberí',
        title: 'Ático Terraza - 180m²',
      },
      {
        id: 3,
        src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
        alt: 'Fachada edificio clásico Madrid',
        category: 'Inversión - Centro',
        title: 'Edificio Inversión - 8 uds',
      },
      {
        id: 4,
        src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
        alt: 'Dormitorio principal lujo',
        category: 'Alquiler - Retiro',
        title: 'Lujo Retiro - 120m²',
      },
      {
        id: 5,
        src: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80',
        alt: 'Oficina reformada Castellana',
        category: 'Inversión - AZCA',
        title: 'Oficinas Prime - 450m²',
      },
      {
        id: 6,
        src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
        alt: 'Chalet zona norte Madrid',
        category: 'Venta - La Moraleja',
        title: 'Chalet La Moraleja - 600m²',
      },
    ],
  },

  // Testimonials section
  testimonials: {
    title: 'Familias que confiaron en nosotros',
    subtitle: 'Detrás de cada operación hay un proyecto de vida. Estas son algunas.',
    items: [
      {
        id: 1,
        name: 'Familia González-Ruiz',
        role: 'Compradores, Salamanca',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
        rating: 5,
        text: 'Buscábamos en Salamanca 6 meses sin éxito. Prime Homes nos encontró un piso off-market en 3 semanas. La negociación fue impecable, el abogado revisó todo, en notaría cero sorpresas. Profesionales de verdad.',
        project: 'Compra piso 280m² Salamanca',
        location: 'Madrid',
      },
      {
        id: 2,
        name: 'María Fernández',
        role: 'Propietaria, Chamberí',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
        rating: 5,
        text: 'Vendí mi piso heredado en 28 días al 99% del precio de valoración. El home staging transformó el espacio, las fotos eran de revista. Me quitaron todo el papeleo de encima. Recomendables 100%.',
        project: 'Venta piso heredado Chamberí',
        location: 'Madrid',
      },
      {
        id: 3,
        name: 'Inversores López',
        role: 'Family Office, 12 activos',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
        rating: 5,
        text: 'Gestionan nuestra cartera de alquiler (12 pisos) desde 2019. Cero impagos, rotación mínima, rentabilidad neta 4,2%. El portal propietario nos da visibilidad total. Tranquilidad absoluta.',
        project: 'Gestión patrimonial 12 uds',
        location: 'Madrid',
      },
      {
        id: 4,
        name: 'Carlos y Ana',
        role: 'Divorcio contencioso resuelto',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
        rating: 5,
        text: 'Situación tensa, dos partes enfrentadas. Prime Homes actuó como mediador neutral: valoración pericial aceptada por ambos, venta en 45 días, reparto equitativo. Nos ahorraron años de juicios.',
        project: 'Venta liquidación gananciales',
        location: 'Madrid',
      },
      {
        id: 5,
        name: 'Promociones Vega SL',
        role: 'Promotor, 3 promociones',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
        rating: 5,
        text: 'Comercializaron 3 promociones nuestras (98 viviendas). Preventa 60% antes de licencia, entrega llaves coordinada, post-venta impecable. El equipo de nueva construcción entiende los plazos de promotor.',
        project: 'Comercialización 3 promociones',
        location: 'Madrid',
      },
      {
        id: 6,
        name: 'Roberto Martín',
        role: 'Expatriado, alquiler ejecutivo',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80',
        rating: 5,
        text: 'Llegaba a Madrid por trabajo 2 semanas. Gestionaron todo en remoto: visita virtual, reserva, contrato digital, llaves en mano a la llegada. El piso mejor que en fotos. Servicio 5 estrellas para ejecutivos.',
        project: 'Alquiler ejecutivo remoto',
        location: 'Madrid',
      },
    ],
    autoPlay: true,
    autoPlayInterval: 6000,
  },

  // Team section
  team: {
    title: 'Nuestro equipo',
    subtitle: 'Agentes senior especializados por zona. 10+ años de media. Un solo interlocutor, cero intermediarios.',
    members: [
      {
        name: 'Javier Ortega',
        role: 'Socio Fundador / Director Comercial',
        specialty: 'Especialista Salamanca, Chamberí, Chamartín. 18 años. Negociación compleja, herencias, inversión. API 28.456.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/javierortega-primehomes' },
      },
      {
        name: 'María Velasco',
        role: 'Responsable Alquileres / Gestión Patrimonial',
        specialty: 'Gestión 200+ inmuebles en alquiler. Scoring inquilinos, seguro impago, incidencias 24/7. Rentabilidad optimizada.',
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/mariavelasco-gestion' },
      },
      {
        name: 'Carlos Núñez',
        role: 'Especialista Nueva Construcción / Inversión',
        specialty: 'Comercialización promociones, family offices, due diligence, optimización fiscal. Acceso off-market.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/carlosnunez-inversion' },
      },
      {
        name: 'Ana García',
        role: 'Abogada Inmobiliaria Interna',
        specialty: 'Revisión contratos, due diligence, herencias, liquidaciones gananciales, tramitación notarial/registral.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/anagarcia-abogada' },
      },
    ],
  },

  // FAQ section
  faq: {
    title: 'Preguntas frecuentes',
    subtitle: 'Resolvemos tus dudas más comunes. Si no encuentras tu respuesta, contáctanos directamente.',
    faqs: [
      {
        question: '¿Cuánto cuesta vender mi piso con vosotros?',
        answer: 'Honorarios 3% + IVA (mínimo 6.000€). Incluye: valoración CMA, home staging (1.500€), fotografía/vídeo/3D, portales premium, open houses, negociación, abogado interno, acompañamiento notaría. Si no vendemos en 90 días, reducimos 50%.',
      },
      {
        question: '¿Qué es el home staging y por qué gratis?',
        answer: 'Estilismo profesional para que tu piso enamore en fotos y visitas: mobiliario, decoración, iluminación, fotografía. Valor 1.500€. Gratis en exclusiva porque acelera la venta y sube el precio. Lo recuperamos en honorarios.',
      },
      {
        question: '¿Cómo garantizan inquilinos que pagan?',
        answer: 'Scoring financiero (ingresos, estabilidad, historial), fianza + 2 mensualidades extra, seguro impago opcional (cubre 12 meses), contrato blindado con cláusulas anti-ocupa. Gestión incidencias 24/7 incluida.',
      },
      {
        question: '¿Valoración gratis de verdad? ¿Cuál es el truco?',
        answer: 'Informe CMA profesional en 48h: precio mínimo/máximo/óptimo, tendencias barrio, comparables reales, fotos. Sin coste ni compromiso. Si no te convence, no pasa nada. El 80% nos contratan tras verlo.',
      },
      {
        question: '¿Gestionan herencias y divorcios?',
        answer: 'Sí. Valoración pericial judicial aceptada por jueces, mediación neutral entre partes, partición herencias, liquidación gananciales, tramitación notarial/registral completa. Resolvemos en semanas lo que tarda años en juzgado.',
      },
      {
        question: '¿Tienen acceso a pisos que no están en portales?',
        answer: 'Sí, off-market: herencias, divorcios, inversores que venden discreto, bancarios, promociones preventa. El 30% de nuestras ventas nunca llegan a portales. Acceso exclusivo para clientes compradores registrados.',
      },
      {
        question: '¿Cómo funciona el portal cliente 24/7?',
        answer: 'Acceso web/app: ves visitas programadas, feedback real de visitantes, ofertas recibidas, documentación, hitos del proceso, facturas. Transparencia total. Tú ves lo que nosotros vemos, en tiempo real.',
      },
      {
        question: '¿Cubren toda Madrid o solo barrios céntricos?',
        answer: 'Especialistas Salamanca, Chamberí, Chamartín, Retiro, Centro, Moncloa, Arganzuela, La Moraleja, El Soto, Ciudalcampo. Para otras zonas, derivamos a compañeros de confianza con comisión compartida (tú no pagas más).',
      },
    ],
  },

  // Contact section
  contactForm: {
    title: 'Hablemos de tu inmueble',
    subtitle: 'Valoración gratuita en 48h. Respuesta garantizada en 2h laborables.',
    submitEndpoint: '/api/contact',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Juan Pérez' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'juan@ejemplo.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: true, placeholder: '+34 600 000 000' },
      { name: 'service', label: '¿Qué necesitas?', type: 'select', required: true, options: [
        { value: '', label: 'Selecciona una opción' },
        { value: 'vender', label: 'Vender mi inmueble' },
        { value: 'comprar', label: 'Comprar vivienda' },
        { value: 'alquilar', label: 'Alquilar mi piso / Buscar alquiler' },
        { value: 'valorar', label: 'Valoración gratuita (sin compromiso)' },
        { value: 'inversion', label: 'Asesoramiento inversión' },
        { value: 'herencia', label: 'Herencia / Divorcio / Partición' },
        { value: 'nueva', label: 'Nueva construcción / Promoción' },
      ]},
      { name: 'propertyAddress', label: 'Dirección del inmueble (aprox.)', type: 'text', required: false, placeholder: 'Calle, barrio, código postal...' },
      { name: 'message', label: 'Cuéntanos tu situación', type: 'textarea', required: false, placeholder: 'Herencia 3 hermanos / Busco 3 habs Salamanca / Inversión 200k...', rows: 4 },
    ],
  },

  // SEO metadata
  seo: {
    title: 'Inmobiliaria Prime Homes Madrid - Venta, Alquiler, Valoración Gratis',
    description: 'Inmobiliaria en Madrid con 15+ años experiencia. Venta en 42 días media, valoración gratis 48h, home staging incluido. Especialistas Salamanca, Chamberí, Chamartín, Retiro.',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
  },
};

export default businessConfig;