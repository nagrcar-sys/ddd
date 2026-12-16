// Business data configuration - ALL client-specific content goes here
// This file is the ONLY place you need to edit to customize a client'"'"'s website

export const businessConfig = {
  // Basic identity
  identity: {
    name: "Clínica Dental Nova",
    tagline: "Tu sonrisa, nuestra pasión",
    sector: "clinica", // Used for theme preset selection
    logo: null, // URL or null for initial-based logo
    favicon: "/vite.svg",
  },
  
  // Contact information
  contact: {
    phone: "+34 912 345 678",
    email: "citas@clinicadentalnova.es",
    address: "Calle de Serrano 45, 28001 Madrid",
    hours: "Lun-Vie: 9:00 - 20:00 | Sáb: 10:00 - 14:00",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!1d-3.7038!2d40.4168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzAwLjQiTiAzwrAwMicxMy4zIlc!5e0!3m2!1ses!2ses!4v1234567890",
  },
  
  // Navigation structure
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Tratamientos", href: "#tratamientos" },
    { label: "Ventajas", href: "#ventajas" },
    { label: "Equipo", href: "#equipo" },
    { label: "Instalaciones", href: "#instalaciones" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "FAQ", href: "#faq" },
    { label: "Contacto", href: "#contacto" },
  ],
  
  // Social media links
  socialLinks: {
    facebook: "https://facebook.com/clinicadentalnova",
    instagram: "https://instagram.com/clinicadentalnova",
    twitter: "",
    linkedin: "https://linkedin.com/company/clinica-dental-nova",
  },
  
  // Legal links
  legalLinks: [
    { label: "Aviso legal", href: "https://clinicadentalnova.es/aviso-legal" },
    { label: "Política de privacidad", href: "https://clinicadentalnova.es/privacidad" },
    { label: "Política de cookies", href: "https://clinicadentalnova.es/cookies" },
  ],
  
  // Hero section
  hero: {
    title: "Cuidamos tu sonrisa con excelencia y cercanía",
    subtitle: "Clínica dental premium en el centro de Madrid. Tecnología avanzada, equipo humano y tratamientos personalizados para toda la familia.",
    primaryCTA: { text: "Solicitar una cita", href: "#contacto" },
    secondaryCTA: { text: "Conocer tratamientos", href: "#tratamientos" },
    backgroundImage: null, // URL or null for gradient fallback
    badgeText: "Primera visita y TAC 3D gratis",
    stats: [
      { value: "15+", label: "Años de experiencia" },
      { value: "5.000+", label: "Pacientes satisfechos" },
      { value: "98%", label: "Casos de éxito" },
      { value: "24h", label: "Urgencias dentales" },
    ],
    trustIndicators: [
      { icon: "Shield", label: "Garantía por escrito" },
      { icon: "Users", label: "Equipo especializado" },
      { icon: "Award", label: "Tecnología 3D" },
      { icon: "Heart", label: "Trato familiar" },
    ],
  },
  
  // Services section
  services: {
    title: "Nuestros tratamientos",
    subtitle: "Odontología avanzada con tecnología 3D y materiales premium. Cada tratamiento se planifica con precisión digital.",
    variant: "grid", // "grid" or "list"
    items: [
      {
        id: "servicio-1",
        icon: "sparkles",
        title: "Implantología avanzada",
        description: "Implantes dentales de última generación con cirugía guiada por ordenador. Recupera tu mordida y estética con seguridad.",
        features: ["Cirugía guiada 3D", "Implantes de titanio grado 5", "Carga inmediata disponible", "Garantía de por vida"],
      },
      {
        id: "servicio-2",
        icon: "home",
        title: "Ortodoncia invisible",
        description: "Alineadores transparentes a medida para corregir tu sonrisa sin brackets. Cómodos, removibles y casi invisibles.",
        features: ["Alineadores certificados", "Escáner intraoral 3D", "Seguimiento digital", "Resultados en 6-18 meses"],
      },
      {
        id: "servicio-3",
        icon: "sparkles",
        title: "Estética dental",
        description: "Carillas de porcelana, blanqueamiento profesional y reconstrucciones cosméticas. Sonrisas naturales y armoniosas.",
        features: ["Carillas ultrafinas", "Blanqueamiento LED", "Diseño digital de sonrisa", "Mock-up previo"],
      },
      {
        id: "servicio-4",
        icon: "leaf",
        title: "Periodoncia y encías",
        description: "Tratamiento de enfermedades periodontales, injertos de encía y mantenimiento periodontal. Base sana para tu sonrisa.",
        features: ["Láser periodontal", "Injertos de tejido blando", "Mantenimiento personalizado", "Prevención de recaídas"],
      },
      {
        id: "servicio-5",
        icon: "heart",
        title: "Odontopediatría",
        description: "Atención dental infantil en ambiente adaptado. Prevención, selladores, ortodoncia interceptiva y manejo de ansiedad.",
        features: ["Primera visita gratuita", "Sedación consciente", "Ortodoncia infantil", "Educación en higiene"],
      },
      {
        id: "servicio-6",
        icon: "building",
        title: "Prótesis y rehabilitación",
        description: "Coronas, puentes y prótesis sobre implantes. Restauramos función y estética con materiales biocompatibles.",
        features: ["Cerámica integral", "Escáner digital", "Laboratorio propio", "Prueba de bisel"],
      },
    ],
  },
  
  // Benefits section
  benefits: {
    title: "Por qué elegir Clínica Dental Nova",
    subtitle: "No somos la opción más barata. Somos la opción más segura para tu salud bucodental.",
    items: [
      {
        icon: "Shield",
        title: "Diagnóstico 3D preciso",
        description: "TAC 3D y escáner intraoral para planificar cada tratamiento con máxima exactitud.",
      },
      {
        icon: "Users",
        title: "Equipo multidisciplinar",
        description: "Especialistas en cada área: implantología, ortodoncia, periodoncia, estética y odontopediatría.",
      },
      {
        icon: "Clock",
        title: "Citas sin esperas",
        description: "Gestión digital de agenda, recordatorios automáticos y puntualidad garantizada.",
      },
      {
        icon: "Heart",
        title: "Trato cercano y humano",
        description: "Explicamos cada paso, resolvemos dudas y acompañamos en todo el proceso.",
      },
      {
        icon: "Award",
        title: "Materiales premium",
        description: "Solo trabajamos con marcas de referencia mundial y certificaciones CE/FDA.",
      },
      {
        icon: "TrendingUp",
        title: "Financiación a medida",
        description: "Hasta 60 meses sin intereses. Estudiamos tu caso y gestionamos la documentación.",
      },
    ],
    differentiators: [
      {
        icon: "CheckCircle",
        title: "Primera visita y TAC 3D gratis",
        description: "Diagnóstico completo sin compromiso para que decidas con toda la información.",
      },
      {
        icon: "MessageCircle",
        title: "Seguimiento post-tratamiento",
        description: "App de paciente, revisiones incluidas y canal directo con tu doctor.",
      },
      {
        icon: "Shield",
        title: "Garantía por escrito 5-10 años",
        description: "Cobertura en implantes, prótesis y ortodoncia. Documentada antes de empezar.",
      },
      {
        icon: "Award",
        title: "Clínica libre de látex y BPA",
        description: "Materiales biocompatibles para pacientes alérgicos o sensibles.",
      },
    ],
  },
  
  // Team section
  team: {
    title: "Nuestro equipo",
    subtitle: "Profesionales especializados en cada área. Formación continua y vocación de servicio.",
    members: [
      {
        name: "Dra. Elena Rodríguez",
        role: "Directora Médica / Implantóloga",
        specialty: "Especialista en Implantología y Cirugía Oral. Máster en Cirugía Guiada 3D. 15+ años de experiencia.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
        social: { linkedin: "https://linkedin.com/in/elenarodriguez-dentist" },
      },
      {
        name: "Dr. Miguel Torres",
        role: "Ortodoncista Certificado",
        specialty: "Experto en Ortodoncia Invisible (Invisalign Diamond Provider). Ortodoncia interceptiva infantil.",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80",
        social: { linkedin: "https://linkedin.com/in/migueltorres-ortodoncia" },
      },
      {
        name: "Dra. Patricia Méndez",
        role: "Periodoncista / Estética",
        specialty: "Periodoncia regenerativa y estética periodontal. Láser dental. Carillas y diseño de sonrisa.",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&q=80",
        social: { linkedin: "https://linkedin.com/in/patriciamendez-periodoncia" },
      },
      {
        name: "Dr. Carlos Jiménez",
        role: "Odontopediatra",
        specialty: "Odontopediatría y atención a pacientes con necesidades especiales. Sedación consciente. Manejo de ansiedad.",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&q=80",
        social: { linkedin: "https://linkedin.com/in/carlosjimenez-odontopediatra" },
      },
    ],
  },
  
  // Gallery section
  gallery: {
    title: "Nuestras instalaciones",
    subtitle: "Tecnología de vanguardia en un entorno cálido y profesional. Cada espacio está diseñado para tu comodidad.",
    items: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1588776814546-ec7f5e8b9b5a?w=800&q=80",
        alt: "Sala de espera moderna y luminosa",
        category: "Instalaciones",
        title: "Sala de espera",
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1629909613654-28e377a30315?w=800&q=80",
        alt: "Gabinete dental equipado con tecnología 3D",
        category: "Instalaciones",
        title: "Gabinete principal",
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1600145392626-3798e3a8c303?w=800&q=80",
        alt: "Escáner intraoral en uso",
        category: "Tecnología",
        title: "Escáner 3D",
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
        alt: "Equipo dental trabajando en gabinete",
        category: "Equipo",
        title: "Equipo clínico",
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1581091215002-6a3e6f5e3d4b?w=800&q=80",
        alt: "Zona de esterilización visible",
        category: "Instalaciones",
        title: "Esterilización",
      },
      {
        id: 6,
        src: "https://images.unsplash.com/photo-1612392633715-9d59e4b1b2c8?w=800&q=80",
        alt: "Radiografía 3D en pantalla",
        category: "Tecnología",
        title: "TAC 3D",
      },
    ],
  },
  
  // Testimonials section
  testimonials: {
    title: "Lo que dicen nuestros pacientes",
    subtitle: "Más de 5.000 pacientes nos avalan. Estas son experiencias reales de personas como tú (testimonios de demostración).",
    items: [
      {
        id: 1,
        name: "María González",
        role: "Paciente",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
        rating: 5,
        text: "Me colocaron dos implantes con cirugía guiada y no sentí nada. El seguimiento ha sido impecable y el resultado, natural. Totalmente recomendable.",
        project: "Implantología",
        location: "Madrid",
      },
      {
        id: 2,
        name: "Carlos Ruiz",
        role: "Paciente",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
        rating: 5,
        text: "Llevaba años con brackets y me cambié a alineadores invisibles. En 14 meses tengo la sonrisa que quería sin que nadie notara el tratamiento.",
        project: "Ortodoncia invisible",
        location: "Madrid",
      },
      {
        id: 3,
        name: "Ana Martínez",
        role: "Paciente",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
        rating: 5,
        text: "Mi hija de 6 años tenía miedo al dentista. Aquí la trataron con tanta paciencia que ahora pide volver. El ambiente infantil y el trato marcan la diferencia.",
        project: "Odontopediatría",
        location: "Madrid",
      },
      {
        id: 4,
        name: "Roberto Sánchez",
        role: "Paciente",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
        rating: 5,
        text: "Me hice carillas en los 6 dientes anteriores. El diseño digital me dejó ver el resultado antes de empezar. Naturales, no parecen artificiales.",
        project: "Estética dental",
        location: "Madrid",
      },
      {
        id: 5,
        name: "Laura Fernández",
        role: "Paciente",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
        rating: 5,
        text: "Tratamiento periodontal láser sin dolor ni cirugía abierta. En tres sesiones mis encías están sanas y he salvado mis dientes. Equipo excelente.",
        project: "Periodoncia",
        location: "Madrid",
      },
      {
        id: 6,
        name: "Javier López",
        role: "Paciente",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
        rating: 5,
        text: "Prótesis sobre 4 implantes en arcada superior. Comí normal al día siguiente. La precisión del escáner 3D y el laboratorio propio se nota en el ajuste.",
        project: "Rehabilitación oral",
        location: "Madrid",
      },
    ],
    autoPlay: true,
    autoPlayInterval: 5000,
  },
  
  // FAQ section
  faq: {
    title: "Preguntas frecuentes",
    subtitle: "Resolvemos tus dudas más comunes. Si no encuentras tu respuesta, contáctanos directamente.",
    faqs: [
      {
        question: "¿Duele ponerse implantes dentales?",
        answer: "No. La cirugía se realiza bajo anestesia local y no se siente dolor durante el procedimiento. Con la cirugía guiada 3D, la intervención es mínimamente invasiva, lo que reduce la inflamación post-operatoria. La mayoría de pacientes solo necesitan analgésicos suaves las primeras 24-48h.",
      },
      {
        question: "¿Cuánto dura el tratamiento de ortodoncia invisible?",
        answer: "Depende de la complejidad de cada caso. Los tratamientos sencillos pueden durar 6-9 meses, mientras que casos más complejos requieren 12-18 meses. En tu primera visita gratuita te daremos una estimación exacta tras el escáner 3D.",
      },
      {
        question: "¿A qué edad debe ir mi hijo al dentista por primera vez?",
        answer: "La Academia Española de Odontopediatría recomienda la primera visita al cumplir el primer año de edad o cuando salga el primer diente. Las visitas tempranas previenen caries, detectan problemas de desarrollo y habitúan al niño al entorno dental sin miedo.",
      },
      {
        question: "¿Qué diferencia hay entre carillas y coronas?",
        answer: "Las carillas son láminas ultrafinas (0.3-0.5mm) que cubren solo la cara visible del diente, requiriendo tallado mínimo. Las coronas cubren todo el diente (360º) y se usan cuando hay mucha pérdida de estructura dental. Ambas son de cerámica de alta estética.",
      },
      {
        question: "¿Ofrecen financiación para los tratamientos?",
        answer: "Sí. Ofrecemos financiación a medida hasta 60 meses sin intereses (sujeto a aprobación). Gestionamos toda la documentación en clínica. También disponemos de opciones con intereses para plazos más largos. Consúltanos en tu visita.",
      },
      {
        question: "¿Qué tecnología usan para el diagnóstico?",
        answer: "Disponemos de TAC 3D (CBCT) de última generación, escáner intraoral, radiología digital 2D y software de planificación quirúrgica guiada. Todo en la propia clínica, sin derivaciones externas. Primera visita y TAC 3D sin coste.",
      },
      {
        question: "¿Atendéis urgencias dentales?",
        answer: "Sí, atendemos urgencias 24h. Dolor intenso, traumatismos, abscesos, sangrados o prótesis rotas. Llama al +34 912 345 678 (horario laboral) o al número de urgencias que encontrarás en la web fuera de horario. Te veremos lo antes posible.",
      },
      {
        question: "¿Es seguro el blanqueamiento dental?",
        answer: "Sí, bajo supervisión profesional. Usamos geles de peróxido de hidrógeno/carbamida con concentraciones controladas y protectores gingivales. No daña el esmalte ni la pulpa. La sensibilidad temporal es normal y desaparece en 24-48h. No recomendado en embarazo/lactancia.",
      },
    ],
  },
  
  // Contact section
  contactForm: {
    title: "Solicita tu cita",
    subtitle: "Rellena el formulario y te llamaremos en menos de 2 horas para confirmar tu cita. Urgencias 24h: +34 912 345 678",
    submitEndpoint: "demo",
    fields: [
      { name: "name", label: "Nombre completo", type: "text", required: true, placeholder: "Juan Pérez" },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "juan@ejemplo.com" },
      { name: "phone", label: "Teléfono", type: "tel", required: false, placeholder: "+34 600 000 000" },
      { name: "service", label: "Motivo de la visita", type: "select", required: false, options: [
        { value: "", label: "Selecciona un motivo" },
        { value: "primera-visita", label: "Primera visita" },
        { value: "revision", label: "Revisión" },
        { value: "urgencia", label: "Urgencia" },
        { value: "ortodoncia", label: "Ortodoncia" },
        { value: "implantes", label: "Implantes" },
        { value: "estetica", label: "Estética" },
        { value: "odontopediatria", label: "Odontopediatría" },
        { value: "otro", label: "Otro" },
      ]},
      { name: "preferredTime", label: "Horario preferido", type: "select", required: false, options: [
        { value: "", label: "Indiferente" },
        { value: "manana", label: "Mañana (9-14h)" },
        { value: "tarde", label: "Tarde (15-20h)" },
      ]},
      { name: "isNewPatient", label: "¿Eres paciente nuevo?", type: "checkbox", required: false },
      { name: "message", label: "Mensaje / Detalles", type: "textarea", required: true, placeholder: "Cuéntanos los detalles de tu consulta...", rows: 5 },
    ],
  },
  
  // SEO metadata
  seo: {
    title: "Clínica Dental Nova - Tu sonrisa, nuestra pasión | Clínica dental premium en Madrid",
    description: "Clínica dental premium en Madrid (Serrano). Implantes, ortodoncia invisible, estética dental, periodoncia y odontopediatría. Primera visita y TAC 3D gratis. Financiación sin intereses.",
    ogImage: "/og-image.jpg",
    twitterCard: "summary_large_image",
  },
};

export default businessConfig;
