import { checkRateLimit } from './_utils/rate-limit.mjs';

const MAX_BODY_BYTES = 20_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  return String(value ?? '').trim().replace(/\s+/g, ' ').slice(0, max);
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
    throw new Error(`Webhook error ${res.status}: ${text.slice(0, 200)}`);
  }
  return { ok: true };
}

async function sendViaResend(payload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || 'Web Contact <onboarding@resend.dev>';
  if (!apiKey || !to) return { ok: false, skipped: true };

  const subject = `Nuevo contacto web: ${payload.name || 'Sin nombre'}`;
  const html = `
    <h2>Nuevo mensaje de contacto</h2>
    <p><strong>Nombre:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Teléfono:</strong> ${escapeHtml(payload.phone || '-')}</p>
    <p><strong>Servicio:</strong> ${escapeHtml(payload.service || '-')}</p>
    <p><strong>Mensaje:</strong></p>
    <p>${escapeHtml(payload.message).replace(/\n/g, '<br/>')}</p>
    <hr/>
    <p><small>Origen: ${escapeHtml(payload.pageUrl || '-')}</small></p>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to: [to], reply_to: payload.email, subject, html }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Resend error ${res.status}: ${text.slice(0, 200)}`);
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
  const rate = checkRateLimit(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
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
