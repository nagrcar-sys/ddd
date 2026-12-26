export const businessConfig = {
  identity: {
    name: "Centro de Estudios ACEC",
    shortName: "ACEC",
    tagline: "Tu esfuerzo de hoy, es el éxito de mañana",
    logo: "/images/logo-acec.jpg",
  },
  contact: {
    address: "C. María Bellido, 35, 23710 Bailén, Jaén",
    plusCode: "36WC+RG Bailén",
    hours: "Lunes a viernes · Apertura a las 15:00",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=C.%20Mar%C3%ADa%20Bellido%2C%2035%2C%2023710%20Bail%C3%A9n%2C%20Ja%C3%A9n",
    mapEmbedUrl: "https://www.google.com/maps?q=C.%20Mar%C3%ADa%20Bellido%2C%2035%2C%2023710%20Bail%C3%A9n%2C%20Ja%C3%A9n&output=embed",
    people: [
      { name: "Pistolo", phone: "+34 679 24 12 44", digits: "34679241244", whatsapp: "https://wa.me/34679241244" },
      { name: "Amor", phone: "+34 673 20 10 01", digits: "34673201001", whatsapp: "https://wa.me/34673201001" },
    ],
  },
  navigation: [
    { label: "Etapas", href: "#etapas" },
    { label: "El centro", href: "#centro" },
    { label: "Galería", href: "#galeria" },
    { label: "Horario", href: "#horario" },
    { label: "Ubicación", href: "#ubicacion" },
  ],
  // Galería preparada para crecer:
  // añade las próximas fotos en public/images/ y suma aquí objetos como:
  // { src: "/images/3.jpg", alt: "Fachada del centro", caption: "Nuestra entrada en Bailén" }
  // La foto 1.jpg se mantiene como referencia del aula y no se repite en Gallery
  // cuando existan fotos nuevas.
  galleryImages: [
    {
      src: "/images/1.jpg",
      alt: "Aula del Centro de Estudios ACEC con pizarra y pupitres",
      caption: "Aula principal · C. María Bellido, 35",
    },
    // { src: "/images/3.jpg", alt: "Fachada del Centro de Estudios ACEC", caption: "Nuestro centro en Bailén" },
    // { src: "/images/4.jpg", alt: "Zona común del centro", caption: "Un espacio para estudiar" },
  ],
  hero: {
    eyebrow: "Centro de estudios · Bailén",
    title: "Especialistas en Bachillerato y PAU",
    description: "Apoyo académico claro, cercano y enfocado en avanzar con seguridad.",
    stages: "Primaria · ESO · Bachillerato · Universidad",
    highlights: ["Grupos reducidos", "Atención directa"],
  },
  stages: [
    { number: "01", name: "Primaria", description: "Refuerzo escolar y técnicas de estudio.", icon: "book" },
    { number: "02", name: "ESO", description: "Apoyo en todas las materias, seguimiento continuo y preparación de exámenes.", icon: "layers" },
    { number: "03", name: "Bachillerato", description: "Especialistas en todas las ramas científicas y de ciencias sociales/letras.", icon: "flask" },
    { number: "04", name: "Universidad / Selectividad", description: "Preparación específica para PAU / EvAU y asignaturas universitarias.", icon: "graduation" },
  ],
  benefits: [
    { label: "01", title: "Cercanos en Bailén", description: "Un centro local donde estudiar con confianza y pedir ayuda cuando la necesitas." },
    { label: "02", title: "Grupos reducidos", description: "Más atención, más participación y un seguimiento que se nota." },
    { label: "03", title: "Preparación específica", description: "Especial foco en Bachillerato, PAU / EvAU y asignaturas universitarias." },
    { label: "04", title: "Atención directa", description: "Habla directamente con los profesores para resolver tus dudas." },
  ],
  footerLinks: [
    { label: "Aviso Legal", href: "#aviso-legal" },
    { label: "Privacidad", href: "#privacidad" },
  ],
};
