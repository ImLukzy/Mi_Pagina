---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

## Scope
Página única `src/pages/index.astro`. Modo Experience: la obra (el perfil de jugador) manda desde el primer viewport.

## Audience and job
Amigos y comunidad gamer que llegan desde Discord o redes, sobre todo en el móvil. Ver quién es, su rango y setup, y copiar su Riot ID o escribirle. Secundario: ver qué vende.

## Constraints
Sin neón, RGB ni HUD de ciencia ficción genérico; nada de la marca, fuente ni estética oficial de Riot. Rápida en el móvil: el 3D nunca bloquea el texto. Distinta del portafolio (negro frío, lila, serif cursiva, vidrio). Datos de ejemplo marcados hasta que el dueño ponga los suyos.

## Direction contract
THESIS: La página es la caja de edición limitada de un producto único: el jugador. Rechaza el dashboard oscuro con neón y la grilla de tarjetas iguales de toda página gamer.
OWN-WORLD: Funda de cartón impresa en carmesí saturado que cubre gran parte de la superficie; caja de cartón negro mate; inserto de espuma carbón con huecos troquelados; impresión blanca plana; un solo sello holográfico (lo único iridiscente). Pliegues como líneas punteadas, código de barras, número de serie, tabla de especificaciones, pegatinas de precio, pestaña "tirar aquí". Archivo variable de ancho extremo (expandido para el nombre, condensado para paneles), Geist para el texto, Geist Mono solo para datos reales.
STORY: El amigo ve la caja abierta con la tarjeta del jugador saliendo de la espuma, copia el Riot ID, baja y recorre la caja panel por panel: especificaciones del setup, contenido (rango, mira, skins en sus huecos), certificaciones (logros), manual (misiones y ahora mismo), fotos incluidas, accesorios a la venta y la solapa inferior con redes.
FIRST VIEWPORT: Fondo carmesí a sangre. "ZERO" en blanco de impresión (negro sobre carmesí da 2,4:1), Archivo expandido gigante, cruzando arriba; la caja 3D se monta sobre la O. Escena WebGL a la derecha (debajo del nombre en móvil): caja negra abierta, tapa levantada, tarjeta 3D flotando sobre la espuma. A la izquierda, línea de producto (Edición 1 de 1, ciudad, temporada), rango con su barra de RR, y la acción principal: pestaña perforada "Copiar Riot ID" con el ID en mono; al lado, Discord. Sello holográfico "Abierto a dúos" pegado sobre la esquina de la escena.
FORM: Caja de periférico / empaque de edición limitada, candidato 6 de 7 de mi lista ordenada. seed:70c337e7494f2a1e
Signature interaction: al cargar, la tapa se levanta una vez y la tarjeta sube de la espuma (1,4 s); la tarjeta se inclina con el puntero o el giro del móvil; al bajar por el hero, la tarjeta gira 180° y muestra su reverso con las stats. Gramática de movimiento: bisagras con peso (ease-out exponencial), paneles que se despliegan desde su pliegue, pegatinas que se despegan al pasar el puntero.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
Fotos reales, stats reales, alias, Riot ID y redes del dueño. Despliegue en Vercel aún no creado.
