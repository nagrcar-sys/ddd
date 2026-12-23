// Business data configuration - Centro de Estudios Fuenteamarga
// Contenido actualizado a partir del brief de Lorena (PDF y fotografías reales del centro).

export const businessConfig = {
  identity: {
    name: "Centro de Estudios Fuenteamarga",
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
    { label: "Quiénes somos", href: "#quienes-somos" },
    { label: "Servicios", href: "#servicios" },
    { label: "Por qué elegirnos", href: "#por-que-elegirnos" },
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
    title: "Aprende con nosotros",
    subtitle:
      "Bienvenida a Centro de Estudios Fuenteamarga donde impartimos clases particulares adaptadas a las necesidades de cada alumno. Desde educación primaria hasta universidad. Atención personalizada, presencial y online, con un plan adaptado a cada objetivo.",
    primaryCTA: {
      text: "Escribir por WhatsApp",
      href: "https://wa.me/34610793619",
    },
    secondaryCTA: {
      text: "Ver servicios",
      href: "#servicios",
    },
    badge: "Presencial y online · Chiclana",
    backgroundImage: "/images/gallery/fachada-fuenteamarga.jpg",
    heroImage: {
      src: "/images/gallery/tutoria-personalizada.jpg",
      alt: "Profesora de Centro de Estudios Fuenteamarga acompañando a dos alumnos durante una tutoría en el aula",
      caption: "Tutoría y atención cercana",
    },
    contactCard: {
      eyebrow: "Atención personalizada",
      title: "Reserva tu orientación personalizada",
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
      { icon: "GraduationCap", label: "De Primaria a Universidad" },
      { icon: "Users", label: "Grupos reducidos e individuales" },
      { icon: "Target", label: "Resultados en PAU" },
      { icon: "Clock", label: "Horarios de mañana y tarde" },
    ],
  },

  services: {
    title: "Clases y preparación adaptadas a ti",
    subtitle:
      "Refuerzo escolar, preparación de exámenes y acompañamiento académico para cada etapa: desde educación primaria hasta universidad.",
    sectionId: "servicios",
    variant: "grid",
    eyebrow: "Servicios",
    note: {
      icon: "Clock",
      title: "Horarios de mañana y tarde",
      text: "Flexibilidad horaria para compaginar el estudio con el instituto, el trabajo u otras actividades. Consulta la disponibilidad por WhatsApp o teléfono.",
    },
    items: [
      {
        id: "servicio-1",
        icon: "BookOpen",
        eyebrow: "Refuerzo escolar",
        title: "Refuerzo escolar en todos los niveles y asignaturas",
        description:
          "Apoyo continuo en todas las materias y etapas, desde educación primaria hasta universidad, adaptado al ritmo y a las necesidades de cada alumno.",
        features: [
          "Todas las asignaturas",
          "Primaria, ESO, Bachillerato y Universidad",
          "Explicaciones claras y adaptadas",
          "Seguimiento del curso",
        ],
        cta: { label: "Pedir información", value: "refuerzo-escolar" },
      },
      {
        id: "servicio-2",
        icon: "GraduationCap",
        eyebrow: "Pruebas y acceso",
        title: "Preparación de pruebas de acceso, escuelas de adultos y PAU",
        description:
          "Preparamos las pruebas de acceso, la Escuela de Adultos y la PAU (Selectividad), con un plan de estudio centrado en los contenidos clave.",
        features: [
          "Pruebas de acceso",
          "Escuela de Adultos",
          "Asignaturas específicas de la PAU",
          "Enfoque en la nota objetivo",
        ],
        cta: { label: "Preparar mi prueba", value: "pruebas-acceso-pau" },
      },
      {
        id: "servicio-3",
        icon: "Users",
        eyebrow: "Presencial",
        title: "Clases presenciales en grupos reducidos e individuales",
        description:
          "Clases presenciales en nuestro centro de Chiclana, en grupos reducidos o individuales, con atención cercana y participación constante.",
        features: [
          "Grupos reducidos",
          "Clases individuales",
          "Atención personalizada",
          "Ambiente de estudio cercano",
        ],
        cta: { label: "Reservar plaza", value: "presencial" },
      },
      {
        id: "servicio-4",
        icon: "Laptop",
        eyebrow: "Online",
        title: "Clases online",
        description:
          "Atención personalizada también en modalidad online, para aprender desde casa con explicaciones claras y seguimiento.",
        features: [
          "Modalidad online",
          "Atención personalizada",
          "Flexibilidad de horario",
          "Seguimiento del alumno",
        ],
        cta: { label: "Consultar clases online", value: "online" },
      },
      {
        id: "servicio-5",
        icon: "Lightbulb",
        eyebrow: "Aprender a estudiar",
        title: "Técnicas de estudio",
        description:
          "Enseñamos a organizar el estudio, resumir, sintetizar y planificar el tiempo para estudiar de forma más eficaz y autónoma.",
        features: [
          "Organización y planificación",
          "Resúmenes y esquemas",
          "Métodos de memorización",
          "Autonomía en el estudio",
        ],
        cta: { label: "Mejorar el estudio", value: "tecnicas-estudio" },
      },
      {
        id: "servicio-6",
        icon: "ClipboardCheck",
        eyebrow: "Acompañamiento",
        title: "Seguimiento académico",
        description:
          "Seguimos de cerca la evolución de cada alumno para detectar dificultades a tiempo y reforzar lo que necesita en cada momento.",
        features: [
          "Revisión del progreso",
          "Detección de dificultades",
          "Comunicación con las familias",
          "Refuerzo continuo",
        ],
        cta: { label: "Pedir seguimiento", value: "seguimiento-academico" },
      },
      {
        id: "servicio-7",
        icon: "Target",
        eyebrow: "Orientación",
        title: "Orientación educativa",
        description:
          "Orientamos a alumnos y familias sobre itinerarios académicos, elección de asignaturas y decisiones de futuro.",
        features: [
          "Orientación académica",
          "Itinerarios y asignaturas",
          "Acompañamiento a familias",
          "Decisiones de futuro",
        ],
        cta: { label: "Solicitar orientación", value: "orientacion-educativa" },
      },
      {
        id: "servicio-8",
        icon: "BookOpenCheck",
        eyebrow: "Exámenes",
        title: "Preparación de exámenes",
        description:
          "Planificamos el repaso y practicamos con ejercicios y simulacros para llegar a los exámenes con seguridad y confianza.",
        features: [
          "Planificación del repaso",
          "Ejercicios y simulacros",
          "Resolución de dudas",
          "Control del tiempo",
        ],
        cta: { label: "Preparar mis exámenes", value: "preparacion-examenes" },
      },
    ],
  },

  benefits: {
    eyebrow: "Por qué elegirnos",
    title: "Por qué elegirnos",
    subtitle:
      "Un equipo cercano, flexibilidad y más de 20 años de experiencia acompañando a alumnos de todas las etapas.",
    sectionId: "por-que-elegirnos",
    differentiatorsTitle: "Lo que nos hace diferentes",
    differentiatorsSubtitle:
      "Un ambiente cercano en Chiclana donde cada alumno recibe la atención que necesita.",
    items: [
      {
        icon: "HeartHandshake",
        title: "Atención cercana y seguimiento personalizado",
        description:
          "Conocemos a cada alumno, escuchamos sus necesidades y hacemos un seguimiento cercano de su progreso en cada etapa.",
      },
      {
        icon: "Clock",
        title: "Flexibilidad horaria",
        description:
          "Horarios de mañana y tarde para adaptarnos a la rutina de cada familia y facilitar la constancia en el estudio.",
      },
      {
        icon: "Award",
        title: "+20 años de experiencia",
        description:
          "Más de dos décadas de experiencia en la enseñanza, con vocación y acompañamiento constante a cada alumno.",
      },
      {
        icon: "TrendingUp",
        title: "Grandes resultados en PAU",
        description:
          "Más de 20 años preparando la PAU con buenos resultados y alumnos que alcanzan sus objetivos.",
      },
      {
        icon: "Users",
        title: "Educación inclusiva adaptada a distintos ritmos",
        description:
          "Adaptamos la enseñanza a distintos ritmos y necesidades, con atención personalizada en grupos reducidos e individuales.",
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
        title: "Centro de Estudios en Chiclana de la Frontera",
        description:
          "En C. Costaleros de Chiclana, n° 1, 1° H, con atención directa por WhatsApp y teléfono.",
      },
    ],
  },
  editorial: {
    sectionId: "quienes-somos",
    eyebrow: "Quiénes somos",
    title: "Un proyecto educativo liderado por Lorena",
    lead:
      "Centro de Estudios Fuenteamarga está liderado por Lorena, con más de 20 años de experiencia en la enseñanza, vocación y acompañamiento a cada alumno. Formamos un equipo multidisciplinar de maestros, graduados y licenciados especializados en distintas etapas y áreas.",
    image: {
      src: "/images/gallery/fachada-fuenteamarga.jpg",
      alt: "Fachada de Academia Fuenteamarga con la rotulación del centro y el lema Aprende con nosotros en Chiclana de la Frontera",
      caption: "Centro de Estudios Fuenteamarga · Chiclana de la Frontera",
    },
    pillars: [
      {
        icon: "HeartHandshake",
        title: "Atención cercana y seguimiento personalizado",
        description:
          "Realizamos un seguimiento personalizado de cada alumno, con una atención cercana que permite detectar dificultades, reforzar contenidos y acompañar su progreso en cada etapa.",
      },
      {
        icon: "Users",
        title: "Equipo multidisciplinar",
        description:
          "Maestros, graduados y licenciados especializados en distintas etapas y áreas, coordinados para dar respuesta a las necesidades de cada alumno.",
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
      "Educación primaria",
      "Educación secundaria (ESO)",
      "Bachillerato",
      "Preparación de pruebas de acceso",
      "Escuela de Adultos",
      "Preparación para la PAU",
      "Estudios universitarios",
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
      "Contamos con más de 20 años de experiencia preparando a alumnos para superar la PAU con seguridad y grandes resultados.",
    pauClosing:
      "Tu futuro empieza con una buena preparación. ¡Aprende con nosotros y trabaja por tus sueños!",
  },

  // Fotografía real del centro. Todas las imágenes están recortadas a 4:3 y optimizadas en /public/images/gallery.
  gallery: {
    eyebrow: "Galería",
    title: "El centro en imágenes",
    subtitle:
      "Nuestras aulas, la atención cercana en las sesiones y la entrada de Centro de Estudios Fuenteamarga en Chiclana de la Frontera.",
    badge: "Fotografías reales del centro",
    note: "Imágenes reales de nuestras aulas, de una sesión de tutoría y de la entrada del centro.",
    cta: {
      text: "Reservar plaza",
      href: "#contacto",
    },
    items: [
      {
        id: 1,
        src: "/images/gallery/tutoria-personalizada.jpg",
        alt: "Profesora de Centro de Estudios Fuenteamarga acompañando a dos alumnos durante una tutoría en el aula",
        category: "Aulas",
        title: "Tutoría y atención cercana",
      },
      {
        id: 2,
        src: "/images/gallery/aula-estudio.jpg",
        alt: "Aula de estudio con mesa grande, sillas y pizarra blanca para grupos reducidos",
        category: "Aulas",
        title: "Aulas para grupos reducidos",
      },
      {
        id: 3,
        src: "/images/gallery/fachada-fuenteamarga.jpg",
        alt: "Fachada del edificio con la rotulación de Academia Fuenteamarga y el lema Aprende con nosotros",
        category: "Centro",
        title: "Fachada y rotulación del centro",
      },
      {
        id: 4,
        src: "/images/gallery/entrada-fuenteamarga.jpg",
        alt: "Entrada de Centro de Estudios Fuenteamarga con los carteles informativos en la puerta",
        category: "Centro",
        title: "Entrada en Chiclana",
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
  },
  contactForm: {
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
          { value: "refuerzo-escolar", label: "Refuerzo escolar (todos los niveles y asignaturas)" },
          { value: "pruebas-acceso-pau", label: "Pruebas de acceso, Escuela de Adultos y PAU" },
          { value: "presencial", label: "Clases presenciales (grupos reducidos o individuales)" },
          { value: "online", label: "Clases online" },
          { value: "tecnicas-estudio", label: "Técnicas de estudio" },
          { value: "seguimiento-academico", label: "Seguimiento académico" },
          { value: "orientacion-educativa", label: "Orientación educativa" },
          { value: "preparacion-examenes", label: "Preparación de exámenes" },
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
    title: "Centro de Estudios Fuenteamarga | Clases particulares en Chiclana de la Frontera",
    description:
      "Centro de Estudios Fuenteamarga en Chiclana de la Frontera (Cádiz). Clases particulares adaptadas a cada alumno desde educación primaria hasta universidad: refuerzo escolar, pruebas de acceso, Escuela de Adultos, PAU, técnicas de estudio y seguimiento académico. Presencial y online, horarios de mañana y tarde. WhatsApp y teléfono 610 79 36 19.",
    ogImage: "/og-image.svg",
    themeColor: "#0B2D71",
    twitterCard: "summary_large_image",
  },
};

export default businessConfig;
