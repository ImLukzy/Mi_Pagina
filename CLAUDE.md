# CLAUDE.md — Mi página

Página personal de ZERO (gamer, Lima), aparte del portafolio profesional. Es la «caja de edición limitada» de un producto 1 de 1: tarjeta de jugador en 3D, setup, Valorant, logros, misiones, fotos, cosas en venta y redes. Contexto de producto: `PRODUCT.md`. Diseño: `DESIGN.md`.

## Trabajo
- Responde en español, claro y sin jerga. Al terminar: «Hecho» + resultado verificable (qué se comprobó y cómo). Si algo falló o se saltó, dilo.
- Antes de reportar: `npm run verify` en verde (typecheck, lint, tests, build).
- Lo que tiene lógica empieza con una spec en `docs/specs/NN-*.md` (objetivo, fuera de alcance, archivos, diseño, criterios medibles). Lo puramente visual no necesita spec.
- No inventes tareas: proponer está bien, empezar trabajo no pedido no.

## Git
- Se trabaja directo en `main`: un commit por tarea. Antes del push: `git pull --rebase origin main` y `npm run verify` en verde.
- Autor y committer = `git log -1 --format='%an <%ae>' origin/main`.
- **Sin** trailers `Co-Authored-By`, `Claude-Session` ni menciones de IA en commits ni en PR.
- No commitear `.env`, claves ni datos personales que el dueño no haya decidido publicar.

## Stack
Astro 7 (salida estática) · islas React 19 + TypeScript estricto · Tailwind 4 · Three.js 0.187 (carga diferida) · Zod · Vitest · Biome. Zona horaria `America/Lima`. Producción: https://mi-pagina-chi-five.vercel.app (Vercel, proyecto `mi-pagina`, región `gru1`). Cada push a `main` despliega solo en ~1 min; después comprueba que `/` responde 200 (desde la nube, con el MCP de Vercel: `vercel.app` no está permitido en el proxy).

## Editar el contenido
Todo lo personal vive en `src/perfil.config.ts` y se valida con el esquema de `src/lib/perfil.ts` al compilar: si un dato no cumple (RR > 100, URL sin `https`, id de setup con mayúsculas…), el build falla con la ruta del campo.
- `ejemplo: true` mantiene `noindex` y el aviso de datos de ejemplo. Ponlo en `false` cuando todo sea real.
- Fotos: pon el archivo en `public/fotos/` y su ruta en `galeria[].src` (con `proporcion`). Sin `src` se ve la ventana «Foto pendiente».
- Precios de la tienda en **céntimos** (`int`); se formatean con `formatearSoles()`.

## Reglas críticas
- **Rendimiento en móvil:** Three.js solo se descarga si hay WebGL y la escena está cerca de la pantalla; el bucle se pausa fuera de pantalla y con la pestaña oculta; DPR máx. 1,5 en móvil. No añadir escenas que no cumplan esto.
- **Movimiento:** solo `transform`/`opacity`; todo se apaga con `prefers-reduced-motion` (las escenas 3D quedan en su estado final). Scroll-driven: nombre/curva en `.x` y timeline/rango en `html .x`; `overflow-clip`, nunca `overflow-hidden`, en ancestros de `view()`.
- **UI:** móvil primero, 0 px de scroll horizontal a 375 px, imágenes con `width`/`height` (CLS 0). Componentes < 150 líneas cuando sea posible.
- **Estilo:** tokens en `@theme` de `src/styles/global.css`; nada de colores sueltos en componentes. No parecerse al portafolio (negro frío + lila + serif cursiva + vidrio) ni a una plantilla gamer.
- Fuentes con `@fontsource-variable/*` a versión exacta; nada de Google Fonts.

## Probar
- `npm run build && npx astro preview --port 4321`; Playwright (`chromium.launch()`) fuera del repo: desborde (`scrollWidth - clientWidth`), errores de consola, `canvas[data-listo]`, capturas a 375×812 y 1440×900.
- Para matar procesos usa `ps | awk`, no `pkill -f`.
