# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Astro (SSR o estático según haga falta) · islas React + TypeScript estricto · Tailwind 4 · Three.js para el 3D · Biome · Vitest · `npm run verify` (typecheck, lint, tests, build) y CI en GitHub Actions. Despliegue en Vercel, región `gru1`. Contenido en un archivo de configuración (`src/perfil.config.ts`), sin base de datos por ahora. Elegido por el dueño (misma base que Vitrina).

## Users
Amigos y comunidad gamer del dueño. Entran desde un link (Discord, bio de redes, chat) para ver quién es fuera del trabajo: su rango y stats de Valorant, su setup, sus skins, logros y clips, y para encontrarlo y jugar con él (Riot ID, Discord, redes). Uso secundario: ver qué está vendiendo y escribirle.

## Product Purpose
Página personal del dueño, separada de su portafolio profesional (`portafolio-fullstack`). Reúne en un solo lugar su identidad gamer y personal: setup, redes, rango de Valorant, skins, logros, misiones personales, fotos random y cosas a la venta. Éxito: un amigo entra, entiende en segundos quién es y en qué anda, y sale con su Riot ID copiado o un mensaje enviado.

## Positioning
No es un portafolio ni un "link in bio" genérico: es el perfil de jugador de una persona concreta, con sus datos reales de juego, su escritorio real y sus cosas a la venta, editable desde un solo archivo.

## Operating Context
- Se abre sobre todo en el móvil desde Discord o redes; también en escritorio.
- El dueño actualiza el contenido editando `src/perfil.config.ts` y haciendo push; cada push despliega.
- Zona horaria `America/Lima`; precios en soles (S/).

## Capabilities and Constraints
- Secciones confirmadas: perfil/estado actual, Valorant (rango, RR, pico, K/D, HS%, win rate, ACS, mains, mira con código copiable, sensibilidad), skins, setup interactivo, logros (desbloqueados y bloqueados), misiones con progreso, galería, tienda (Disponible / Reservado / Vendido, contacto para comprar), redes.
- 3D: el dueño no tiene modelos; los objetos 3D se construyen por código con Three.js.
- Sin backend ni formularios que envíen datos; contacto por copiar al portapapeles o enlaces a redes.
- Abierto: si más adelante habrá panel `/admin`, libro de visitas o historial de rango con base de datos.

## Brand Commitments
- Alias, Riot ID y redes reales: pendientes del dueño. Hasta entonces, datos de ejemplo marcados como tales.
- Debe diferenciarse del portafolio profesional del dueño (negro frío, acento lila, serif cursiva, tarjetas de vidrio).
- Gustos de color del dueño (orientativos, no obligatorios): rojo, blanco, negro, morado, tonos oscuros.
- Git: autor `ImLukzy`, sin trailers ni menciones de IA en commits.

## Evidence on Hand
Ninguna todavía: no hay fotos, modelos 3D, stats reales ni productos reales. No inventar logros, stats ni precios presentados como reales; todo dato de relleno va marcado como ejemplo en el archivo de configuración.

## Product Principles
1. Lo personal manda: cada sección muestra datos concretos del dueño, nunca relleno genérico.
2. Encontrarlo y jugar con él tiene que ser inmediato (Riot ID y Discord a un toque).
3. Editable sin tocar componentes: todo el contenido vive en un archivo.
4. Rápida en el móvil aunque tenga 3D: el 3D nunca bloquea leer el contenido.

## Accessibility & Inclusion
Móvil primero, 0 px de scroll horizontal a 375 px, CLS 0, texto legible y contraste WCAG AA, foco visible, y todo el movimiento y el 3D se detienen con `prefers-reduced-motion`.
