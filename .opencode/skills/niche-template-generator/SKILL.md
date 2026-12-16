---
name: niche-template-generator
description: Genera un nuevo proyecto de nicho clonando web-base, configurando el preset, package.json y preparando CLIENT_BRIEF.md y businessConfig.js con placeholders según el sector elegido.
---

# Niche Template Generator

Crea un proyecto nuevo de web de nicho a partir de `web-base` (o de una plantilla base indicada), listo para personalizar y desplegar.

## Cuándo usarla

- El usuario pide crear una web nueva para un sector/nicho.
- Hay que clonar la plantilla base y dejarla preparada con nombre de proyecto, preset y archivos base.
- Se quiere evitar copiar manualmente `web-base` y ajustar `package.json`, `ACTIVE_PRESET`, `CLIENT_BRIEF.md` y `businessConfig.js`.

## Entradas necesarias

Pide/confirmar antes de ejecutar:

- `name`: nombre de carpeta/proyecto en kebab-case (ej. `clinica-dental-centro`).
- `businessName`: nombre comercial para mostrar (ej. `Clínica Dental Centro`).
- `sector`: preset/sector válido (`reformas`, `clinica`, `estetica`, `restaurante`, `academia`, `gimnasio`, `inmobiliaria`, `despacho`, `peluqueria`, `taller`, `centrounas`, `cafeteria`, `hotel`, `ecommerce`, `startup`).
- `targetDir` (opcional): directorio destino. Por defecto la carpeta padre del workspace/proyecto base.
- `baseDir` (opcional): plantilla origen. Por defecto `web-base`.

## Qué hace

1. Clona la plantilla base al directorio destino (excluye `node_modules`, `dist`, `.git`, caches).
2. Actualiza `package.json` (`name`) con el nombre del proyecto.
3. Fija `ACTIVE_PRESET` en `src/config/index.js` al sector elegido.
4. Regenera `src/data/businessConfig.js` con placeholders limpios tipados y `identity.sector`/`headerCTA` coherentes.
5. Prepara `CLIENT_BRIEF.md` marcado como pendiente de rellenar para ese proyecto/sector.
6. (Opcional recomendado) ejecuta `npm install` en el proyecto nuevo.

## Uso (script)

Ejecutar desde la raíz del workspace (`C:\Users\nagrc\WebProjects`):

```powershell
node .opencode/skills/niche-template-generator/scripts/create-niche-project.mjs --name "mi-proyecto" --business "Mi Negocio" --sector "clinica"
```

Opciones:

- `--name` (req): carpeta/proyecto (kebab-case)
- `--business` (req): nombre comercial
- `--sector` (req): preset válido
- `--target-dir` (opcional): directorio destino
- `--base-dir` (opcional): plantilla base (default `web-base`)
- `--install` (opcional): ejecuta `npm install` tras crear
- `--force` (opcional): permite usar un directorio destino existente vacío/no vacío (usar con cuidado)

## Validación tras generar

- Revisar `src/config/index.js` -> `ACTIVE_PRESET` correcto.
- Revisar `src/data/businessConfig.js` -> placeholders `{{...}}` y sector correcto.
- Revisar `CLIENT_BRIEF.md` -> pendiente de rellenar.
- Ejecutar en el proyecto nuevo:
  - `npm install` (si no se usó `--install`)
  - `npm run dev` o `npm run build` (cuando los placeholders reales estén completos; el build de web-base valida placeholders).

## Notas

- No inventar datos de negocio: dejar placeholders.
- Si el sector no es válido, detenerse y mostrar los presets disponibles.
- Si el destino ya existe, no sobrescribir sin `--force`.
