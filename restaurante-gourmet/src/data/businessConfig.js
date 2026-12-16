// Business data configuration - ALL client-specific content goes here
// This file is the ONLY place you need to edit to customize a client's website

export const businessConfig = {
  // Basic identity
  identity: {
    name: 'Restaurante Alameda',
    tagline: 'Cocina de mercado, alma tradicional',
    sector: 'restaurante',
    logo: null,
    favicon: '/vite.svg',
  },

  // Contact information
  contact: {
    phone: '+34 915 444 555',
    email: 'reservas@restaurantealameda.es',
    address: 'Calle de la Alameda 12, 28014 Madrid',
    hours: 'Mar-Jue: 13:30-16:00 / 20:00-23:00 | Vie-Sáb: 13:30-16:30 / 20:00-23:30 | Dom: 13:30-16:00',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!1d-3.7038!2d40.4168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzAwLjQiTiAzwrAwMicxMy4zIlc!5e0!3m2!1ses!2ses!4v1234567890',
  },

  // Navigation structure
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nuestra Carta', href: '#servicios' },
    { label: 'El Restaurante', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Opiniones', href: '#testimonios' },
    { label: 'Reservas', href: '#contacto' },
  ],

  // Social media links
  socialLinks: {
    facebook: 'https://facebook.com/restaurantealameda',
    instagram: 'https://instagram.com/restaurantealameda',
    twitter: '',
    linkedin: '',
  },

  // Legal links
  legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal' },
    { label: 'Política de privacidad', href: '#privacidad' },
    { label: 'Política de cookies', href: '#cookies' },
    { label: 'Información alérgenos', href: '#alérgenos' },
  ],

  // Hero section
  hero: {
    title: 'Sabores que cuentan historias',
    subtitle: 'Producto de temporada, recetas de siempre, técnicas de hoy. En el corazón de Madrid, una mesa te espera.',
    primaryCTA: { text: 'Reservar mesa', href: '#contacto' },
    secondaryCTA: { text: 'Ver nuestra carta', href: '#servicios' },
    backgroundImage: null,
    stats: [
      { value: '15+', label: 'Años en Madrid' },
      { value: '98%', label: 'Clientes repiten' },
      { value: '40+', label: 'Referencias vino' },
      { value: '★★★★★', label: 'Google Reviews' },
    ],
    trustIndicators: [
      { icon: 'Award', label: 'Recomendado Guía Repsol' },
      { icon: 'Leaf', label: 'Km 0 y temporada' },
      { icon: 'Wine', label: 'Bodega seleccionada' },
      { icon: 'Users', label: 'Eventos privados' },
    ],
  },

  // Services section (Carta/Menu)
  services: {
    title: 'Nuestra carta',
    subtitle: 'Platos que cambian con la estación. Siempre producto fresco, siempre cocinado al momento.',
    variant: 'grid',
    items: [
      {
        id: 'entrantes',
        icon: 'utensils',
        title: 'Para empezar',
        description: 'Entradas para compartir o disfrutar en solitario. La mejor bienvenida a nuestra mesa.',
        features: ['Croquetas de jamón ibérico', 'Tartar de atún rojo', 'Burrata con tomate raf', 'Steak tartar a cuchillo'],
      },
      {
        id: 'principales',
        icon: 'chef-hat',
        title: 'Principales',
        description: 'El corazón de nuestra cocina. Carnes, pescados y arroces con el respeto que merecen.',
        features: ['Cochinillo confitado 12h', 'Rodaballo a la brasa', 'Arroz meloso de bogavante', 'Solomillo Wellington'],
      },
      {
        id: 'postres',
        icon: 'ice-cream',
        title: 'Dulce final',
        description: 'Postres caseros que honran la tradición con un toque contemporáneo.',
        features: ['Tarta de queso La Viña', 'Torrija de brioche caramelizada', 'Coulant de chocolate 70%', 'Helado de vainilla de Madagascar'],
      },
      {
        id: 'vinos',
        icon: 'wine',
        title: 'Bodega',
        description: 'Más de 40 referencias. Pequeños productores, grandes denominaciones, vinos con alma.',
        features: ['Riberas y Ruedas', 'Riojas de guarda', 'Champagnes de viticultores', 'Copas por copas'],
      },
      {
        id: 'menus',
        icon: 'book-open',
        title: 'Menús degustación',
        description: 'Experiencia completa en 5 o 7 pases. Maridaje opcional con nuestra suma.',
        features: ['Menú "Alameda" 5 pases', 'Menú "Temporada" 7 pases', 'Maridaje 3/5 copas', 'Opción vegetariana'],
      },
      {
        id: 'eventos',
        icon: 'users',
        title: 'Eventos y privados',
        description: 'Salón privado para 20-50 comensales. Menús personalizados para celebraciones y empresa.',
        features: ['Salón La Bodega', 'Menús cerrados grupos', 'Cocktail de pie', 'Equipamiento AV'],
      },
    ],
  },

  // Benefits section (El Restaurante / Diferenciadores)
  benefits: {
    title: 'Más que un restaurante',
    subtitle: 'Detalles que marcan la diferencia entre comer bien y vivir una experiencia.',
    items: [
      {
        icon: 'Leaf',
        title: 'Producto km 0',
        description: 'Mercados de Madrid cada mañana. Verduras de la huerta del Jarama, carnes de Sierra de Guadarrama, pescados de lonja.',
      },
      {
        icon: 'Award',
        title: 'Cocina honesta',
        description: 'Sin trucos, sin espumas innecesarias. Técnica al servicio del sabor. Lo que ves es lo que comes.',
      },
      {
        icon: 'Wine',
        title: 'Bodega viva',
        description: 'Carta de vinos que cambia cada trimestre. Catamos todo. Solo entra lo que nos emociona.',
      },
      {
        icon: 'Home',
        title: 'Espacio con alma',
        description: 'Antigua casa de 1920 rehabilitada. Chimenea en invierno, terraza en verano. Rincones para dos o para veinte.',
      },
      {
        icon: 'Clock',
        title: 'Sin prisas',
        description: 'Turno único en mesa. Tu tiempo es tuyo. Sobremesa incluida en el precio del menú.',
      },
      {
        icon: 'Heart',
        title: 'Equipo estable',
        description: 'La misma sala y cocina desde hace años. Conocen tus alergias, tu vino, tu sitio favorito.',
      },
    ],
    differentiators: [
      {
        icon: 'CheckCircle',
        title: 'Carta de alérgenos completa',
        description: 'Todos los platos con iconos visuales. Personal formado en alergias e intolerancias.',
      },
      {
        icon: 'Gift',
        title: 'Tarjetas regalo',
        description: 'Experiencias a medida: menú degustación, maridaje, cocina con el chef. Válido 12 meses.',
      },
      {
        icon: 'Calendar',
        title: 'Reserva online 24/7',
        description: 'Confirmación inmediata. Modificación o cancelación hasta 2h antes sin coste.',
      },
      {
        icon: 'Truck',
        title: 'Takeaway gourmet',
        description: 'Platos principales para llevar en envases sostenibles. Pedido web, listo en 30 min.',
      },
    ],
  },

  // Gallery section
  gallery: {
    title: 'Detrás de cada plato',
    subtitle: 'La cocina, el producto, el equipo, el espacio. Imágenes que huelen a leña y a mar.',
    items: [
      {
        id: 1,
        src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
        alt: 'Plato principal cochinillo confitado',
        category: 'Principales',
        title: 'Cochinillo 12h',
      },
      {
        id: 2,
        src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
        alt: 'Interior restaurante con chimenea',
        category: 'Espacio',
        title: 'Salón principal',
      },
      {
        id: 3,
        src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
        alt: 'Botellas de vino en bodega',
        category: 'Bodega',
        title: 'Nuestra selección',
      },
      {
        id: 4,
        src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
        alt: 'Tarta de queso casera',
        category: 'Postres',
        title: 'Tarta La Viña',
      },
      {
        id: 5,
        src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
        alt: 'Mesa puesta para cena',
        category: 'Espacio',
        title: 'Terraza verano',
      },
      {
        id: 6,
        src: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=80',
        alt: 'Chef emplantando plato',
        category: 'Cocina',
        title: 'En la cocina',
      },
    ],
  },

  // Testimonials section
  testimonials: {
    title: 'Lo que dicen de nosotros',
    subtitle: 'Nuestros mejores embajadores son quienes ya se han sentado en nuestra mesa.',
    items: [
      {
        id: 1,
        name: 'Carlos Méndez',
        role: 'Crítico gastronómico, El País',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
        rating: 5,
        text: 'Alameda logra lo más difícil: que la técnica no eclipse al producto. El cochinillo es de manual, la bodega honesta y el trato impecable. De lo mejor de Madrid ahora mismo.',
        project: 'Cena degustación',
        location: 'Madrid',
      },
      {
        id: 2,
        name: 'Ana García',
        role: 'Arquitecta, cliente habitual',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
        rating: 5,
        text: 'Mi sitio para celebraciones importantes. El salón privado es perfecto, los menús cerrados quitan estrés y el equipo lo borda. Mi padre dice que es el mejor arroz que ha comido en 20 años.',
        project: 'Cumpleaños padre (12 pax)',
        location: 'Madrid',
      },
      {
        id: 3,
        name: 'Roberto Núñez',
        role: 'Sumiller, cliente vino',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
        rating: 5,
        text: 'Carta de vinos corta pero curada con criterio. Me sorprendió encontrar referencias de pequeños viticultores que no ves en otras cartas. El maridaje por copas está muy bien calculado.',
        project: 'Cena maridaje',
        location: 'Madrid',
      },
      {
        id: 4,
        name: 'Marta López',
        role: 'Directora RRHH, empresa tech',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80',
        rating: 5,
        text: 'Hicimos la cena de Navidad de empresa (45 personas). Menú personalizado, timing perfecto, alergias controladas, facturación impecable. El equipo lo hizo fácil. Repetimos este año.',
        project: 'Evento empresa 45 pax',
        location: 'Madrid',
      },
      {
        id: 5,
        name: 'Javier y Elena',
        role: 'Pareja, aniversario',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
        rating: 5,
        text: 'Nos regalaron la tarjeta "Experiencia Alameda" por nuestro aniversario. 7 pases con maridaje, sin prisas, explicando cada plato. Una de las mejores cenas de nuestra vida. Volveremos por nuestra cuenta.',
        project: 'Menú degustación 7 pases',
        location: 'Madrid',
      },
      {
        id: 6,
        name: 'Pedro Ruiz',
        role: 'Vecino del barrio',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
        rating: 5,
        text: 'Vivo a dos calles y es mi "segunda cocina". El takeaway los domingos salva la comida familiar. La tortilla de patatas y el arroz caldoso viajan perfectos. Calidad de restaurante en tu casa.',
        project: 'Takeaway semanal',
        location: 'Madrid',
      },
    ],
    autoPlay: true,
    autoPlayInterval: 6000,
  },

  // Team section
  team: {
    title: 'Nuestro equipo',
    subtitle: 'La misma sala y cocina desde hace años. Conocen tu vino, tu sitio, tus alergias. Profesionales de la hospitalidad.',
    members: [
      {
        name: 'Chef Carlos Ortega',
        role: 'Chef Ejecutivo / Propietario',
        specialty: 'Formado en El Bulli, Mugaritz, Arzak. 20 años cocinando con producto de mercado. Creatividad respetando la tradición.',
        image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/carlosortega-chef' },
      },
      {
        name: 'Sofía Martín',
        role: 'Jefa de Sala / Sumiller',
        specialty: 'Certificada WSET Level 3. Carta de vinos viva (cata todo trimestral). Maridaje por copas. Atención personalizada.',
        image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/sofiamartin-sumiller' },
      },
      {
        name: 'Miguel Ruiz',
        role: 'Sous Chef / Encargado Eventos',
        specialty: 'Especialista en menús degustación, catering eventos 50 pax, control alérgenos, cocina al vacío y baja temperatura.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/miguelruiz-souschef' },
      },
      {
        name: 'Elena Gómez',
        role: 'Jefa de Partida Postres / Repostería',
        specialty: 'Repostería de autor: tartas, helados, petit fours. Ingredientes de temporada. Opciones sin gluten/lactosa bajo demanda.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
        social: { linkedin: 'https://linkedin.com/in/elenagomez-pasteleria' },
      },
    ],
  },

  // FAQ section
  faq: {
    title: 'Preguntas frecuentes',
    subtitle: 'Resolvemos tus dudas más comunes. Si no encuentras tu respuesta, llámanos al +34 915 444 555.',
    faqs: [
      {
        question: '¿Cómo reservo mesa?',
        answer: 'Online 24/7 en esta web (confirmación inmediata), por teléfono +34 915 444 555, o por WhatsApp. Para grupos >8, eventos o alergias complejas, mejor llamarnos.',
      },
      {
        question: '¿Tenéis menú degustación vegetariano/vegano?',
        answer: 'Sí, ambas opciones. Avisad al reservar para que el chef prepare su versión creativa. El maridaje también se adapta (vinos naturales, sin sulfitos).',
      },
      {
        question: '¿Qué pasa si llego tarde o cancelo?',
        answer: 'Guardamos la mesa 15 min. Cancelación/modificación gratis hasta 2h antes. No-show o cancelación tardía: 25€/persona (se descuenta si vuelves en 30 días).',
      },
      {
        question: '¿Tenéis carta de alérgenos?',
        answer: 'Completa y visual: iconos en cada plato (gluten, frutos secos, lácteos, huevo, marisco, soja, mostaza, sulfitos). Personal formado en alergias e intolerancias. Cocina separada para celíacos.',
      },
      {
        question: '¿Se puede alquilar el salón privado?',
        answer: 'Salón "La Bodega" para 20-50 comensales. Menús cerrados personalizados, maridaje incluido, equipamiento AV, decoración floral opcional. Consulta disponibilidad y presupuesto.',
      },
      {
        question: '¿Hacéis takeaway?',
        answer: 'Sí, platos principales para llevar en envases sostenibles. Pedido web, listo en 30 min. Carta takeaway reducida (platos que viajan bien: cochinillo, arroces, guisos, tartas).',
      },
      {
        question: '¿Tenéis opciones sin gluten?',
        answer: 'Sí, varios platos naturalmente sin gluten y adaptamos otros. Cocina con zona y utensilios separados para celíacos. Certificados por Asociación Celíacos Madrid.',
      },
      {
        question: '¿Regaláis tarjetas regalo?',
        answer: 'Sí: "Experiencia Alameda" (menú degustación 5/7 pases + maridaje), "Cena Maridaje", "Cocina con el Chef". Válidas 12 meses. Personalizadas, envío postal o digital instantáneo.',
      },
    ],
  },

  // Contact section
  contactForm: {
    title: 'Reserva tu mesa',
    subtitle: 'Confirmación inmediata. Para grupos >8, eventos o alergias, llámanos al +34 915 444 555.',
    submitEndpoint: '/api/contact',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Juan Pérez' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'juan@ejemplo.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: true, placeholder: '+34 600 000 000' },
      { name: 'date', label: 'Fecha', type: 'date', required: true },
      { name: 'time', label: 'Hora', type: 'select', required: true, options: [
        { value: '', label: 'Selecciona hora' },
        { value: '13:30', label: '13:30' },
        { value: '14:00', label: '14:00' },
        { value: '14:30', label: '14:30' },
        { value: '20:00', label: '20:00' },
        { value: '20:30', label: '20:30' },
        { value: '21:00', label: '21:00' },
        { value: '21:30', label: '21:30' },
        { value: '22:00', label: '22:00' },
      ]},
      { name: 'guests', label: 'Comensales', type: 'select', required: true, options: [
        { value: '', label: 'Nº personas' },
        { value: '1', label: '1 persona' },
        { value: '2', label: '2 personas' },
        { value: '3', label: '3 personas' },
        { value: '4', label: '4 personas' },
        { value: '5', label: '5 personas' },
        { value: '6', label: '6 personas' },
        { value: '7', label: '7 personas' },
        { value: '8', label: '8 personas' },
        { value: '9+', label: '9+ (llámanos)' },
      ]},
      { name: 'occasion', label: 'Ocasión (opcional)', type: 'select', required: false, options: [
        { value: '', label: 'Ninguna en especial' },
        { value: 'cumpleanos', label: 'Cumpleaños' },
        { value: 'aniversario', label: 'Aniversario' },
        { value: 'empresa', label: 'Comida empresa' },
        { value: 'romantica', label: 'Cena romántica' },
        { value: 'otro', label: 'Otra celebración' },
      ]},
      { name: 'message', label: 'Alergias, preferencias o notas', type: 'textarea', required: false, placeholder: 'Intolerancia al gluten / Mesa junto a ventana / Silla de bebé / Menú vegetariano...', rows: 4 },
    ],
  },

  // SEO metadata
  seo: {
    title: 'Restaurante Alameda - Cocina de mercado en Madrid | Reserva online',
    description: 'Restaurante en Madrid centro. Cocina de mercado, producto km 0, bodega seleccionada. Menús degustación, salón privado, takeaway gourmet. Reserva online 24/7.',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
  },
};

export default businessConfig;