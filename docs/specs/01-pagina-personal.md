# 01 — Página personal «caja de edición limitada»

## Objetivo
Una página estática con todo lo personal (setup, Valorant, logros, misiones, fotos, venta, redes) editable desde un solo archivo validado, con escenas 3D que no castiguen al móvil.

## Fuera de alcance
Panel de administración, base de datos, API de Riot en vivo, pagos o carrito, subida de fotos.

## Archivos
`src/perfil.config.ts`, `src/lib/perfil.ts`, `src/lib/formato.ts`, `src/components/*`, `src/scripts/3d/*`, `src/scripts/escenas.ts`, `src/scripts/interaccion.ts`, `tests/*`.

## Diseño
- Datos: esquema Zod (`definirPerfil`) que se ejecuta al compilar; un dato inválido rompe el build con su ruta.
- Dinero en céntimos (`int`), formateado con `Intl` es-PE; fechas en `America/Lima`.
- Tienda ordenada: disponible → reservado → vendido (estable). «Me interesa» copia un mensaje listo para Discord.
- Códigos de barras deterministas (`barrasDe`) y número de serie (`numeroDeSerie`) a partir del alias.
- 3D: Three.js se importa dinámicamente si hay WebGL y la escena está a < 300 px de la pantalla; bucle pausado fuera de pantalla; estado final estático con movimiento reducido; tarjeta CSS de respaldo sin WebGL.

## Criterios medibles
- [x] `npm run verify` en verde (16 tests).
- [x] 0 px de desborde horizontal a 375, 390 y 1440 px.
- [x] Sin errores de consola; ambas escenas con `data-listo`.
- [x] `impeccable detect` sin hallazgos.
- [x] Datos de ejemplo marcados (`noindex` + aviso al pie).
