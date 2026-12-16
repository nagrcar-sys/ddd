#!/usr/bin/env node
/**
 * setup-netlify.mjs
 * Genera configuración de Netlify + función de contacto para proyectos web-base.
 */
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
function getArg(name) { const i = args.indexOf(`--${name}`); return i === -1 ? null : (args[i+1] ?? null); }
function hasFlag(name) { return args.includes(`--${name}`); }

const projectDir = path.resolve(process.cwd(), getArg('project') || '.');
const force = hasFlag('force');
const dryRun = hasFlag('dry-run');
const withFunction = hasFlag('--no-function') ? false : (!hasFlag('no-function'));

function ensureDir(dir) { if (!dryRun) fs.mkdirSync(dir, { recursive: true }); }
function exists(p) { return fs.existsSync(p); }
function writeFile(filePath, content) {
  const rel = path.relative(projectDir, filePath);
  if (exists(filePath) && !force) {
    console.log(`[skip] ${rel} (ya existe, usa --force para sobrescribir)`);
    return false;
  }
  if (dryRun) {
    console.log(`[dry-run] write ${rel}`);
    return true;
  }
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[write] ${rel}`);
  return true;
}

if (!exists(projectDir)) {
  console.error(`ERROR: No existe el proyecto: ${projectDir}`);
  process.exit(1);
}
if (!exists(path.join(projectDir, 'package.json'))) {
  console.error('ERROR: El directorio no parece un proyecto (falta package.json).');
  process.exit(1);
}

const netlifyToml = `# Netlify configuration (generated/maintained by netlify-deploy-setup skill)
[build]
  command = "npm run build"
  publish = "dist"
  functions = "netlify/functions"

[build.environment]
  NODE_VERSION = "20"

# API route for contact form (frontend posts to /api/contact)
[[redirects]]
  from = "/api/contact"
  to = "/.netlify/functions/contact"
  status = 200

# SPA fallback
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
`;

const redirects = `/api/contact  /.netlify/functions/contact  200\n/*            /index.html                 200\n`;

const headers = `/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/*.html\n  Cache-Control: public, max-age=0, must-revalidate\n`;

const contactFn = `import { checkRateLimit } from './_utils/rate-limit.mjs';

const MAX_BODY_BYTES = 20_000;
const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

function json(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  };
}

function getAllowedOrigin(requestOrigin) {
  const configured = (process.env.ALLOWED_ORIGIN || '').trim();
  if (configured) return configured;
  return requestOrigin || '*';
}

function sanitize(value, max = 1000) {
  return String(value ?? '').trim().replace(/\\s+/g, ' ').slice(0, max);
}

function isSpam(payload) {
  // Honeypot: if filled, treat as spam/bot.
  if (sanitize(payload.botField || payload.website || '', 200)) return true;
  return false;
}

async function sendViaWebhook(payload) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return { ok: false, skipped: true };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(\`Webhook error \${res.status}: \${text.slice(0, 200)}\`);
  }
  return { ok: true };
}

async function sendViaResend(payload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || 'Web Contact <onboarding@resend.dev>';
  if (!apiKey || !to) return { ok: false, skipped: true };

  const subject = \`Nuevo contacto web: \${payload.name || 'Sin nombre'}\`;
  const html = \`
    <h2>Nuevo mensaje de contacto</h2>
    <p><strong>Nombre:</strong> \${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> \${escapeHtml(payload.email)}</p>
    <p><strong>Teléfono:</strong> \${escapeHtml(payload.phone || '-')}</p>
    <p><strong>Servicio:</strong> \${escapeHtml(payload.service || '-')}</p>
    <p><strong>Mensaje:</strong></p>
    <p>\${escapeHtml(payload.message).replace(/\\n/g, '<br/>')}</p>
    <hr/>
    <p><small>Origen: \${escapeHtml(payload.pageUrl || '-')}</small></p>
  \`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${apiKey}\`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to: [to], reply_to: payload.email, subject, html }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(\`Resend error \${res.status}: \${text.slice(0, 200)}\`);
  }
  return { ok: true };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function handler(event) {
  const requestOrigin = event.headers?.origin || event.headers?.Origin || '';
  const allowedOrigin = getAllowedOrigin(requestOrigin);
  const corsHeaders = {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return json(405, { ok: false, error: 'Method not allowed' }, corsHeaders);
  }

  const contentType = (event.headers?.['content-type'] || event.headers?.['Content-Type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return json(415, { ok: false, error: 'Content-Type must be application/json' }, corsHeaders);
  }

  const rawBody = event.body || '';
  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: 'Payload too large' }, corsHeaders);
  }

  let data;
  try {
    data = JSON.parse(rawBody);
  } catch {
    return json(400, { ok: false, error: 'Invalid JSON body' }, corsHeaders);
  }

  const ip = event.headers?.['x-nf-client-connection-ip'] || event.headers?.['client-ip'] || 'unknown';
  const rate = checkRateLimit(\`contact:\${ip}\`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rate.allowed) {
    return json(429, { ok: false, error: 'Too many requests. Try again later.' }, {
      ...corsHeaders,
      'Retry-After': String(Math.ceil((rate.resetAt - Date.now()) / 1000)),
    });
  }

  const payload = {
    name: sanitize(data.name, 120),
    email: sanitize(data.email, 160).toLowerCase(),
    phone: sanitize(data.phone, 40),
    service: sanitize(data.service, 120),
    message: sanitize(data.message, 4000),
    pageUrl: sanitize(data.pageUrl, 300),
    botField: sanitize(data.botField || data.website, 200),
    submittedAt: new Date().toISOString(),
    ip,
    userAgent: sanitize(event.headers?.['user-agent'] || '', 300),
  };

  if (isSpam(payload)) {
    // Pretend success to avoid giving bots signals.
    return json(200, { ok: true, accepted: true }, corsHeaders);
  }

  const errors = [];
  if (payload.name.length < 2) errors.push('name');
  if (!EMAIL_RE.test(payload.email)) errors.push('email');
  if (payload.message.length < 10) errors.push('message');

  if (errors.length) {
    return json(400, { ok: false, error: 'Validation error', fields: errors }, corsHeaders);
  }

  try {
    const results = [];
    try { results.push(['webhook', await sendViaWebhook(payload)]); } catch (e) { results.push(['webhook', { ok: false, error: e.message }]); }
    try { results.push(['resend', await sendViaResend(payload)]); } catch (e) { results.push(['resend', { ok: false, error: e.message }]); }

    const delivered = results.some(([, r]) => r && r.ok);
    const attempted = results.filter(([, r]) => r && !r.skipped);
    const failed = attempted.filter(([, r]) => !r.ok);

    if (attempted.length === 0) {
      // No delivery backend configured. Keep safe fallback: accept and log for manual wiring.
      console.log('CONTACT_SUBMISSION', JSON.stringify(payload));
      return json(202, {
        ok: true,
        accepted: true,
        delivery: 'not-configured',
        message: 'Submission accepted. Configure CONTACT_WEBHOOK_URL or RESEND_API_KEY to deliver messages.',
      }, corsHeaders);
    }

    if (!delivered) {
      console.error('CONTACT_DELIVERY_FAILED', JSON.stringify({ results, payload: { ...payload, message: '[redacted]' } }));
      return json(502, { ok: false, error: 'Message delivery failed' }, corsHeaders);
    }

    if (failed.length) {
      console.warn('CONTACT_PARTIAL_DELIVERY', JSON.stringify(results));
    }

    return json(200, { ok: true, accepted: true }, corsHeaders);
  } catch (err) {
    console.error('CONTACT_FUNCTION_ERROR', err);
    return json(500, { ok: false, error: 'Internal server error' }, corsHeaders);
  }
}
`;

const rateLimitUtil = `const buckets = globalThis.__contactRateBuckets ?? new Map();
globalThis.__contactRateBuckets = buckets;

export function checkRateLimit(key, { limit = 5, windowMs = 60_000 } = {}) {
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    const next = { count: 1, resetAt: now + windowMs };
    buckets.set(key, next);
    return { allowed: true, remaining: limit - 1, resetAt: next.resetAt };
  }

  if (current.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }

  current.count += 1;
  buckets.set(key, current);
  return { allowed: true, remaining: Math.max(0, limit - current.count), resetAt: current.resetAt };
}
`;

const envExample = `# Netlify / contact form env vars
# Configure these in Netlify Site settings > Environment variables

# Allowed browser origin for CORS (recommended in production)
ALLOWED_ORIGIN=https://tu-dominio.com

# Option A: Forward submissions to a webhook (Zapier/Make/CRM/custom endpoint)
CONTACT_WEBHOOK_URL=

# Option B: Send email via Resend
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=Web Contact <onboarding@resend.dev>
`;

writeFile(path.join(projectDir, 'netlify.toml'), netlifyToml);
writeFile(path.join(projectDir, 'public', '_redirects'), redirects);
writeFile(path.join(projectDir, 'public', '_headers'), headers);

if (withFunction) {
  writeFile(path.join(projectDir, 'netlify', 'functions', 'contact.mjs'), contactFn);
  writeFile(path.join(projectDir, 'netlify', 'functions', '_utils', 'rate-limit.mjs'), rateLimitUtil);
  writeFile(path.join(projectDir, 'netlify', 'env.example'), envExample);
  // also create root .env.example if missing
  writeFile(path.join(projectDir, '.env.example'), envExample);
} else {
  console.log('[info] Función de contacto omitida (--no-function).');
}

console.log('\nNetlify setup completo.');
console.log('Siguientes pasos:');
console.log('- Revisa netlify.toml y public/_redirects');
console.log('- Configura variables de entorno en Netlify (ver netlify/env.example)');
console.log('- Despliega y prueba POST /api/contact');
