#!/usr/bin/env node
/**
 * create-niche-project.mjs
 * Clona web-base (u otra base) y prepara un proyecto de nicho listo para personalizar.
 */
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const cwd = process.cwd();
const args = process.argv.slice(2);

function getArg(name) {
  const i = args.indexOf(`--${name}`);
  if (i === -1) return null;
  return args[i + 1] ?? null;
}
function hasFlag(name) {
  return args.includes(`--${name}`);
}

const VALID_PRESETS = [
  'reformas','clinica','estetica','restaurante','academia','gimnasio','inmobiliaria','despacho','peluqueria','taller','centrounas','cafeteria','hotel','ecommerce','startup'
];

const PRESET_LABELS = {
  reformas:'Reformas/Construcción', clinica:'Clínicas dentales/médicas', estetica:'Estética/Belleza', restaurante:'Restaurantes/Gastronomía',
  academia:'Academias/Educación', gimnasio:'Gimnasios/Fitness', inmobiliaria:'Inmobiliarias', despacho:'Abogados/Consultoría',
  peluqueria:'Peluquerías/Barberías', taller:'Talleres/Automotor', centrounas:'Centros de uñas', cafeteria:'Cafeterías/Bakery',
  hotel:'Hoteles/Turismo', ecommerce:'E-commerce/Marcas', startup:'Startups Tech/SaaS'
};

function usage(exitCode = 1) {
  console.log(`Uso:\n  node .opencode/skills/niche-template-generator/scripts/create-niche-project.mjs --name <kebab-case> --business "Nombre" --sector <preset> [--target-dir <dir>] [--base-dir web-base] [--install] [--force]`);
  console.log(`\nPresets válidos:\n  - ${VALID_PRESETS.join('\n  - ')}`);
  process.exit(exitCode);
}

const name = getArg('name');
const businessName = getArg('business');
const sector = (getArg('sector') || '').toLowerCase();
const targetDirArg = getArg('target-dir');
const baseDirArg = getArg('base-dir') || 'web-base';
const doInstall = hasFlag('install');
const force = hasFlag('force');

if (!name || !businessName || !sector) usage(1);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
  console.error(`ERROR: --name debe ser kebab-case (recibido: ${name})`);
  process.exit(1);
}
if (!VALID_PRESETS.includes(sector)) {
  console.error(`ERROR: sector inválido "${sector}".`);
  usage(1);
}

const baseDir = path.resolve(cwd, baseDirArg);
const targetRoot = path.resolve(cwd, targetDirArg || '.');
const destDir = path.resolve(targetRoot, name);

function assertExists(p, label) {
  if (!fs.existsSync(p)) {
    console.error(`ERROR: No existe ${label}: ${p}`);
    process.exit(1);
  }
}
assertExists(baseDir, 'la plantilla base');
assertExists(path.join(baseDir, 'package.json'), 'package.json en la plantilla base');
assertExists(path.join(baseDir, 'src', 'config', 'index.js'), 'src/config/index.js en la plantilla base');
assertExists(path.join(baseDir, 'src', 'data', 'businessConfig.js'), 'src/data/businessConfig.js en la plantilla base');

if (fs.existsSync(destDir)) {
  const entries = fs.readdirSync(destDir);
  if (entries.length > 0 && !force) {
    console.error(`ERROR: El destino ya existe y no está vacío: ${destDir}\nUsa --force si quieres continuar (no recomendado).`);
    process.exit(1);
  }
} else {
  fs.mkdirSync(destDir, { recursive: true });
}

const EXCLUDE = new Set(['node_modules', 'dist', '.git', '.vite', '.cache']);
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (EXCLUDE.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) fs.copyFileSync(s, d);
  }
}

console.log(`\nCreando proyecto de nicho...`);
console.log(`- Base:   ${baseDir}`);
console.log(`- Dest:   ${destDir}`);
console.log(`- Sector: ${sector} (${PRESET_LABELS[sector]})`);

copyDir(baseDir, destDir);

// Update package.json
const pkgPath = path.join(destDir, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.name = name;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

// Update ACTIVE_PRESET
const configPath = path.join(destDir, 'src', 'config', 'index.js');
let configSrc = fs.readFileSync(configPath, 'utf8');
const presetRegex = /const\s+ACTIVE_PRESET\s*=\s*['"][^'"]+['"];?/;
if (!presetRegex.test(configSrc)) {
  console.error('ERROR: No se encontró ACTIVE_PRESET en src/config/index.js');
  process.exit(1);
}
configSrc = configSrc.replace(presetRegex, `const ACTIVE_PRESET = '${sector}';`);
fs.writeFileSync(configPath, configSrc, 'utf8');

// Write clean businessConfig.js (placeholders)
const businessConfig = `// Business data configuration - ALL client-specific content goes here
// This file is the ONLY place you need to edit to customize a client's website
// PLACEHOLDERS: Replace all {{PLACEHOLDER}} values with actual client data

export const businessConfig = {
  // Basic identity
  identity: {
    name: '{{BUSINESS_NAME}}',
    tagline: '{{BUSINESS_TAGLINE}}',
    sector: '${sector}', // Must match one of the available presets
    logo: null, // URL or null for initial-based logo
    favicon: '/vite.svg',
  },

  // Header CTA (configurable from businessConfig)
  headerCTA: {
    text: '{{HEADER_CTA_TEXT}}',     // e.g. "Pedir cita", "Reservar mesa", "Pedir presupuesto"
    href: '{{HEADER_CTA_HREF}}',     // e.g. "#contacto", "tel:+34..."
  },

  // Contact information
  contact: {
    phone: '{{PHONE}}',
    email: '{{EMAIL}}',
    address: '{{ADDRESS}}',
    hours: '{{HOURS}}',
    mapEmbedUrl: '{{MAP_EMBED_URL}}',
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

  // Social media links (use empty string '' for unused platforms)
  socialLinks: {
    facebook: '{{FACEBOOK_URL}}',
    instagram: '{{INSTAGRAM_URL}}',
    twitter: '{{TWITTER_URL}}',
    linkedin: '{{LINKEDIN_URL}}',
  },

  // Legal links
  legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal' },
    { label: 'Política de privacidad', href: '#privacidad' },
    { label: 'Política de cookies', href: '#cookies' },
  ],

  // Hero section
  hero: {
    title: '{{HERO_TITLE}}',
    subtitle: '{{HERO_SUBTITLE}}',
    primaryCTA: { text: '{{HERO_PRIMARY_CTA_TEXT}}', href: '{{HERO_PRIMARY_CTA_HREF}}' },
    secondaryCTA: { text: '{{HERO_SECONDARY_CTA_TEXT}}', href: '{{HERO_SECONDARY_CTA_HREF}}' },
    backgroundImage: null,
    stats: [
      { value: '{{HERO_STAT_1_VALUE}}', label: '{{HERO_STAT_1_LABEL}}' },
      { value: '{{HERO_STAT_2_VALUE}}', label: '{{HERO_STAT_2_LABEL}}' },
      { value: '{{HERO_STAT_3_VALUE}}', label: '{{HERO_STAT_3_LABEL}}' },
      { value: '{{HERO_STAT_4_VALUE}}', label: '{{HERO_STAT_4_LABEL}}' },
    ],
    trustIndicators: [
      { icon: '{{HERO_TRUST_1_ICON}}', label: '{{HERO_TRUST_1_LABEL}}' },
      { icon: '{{HERO_TRUST_2_ICON}}', label: '{{HERO_TRUST_2_LABEL}}' },
      { icon: '{{HERO_TRUST_3_ICON}}', label: '{{HERO_TRUST_3_LABEL}}' },
      { icon: '{{HERO_TRUST_4_ICON}}', label: '{{HERO_TRUST_4_LABEL}}' },
    ],
  },

  // Services section (3-6 items)
  services: {
    title: '{{SERVICES_TITLE}}',
    subtitle: '{{SERVICES_SUBTITLE}}',
    variant: 'grid',
    items: [
      { id: 'servicio-1', icon: '{{SERVICE_1_ICON}}', title: '{{SERVICE_1_TITLE}}', description: '{{SERVICE_1_DESCRIPTION}}', features: ['{{SERVICE_1_FEATURE_1}}', '{{SERVICE_1_FEATURE_2}}', '{{SERVICE_1_FEATURE_3}}', '{{SERVICE_1_FEATURE_4}}'] },
      { id: 'servicio-2', icon: '{{SERVICE_2_ICON}}', title: '{{SERVICE_2_TITLE}}', description: '{{SERVICE_2_DESCRIPTION}}', features: ['{{SERVICE_2_FEATURE_1}}', '{{SERVICE_2_FEATURE_2}}', '{{SERVICE_2_FEATURE_3}}', '{{SERVICE_2_FEATURE_4}}'] },
      { id: 'servicio-3', icon: '{{SERVICE_3_ICON}}', title: '{{SERVICE_3_TITLE}}', description: '{{SERVICE_3_DESCRIPTION}}', features: ['{{SERVICE_3_FEATURE_1}}', '{{SERVICE_3_FEATURE_2}}', '{{SERVICE_3_FEATURE_3}}', '{{SERVICE_3_FEATURE_4}}'] },
    ],
  },

  // Benefits section
  benefits: {
    title: '{{BENEFITS_TITLE}}',
    subtitle: '{{BENEFITS_SUBTITLE}}',
    items: [
      { icon: '{{BENEFIT_1_ICON}}', title: '{{BENEFIT_1_TITLE}}', description: '{{BENEFIT_1_DESCRIPTION}}' },
      { icon: '{{BENEFIT_2_ICON}}', title: '{{BENEFIT_2_TITLE}}', description: '{{BENEFIT_2_DESCRIPTION}}' },
      { icon: '{{BENEFIT_3_ICON}}', title: '{{BENEFIT_3_TITLE}}', description: '{{BENEFIT_3_DESCRIPTION}}' },
      { icon: '{{BENEFIT_4_ICON}}', title: '{{BENEFIT_4_TITLE}}', description: '{{BENEFIT_4_DESCRIPTION}}' },
      { icon: '{{BENEFIT_5_ICON}}', title: '{{BENEFIT_5_TITLE}}', description: '{{BENEFIT_5_DESCRIPTION}}' },
      { icon: '{{BENEFIT_6_ICON}}', title: '{{BENEFIT_6_TITLE}}', description: '{{BENEFIT_6_DESCRIPTION}}' },
    ],
    differentiators: [
      { icon: '{{DIFF_1_ICON}}', title: '{{DIFF_1_TITLE}}', description: '{{DIFF_1_DESCRIPTION}}' },
      { icon: '{{DIFF_2_ICON}}', title: '{{DIFF_2_TITLE}}', description: '{{DIFF_2_DESCRIPTION}}' },
      { icon: '{{DIFF_3_ICON}}', title: '{{DIFF_3_TITLE}}', description: '{{DIFF_3_DESCRIPTION}}' },
      { icon: '{{DIFF_4_ICON}}', title: '{{DIFF_4_TITLE}}', description: '{{DIFF_4_DESCRIPTION}}' },
    ],
  },

  // Gallery section
  gallery: {
    title: '{{GALLERY_TITLE}}',
    subtitle: '{{GALLERY_SUBTITLE}}',
    items: [
      { id: 1, src: '{{GALLERY_1_SRC}}', alt: '{{GALLERY_1_ALT}}', category: '{{GALLERY_1_CATEGORY}}', title: '{{GALLERY_1_TITLE}}' },
      { id: 2, src: '{{GALLERY_2_SRC}}', alt: '{{GALLERY_2_ALT}}', category: '{{GALLERY_2_CATEGORY}}', title: '{{GALLERY_2_TITLE}}' },
      { id: 3, src: '{{GALLERY_3_SRC}}', alt: '{{GALLERY_3_ALT}}', category: '{{GALLERY_3_CATEGORY}}', title: '{{GALLERY_3_TITLE}}' },
      { id: 4, src: '{{GALLERY_4_SRC}}', alt: '{{GALLERY_4_ALT}}', category: '{{GALLERY_4_CATEGORY}}', title: '{{GALLERY_4_TITLE}}' },
      { id: 5, src: '{{GALLERY_5_SRC}}', alt: '{{GALLERY_5_ALT}}', category: '{{GALLERY_5_CATEGORY}}', title: '{{GALLERY_5_TITLE}}' },
      { id: 6, src: '{{GALLERY_6_SRC}}', alt: '{{GALLERY_6_ALT}}', category: '{{GALLERY_6_CATEGORY}}', title: '{{GALLERY_6_TITLE}}' },
    ],
  },

  // Testimonials section
  testimonials: {
    title: '{{TESTIMONIALS_TITLE}}',
    subtitle: '{{TESTIMONIALS_SUBTITLE}}',
    items: [
      { id: 1, name: '{{TESTIMONIAL_1_NAME}}', role: '{{TESTIMONIAL_1_ROLE}}', avatar: '{{TESTIMONIAL_1_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_1_TEXT}}', project: '{{TESTIMONIAL_1_PROJECT}}', location: '{{TESTIMONIAL_1_LOCATION}}', fictitious: false },
      { id: 2, name: '{{TESTIMONIAL_2_NAME}}', role: '{{TESTIMONIAL_2_ROLE}}', avatar: '{{TESTIMONIAL_2_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_2_TEXT}}', project: '{{TESTIMONIAL_2_PROJECT}}', location: '{{TESTIMONIAL_2_LOCATION}}', fictitious: false },
      { id: 3, name: '{{TESTIMONIAL_3_NAME}}', role: '{{TESTIMONIAL_3_ROLE}}', avatar: '{{TESTIMONIAL_3_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_3_TEXT}}', project: '{{TESTIMONIAL_3_PROJECT}}', location: '{{TESTIMONIAL_3_LOCATION}}', fictitious: false },
      { id: 4, name: '{{TESTIMONIAL_4_NAME}}', role: '{{TESTIMONIAL_4_ROLE}}', avatar: '{{TESTIMONIAL_4_AVATAR}}', rating: 5, text: '{{TESTIMONIAL_4_TEXT}}', project: '{{TESTIMONIAL_4_PROJECT}}', location: '{{TESTIMONIAL_4_LOCATION}}', fictitious: false },
    ],
    autoPlay: true,
    autoPlayInterval: 5000,
  },

  // Contact section
  contactForm: {
    title: '{{CONTACT_TITLE}}',
    subtitle: '{{CONTACT_SUBTITLE}}',
    submitEndpoint: '/api/contact',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Tu nombre' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'tu@email.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: false, placeholder: '+34 600 000 000' },
      { name: 'service', label: 'Servicio de interés', type: 'select', required: false, options: [
          { value: '', label: 'Selecciona un servicio' },
          { value: '{{SERVICE_OPTION_1_VALUE}}', label: '{{SERVICE_OPTION_1_LABEL}}' },
          { value: '{{SERVICE_OPTION_2_VALUE}}', label: '{{SERVICE_OPTION_2_LABEL}}' },
          { value: '{{SERVICE_OPTION_3_VALUE}}', label: '{{SERVICE_OPTION_3_LABEL}}' },
          { value: '{{SERVICE_OPTION_4_VALUE}}', label: '{{SERVICE_OPTION_4_LABEL}}' },
          { value: '{{SERVICE_OPTION_5_VALUE}}', label: '{{SERVICE_OPTION_5_LABEL}}' },
          { value: '{{SERVICE_OPTION_6_VALUE}}', label: '{{SERVICE_OPTION_6_LABEL}}' },
          { value: 'otro', label: 'Otro / Asesoramiento' },
        ]},
      { name: 'message', label: 'Mensaje', type: 'textarea', required: true, placeholder: 'Cuéntanos qué necesitas...', rows: 5 },
    ],
  },

  // SEO metadata
  seo: {
    title: '{{SEO_TITLE}}',
    description: '{{SEO_DESCRIPTION}}',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
  },
};

export default businessConfig;
`;
fs.writeFileSync(path.join(destDir, 'src', 'data', 'businessConfig.js'), businessConfig, 'utf8');

// Write CLIENT_BRIEF.md (pending)
const brief = `# CLIENT_BRIEF.md — ${businessName} (${name})

> **Estado**: 🔴 PENDIENTE DE RELLENAR (generado automáticamente por niche-template-generator)
>
> - Proyecto: \`${name}\`
> - Sector/preset: \`${sector}\` (${PRESET_LABELS[sector]})
> - Siguiente paso: completar este briefing con datos reales y luego usar la skill \`client-brief-to-config\`.

---

## 📋 DATOS DEL NEGOCIO

### Identidad
- **Nombre**: ${businessName}
- **Sector**: ${sector}
- **Eslogan/Tagline**: [Eslogan breve y memorable]
- **Logo**: [URL del logo o "generar inicial"]
- **Favicon**: [URL o "usar default"]

### Contacto
- **Teléfono**: [+34 XXX XXX XXX]
- **Email**: [contacto@dominio.es]
- **Dirección completa**: [Calle, número, CP, Ciudad]
- **Horario**: [Lun-Vie: XX:XX - XX:XX | Sáb: XX:XX - XX:XX]
- **Google Maps Embed URL**: [URL embed de Google Maps]

### Redes Sociales (opcional)
- **Facebook**: [URL o vacío]
- **Instagram**: [URL o vacío]
- **Twitter/X**: [URL o vacío]
- **LinkedIn**: [URL o vacío]

---

## 🎨 IDENTIDAD VISUAL

- **Preset visual**: ${sector}
- **Color principal (HEX, opcional)**: [#XXXXXX o "usar preset sector"]
- **Color acento (HEX, opcional)**: [#XXXXXX o "del preset"]
- **¿Modo oscuro?**: [sí/no]

---

## 🏠 CONTENIDO HERO

- **Título principal**: [Título impactante]
- **Subtítulo**: [Propuesta de valor]
- **CTA principal**: { texto: "[Texto CTA]", href: "#contacto" }
- **CTA secundario**: { texto: "[Texto CTA secundario]", href: "#galeria" }
- **Stats (4)**:
  1. { value: "[+X]", label: "[Etiqueta]" }
  2. { value: "[+X]", label: "[Etiqueta]" }
  3. { value: "[+X]", label: "[Etiqueta]" }
  4. { value: "[+X]", label: "[Etiqueta]" }
- **Trust indicators (4)**:
  1. { icon: "Shield", label: "[Texto]" }
  2. { icon: "Clock", label: "[Texto]" }
  3. { icon: "Star", label: "[Texto]" }
  4. { icon: "CheckCircle", label: "[Texto]" }

---

## 🛠️ SERVICIOS (3-6)

1. **Título**: [Servicio 1] | **Icono**: [Lucide] | **Descripción**: [1 frase] | **Features**: ["...", "...", "...", "..."]
2. **Título**: [Servicio 2] | **Icono**: [Lucide] | **Descripción**: [1 frase] | **Features**: ["...", "...", "...", "..."]
3. **Título**: [Servicio 3] | **Icono**: [Lucide] | **Descripción**: [1 frase] | **Features**: ["...", "...", "...", "..."]

---

## ✨ BENEFICIOS / DIFERENCIADORES

### Beneficios (4-6)
1. { icon: "Shield", title: "[Título]", description: "[Descripción]" }
2. { icon: "Clock", title: "[Título]", description: "[Descripción]" }
3. { icon: "Award", title: "[Título]", description: "[Descripción]" }
4. { icon: "Users", title: "[Título]", description: "[Descripción]" }

### Diferenciadores (4)
1. { icon: "CheckCircle", title: "[Título]", description: "[Descripción]" }
2. { icon: "MessageCircle", title: "[Título]", description: "[Descripción]" }
3. { icon: "Shield", title: "[Título]", description: "[Descripción]" }
4. { icon: "Award", title: "[Título]", description: "[Descripción]" }

---

## 🖼️ GALERÍA (6-12)

| ID | URL Imagen | Alt | Categoría | Título |
|----|------------|-----|-----------|--------|
| 1 | [URL] | [Alt] | [Categoría] | [Título] |
| 2 | [URL] | [Alt] | [Categoría] | [Título] |
| 3 | [URL] | [Alt] | [Categoría] | [Título] |
| 4 | [URL] | [Alt] | [Categoría] | [Título] |
| 5 | [URL] | [Alt] | [Categoría] | [Título] |
| 6 | [URL] | [Alt] | [Categoría] | [Título] |

---

## 💬 TESTIMONIOS (4-6)

1. **Nombre**: [Nombre] | **Cargo/Empresa**: [Contexto] | **Foto URL**: [URL] | **Rating**: 5 | **Texto**: [Texto] | **Proyecto**: [Servicio] | **Ubicación**: [Ciudad] | **Ficticio**: [sí/no]
2. **Nombre**: [Nombre] | **Cargo/Empresa**: [Contexto] | **Foto URL**: [URL] | **Rating**: 5 | **Texto**: [Texto] | **Proyecto**: [Servicio] | **Ubicación**: [Ciudad] | **Ficticio**: [sí/no]
3. **Nombre**: [Nombre] | **Cargo/Empresa**: [Contexto] | **Foto URL**: [URL] | **Rating**: 5 | **Texto**: [Texto] | **Proyecto**: [Servicio] | **Ubicación**: [Ciudad] | **Ficticio**: [sí/no]
4. **Nombre**: [Nombre] | **Cargo/Empresa**: [Contexto] | **Foto URL**: [URL] | **Rating**: 5 | **Texto**: [Texto] | **Proyecto**: [Servicio] | **Ubicación**: [Ciudad] | **Ficticio**: [sí/no]

---

## 📝 FORMULARIO Y SEO

- **Título sección contacto**: [Título]
- **Subtítulo contacto**: [Texto]
- **SEO title**: [Título SEO]
- **SEO description**: [Descripción SEO]
`;
fs.writeFileSync(path.join(destDir, 'CLIENT_BRIEF.md'), brief, 'utf8');

// Optional install
if (doInstall) {
  console.log('\nInstalando dependencias (npm install)...');
  try {
    execSync('npm install', { cwd: destDir, stdio: 'inherit', shell: true });
  } catch (e) {
    console.error('\nERROR: npm install falló. Puedes ejecutarlo manualmente dentro del proyecto.');
    process.exit(2);
  }
}

console.log('\n✅ Proyecto creado correctamente.');
console.log(`\nSiguientes pasos:`);
console.log(`1. cd ${path.relative(cwd, destDir) || '.'}`);
console.log(`2. Rellena CLIENT_BRIEF.md`);
console.log(`3. Usa la skill client-brief-to-config para generar businessConfig.js`);
console.log(`4. npm run dev / npm run build`);
