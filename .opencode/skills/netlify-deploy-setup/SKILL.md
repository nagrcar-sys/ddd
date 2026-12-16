---
name: netlify-deploy-setup
description: Genera y configura los archivos necesarios para despliegue en Netlify (netlify.toml, redirects, headers, env example y función serverless de contacto) para proyectos web-base.
---

# Netlify Deploy Setup

Prepara un proyecto del workspace para despliegue en Netlify con configuración segura y base para formulario de contacto.

## Cuándo usarla

- El usuario quiere desplegar un proyecto en Netlify.
- Falta `netlify.toml`, `public/_redirects`, `public/_headers` o configuración de función de contacto.
- Se necesita una base de endpoint `/api/contact` (Netlify Function) con validación y anti-spam.

## Qué configura

1. `netlify.toml`
   - build (`npm run build`) y publish (`dist`)
   - redirects SPA (`/* -> /index.html`)
   - redirect `/api/contact` -> `/.netlify/functions/contact`
   - headers de seguridad básicos + cache de assets

2. `public/_redirects`
   - fallback SPA y ruta API de contacto

3. `public/_headers`
   - headers de seguridad / cache (refuerzo además de netlify.toml)

4. `netlify/functions/contact.mjs`
   - función serverless POST `/api/contact`
   - validación de campos, honeypot, límite de tamaño/rate-limit básico en memoria (best effort), CORS configurable
   - soporte de envío por webhook (recomendado) o Resend (si hay API key)

5. `netlify/functions/_utils/rate-limit.mjs` (utilidad)
6. `.env.example` (o `netlify/env.example`) con variables necesarias

## Uso (script)

Desde la carpeta del proyecto a desplegar:

```powershell
node ../.opencode/skills/netlify-deploy-setup/scripts/setup-netlify.mjs --project .
```

Opciones:

- `--project <dir>`: ruta del proyecto (default `.`)
- `--force`: sobrescribe archivos existentes
- `--dry-run`: muestra qué crearía/modificaría
- `--with-function`: incluye función de contacto (default: sí)
- `--no-function`: omite la función serverless

## Variables de entorno recomendadas

- `CONTACT_TO_EMAIL` (destino)
- `CONTACT_FROM_EMAIL` (remitente, si usas proveedor email)
- `CONTACT_WEBHOOK_URL` (opción simple: reenviar a webhook/CRM)
- `RESEND_API_KEY` (opcional si usas Resend)
- `ALLOWED_ORIGIN` (dominio permitido para CORS, opcional)

## Notas de implementación

- El frontend actual envía a `businessConfig.contactForm.submitEndpoint` (por defecto `/api/contact`).
- Netlify Functions no garantiza rate-limit persistente entre instancias; esto es una protección básica best-effort.
- Para producción real, conecta `CONTACT_WEBHOOK_URL` o un proveedor de email/transaccional.
- Después de generar archivos: configura variables en Netlify UI y prueba el formulario.
