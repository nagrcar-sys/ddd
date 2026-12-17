#!/usr/bin/env node
/**
 * brief-to-config.mjs
 * Parsea CLIENT_BRIEF.md (formato plantilla WebProjects) y genera businessConfig.js + actualiza ACTIVE_PRESET.
 */
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
function getArg(name) { const i = args.indexOf(`--${name}`); return i === -1 ? null : (args[i + 1] ?? null); }
function hasFlag(name) { return args.includes(`--${name}`); }

const projectDir = path.resolve(process.cwd(), getArg('project') || '.');
const briefPath = path.resolve(projectDir, getArg('brief') || 'CLIENT_BRIEF.md');
const dryRun = hasFlag('dry-run');
const strict = hasFlag('strict');

const VALID_PRESETS = ['reformas','clinica','dental','fisioterapia','veterinaria','estetica','restaurante','academia','inmobiliaria','despacho','peluqueria','centrounas','cafeteria','hotel','psicologia','fotografia','ecommerce','startup'];

// Lucide icon names used in this codebase (superset; validation is warning-oriented for unknowns except obvious typos)
const KNOWN_ICONS = new Set([
  'Shield','Truck','Clock','Star','CheckCircle','Award','Users','Heart','HeartHandshake','TrendingUp','TrendingDown','UserCheck','Target','Zap','Leaf','Wine','Home',
  'MessageCircle','Gift','CreditCard','Calendar','Sparkles','Wrench','Building','Building2','Paintbrush','Hammer','Dumbbell','Apple','Activity',
  'Utensils','ChefHat','IceCream','Coffee','Smile','Scissors','Brush','Flower','GraduationCap','BookOpen','BookOpenCheck','Calculator',
  'ClipboardCheck','Lightbulb','Languages','Stethoscope','ShoppingBag','Laptop','Bed','Key','UserRound','PieChart','Phone','Mail','MapPin','Hand','HelpCircle',
  'Camera','Image','BadgeCheck','Handshake','Briefcase','Landmark','Baby','PawPrint','Bone','Microscope','Syringe','Pill','Bike','Car','Plane','Wifi','Sun','Moon','Music','Film','Palette','Eye','Sparkle','Scale'
]);

function read(file) { return fs.readFileSync(file, 'utf8'); }
function exists(file) { return fs.existsSync(file); }
function fail(msg) { console.error(`ERROR: ${msg}`); process.exit(1); }
function warn(list, msg) { list.push(msg); }
function err(list, msg) { list.push(msg); }

if (!exists(briefPath)) fail(`No se encontró el brief: ${briefPath}`);

const brief = read(briefPath);
const errors = [];
const warnings = [];

if (/\{\{[A-Z0-9_]+\}\}/.test(brief)) {
  warn(warnings, 'El brief contiene placeholders {{...}} sin reemplazar. Se intentará parsear, pero revisa el resultado.');
}

function lineValue(label, text = brief) {
  const re = new RegExp(`^\\s*-\\s*\\*\\*${label}\\*\\*:\\s*(.+)$`, 'mi');
  const m = text.match(re);
  return m ? m[1].trim() : '';
}
function escapeRegex(value) {
  // Titles may contain regex metacharacters such as (, ), * or +.
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function sectionBlock(title) {
  // Captures from "## ..." until the next "## ..." heading or end of input.
  // Note: JS has no \Z anchor; (?![\s\S]) is a real end-of-input assertion.
  const re = new RegExp(`^##\\s+${escapeRegex(title)}\\s*$([\\s\\S]*?)(?=^##\\s+|(?![\\s\\S]))`, 'mi');
  const m = brief.match(re);
  return m ? m[1] : '';
}
function subSectionBlock(block, title) {
  const re = new RegExp(`^###\\s+${escapeRegex(title)}\\s*$([\\s\\S]*?)(?=^###\\s+|^##\\s+|(?![\\s\\S]))`, 'mi');
  const m = block.match(re);
  return m ? m[1] : '';
}

function clean(v, fallback = '') {
  if (v == null) return fallback;
  const s = String(v).trim();
  if (!s) return fallback;
  if (/^\[[^\]]+\]$/.test(s)) return fallback; // [Pendiente]
  if (/^https?:\/\/\[/.test(s)) return fallback;
  return s;
}

function parseBoolLike(v) {
  const s = (v || '').toString().trim().toLowerCase();
  if (['si','sí','true','1','yes'].includes(s)) return true;
  if (['no','false','0'].includes(s)) return false;
  return null;
}

function parseIconName(s) {
  const m = (s || '').match(/[A-Za-z][A-Za-z0-9]*/);
  return m ? m[0] : '';
}

function parseUrlMaybe(s) {
  const v = clean(s, '');
  if (!v) return '';
  if (v.startsWith('#') || v.startsWith('/') || v.startsWith('mailto:') || v.startsWith('tel:')) return v;
  if (/^https?:\/\//i.test(v)) return v;
  // allow domain-like entries
  if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(v)) return `https://${v}`;
  return v;
}

function isLikelyUrlOrPath(v) {
  if (!v) return false;
  return /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(v) || /^[\w.-]+\.[a-z]{2,}\//i.test(v);
}

function parseInlineObjectLine(line) {
  // Parses lines like: 1. { icon: "Shield", title: "...", description: "..." }
  // and also bullet forms.
  const obj = {};
  const icon = line.match(/icon\s*:\s*"([^"]+)"/i) || line.match(/icon\s*:\s*'([^']+)'/i);
  const title = line.match(/title\s*:\s*"([^"]+)"/i) || line.match(/title\s*:\s*'([^']+)'/i);
  const desc = line.match(/description\s*:\s*"([^"]+)"/i) || line.match(/description\s*:\s*'([^']+)'/i);
  if (icon) obj.icon = icon[1].trim();
  if (title) obj.title = title[1].trim();
  if (desc) obj.description = desc[1].trim();
  return obj;
}

function parseHeroStats(block) {
  // lines like: 1. { value: "+500", label: "Proyectos" }
  const items = [];
  const lines = block.split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/\{\s*value\s*:\s*"([^"]+)"\s*,\s*label\s*:\s*"([^"]+)"\s*\}/i);
    if (m) items.push({ value: m[1].trim(), label: m[2].trim() });
  }
  return items;
}
function parseTrustIndicators(block) {
  const items = [];
  const lines = block.split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/\{\s*icon\s*:\s*"([^"]+)"\s*,\s*label\s*:\s*"([^"]+)"\s*\}/i);
    if (m) items.push({ icon: m[1].trim(), label: m[2].trim() });
  }
  return items;
}

function parseServices(block) {
  const services = [];
  const lines = block.split(/\r?\n/);
  for (const line of lines) {
    const numbered = line.match(/^\s*\d+\.\s+\*\*Título\*\*:\s*(.+)$/i);
    if (!numbered) continue;
    // Format: 1. **Título**: X | **Icono**: Y | **Descripción**: Z | **Features**: ["a","b"]
    const raw = numbered[1].trim();
    const parts = raw.split('|').map(s => s.trim());
    let title = parts[0] || '';
    let icon = '';
    let description = '';
    let features = [];
    for (const part of parts.slice(1)) {
      const mIcon = part.match(/^\*\*Icono\*\*:\s*(.+)$/i); if (mIcon) icon = mIcon[1].trim();
      const mDesc = part.match(/^\*\*Descripci[oó]n\*\*:\s*(.+)$/i); if (mDesc) description = mDesc[1].trim();
      const mFeat = part.match(/^\*\*Features\*\*:\s*(\[[\s\S]*\])\s*$/i);
      if (mFeat) {
        try { features = JSON.parse(mFeat[1].replace(/'/g,'"')); } catch {
          // fallback: split by comma
          features = mFeat[1].replace(/^\[|\]$/g,'').split(',').map(s=>s.trim().replace(/^['"]|['"]$/g,'')).filter(Boolean);
        }
      }
    }
    if (clean(title)) {
      services.push({
        icon: clean(icon),
        title: clean(title),
        description: clean(description),
        features: Array.isArray(features) ? features.map(f=>clean(f)).filter(Boolean) : []
      });
    }
  }
  return services;
}

function parseBenefitLikeLines(block) {
  const items = [];
  for (const line of block.split(/\r?\n/)) {
    if (!/^\s*\d+\./.test(line) && !/^\s*-/.test(line)) continue;
    if (!/icon\s*:/.test(line) || !/title\s*:/.test(line)) continue;
    const obj = parseInlineObjectLine(line);
    if (clean(obj.title)) items.push({
      icon: clean(obj.icon),
      title: clean(obj.title),
      description: clean(obj.description),
    });
  }
  return items;
}

function parseGalleryTable(block) {
  const items = [];
  const lines = block.split(/\r?\n/).map(l => l.trim()).filter(l => l.startsWith('|'));
  if (lines.length < 3) return items;
  // skip header and separator
  for (const line of lines.slice(2)) {
    const cols = line.split('|').slice(1, -1).map(c => c.trim());
    if (cols.length < 5) continue;
    const [idRaw, src, alt, category, title] = cols;
    const id = Number(idRaw);
    if (!Number.isFinite(id)) continue;
    const cleanSrc = clean(src);
    if (!cleanSrc) continue;
    items.push({ id, src: cleanSrc, alt: clean(alt), category: clean(category), title: clean(title) });
  }
  return items;
}

function parseTestimonials(block) {
  const items = [];
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^\s*\d+\.\s+\*\*Nombre\*\*:\s*(.+)$/i);
    if (!m) continue;
    const raw = m[1];
    // split by | but keep simple
    const parts = raw.split('|').map(s => s.trim());
    const data = {};
    // first token is actually name value before first labeled field in our template?
    // our generated template: "Nombre: [Nombre] | Cargo/Empresa: ...", so m[1] includes whole rest; handle carefully
    // Better parse key:value pairs by labels
    const labeled = raw;
    function pick(label) {
      // Brief labels are written as "**Campo**: valor"; allow the closing "**".
      const re = new RegExp(`${escapeRegex(label)}\\s*\\*{0,2}\\s*:\\s*([^|]+)`, 'i');
      const mm = labeled.match(re);
      return mm ? mm[1].trim() : '';
    }
    // Name is before first | if formatted as "Nombre: X | ..."
    const name = clean(parts[0].replace(/^\s*/,'') , '');
    data.name = name;
    data.role = clean(pick('Cargo/Empresa'));
    data.avatar = clean(pick('Foto URL'));
    const rating = Number((pick('Rating').match(/\d+/) || ['5'])[0]);
    data.rating = Number.isFinite(rating) ? rating : 5;
    data.text = clean(pick('Texto'));
    data.project = clean(pick('Proyecto'));
    data.location = clean(pick('Ubicación'));
    const fict = (pick('Ficticio') || '').toLowerCase();
    data.fictitious = ['si','sí','true','1','yes'].includes(fict);
    if (data.name) items.push(data);
  }
  return items.map((t, i) => ({ id: i + 1, ...t }));
}

function parseFaq(block) {
  const faqs = [];
  const lines = block.split(/\r?\n/);
  let current = null;
  for (const line of lines) {
    const q = line.match(/^\s*\d+\.\s+\*\*Pregunta\*\*:\s*(.+)$/i) || line.match(/^\s*\d+\.\s+(.+\?)\s*$/);
    const a = line.match(/^\s*-\s*\*\*Respuesta\*\*:\s*(.+)$/i) || line.match(/^\s*Respuesta\s*:\s*(.+)$/i);
    if (q) {
      if (current && current.question && current.answer) faqs.push(current);
      current = { question: clean(q[1]), answer: '' };
      continue;
    }
    if (a && current) { current.answer = clean(a[1]); continue; }
    // simpler template fallback: "1. **P:** ..." / "**R:** ..."
    const p2 = line.match(/^\s*\d+\.\s+\*\*P\*\*:\s*(.+)$/i); if (p2) { if (current && current.question && current.answer) faqs.push(current); current = {question: clean(p2[1]), answer:''}; continue; }
    const r2 = line.match(/^\s*-?\s*\*\*R\*\*:\s*(.+)$/i); if (r2 && current) { current.answer = clean(r2[1]); continue; }
  }
  if (current && current.question && current.answer) faqs.push(current);
  return faqs;
}

// Extract core fields
const name = clean(lineValue('Nombre'));
const sectorRaw = clean(lineValue('Sector')).toLowerCase();
const sector = VALID_PRESETS.includes(sectorRaw) ? sectorRaw : '';
const tagline = clean(lineValue('Eslogan/Tagline')) || clean(lineValue('Tagline'));
const logoRaw = clean(lineValue('Logo'));
const logo = (logoRaw && !/generar inicial/i.test(logoRaw) && isLikelyUrlOrPath(parseUrlMaybe(logoRaw))) ? parseUrlMaybe(logoRaw) : null;
const faviconRaw = clean(lineValue('Favicon'));
const favicon = (faviconRaw && !/usar default/i.test(faviconRaw)) ? parseUrlMaybe(faviconRaw) : '/vite.svg';

const phone = clean(lineValue('Tel[eé]fono'));
const email = clean(lineValue('Email'));
const address = clean(lineValue('Direcci[oó]n completa')) || clean(lineValue('Dirección'));
const hours = clean(lineValue('Horario'));
const mapEmbedUrl = clean(lineValue('Google Maps Embed URL')) || clean(lineValue('Mapa'));

const facebook = parseUrlMaybe(clean(lineValue('Facebook')));
const instagram = parseUrlMaybe(clean(lineValue('Instagram')));
const twitter = parseUrlMaybe(clean(lineValue('Twitter/X')) || clean(lineValue('Twitter')));
const linkedin = parseUrlMaybe(clean(lineValue('LinkedIn')));

const heroBlock = sectionBlock('🏠 CONTENIDO HERO') || sectionBlock('CONTENIDO HERO');
const heroTitle = clean(lineValue('Título principal', heroBlock)) || clean(lineValue('Titulo principal', heroBlock));
const heroSubtitle = clean(lineValue('Subtítulo', heroBlock)) || clean(lineValue('Subtitulo', heroBlock));
const ctaPrimaryLine = lineValue('CTA principal', heroBlock);
const ctaSecondaryLine = lineValue('CTA secundario', heroBlock);
function parseCtaLine(line, fallbackText, fallbackHref) {
  const text = (line.match(/texto\s*:\s*"([^"]+)"/i) || line.match(/texto\s*:\s*'([^']+)'/i) || [,''])[1];
  const href = (line.match(/href\s*:\s*"([^"]+)"/i) || line.match(/href\s*:\s*'([^']+)'/i) || [,''])[1];
  return { text: clean(text, fallbackText), href: clean(href, fallbackHref) };
}
const primaryCTA = parseCtaLine(ctaPrimaryLine, 'Contactar', '#contacto');
const secondaryCTA = parseCtaLine(ctaSecondaryLine, 'Ver más', '#servicios');
const stats = parseHeroStats(heroBlock);
const trustIndicators = parseTrustIndicators(heroBlock);
const heroImage = clean(lineValue('Imagen de fondo', heroBlock));

const servicesBlock = sectionBlock('🛠️ SERVICIOS (3-6)') || sectionBlock('SERVICIOS (3-6)') || sectionBlock('SERVICIOS');
const services = parseServices(servicesBlock);

const benefitsSection = sectionBlock('✨ BENEFICIOS Y DIFERENCIADORES') || sectionBlock('BENEFICIOS Y DIFERENCIADORES') || sectionBlock('BENEFICIOS');
const benefits = parseBenefitLikeLines(subSectionBlock(benefitsSection, 'Beneficios (4-6)') || benefitsSection);
const differentiators = parseBenefitLikeLines(subSectionBlock(benefitsSection, 'Diferenciadores (4-6)') || benefitsSection);

const galleryBlock = sectionBlock('🖼️ GALERÍA (6-12 imágenes)') || sectionBlock('GALERÍA (6-12 imágenes)') || sectionBlock('GALERÍA');
const galleryItems = parseGalleryTable(galleryBlock);

const testimonialsBlock = sectionBlock('💬 TESTIMONIOS (4-6, marcar con * si son ficticios)') || sectionBlock('TESTIMONIOS (4-6, marcar con * si son ficticios)') || sectionBlock('TESTIMONIOS');
const testimonials = parseTestimonials(testimonialsBlock);

const faqBlock = sectionBlock('❓ FAQ (opcional)') || sectionBlock('FAQ (opcional)') || sectionBlock('FAQ');
const faqs = parseFaq(faqBlock);

const contactBlock = sectionBlock('📝 FORMULARIO DE CONTACTO') || sectionBlock('FORMULARIO Y SEO') || sectionBlock('FORMULARIO DE CONTACTO');
const contactTitle = clean(lineValue('Título sección', contactBlock)) || clean(lineValue('Título sección contacto', brief)) || `Contacta con ${name || 'nosotros'}`;
const contactSubtitle = clean(lineValue('Subtítulo', contactBlock)) || clean(lineValue('Subtítulo contacto', brief)) || 'Cuéntanos qué necesitas y te responderemos lo antes posible.';
const submitEndpoint = clean(lineValue('Endpoint real', contactBlock)) || '/api/contact';

const seoTitle = clean(lineValue('SEO title', brief)) || (name ? `${name}${tagline ? ` - ${tagline}` : ''}` : '');
const seoDescription = clean(lineValue('SEO description', brief)) || heroSubtitle || tagline || '';

// Basic validations
if (!name) err(errors, 'Falta Identidad > Nombre.');
if (!sector) err(errors, `Sector inválido o faltante. Usa uno de: ${VALID_PRESETS.join(', ')}`);
if (!phone) warn(warnings, 'Falta teléfono.');
if (!email) warn(warnings, 'Falta email.');
if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) warn(warnings, `Email con formato dudoso: ${email}`);
if (phone && !/\+?\d[\d\s()-]{7,}/.test(phone)) warn(warnings, `Teléfono con formato dudoso: ${phone}`);
if (!address) warn(warnings, 'Falta dirección.');
if (!hours) warn(warnings, 'Falta horario.');
if (!heroTitle) warn(warnings, 'Falta título de hero.');
if (!heroSubtitle) warn(warnings, 'Falta subtítulo de hero.');
if (services.length === 0) warn(warnings, 'No se han parseado servicios (se usará una estructura mínima).');
if (galleryItems.length === 0) warn(warnings, 'No se ha parseado galería (se dejarán placeholders visuales si el config los contiene).');
if (testimonials.length === 0) warn(warnings, 'No se han parseado testimonios.');

// Icon validation (warnings)
function collectIcons() {
  const icons = [];
  for (const s of services) if (s.icon) icons.push(s.icon);
  for (const b of benefits) if (b.icon) icons.push(b.icon);
  for (const d of differentiators) if (d.icon) icons.push(d.icon);
  for (const t of trustIndicators) if (t.icon) icons.push(t.icon);
  return icons;
}
for (const icon of collectIcons()) {
  const normalized = icon.trim();
  if (!normalized) continue;
  if (/\{\{|\}\}/.test(normalized)) { err(errors, `Icono sin resolver: ${normalized}`); continue; }
  if (!KNOWN_ICONS.has(normalized)) warn(warnings, `Icono no reconocido en el catálogo local: "${normalized}" (verifica que exista en lucide-react).`);
}

// URL validation (warnings)
for (const [label, url] of Object.entries({ facebook, instagram, twitter, linkedin, mapEmbedUrl })) {
  if (!url) continue;
  if (url.includes('{{')) { err(errors, `URL sin resolver en ${label}`); continue; }
  if (label === 'mapEmbedUrl' && !/^https?:\/\//i.test(url)) warn(warnings, 'mapEmbedUrl no parece una URL embed válida.');
  if (['facebook','instagram','twitter','linkedin'].includes(label) && url && !/^https?:\/\//i.test(url) && !url.startsWith('{{')) warn(warnings, `URL de ${label} con formato dudoso: ${url}`);
}
for (const item of galleryItems) {
  if (!isLikelyUrlOrPath(item.src) && !/^https?:\/\//i.test(item.src)) warn(warnings, `Imagen de galería con URL dudosa (id ${item.id}): ${item.src}`);
}

// Build config object
const config = {
  identity: {
    name: name || '{{BUSINESS_NAME}}',
    tagline: tagline || '{{BUSINESS_TAGLINE}}',
    sector: sector || (sectorRaw || '{{SECTOR_PRESET}}'),
    logo,
    favicon,
  },
  headerCTA: {
    text: clean(lineValue('Header CTA Texto', brief), primaryCTA.text || 'Contactar'),
    href: clean(lineValue('Header CTA Href', brief), primaryCTA.href || '#contacto'),
  },
  contact: {
    phone: phone || '{{PHONE}}',
    email: email || '{{EMAIL}}',
    address: address || '{{ADDRESS}}',
    hours: hours || '{{HOURS}}',
    mapEmbedUrl: mapEmbedUrl || '',
  },
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],
  socialLinks: { facebook: facebook || '', instagram: instagram || '', twitter: twitter || '', linkedin: linkedin || '' },
  legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal' },
    { label: 'Política de privacidad', href: '#privacidad' },
    { label: 'Política de cookies', href: '#cookies' },
  ],
  hero: {
    title: heroTitle || '{{HERO_TITLE}}',
    subtitle: heroSubtitle || '{{HERO_SUBTITLE}}',
    primaryCTA,
    secondaryCTA,
    backgroundImage: (heroImage && !/^null$/i.test(heroImage) && !/^\[/.test(heroImage)) ? parseUrlMaybe(heroImage) : null,
    stats: stats.length ? stats : [
      { value: '+10', label: 'Años de experiencia' },
      { value: '+100', label: 'Clientes satisfechos' },
      { value: '100%', label: 'Compromiso' },
      { value: '24h', label: 'Tiempo de respuesta' },
    ],
    trustIndicators: trustIndicators.length ? trustIndicators : [
      { icon: 'Shield', label: 'Garantía y confianza' },
      { icon: 'Clock', label: 'Puntualidad' },
      { icon: 'Star', label: 'Calidad' },
      { icon: 'CheckCircle', label: 'Atención personalizada' },
    ],
  },
  services: {
    title: clean(lineValue('Título sección servicios', brief), 'Nuestros servicios'),
    subtitle: clean(lineValue('Subtítulo sección servicios', brief), 'Soluciones pensadas para lo que necesitas.'),
    variant: 'grid',
    items: (services.length ? services : [
      { icon: 'Sparkles', title: 'Servicio principal', description: 'Describe aquí el servicio principal.', features: ['Beneficio 1','Beneficio 2','Beneficio 3','Beneficio 4'] },
      { icon: 'Shield', title: 'Servicio secundario', description: 'Describe aquí otro servicio.', features: ['Beneficio 1','Beneficio 2','Beneficio 3','Beneficio 4'] },
      { icon: 'Clock', title: 'Servicio adicional', description: 'Describe aquí otro servicio.', features: ['Beneficio 1','Beneficio 2','Beneficio 3','Beneficio 4'] },
    ]).map((s, i) => ({ id: `servicio-${i+1}`, ...s })),
  },
  benefits: {
    title: clean(lineValue('Título beneficios', brief), 'Por qué elegirnos'),
    subtitle: clean(lineValue('Subtítulo beneficios', brief), 'Razones claras para confiar en nosotros.'),
    items: benefits.length ? benefits : [
      { icon: 'Shield', title: 'Confianza', description: 'Trabajamos con transparencia y compromiso.' },
      { icon: 'Clock', title: 'Rapidez', description: 'Respondemos y actuamos con agilidad.' },
      { icon: 'Award', title: 'Calidad', description: 'Cuidamos cada detalle del servicio.' },
      { icon: 'Users', title: 'Trato cercano', description: 'Acompañamos al cliente en todo el proceso.' },
    ],
    differentiators: differentiators.length ? differentiators : [
      { icon: 'CheckCircle', title: 'Soluciones a medida', description: 'Nos adaptamos a tu caso real.' },
      { icon: 'MessageCircle', title: 'Comunicación clara', description: 'Te mantenemos informado en cada paso.' },
      { icon: 'Shield', title: 'Garantía', description: 'Respaldo real después del servicio.' },
      { icon: 'Award', title: 'Experiencia', description: 'Conocimiento y oficio en cada proyecto.' },
    ],
  },
  gallery: {
    title: clean(lineValue('Título galería', brief), 'Nuestros trabajos'),
    subtitle: clean(lineValue('Subtítulo galería', brief), 'Ejemplos reales de nuestro trabajo.'),
    items: galleryItems.length ? galleryItems : [],
  },
  testimonials: {
    title: clean(lineValue('Título testimonios', brief), 'Lo que dicen nuestros clientes'),
    subtitle: clean(lineValue('Subtítulo testimonios', brief), 'Opiniones reales que generan confianza.'),
    items: testimonials.length ? testimonials : [],
    autoPlay: true,
    autoPlayInterval: 5000,
  },
  contactForm: {
    title: contactTitle,
    subtitle: contactSubtitle,
    submitEndpoint: submitEndpoint || '/api/contact',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true, placeholder: 'Tu nombre' },
      { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'tu@email.com' },
      { name: 'phone', label: 'Teléfono', type: 'tel', required: false, placeholder: '+34 600 000 000' },
      { name: 'service', label: 'Servicio de interés', type: 'select', required: false, options: [
        { value: '', label: 'Selecciona un servicio' },
        ...((services.length ? services : config.services.items).slice(0,6).map((s, idx) => ({ value: `servicio-${idx+1}`, label: s.title || `Servicio ${idx+1}` }))),
        { value: 'otro', label: 'Otro / Asesoramiento' },
      ]},
      { name: 'message', label: 'Mensaje', type: 'textarea', required: true, placeholder: 'Cuéntanos qué necesitas...', rows: 5 },
    ],
  },
  seo: {
    title: seoTitle || (name || 'Negocio local'),
    description: seoDescription || 'Sitio web profesional para negocio local.',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
  },
};

// Fallback for services in form options when using default config path above
if (config.contactForm.fields[3].options.length <= 2) {
  config.contactForm.fields[3].options = [
    { value: '', label: 'Selecciona un servicio' },
    ...config.services.items.map((s, idx) => ({ value: `servicio-${idx+1}`, label: s.title })),
    { value: 'otro', label: 'Otro / Asesoramiento' },
  ];
}

if (faqs.length) {
  config.faq = { title: 'Preguntas frecuentes', subtitle: 'Resolvemos las dudas más habituales.', faqs };
}

// Validate unresolved placeholders in generated config
const configString = JSON.stringify(config);
if (/\{\{[A-Z0-9_]+\}\}/.test(configString)) {
  const matches = [...new Set(configString.match(/\{\{[A-Z0-9_]+\}\}/g) || [])];
  warn(warnings, `La config generada contiene placeholders sin resolver: ${matches.slice(0, 10).join(', ')}${matches.length > 10 ? '...' : ''}`);
}

// Report
console.log(`\nBrief parseado: ${path.relative(projectDir, briefPath)}`);
console.log(`- Nombre: ${name || '(faltante)'}`);
console.log(`- Sector: ${sector || sectorRaw || '(faltante)'}`);
console.log(`- Servicios: ${services.length}`);
console.log(`- Beneficios: ${benefits.length}`);
console.log(`- Diferenciadores: ${differentiators.length}`);
console.log(`- Galería: ${galleryItems.length}`);
console.log(`- Testimonios: ${testimonials.length}`);
console.log(`- FAQs: ${faqs.length}`);

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`- ${w}`);
}
if (errors.length) {
  console.log(`\nErrores (${errors.length}):`);
  for (const e of errors) console.log(`- ${e}`);
}

if (errors.length || (strict && warnings.length)) {
  console.error(`\nResultado: FALLÓ la validación${strict ? ' (modo strict)' : ''}. No se escribieron archivos.`);
  process.exit(1);
}

const configPath = path.join(projectDir, 'src', 'data', 'businessConfig.js');
const indexPath = path.join(projectDir, 'src', 'config', 'index.js');

const output = `// Business data configuration - GENERATED from CLIENT_BRIEF.md by client-brief-to-config skill\n// Review and adjust as needed.\n\nexport const businessConfig = ${JSON.stringify(config, null, 2)};\n\nexport default businessConfig;\n`;

if (dryRun) {
  console.log('\nDry-run: no se escribieron archivos.');
  console.log(`- Se escribiría: ${configPath}`);
  console.log(`- Se actualizaría preset en: ${indexPath}`);
  process.exit(0);
}

if (!exists(path.dirname(configPath))) fail(`No existe src/data en el proyecto: ${path.dirname(configPath)}`);
fs.writeFileSync(configPath, output, 'utf8');

if (exists(indexPath) && sector) {
  let indexSrc = read(indexPath);
  if (/const\s+ACTIVE_PRESET\s*=\s*['"][^'"]+['"];?/.test(indexSrc)) {
    indexSrc = indexSrc.replace(/const\s+ACTIVE_PRESET\s*=\s*['"][^'"]+['"];?/, `const ACTIVE_PRESET = '${sector}';`);
    fs.writeFileSync(indexPath, indexSrc, 'utf8');
  } else {
    warn(warnings, 'No se pudo actualizar ACTIVE_PRESET (patrón no encontrado).');
  }
}

console.log('\n✅ Configuración generada correctamente.');
console.log(`- Escrito: ${configPath}`);
if (sector) console.log(`- ACTIVE_PRESET actualizado a: ${sector}`);
console.log('\nSiguiente paso recomendado: npm run build');
