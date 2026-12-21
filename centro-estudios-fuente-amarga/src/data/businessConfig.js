// Business data configuration - Academia Fuenteamarga
// Contenido real basado en cartel oficial y datos facilitados por la clienta.

export const businessConfig = {
  identity: {
    name: "Academia Fuenteamarga",
    tagline: "Aprende · Comprende · Avanza",
    sector: "academia",
    logo: "/images/logo-fuenteamarga.png",
    favicon: "/favicon.svg",
  },
  headerCTA: {
    text: "Reservar plaza",
    href: "#contacto",
  },
  contact: {
    phone: "+34 610 79 36 19",
    email: "",
    telHref: "tel:+34610793619",
    whatsapp: "+34 610 79 36 19",
    whatsappUrl: "https://wa.me/34610793619",
    address: "C. Costaleros de Chiclana, n° 1, 1° H, 11130 Chiclana de la Frontera, Cádiz (Plus Code: CV83+7G Chiclana de la Frontera)",
    plusCode: "CV83+7G Chiclana de la Frontera",
    hours: "Horarios de mañana y tarde (hasta las 21:30) · Consulta disponibilidad y tramos concretos por WhatsApp o teléfono",
    mapEmbedUrl:
      "https://www.google.com/maps?q=C.%20Costaleros%20de%20Chiclana%2C%20n%C2%BA%201%2C%201%C2%BA%20H%2C%2011130%20Chiclana%20de%20la%20Frontera%2C%20C%C3%A1diz&output=embed",
  },
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Beneficios", href: "#beneficios" },
    { label: "Diferenciales", href: "#lo-que-nos-hace-diferentes" },
    { label: "Galería", href: "#galeria" },
    { label: "Opiniones", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ],
  socialLinks: {
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
  },
  legalLinks: [
    { label: "Aviso legal", href: "#aviso-legal" },
    { label: "Política de privacidad", href: "#privacidad" },
    { label: "Política de cookies", href: "#cookies" },
  ],
  hero: {
    title: "Tu éxito empieza aquí",
    subtitle:
      "Clases particulares en Chiclana de la Frontera para aprender, entender y avanzar con seguridad. Atención personalizada, presencial y online, con un plan adaptado a cada objetivo.",
    primaryCTA: {
      text: "Escribir por WhatsApp",
      href: "https://wa.me/34610793619",
    },
    secondaryCTA: {
      text: "Ver servicios",
      href: "#servicios",
    },
    badge: "Plazo de matrícula abierto · Plazas limitadas",
    backgroundImage: "/images/hero-estudio.jpg",
    contactCard: {
      eyebrow: "Plazas limitadas",
      title: "Reserva orientación personalizada",
      text: "Cuéntanos el curso, la materia o la prueba que quieres preparar y te orientamos sobre la mejor opción y el horario disponible.",
      whatsappText: "Escribir por WhatsApp",
      phoneText: "Llamar ahora",
      href: "#contacto",
      linkText: "O solicita información desde el formulario",
    },
    stats: [
      { value: "5,0 ★", label: "Valoración en Google" },
      { value: "41", label: "Reseñas verificadas" },
      { value: "+20", label: "Años de experiencia" },
      { value: "100%", label: "Atención personalizada" },
      { value: "Equipo", label: "Profesorado cualificado" },
      { value: "Mañana y tarde", label: "Horarios flexibles" },
      { value: "Online", label: "También en modalidad online" },
    ],
    trustIndicators: [
      { icon: "GraduationCap", label: "Profesores cualificados" },
      { icon: "Users", label: "Grupos reducidos" },
      { icon: "Target", label: "Resultados reales" },
      { icon: "Clock", label: "Horarios de mañana y tarde" },
    ],
  },

  services: {
    title: "Clases y preparación adaptadas a ti",
    subtitle:
      "Aprende, comprende y avanza con un apoyo académico cercano en Chiclana de la Frontera. Más que clases, formamos futuro.",
    sectionId: "servicios",
    variant: "grid",
    items: [
      {
        id: "servicio-1",
        icon: "Users",
        eyebrow: "Atención cercana",
        title: "Grupos reducidos e individuales",
        description:
          "El objetivo es conseguir que el alumno aproveche al máximo la clase con una atención individualizada según sus necesidades.",
        features: [
          "Grupos reducidos",
          "Atención individualizada",
          "Ambiente de estudio cercano",
          "Seguimiento personal",
        ],
        cta: { label: "Reservar plaza", value: "grupos-individual" },
      },
      {
        id: "servicio-2",
        icon: "BookOpen",
        eyebrow: "Apoyo integral",
        title: "Todas las asignaturas",
        description:
          "Contamos con un equipo de profesionales titulados y especializados en las distintas áreas de conocimiento capacitados para resolver las dudas de los alumnos y ofrecerles apoyo en todas las materias y niveles educativos.",
        features: [
          "Todas las asignaturas",
          "Adaptado al ritmo del alumno",
          "Pruebas de acceso y Escuela de Adultos",
          "Seguimiento continuo",
        ],
        cta: { label: "Pedir información", value: "pruebas-acceso-adultos" },
      },
      {
        id: "servicio-3",
        icon: "GraduationCap",
        eyebrow: "Etapas educativas",
        title: "Primaria · ESO · Bachillerato",
        description:
          "Nuestro equipo de maestros, graduados y licenciados especializados en las distintas etapas educativas, ofrecen un acompañamiento académico personalizado desde primaria hasta bachillerato. Nuestro objetivo es proporcionar explicaciones claras, resolver las dudas del alumnado y ofrecer un apoyo constante y adaptado a las necesidades de cada curso.",
        features: [
          "Primaria",
          "ESO",
          "Bachillerato",
          "Apoyo adaptado a cada etapa",
        ],
        cta: { label: "Ver opciones", value: "primaria-eso-bachillerato" },
      },
      {
        id: "servicio-4",
        icon: "Target",
        eyebrow: "Objetivo nota",
        title: "Asignaturas específicas de la PAU",
        description:
          "Preparación de asignaturas específicas de la PAU (Selectividad) para reforzar lo importante y alcanzar la nota objetivo.",
        features: [
          "Asignaturas específicas de la PAU",
          "Refuerzo de contenidos clave",
          "Resolución de dudas",
          "Enfoque en la nota objetivo",
        ],
        cta: { label: "Preparar la PAU", value: "pau" },
      },
      {
        id: "servicio-5",
        icon: "Clock",
        eyebrow: "Flexibilidad real",
        title: "Horarios de mañana y tarde",
        description:
          "Flexibilidad horaria para compatibilizar el estudio con el instituto, el trabajo u otras actividades. Consulta la disponibilidad.",
        features: [
          "Turnos de mañana y tarde",
          "Clases online",
          "Flexibilidad según disponibilidad",
          "Compatibilidad con tu rutina",
          "Consulta tramos por WhatsApp o teléfono",
        ],
        cta: { label: "Consultar horarios", value: "horario" },
      },
    ],
  },

  benefits: {
    title: "Más que clases, formamos futuro",
    subtitle:
      "Un equipo docente cercano que acompaña a cada alumno para aprender de verdad, ganar confianza y alcanzar sus objetivos.",
    differentiatorsTitle: "Lo que nos hace diferentes",
    differentiatorsSubtitle:
      "Un ambiente cercano en Chiclana donde cada alumno recibe la atención que necesita.",
    items: [
      {
        icon: "GraduationCap",
        title: "Profesores cualificados",
        description:
          "Un equipo docente preparado para explicar con claridad y adaptarse a cada nivel y asignatura.",
      },
      {
        icon: "HeartHandshake",
        title: "Atención personalizada y resultados reales",
        description:
          "Escuchamos las necesidades de cada alumno y trabajamos con un plan cercano para lograr avances reales.",
      },
      {
        icon: "TrendingUp",
        title: "Mejora tu rendimiento",
        description:
          "Refuerzo y seguimiento para entender mejor las materias, organizar el estudio y subir el rendimiento académico.",
      },
      {
        icon: "Sparkles",
        title: "Gana confianza y autonomía",
        description:
          "Acompañamos al alumno para que gane seguridad, resuelva dudas y aprenda a estudiar por sí mismo.",
      },
      {
        icon: "Target",
        title: "Alcanza tus objetivos",
        description:
          "Desde aprobar una asignatura hasta preparar la PAU o una prueba de acceso: trabajamos contigo hasta la meta.",
      },
    ],
    differentiators: [
      {
        icon: "Users",
        title: "Trato cercano y constante",
        description:
          "Profesores y maestras implicados, con seguimiento continuo y un ambiente de estudio agradable.",
      },
      {
        icon: "BookOpenCheck",
        title: "Aprender para comprender",
        description:
          "No se trata solo de memorizar: explicamos para que el alumno entienda y avance con base sólida.",
      },
      {
        icon: "Clock",
        title: "Flexibilidad de horarios",
        description:
          "Horarios de mañana y tarde para facilitar la asistencia y la constancia.",
      },
      {
        icon: "MapPin",
        title: "Academia en Chiclana de la Frontera",
        description:
          "En C. Costaleros de Chiclana, n° 1, 1° H, con atención directa por WhatsApp y teléfono.",
      },
    ],
  },
  editorial: {
    sectionId: "lo-que-nos-hace-diferentes",
    eyebrow: "Lo que nos hace diferente",
    title: "Un proyecto educativo liderado por Lorena",
    lead:
      "Nuestro centro está liderado por Lorena, profesora con más de 20 años de experiencia en el ámbito de la enseñanza y una gran vocación por la educación. Su compromiso es ofrecer una formación de calidad, acompañando a cada alumno en su aprendizaje y ayudándole a desarrollar todo su potencial.",
    pillars: [
      {
        icon: "HeartHandshake",
        title: "Atención cercana y seguimiento personalizado",
        description:
          "Realizamos un seguimiento personalizado de cada alumno, con una atención cercana que permite detectar dificultades, reforzar contenidos y acompañar su progreso en cada etapa.",
      },
      {
        icon: "Clock",
        title: "Flexibilidad y adaptación a cada familia",
        description:
          "Nos adaptamos a las necesidades de cada familia para facilitar la conciliación y la constancia en el estudio.",
        bullets: [
          "Horario de mañana y tarde",
          "Flexibilidad en la organización",
          "Formación de grupos adaptados",
        ],
      },
    ],
    offerTitle: "Nuestra oferta educativa",
    onlineNote: "Clases online",
    offerLevels: [
      "Educación infantil y primaria",
      "Educación secundaria",
      "Bachillerato",
      "Preparación de pruebas de acceso",
      "Preparación para la PAU",
      "Apoyo para estudios universitarios",
    ],
    subjectsTitle: "Asignaturas",
    subjects: [
      "Matemáticas",
      "Biología",
      "Ciencias generales",
      "Física",
      "Química",
      "Lengua",
      "Otras materias",
    ],
    pauTitle: "Preparación para la PAU",
    pauText:
      "Contamos con más de 20 años de experiencia preparando a alumnos para superar la PAU con seguridad y buenos resultados.",
    pauClosing:
      "Tu futuro empieza con una buena preparación. ¡Aprende con nosotros y trabaja por tus sueños!",
  },

  // Slots de fotografía real: sustituye `src` por /images/gallery/<slug>.jpg manteniendo `category`, `title` y `alt`.
  // `photoSlot` documenta el hueco editorial (aulas, equipo, centro); los filtros de la galería siguen usando solo `category`.
  gallery: {
    title: "Aprende en un entorno cercano",
    subtitle:
      "Un vistazo a los niveles, el acompañamiento y el ambiente de estudio de Academia Fuenteamarga en Chiclana.",
    cta: {
      text: "Reservar plaza",
      href: "#contacto",
    },
    items: [
      {
        id: 1,
        photoSlot: "aulas",
        src: "/gallery/eso.svg",
        alt: "Ilustración de refuerzo escolar para Primaria, ESO y Bachillerato",
        category: "Niveles",
        title: "Primaria, ESO y Bachillerato",
      },
      {
        id: 2,
        src: "/gallery/fisica.svg",
        alt: "Ilustración de preparación de asignaturas específicas y PAU",
        category: "PAU",
        title: "PAU y asignaturas específicas",
      },
      {
        id: 3,
        src: "/gallery/refuerzo.svg",
        alt: "Ilustración de pruebas de acceso y Escuela de Adultos",
        category: "Acceso",
        title: "Pruebas de acceso y Escuela de Adultos",
      },
      {
        id: 4,
        src: "/gallery/aprendizaje.svg",
        alt: "Ilustración de atención personalizada y técnicas de aprendizaje",
        category: "Aprendizaje",
        title: "Atención personalizada",
      },
      {
        id: 5,
        photoSlot: "equipo",
        src: "/gallery/equipo.svg",
        alt: "Ilustración de profesores cualificados y grupos reducidos",
        category: "Equipo",
        title: "Profesores cualificados",
      },
      {
        id: 6,
        photoSlot: "centro",
        src: "/gallery/centro.svg",
        alt: "Ilustración de Academia Fuenteamarga en Chiclana de la Frontera",
        category: "Centro",
        title: "Academia en Chiclana",
      },
    ],
  },
  testimonials: {
    title: "Lo que dicen nuestros alumnos y familias",
    subtitle: "Opiniones reales de Google: confianza de familias y alumnos en Chiclana de la Frontera.",
    summary: {
      ratingLabel: "5,0 ★",
      countLabel: "41 reseñas verificadas en Google Maps",
      note: "Valoración media basada en reseñas reales de Google.",
    },
    googleReviewsUrl: "https://maps.app.goo.gl/eDqTudYzgTeA4eLk7",
    googleReviewsLabel: "Ver todas las reseñas en Google",
    layout: "cards",
    items: [
      {
        id: 1,
        name: "José Joaquín Aparicio González",
        date: "Hace una semana",
        rating: 5,
        text: "El trato es muy bueno y me ha ayudado mucho a mejorar",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 2,
        name: "Joseda Martinez",
        date: "Hace un año",
        rating: 5,
        text: "Muy buen lugar para estudiar, aprender y conocer más temas de estudio. Muy amplio en conocimiento; un 10 para Academia Fuenteamarga.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 3,
        name: "Mario Vilaplana González",
        date: "Hace un año",
        rating: 5,
        text: "2 años en el centro y más contento imposible; 1º de Bachillerato habría sido imposible sin venir.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 4,
        name: "Rodrigo Moreno Estrada",
        date: "Hace un año",
        rating: 5,
        text: "Muy buen trato y, sobre todo, muy buena formación profesional de los docentes.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 5,
        name: "Reyes Núñez",
        date: "Hace un año",
        rating: 5,
        text: "Clases reducidas que facilitan un aprendizaje más efectivo. Muy buen ambiente de trabajo.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 6,
        name: "Diego Manuel Rodríguez Gallardo",
        date: "Hace un año",
        rating: 5,
        text: "Es un sitio donde se estudia bien, te ayudan mucho en los estudios y en las tareas, y te hacen entender cualquier cosa.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 7,
        name: "Mario 10",
        date: "Hace un año",
        rating: 5,
        text: "Muy buena academia; he aprendido bastantes cosas en poco tiempo.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 8,
        name: "Dario Patrón Marín",
        date: "Hace un año",
        rating: 5,
        text: "He aprendido mucho el tiempo que he estado aquí. Es muy buena academia.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 9,
        name: "Francisco Jose Carrasco Rodriguez",
        date: "Hace un año",
        rating: 5,
        text: "Perfecto para aprender Física, muy buena atención.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 10,
        name: "Paula Rodriguez Manero",
        date: "Hace un año",
        rating: 5,
        text: "Excelente academia y muy buenos profesores.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 11,
        name: "Mario Mota Estrada",
        date: "Hace un año",
        rating: 5,
        text: "Muy buenas maestras y enseñan muy bien.",
        sourceLabel: "Reseña en Google",
      },
      {
        id: 12,
        name: "Hugo Mora novoa",
        date: "Hace un año",
        rating: 5,
        text: "Me va súper bien y, gracias a las clases, apruebo.",
        sourceLabel: "Reseña en Google",
      },
    ],
    autoPlay: false,
    autoPlayInterval: 5000,
    cta: {
      label: "¿Quieres dar el siguiente paso?",
      text: "Escribir por WhatsApp",
      href: "https://wa.me/34610793619",
    },
  },  contactForm: {
    title: "Reserva tu plaza o pide información",
    subtitle:
      "Cuéntanos el curso, la asignatura o la prueba que quieres preparar y te responderemos con la mejor opción. También puedes escribirnos por WhatsApp o llamarnos.",
    submitEndpoint: "/api/contact",
    submitLabel: "Enviar consulta",
    successMessage:
      "Hemos recibido tu mensaje. Te responderemos lo antes posible con las opciones de horario y plaza.",
    privacyNote: "Al enviar este formulario aceptas nuestra política de privacidad.",
    privacyHref: "#privacidad",
    callCTA: {
      text: "Llamar ahora",
      href: "tel:+34610793619",
    },
    whatsappCTA: {
      text: "Escribir por WhatsApp",
      href: "https://wa.me/34610793619",
    },
    fields: [
      {
        name: "name",
        label: "Nombre completo",
        type: "text",
        required: true,
        placeholder: "Tu nombre",
      },
      {
        name: "email",
        label: "Email",
        type: "email",
        required: true,
        placeholder: "tu@email.com",
      },
      {
        name: "phone",
        label: "Teléfono",
        type: "tel",
        required: false,
        placeholder: "+34 600 000 000",
      },
      {
        name: "service",
        label: "Servicio de interés",
        type: "select",
        required: false,
        options: [
          { value: "", label: "Selecciona una opción" },
          { value: "primaria-eso-bachillerato", label: "Primaria, ESO y Bachillerato" },
          { value: "pruebas-acceso-adultos", label: "Pruebas de acceso y Escuela de Adultos" },
          { value: "pau", label: "PAU / Asignaturas específicas" },
          { value: "grupos-individual", label: "Grupos reducidos o clase individual" },
          { value: "horario", label: "Consultar horarios (mañana o tarde)" },
          { value: "otro", label: "Otro / Asesoramiento" },
        ],
      },
      {
        name: "message",
        label: "Mensaje",
        type: "textarea",
        required: true,
        placeholder: "Cuéntanos el curso, la asignatura o la prueba que quieres preparar...",
        rows: 5,
      },
    ],
  },
  legalLinks: [
    { id: "aviso-legal", label: "Aviso legal", href: "#aviso-legal", pending: true },
    { id: "privacidad", label: "Privacidad", href: "#privacidad", pending: true },
    { id: "cookies", label: "Cookies", href: "#cookies", pending: true },
  ],
  legalNote: "Aviso legal, privacidad y cookies pendientes de revisión legal final.",
  seo: {
    title: "Academia Fuenteamarga | Clases particulares en Chiclana de la Frontera",
    description:
      "Academia Fuenteamarga en Chiclana de la Frontera (Cádiz). Clases particulares de Primaria, ESO, Bachillerato, PAU, pruebas de acceso y Escuela de Adultos. Grupos reducidos o individuales, horarios de mañana y tarde. WhatsApp y teléfono 610 793 619.",
    ogImage: "/og-image.svg",
    themeColor: "#0B2D71",
    twitterCard: "summary_large_image",
  },
};

export default businessConfig;
