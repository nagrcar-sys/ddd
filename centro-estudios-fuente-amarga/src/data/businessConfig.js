// Business data configuration - Academia Fuenteamarga
// Contenido real basado en cartel oficial y datos facilitados por la clienta.

export const businessConfig = {
  identity: {
    name: "Academia Fuenteamarga",
    tagline: "Aprende · Comprende · Avanza",
    sector: "academia",
    logo: "/logo-fa.svg",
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
    { label: "Galería", href: "#galeria" },
    { label: "Testimonios", href: "#testimonios" },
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
      "Clases particulares para aprender, entender y superar. En Academia Fuenteamarga (Chiclana de la Frontera) acompañamos a cada alumno con atención personalizada, profesores cualificados y un plan adaptado a su ritmo. Más que clases, formamos futuro. ¡Te esperamos!",
    primaryCTA: {
      text: "Escribir por WhatsApp",
      href: "https://wa.me/34610793619",
    },
    secondaryCTA: {
      text: "Ver servicios",
      href: "#servicios",
    },
    badge: "¡Abierto! Plazo de matrículas — ¡Plazas limitadas! Reserva la tuya",
    backgroundImage: null,
    contactCard: {
      eyebrow: "Reserva tu plaza",
      title: "¿Necesitas apoyo con una asignatura?",
      text: "Cuéntanos el curso, la materia o la prueba que quieres preparar y te orientamos sobre la mejor opción y el horario disponible.",
      whatsappText: "Escribir por WhatsApp",
      phoneText: "Llamar ahora",
      href: "#contacto",
      linkText: "O solicítalo desde el formulario",
    },
    stats: [
      { value: "5,0", label: "Estrellas en Google" },
      { value: "41", label: "Reseñas de alumnos y familias" },
      { value: "5", label: "Áreas y niveles de apoyo" },
      { value: "Mañana y tarde", label: "Horarios flexibles" },
    ],
    trustIndicators: [
      { icon: "GraduationCap", label: "Primaria, ESO, Bachillerato y PAU" },
      { icon: "Users", label: "Grupos reducidos e individuales" },
      { icon: "Clock", label: "Horarios de mañana y tarde" },
      { icon: "Star", label: "5,0 en Google con 41 reseñas" },
    ],
  },
  services: {
    title: "Clases y preparación adaptadas a ti",
    subtitle:
      "Aprende, comprende y avanza con un apoyo académico cercano en Chiclana de la Frontera. Más que clases, formamos futuro.",
    variant: "grid",
    items: [
      {
        id: "servicio-1",
        icon: "GraduationCap",
        title: "Primaria, ESO y Bachillerato",
        description:
          "Refuerzo escolar en todas las asignaturas adaptado al ritmo de cada alumno, para entender la materia y mejorar con seguridad.",
        features: [
          "Todas las asignaturas",
          "Adaptado al ritmo del alumno",
          "Seguimiento continuo",
          "Base sólida para avanzar",
        ],
      },
      {
        id: "servicio-2",
        icon: "BookOpen",
        title: "Pruebas de acceso y Escuela de Adultos",
        description:
          "Preparación enfocada a superar pruebas de acceso y formación para adultos, con un plan claro y acompañamiento cercano.",
        features: [
          "Pruebas de acceso",
          "Escuela de Adultos",
          "Preparación enfocada al objetivo",
          "Apoyo paso a paso",
        ],
      },
      {
        id: "servicio-3",
        icon: "Target",
        title: "PAU / Asignaturas específicas",
        description:
          "Preparación de asignaturas específicas de la PAU (Selectividad) para reforzar lo importante y alcanzar la nota objetivo.",
        features: [
          "Asignaturas específicas de la PAU",
          "Refuerzo de contenidos clave",
          "Resolución de dudas",
          "Enfoque en la nota objetivo",
        ],
      },
      {
        id: "servicio-4",
        icon: "Users",
        title: "Grupos reducidos e individuales",
        description:
          "Clases particulares en grupos reducidos o atención individualizada según la necesidad de cada alumno y cada materia.",
        features: [
          "Grupos reducidos",
          "Atención individualizada",
          "Ambiente de estudio cercano",
          "Seguimiento personal",
        ],
      },
      {
        id: "servicio-5",
        icon: "Clock",
        title: "Horarios de mañana y tarde",
        description:
          "Flexibilidad horaria para compatibilizar el estudio con el instituto, el trabajo u otras actividades. Consulta la disponibilidad.",
        features: [
          "Turnos de mañana y tarde",
          "Flexibilidad según disponibilidad",
          "Compatibilidad con tu rutina",
          "Consulta tramos por WhatsApp o teléfono",
        ],
      },
    ],
  },
  benefits: {
    title: "Más que clases, formamos futuro",
    subtitle:
      "Un equipo de profesores cualificados que te acompaña para aprender de verdad, ganar confianza y alcanzar tus objetivos.",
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
        src: "/gallery/equipo.svg",
        alt: "Ilustración de profesores cualificados y grupos reducidos",
        category: "Equipo",
        title: "Profesores cualificados",
      },
      {
        id: 6,
        src: "/gallery/centro.svg",
        alt: "Ilustración de Academia Fuenteamarga en Chiclana de la Frontera",
        category: "Centro",
        title: "Academia en Chiclana",
      },
    ],
  },
  testimonials: {
    title: "Lo que dicen nuestros alumnos y familias",
    subtitle: "Opiniones reales de Google: 5,0 estrellas sobre 41 reseñas.",
    items: [
      {
        id: 1,
        name: "José Joaquín Aparicio González",
        role: "Alumno del centro",
        avatar: "",
        rating: 5,
        text: "El trato es muy bueno y me ha ayudado mucho a mejorar",
        project: "Apoyo escolar y clases particulares",
        location: "Chiclana de la Frontera",
        fictitious: false,
      },
      {
        id: 2,
        name: "Esmeralda Salado villa",
        role: "Alumna del centro",
        avatar: "",
        rating: 5,
        text: "las maestras son un encanto y muy buenas,enseñan muy bien y aprendes todo lo que quieras aprender",
        project: "Clases particulares y refuerzo",
        location: "Chiclana de la Frontera",
        fictitious: false,
      },
      {
        id: 3,
        name: "Raqueel Arias",
        role: "Alumna desde 1.º de la ESO",
        avatar: "",
        rating: 5,
        text: "Llevo aquí desde primero de la ESO y siempre ha sido mi punto de apoyo para mis asignaturas, Lorena es la mejor profesora que te puede dar clase y ayudarte en tus ámbitos escolares. Es la mejor opción por la que voto todos los años",
        project: "Clases particulares de ESO",
        location: "Chiclana de la Frontera",
        fictitious: false,
      },
    ],
    autoPlay: true,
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
