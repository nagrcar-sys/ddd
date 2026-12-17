---
name: client-brief-to-config
description: Convierte un CLIENT_BRIEF.md relleno en businessConfig.js válido. Parsea el markdown estructurado, valida datos clave (contacto, iconos, enlaces/imágenes) y genera/actualiza src/data/businessConfig.js y ACTIVE_PRESET en src/config/index.js.
---

# Client Brief to Config

Transforma un `CLIENT_BRIEF.md` rellenado en la configuración real del proyecto (`src/data/businessConfig.js`) y actualiza el preset activo.

## Cuándo usarla

- El usuario ya rellenó `CLIENT_BRIEF.md` y quiere generar la web/configuración.
- Hay que pasar de briefing a `businessConfig.js` sin editar manualmente todo.
- Se necesita validar datos críticos antes de build/deploy.

## Entradas

- Ruta del proyecto (por defecto el directorio actual).
- Ruta del brief (por defecto `CLIENT_BRIEF.md` en la raíz del proyecto).

## Qué hace

1. Lee y parsea `CLIENT_BRIEF.md` (formato de plantilla de este workspace).
2. Extrae identidad, contacto, redes, hero, servicios, beneficios, diferenciadores, galería, testimonios, formulario y SEO.
3. Valida:
   - campos obligatorios mínimos (nombre, sector, teléfono/email, dirección/horario)
   - sector/preset válido
   - iconos Lucide usados (nombres conocidos)
   - URLs/imágenes con formato plausible
   - presencia de placeholders sin resolver `{{...}}`
4. Genera/actualiza `src/data/businessConfig.js`.
5. Actualiza `ACTIVE_PRESET` en `src/config/index.js` si el brief incluye sector.
6. Reporta warnings/errores y próximos pasos.

## Uso (script)

Desde la carpeta del proyecto cliente:

```powershell
node ../.opencode/skills/client-brief-to-config/scripts/brief-to-config.mjs --project . --brief CLIENT_BRIEF.md
```

Opciones:

- `--project <dir>`: ruta del proyecto (default `.`)
- `--brief <file>`: ruta al brief (default `CLIENT_BRIEF.md`)
- `--dry-run`: no escribe archivos, solo muestra resumen/validación
- `--strict`: falla si hay warnings importantes (además de errores)

## Reglas de parseo (formato esperado)

El parser está optimizado para la plantilla de `web-base/CLIENT_BRIEF.md` / proyectos generados por `niche-template-generator`.

Campos clave (ejemplos):
- `- **Nombre**: ...`
- `- **Sector**: ...`
- `- **Teléfono**: ...`
- `- **Email**: ...`
- Hero: título/subtítulo/CTAs/stats/trust indicators
- Servicios: líneas numeradas con `Título | Icono | Descripción | Features`
- Beneficios/Diferenciadores: líneas `{ icon: ..., title: ..., description: ... }` o formato `- icon: ...`
- Galería: tabla `| ID | URL Imagen | Alt | Categoría | Título |`
- Testimonios: líneas numeradas con campos `Nombre | Cargo/Empresa | ... | Ficticio`

## Validación y seguridad

- No inventa datos faltantes: si falta algo crítico, lo marca como error/warning.
- Si quedan `{{...}}` en el brief o en campos parseados, falla (o warning en modo no estricto según el caso).
- Mantiene `submitEndpoint` por defecto en `/api/contact` salvo que el brief lo especifique.

## Salida esperada

- `src/data/businessConfig.js` actualizado con datos reales.
- `src/config/index.js` con `ACTIVE_PRESET` alineado al sector.
- Resumen en consola con errores/warnings y conteo de secciones parseadas.
