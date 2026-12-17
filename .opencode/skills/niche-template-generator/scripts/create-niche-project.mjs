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
  'reformas','clinica','dental','fisioterapia','veterinaria','estetica','peluqueria','centrounas',
  'academia','restaurante','cafeteria','hotel','inmobiliaria','despacho','psicologia','fotografia','ecommerce','startup'
];

const PRESET_LABELS = {
  reformas:'Reformas/Construcción',
  clinica:'Clínica médica/salud',
  dental:'Clínica dental',
  fisioterapia:'Fisioterapia/rehabilitación',
  veterinaria:'Veterinaria/mascotas',
  estetica:'Estética/Belleza',
  peluqueria:'Peluquería/Barbería',
  centrounas:'Centro de uñas',
  academia:'Academia/Educación',
  restaurante:'Restaurante/Gastronomía',
  cafeteria:'Cafetería/Panadería',
  hotel:'Hotel/Alojamiento',
  inmobiliaria:'Inmobiliaria',
  despacho:'Despacho/Asesoría legal',
  psicologia:'Psicología/Terapia',
  fotografia:'Fotografía/Estudio creativo',
  ecommerce:'E-commerce/Marcas',
  startup:'Startup Tech/SaaS',
};

const PRESET_DEFAULTS = {
  reformas:    { cta:'Pedir presupuesto', ctaHref:'#contacto', desc:'Empresa de reformas y servicios profesionales. Presupuesto claro y atención cercana.', icon:'Hammer' },
  clinica:     { cta:'Pedir cita', ctaHref:'#contacto', desc:'Clínica con atención profesional, cercana y orientada al bienestar del paciente.', icon:'Stethoscope' },
  dental:      { cta:'Pedir cita', ctaHref:'#contacto', desc:'Clínica dental con tratamientos personalizados y atención de confianza.', icon:'Smile' },
  fisioterapia:{ cta:'Reservar sesión', ctaHref:'#contacto', desc:'Fisioterapia y rehabilitación con planes personalizados y seguimiento cercano.', icon:'Activity' },
  veterinaria: { cta:'Pedir cita', ctaHref:'#contacto', desc:'Clínica veterinaria con cuidado cercano para mascotas y sus familias.', icon:'PawPrint' },
  estetica:    { cta:'Reservar cita', ctaHref:'#contacto', desc:'Centro de estética y belleza con tratamientos personalizados y experiencia cuidada.', icon:'Sparkles' },
  peluqueria:  { cta:'Reservar cita', ctaHref:'#contacto', desc:'Peluquería y estilismo con atención personalizada y resultados que te favorecen.', icon:'Scissors' },
  centrounas:  { cta:'Reservar cita', ctaHref:'#contacto', desc:'Centro de uñas especializado en manicura, pedicura y nail art.', icon:'Hand' },
  academia:    { cta:'Solicitar información', ctaHref:'#contacto', desc:'Academia y formación con grupos reducidos y seguimiento personalizado.', icon:'GraduationCap' },
  restaurante: { cta:'Reservar mesa', ctaHref:'#contacto', desc:'Restaurante con producto de calidad, ambiente cuidado y servicio cercano.', icon:'Utensils' },
  cafeteria:   { cta:'Ver carta', ctaHref:'#servicios', desc:'Cafetería de especialidad con ambiente acogedor y producto artesanal.', icon:'Coffee' },
  hotel:       { cta:'Consultar disponibilidad', ctaHref:'#contacto', desc:'Alojamiento cómodo con atención cercana para una estancia inolvidable.', icon:'Bed' },
  inmobiliaria:{ cta:'Valorar inmueble', ctaHref:'#contacto', desc:'Inmobiliaria local con asesoramiento experto para comprar, vender o alquilar.', icon:'Home' },
  despacho:    { cta:'Solicitar consulta', ctaHref:'#contacto', desc:'Despacho profesional con asesoramiento claro, confidencial y eficaz.', icon:'Scale' },
  psicologia:  { cta:'Pedir primera cita', ctaHref:'#contacto', desc:'Psicología y terapia con un espacio seguro, cercano y profesional.', icon:'Heart' },
  fotografia:  { cta:'Pedir presupuesto', ctaHref:'#contacto', desc:'Fotografía profesional para capturar momentos y marcas con estilo propio.', icon:'Camera' },
  ecommerce:   { cta:'Ver productos', ctaHref:'#servicios', desc:'Tienda online con productos seleccionados y experiencia de compra sencilla.', icon:'ShoppingBag' },
  startup:     { cta:'Solicitar demo', ctaHref:'#contacto', desc:'Solución digital diseñada para crecer con tu negocio.', icon:'Laptop' },
};

function usage(exitCode = 1) {
  console.log(`Uso:
  node .opencode/skills/niche-template-generator/scripts/create-niche-project.mjs --name <slug> --business "<Nombre>" --sector <preset> [--target-dir <dir>] [--base <ruta-web-base>] [--force] [--dry-run]

Presets válidos:
  ${VALID_PRESETS.map(p => `- ${p} (${PRESET_LABELS[p]})`).join('\n  ')}
`);
  process.exit(exitCode);
}

if (hasFlag('help') || hasFlag('h')) usage(0);

const name = getArg('name');
const businessName = getArg('business') || getArg('business-name');
const sector = (getArg('sector') || '').toLowerCase();
const targetDirArg = getArg('target-dir') || '..';
const baseArg = getArg('base') || 'web-base';
const force = hasFlag('force');
const dryRun = hasFlag('dry-run');

if (!name || !businessName || !sector) {
  console.error('Error: faltan argumentos obligatorios (--name, --business, --sector).');
  usage(1);
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
  console.error('Error: --name debe ser kebab-case (ej: clinica-dental-centro).');
  process.exit(1);
}
if (!VALID_PRESETS.includes(sector)) {
  console.error(`Error: --sector "${sector}" no es válido.`);
  usage(1);
}

const baseDir = path.resolve(cwd, baseArg);
const targetDir = path.resolve(cwd, targetDirArg);
const projectDir = path.join(targetDir, name);

if (!fs.existsSync(baseDir)) {
  console.error(`Error: no existe la base: ${baseDir}`);
  process.exit(1);
}
if (!fs.existsSync(path.join(baseDir, 'package.json'))) {
  console.error(`Error: la base no parece un proyecto válido (falta package.json): ${baseDir}`);
  process.exit(1);
}
if (fs.existsSync(projectDir) && !force) {
  console.error(`Error: ya existe ${projectDir}. Usa --force para reutilizar la carpeta (no borra contenido existente).`);
  process.exit(1);
}

const EXCLUDED = new Set(['node_modules', 'dist', '.git', '.DS_Store', 'npm-cache']);
const defaults = PRESET_DEFAULTS[sector] || { cta:'Contactar', ctaHref:'#contacto', desc:`Servicios profesionales de ${businessName}.`, icon:'Sparkles' };

function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }

function copyDir(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (EXCLUDED.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) {
      ensureDir(path.dirname(d));
      fs.copyFileSync(s, d);
    }
  }
}

function replaceInFile(filePath, replacer) {
  if (!fs.existsSync(filePath)) return false;
  const before = fs.readFileSync(filePath, 'utf8');
  const after = replacer(before);
  if (after !== before) fs.writeFileSync(filePath, after, 'utf8');
  return after !== before;
}

function upsertActivePreset(configIndexPath) {
  const next = `const ACTIVE_PRESET = '${sector}';`;
  const did = replaceInFile(configIndexPath, (content) => {
    if (/const\s+ACTIVE_PRESET\s*=\s*['"][^'"]+['"];?/.test(content)) {
      return content.replace(/const\s+ACTIVE_PRESET\s*=\s*['"][^'"]+['"];?/, next);
    }
    return content;
  });
  if (!did) console.warn(`Aviso: no se pudo actualizar ACTIVE_PRESET en ${configIndexPath}`);
}

function updatePackageJson(pkgPath) {
  if (!fs.existsSync(pkgPath)) return;
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.name = name;
  pkg.private = true;
  if (!pkg.scripts) pkg.scripts = {};
  if (!pkg.scripts.dev) pkg.scripts.dev = 'vite';
  if (!pkg.scripts.build) pkg.scripts.build = 'vite build';
  if (!pkg.scripts.preview) pkg.scripts.preview = 'vite preview';
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
}

function escapeJs(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function escapeHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function generateBusinessConfig() {
  return `// Configuración generada por niche-template-generator
// Reemplaza los {{PLACEHOLDERS}} con los datos reales del cliente.
export const businessConfig = {
  identity: {
    name: '${escapeJs(businessName)}',
    tagline: '{{BUSINESS_TAGLINE}}',
    sector: '${sector}',
    logo: null,
    favicon: '/vite.svg',
  },
  seo: {
    title: '${escapeJs(businessName)} | {{SEO_TITLE_SUFFIX}}',
    description: '{{SEO_DESCRIPTION}}',
    ogImage: '/og-image.jpg',
    themeColor: '{{THEME_COLOR}}',
  },
  headerCTA: {
    text: '${escapeJs(defaults.cta)}',
    href: '${defaults.ctaHref}',
  },
  contact: {
    phone: '{{PHONE}}',
    email: '{{EMAIL}}',
    address: '{{ADDRESS}}',
    hours: '{{HOURS}}',
    whatsappUrl: '{{WHATSAPP_URL}}',
    mapEmbedUrl: '{{MAP_EMBED_URL}}',
  },
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Por qué elegirnos', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Opiniones', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],
  hero: {
    layout: null, // auto por preset (${sector})
    title: '{{HERO_TITLE}}',
    subtitle: '{{HERO_SUBTITLE}}',
    badge: '{{HERO_BADGE}}',
    backgroundImage: '{{HERO_IMAGE_URL}}',
    primaryCTA: { text: '${escapeJs(defaults.cta)}', href: '${defaults.ctaHref}' },
    secondaryCTA: { text: 'Ver servicios', href: '#servicios' },
    stats: [
      { value: '{{STAT_1_VALUE}}', label: '{{STAT_1_LABEL}}' },
      { value: '{{STAT_2_VALUE}}', label: '{{STAT_2_LABEL}}' },
      { value: '{{STAT_3_VALUE}}', label: '{{STAT_3_LABEL}}' },
      { value: '{{STAT_4_VALUE}}', label: '{{STAT_4_LABEL}}' },
    ],
    trustIndicators: [
      { icon: '${defaults.icon}', label: '{{TRUST_1}}' },
      { icon: 'Shield', label: '{{TRUST_2}}' },
      { icon: 'Clock', label: '{{TRUST_3}}' },
      { icon: 'HeartHandshake', label: '{{TRUST_4}}' },
    ],
    contactCard: {
      eyebrow: 'Atención personalizada',
      title: 'Pide información sin compromiso',
      text: 'Cuéntanos qué necesitas y te orientamos con la mejor opción.',
      whatsappText: 'Escribir por WhatsApp',
      phoneText: 'Llamar ahora',
      href: '#contacto',
      linkText: 'O escríbenos desde el formulario',
    },
  },
  services: {
    title: '{{SERVICES_TITLE}}',
    subtitle: '{{SERVICES_SUBTITLE}}',
    variant: null, // auto por preset
    items: [
      { id: 1, icon: '${defaults.icon}', title: '{{SERVICE_1_TITLE}}', description: '{{SERVICE_1_DESC}}', features: ['{{SERVICE_1_FEATURE_1}}', '{{SERVICE_1_FEATURE_2}}', '{{SERVICE_1_FEATURE_3}}'] },
      { id: 2, icon: 'Star', title: '{{SERVICE_2_TITLE}}', description: '{{SERVICE_2_DESC}}', features: ['{{SERVICE_2_FEATURE_1}}', '{{SERVICE_2_FEATURE_2}}', '{{SERVICE_2_FEATURE_3}}'] },
      { id: 3, icon: 'Heart', title: '{{SERVICE_3_TITLE}}', description: '{{SERVICE_3_DESC}}', features: ['{{SERVICE_3_FEATURE_1}}', '{{SERVICE_3_FEATURE_2}}', '{{SERVICE_3_FEATURE_3}}'] },
      { id: 4, icon: 'Shield', title: '{{SERVICE_4_TITLE}}', description: '{{SERVICE_4_DESC}}', features: ['{{SERVICE_4_FEATURE_1}}', '{{SERVICE_4_FEATURE_2}}', '{{SERVICE_4_FEATURE_3}}'] },
    ],
  },
  benefits: {
    title: 'Por qué elegirnos',
    subtitle: 'Un servicio profesional pensado para darte confianza y buenos resultados.',
    items: [
      { icon: 'BadgeCheck', title: '{{BENEFIT_1_TITLE}}', description: '{{BENEFIT_1_DESC}}' },
      { icon: 'Users', title: '{{BENEFIT_2_TITLE}}', description: '{{BENEFIT_2_DESC}}' },
      { icon: 'Clock', title: '{{BENEFIT_3_TITLE}}', description: '{{BENEFIT_3_DESC}}' },
      { icon: 'HeartHandshake', title: '{{BENEFIT_4_TITLE}}', description: '{{BENEFIT_4_DESC}}' },
      { icon: 'Sparkles', title: '{{BENEFIT_5_TITLE}}', description: '{{BENEFIT_5_DESC}}' },
      { icon: 'MapPin', title: '{{BENEFIT_6_TITLE}}', description: '{{BENEFIT_6_DESC}}' },
    ],
    differentiatorsTitle: 'Lo que nos hace diferentes',
    differentiatorsSubtitle: 'Detalles que marcan la diferencia en la experiencia.',
    differentiators: [
      { icon: 'Award', title: '{{DIFF_1_TITLE}}', description: '{{DIFF_1_DESC}}' },
      { icon: 'Target', title: '{{DIFF_2_TITLE}}', description: '{{DIFF_2_DESC}}' },
      { icon: 'Shield', title: '{{DIFF_3_TITLE}}', description: '{{DIFF_3_DESC}}' },
      { icon: 'MessageCircle', title: '{{DIFF_4_TITLE}}', description: '{{DIFF_4_DESC}}' },
    ],
  },
  gallery: {
    title: '{{GALLERY_TITLE}}',
    subtitle: '{{GALLERY_SUBTITLE}}',
    layout: null, // auto por preset
    cta: { text: '', href: '' },
    items: [
      { id: 1, src: '{{GALLERY_1_URL}}', alt: '{{GALLERY_1_ALT}}', category: '{{GALLERY_1_CATEGORY}}', title: '{{GALLERY_1_TITLE}}' },
      { id: 2, src: '{{GALLERY_2_URL}}', alt: '{{GALLERY_2_ALT}}', category: '{{GALLERY_2_CATEGORY}}', title: '{{GALLERY_2_TITLE}}' },
      { id: 3, src: '{{GALLERY_3_URL}}', alt: '{{GALLERY_3_ALT}}', category: '{{GALLERY_3_CATEGORY}}', title: '{{GALLERY_3_TITLE}}' },
      { id: 4, src: '{{GALLERY_4_URL}}', alt: '{{GALLERY_4_ALT}}', category: '{{GALLERY_4_CATEGORY}}', title: '{{GALLERY_4_TITLE}}' },
      { id: 5, src: '{{GALLERY_5_URL}}', alt: '{{GALLERY_5_ALT}}', category: '{{GALLERY_5_CATEGORY}}', title: '{{GALLERY_5_TITLE}}' },
      { id: 6, src: '{{GALLERY_6_URL}}', alt: '{{GALLERY_6_ALT}}', category: '{{GALLERY_6_CATEGORY}}', title: '{{GALLERY_6_TITLE}}' },
    ],
  },
  testimonials: {
    title: 'Opiniones de clientes',
    subtitle: 'La confianza de quienes ya nos eligieron es nuestra mejor carta de presentación.',
    layout: null, // auto por preset
    cta: { label: '¿Quieres dar el siguiente paso?', text: '${escapeJs(defaults.cta)}', href: '${defaults.ctaHref}' },
    testimonials: [
      { id: 1, name: '{{TESTIMONIAL_1_NAME}}', role: '{{TESTIMONIAL_1_ROLE}}', rating: 5, text: '{{TESTIMONIAL_1_TEXT}}', avatar: null, date: '{{TESTIMONIAL_1_DATE}}', project: '{{TESTIMONIAL_1_PROJECT}}' },
      { id: 2, name: '{{TESTIMONIAL_2_NAME}}', role: '{{TESTIMONIAL_2_ROLE}}', rating: 5, text: '{{TESTIMONIAL_2_TEXT}}', avatar: null, date: '{{TESTIMONIAL_2_DATE}}', project: '{{TESTIMONIAL_2_PROJECT}}' },
      { id: 3, name: '{{TESTIMONIAL_3_NAME}}', role: '{{TESTIMONIAL_3_ROLE}}', rating: 5, text: '{{TESTIMONIAL_3_TEXT}}', avatar: null, date: '{{TESTIMONIAL_3_DATE}}', project: '{{TESTIMONIAL_3_PROJECT}}' },
    ],
  },
  contactForm: {
    title: '{{CONTACT_TITLE}}',
    subtitle: '{{CONTACT_SUBTITLE}}',
    submitLabel: '${escapeJs(defaults.cta)}',
    successMessage: 'Hemos recibido tu mensaje. Te contactaremos lo antes posible.',
    privacyNote: 'Al enviar este formulario aceptas nuestra política de privacidad.',
    privacyHref: '#privacidad',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Tu nombre' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: true, placeholder: '600 000 000' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'tu@email.com' },
      { name: 'message', label: 'Cuéntanos qué necesitas', type: 'textarea', required: true, placeholder: 'Escribe aquí tu consulta...', rows: 5 },
    ],
    submitEndpoint: '/api/contact',
  },
  socialLinks: { instagram: '{{INSTAGRAM_URL}}', facebook: '{{FACEBOOK_URL}}', google: '{{GOOGLE_REVIEWS_URL}}' },
  team: { title: '{{TEAM_TITLE}}', subtitle: '{{TEAM_SUBTITLE}}', members: [] },
  faq: { title: 'Preguntas frecuentes', subtitle: 'Resolvemos las dudas más habituales.', faqs: [] },
  legal: { privacy: null, terms: null, cookies: null },
  legalLinks: [ { label: 'Privacidad', href: '#privacidad' }, { label: 'Términos', href: '#terminos' }, { label: 'Cookies', href: '#cookies' } ],
};
`;
}

function updateIndexHtml(filePath) {
  if (!fs.existsSync(filePath)) return;
  replaceInFile(filePath, (html) => {
    let out = html;
    const title = `${businessName} | ${defaults.desc.split('.')[0]}`;
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    out = out.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeHtml(defaults.desc)}" />`);
    out = out.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
    out = out.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(defaults.desc)}" />`);
    out = out.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
    out = out.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${escapeHtml(defaults.desc)}" />`);
    return out;
  });
}

function maybeInitGit(repoDir) {
  if (hasFlag('no-git')) return;
  try {
    if (fs.existsSync(path.join(repoDir, '.git'))) return;
    execSync('git init', { cwd: repoDir, stdio: 'ignore' });
  } catch {
    console.warn('Aviso: no se pudo inicializar git (opcional).');
  }
}

function main() {
  console.log(`\nCreando proyecto de nicho`);
  console.log(`- Nombre:    ${name}`);
  console.log(`- Negocio:   ${businessName}`);
  console.log(`- Sector:    ${sector} (${PRESET_LABELS[sector]})`);
  console.log(`- Base:      ${baseDir}`);
  console.log(`- Destino:   ${projectDir}`);
  console.log(`- Modo:      ${dryRun ? 'dry-run' : 'write'}${force ? ' (force)' : ''}\n`);

  if (dryRun) {
    console.log('Dry-run: no se han creado ni modificado archivos.');
    return;
  }

  if (!fs.existsSync(projectDir)) {
    copyDir(baseDir, projectDir);
  } else {
    copyDir(baseDir, projectDir); // merge/overwrite base files
  }

  updatePackageJson(path.join(projectDir, 'package.json'));
  upsertActivePreset(path.join(projectDir, 'src', 'config', 'index.js'));

  const configPath = path.join(projectDir, 'src', 'data', 'businessConfig.js');
  ensureDir(path.dirname(configPath));
  fs.writeFileSync(configPath, generateBusinessConfig(), 'utf8');

  updateIndexHtml(path.join(projectDir, 'index.html'));
  ensureDir(path.join(projectDir, 'public'));

  const envSrc = path.join(baseDir, '.env.example');
  const envDst = path.join(projectDir, '.env.example');
  if (fs.existsSync(envSrc) && !fs.existsSync(envDst)) fs.copyFileSync(envSrc, envDst);

  maybeInitGit(projectDir);

  console.log('Proyecto creado correctamente.');
  console.log('\nSiguientes pasos:');
  console.log(`1. cd "${projectDir}"`);
  console.log('2. Rellena CLIENT_BRIEF.md (o usa la skill client-brief-to-config)');
  console.log('3. npm install');
  console.log('4. npm run dev');
  console.log('5. npm run build');
}

main();