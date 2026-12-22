# Decisiones de diseño — Centro De Educación Infantil Angélica

## Dirección de arte (2026)
Serena, cercana y de confianza familiar para una guardería en Chiclana de la Frontera. Sin cajas idénticas ni iconos redondos planos: composición editorial asimétrica, aire generoso y jerarquía tipográfica clara.

## Paleta
- Fondo crema/marfil: `#FFFCF7` / `#F7F3EA` / `#EFE8DA`.
- Verde bosque profundo para autoridad y legibilidad: `#23463F` (hover `#2F5C53`, dark `#17312C`).
- Acentos ámbar cálido (`#C89A62`) y salvia (`#8FB3A2`) reservados a hairlines de 1px, badges discretos y detalles mínimos.

## Tipografía
- Display: **Fraunces** (`tracking-tight`, peso semibold) para titulares y citas.
- Cuerpo: **Source Sans 3** legible con `max-w-[62ch]`, `tabular-nums` en métricas, teléfono y valoración.

## Aislamiento
Aislamiento total en `centro-educacion-infantil-angelica/`: `src/config/index.js` fusiona el preset `academia` con `overrides` locales sin modificar `web-base` ni otros proyectos de clientes.

## Regla de visibilidad
Todas las secciones, tarjetas y reseñas renderizan con `opacity: 1` desde el primer paint; `overflow-x: clip` en `html` y `body`, y `min-w-0 w-full` en columnas y formularios para evitar desbordamiento horizontal.
