---
name: ZERO · Edición 1 de 1
description: Página personal de un jugador, impresa como la caja de edición limitada de un producto único.
colors:
  carmesi: "#a3101a"
  carmesi-hondo: "#6e0a12"
  carton: "#0e0b0c"
  espuma: "#1b1718"
  hueco: "#0a0808"
  papel: "#e9e8e5"
  impresion: "#f6f3f1"
  rosado: "#f4c9c6"
  gris: "#a99fa0"
  grafito: "#4a4344"
  tinta: "#141011"
  corte: "#7d7476"
  mapa: "#5f6b5a"
  rojo: "#ff5b60"
typography:
  display:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "min(calc(108vw / (letras + 0.4)), 20rem, 34svh)"
    fontWeight: 900
    lineHeight: 0.78
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 11vw, 7rem)"
    fontWeight: 850
    lineHeight: 0.9
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.25rem)"
    fontWeight: 850
    lineHeight: 0.9
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  dato:
    fontFamily: "Geist Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.01em"
    fontFeature: "'tnum'"
rounded:
  etiqueta: "0.125rem"
  sm: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
  tarjeta: "1.25rem"
  full: "9999px"
spacing:
  margen-movil: "1rem"
  margen: "2rem"
  contenedor: "84rem"
  fila: "1.5rem"
  bloque: "3rem"
  bloque-ancho: "4rem"
  seccion: "5rem"
  seccion-ancha: "7rem"
components:
  pestana:
    backgroundColor: "{colors.impresion}"
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "3.25rem"
  boton-punteado:
    textColor: "{colors.impresion}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "3.25rem"
  boton-punteado-hover:
    backgroundColor: "{colors.carmesi-hondo}"
  enlace-nav:
    textColor: "{colors.impresion}"
    rounded: "{rounded.sm}"
    padding: "0.5rem"
  pegatina-muestra:
    backgroundColor: "{colors.impresion}"
    textColor: "{colors.carmesi}"
    rounded: "{rounded.etiqueta}"
    padding: "0.125rem 0.375rem"
  inserto:
    backgroundColor: "{colors.espuma}"
    rounded: "{rounded.md}"
    padding: "2rem"
  hueco:
    backgroundColor: "{colors.hueco}"
    rounded: "{rounded.sm}"
    padding: "1rem"
  ficha-papel:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.etiqueta}"
    padding: "1.75rem"
  pegatina-precio:
    backgroundColor: "{colors.impresion}"
    textColor: "{colors.tinta}"
    typography: "{typography.title}"
    rounded: "{rounded.full}"
    size: "7rem"
  sello-holo:
    textColor: "{colors.tinta}"
    typography: "{typography.dato}"
    rounded: "{rounded.full}"
    size: "7rem"
  aviso:
    backgroundColor: "{colors.impresion}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1rem"
---

# Design System: ZERO · Edición 1 de 1

## Overview

**Creative North Star: "La caja de edición limitada"**

La página entera es el empaque de un producto único: el jugador. Una funda de cartón impreso en carmesí cubre la cabecera, el setup, la tienda y las redes; al abrirla aparece una caja de cartón negro mate con un inserto de espuma carbón donde cada pieza (emblema, ficha, mira, skins) descansa en su hueco troquelado. Los documentos que vienen dentro de la caja (certificaciones, manual) están impresos en papel blanco. Todo es impresión plana sobre materiales físicos; la única superficie iridiscente es un sello holográfico.

La densidad es de empaque: rótulos enormes y condensados, tablas de especificaciones, números de serie, códigos de barras, pegatinas de precio y líneas de pliegue punteadas. El movimiento es de objeto con peso: bisagras que se abren con desaceleración exponencial, páginas que se despliegan desde el lomo, pegatinas que se despegan desde una esquina. El 3D (Three.js, construido por código) repite los mismos materiales y nunca bloquea la lectura.

Rechazos confirmados: el dashboard oscuro con neón, RGB o HUD de ciencia ficción; la marca, fuente o estética oficial de Riot; y el lenguaje del portafolio profesional del dueño (negro frío, acento lila, serif cursiva, tarjetas de vidrio).

**Key Characteristics:**
- Funda carmesí a sangre que alterna con cartón negro y papel impreso, sección por sección.
- Dos anchos de una misma familia: Archivo expandido solo para el nombre, Archivo condensado para todo rótulo.
- Geist Mono únicamente para datos reales.
- Profundidad por troquel (huecos hundidos), no por tarjetas flotantes.
- Separadores como pliegues y perforaciones punteadas.
- Un solo sello holográfico en toda la página.

## Colors

Una paleta de empaque: un carmesí saturado de imprenta, negros cálidos de cartón y espuma, y blancos de papel e impresión con un rosado que es el carmesí visto a media tinta.

### Primary
- **Carmesí de funda** (#a3101a): fondo a sangre de la funda (cabecera, Especificaciones, Accesorios, Redes) y `theme-color` del navegador. Sobre papel colorea los sellos épicos y legendarios (6,5:1). Nunca lleva texto negro encima.
- **Carmesí hondo** (#6e0a12): la sombra del carmesí. Riel vacío de la barra de RR, fila activa de la tabla de especificaciones y hover del botón punteado.

### Neutral
- **Cartón negro mate** (#0e0b0c): fondo base del documento y de las secciones dentro de la caja (Contenido, Manual, Fotos).
- **Espuma carbón** (#1b1718): la plancha única del inserto y las rayas de las ventanas de foto pendiente.
- **Fondo de hueco** (#0a0808): el interior hundido de cada troquel y el relleno de las siluetas de arma.
- **Papel de manual** (#e9e8e5): fondo de Certificaciones, páginas del manual y ficha de la temporada.
- **Blanco de impresión** (#f6f3f1): todo texto sobre carmesí y cartón (7,2:1 sobre carmesí), fondo de pestañas, pegatinas y aviso.
- **Rosado media tinta** (#f4c9c6): texto secundario y metadatos sobre carmesí (5,3:1), pliegues y filetes punteados de la funda.
- **Gris cartón** (#a99fa0): texto secundario sobre cartón y espuma (7,6:1 y 6,9:1).
- **Grafito** (#4a4344): filetes punteados sobre cartón y texto secundario sobre papel (7,9:1).
- **Tinta** (#141011): texto sobre papel y sobre blanco de impresión; relleno de la llamada activa del despiece.
- **Filo de troquel** (#7d7476): solo el trazo del corte alrededor de las siluetas de arma.
- **Verde de mapa** (#5f6b5a): solo el fondo de la vista previa de la mira, para que el color real de la mira se lea como en el juego.
- **Rojo de contraluz** (#ff5b60): luz de contra en las escenas 3D (caja y emblema). No se usa como relleno ni como texto en el DOM.

### Named Rules
**The Print-White Rule.** Sobre carmesí, el texto es blanco de impresión o rosado. Tinta sobre carmesí da 2,4:1: no se usa para texto, ni siquiera en rótulos grandes.

**The One Hologram Rule.** El sello holográfico es la única superficie iridiscente de la página. Sus colores viven dentro de ese componente y no se reutilizan en ningún otro lugar.

**The Sleeve Rule.** Cada sección es un material: funda (carmesí), caja (cartón y espuma) o impreso (papel). No se inventan superficies intermedias ni degradados entre ellas.

## Typography

**Display Font:** Archivo Variable (con Arial Narrow), eje de ancho de 72 % a 125 %
**Body Font:** Geist Variable (con ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono Variable (con ui-monospace, SFMono-Regular, Menlo)

**Character:** Una sola grotesca usada en dos anchos extremos, como la tipografía de una caja de periférico: expandida y pesadísima para el nombre del producto, condensada y en mayúsculas para cada rótulo. Geist acompaña en minúscula, neutra y legible; Geist Mono aparece solo donde hay un dato que se copia o se compara.

### Hierarchy
- **Display** (900, ancho 125 %, mayúsculas, interlineado 0,78, -0,035em; tamaño calculado para que el alias llene el ancho, con tope de 20rem y 34svh): solo el nombre del jugador en la funda y en la tarjeta.
- **Headline** (850, ancho 72 %, mayúsculas, 0,9, clamp(2.25rem, 11vw, 7rem)): títulos de sección; caben a 375 px sin cortar «Especificaciones».
- **Title** (850, ancho 72 %, mayúsculas, 0,9, de 1.875rem a 3.25rem): rótulos de panel (Ficha de la temporada, Ahora mismo), rango, nombres de artículos, redes y mains, y cifras grandes con `tabular-nums`.
- **Body** (400, 1.0625rem, 1,55): texto corrido; el lema sube a 1.125–1.25rem con medida de 34–42ch.
- **Label** (600, 1rem; navegación 500 a 0.9375rem): botones, nombres de pieza, títulos de logro.
- **Dato** (Geist Mono 400, 0.75–0.875rem, 0,01em, cifras tabulares): Riot ID, Discord, códigos de mira, RR, sensibilidad, número de serie, precios en progreso, fechas, usuarios de redes.

### Named Rules
**The Two Widths Rule.** El ancho expandido pertenece solo al nombre del jugador. Todo otro rótulo usa el ancho condensado. Nunca un ancho intermedio.

**The Real-Data Mono Rule.** Geist Mono es para datos reales que se copian, se comparan o se verifican. Frases, estados y avisos van en Geist.

## Layout

Móvil primero y en una sola columna, con un contenedor de 84rem como máximo y margen lateral de 1rem en móvil y 2rem desde 48rem (respetando `safe-area-inset`). Desde 64rem las composiciones se apoyan en una grilla de 12 columnas: la funda reparte 5/7 entre texto y escena 3D (la escena sube sobre la O del nombre); el inserto reparte 5/7 y luego 4/3 entre sus huecos.

Ritmo vertical: secciones con 5rem de relleno (7rem desde 48rem); cabecera de sección a 3rem (4rem) del contenido, con el título a la izquierda y su metadato alineado abajo a la derecha. Las listas son filas a todo el ancho separadas por filetes punteados, con 1.5–1.75rem de relleno vertical. Las filas que se desbordan en móvil (navegación, skins) se desplazan en horizontal dentro de su propia franja, nunca la página.

**The Fold Rule.** Cuando dos secciones del mismo material se tocan, las separa un pliegue: una línea punteada de 1,5 px a todo el ancho del contenedor, al 45 % de opacidad.

## Elevation & Depth

Híbrido de troquel y objeto. La caja se lee hacia adentro: el inserto es una plancha casi plana y los huecos se hunden con sombras interiores. Lo que se apoya encima (pestaña, pegatina de precio, sello holográfico, ficha de papel, aviso) proyecta una sombra suave y difusa, teñida de granate sobre la funda. No hay sombras duras desplazadas ni brillos de color.

### Shadow Vocabulary
- **Pestaña en reposo** (`box-shadow: 0 0.5rem 1.25rem -0.5rem rgb(40 0 4 / 0.55)`): la pestaña impresa sobre la funda.
- **Pestaña levantada** (`box-shadow: 0 0.875rem 1.5rem -0.625rem rgb(40 0 4 / 0.6)`): hover, junto con un leve giro.
- **Plancha de espuma** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06), 0 1.5rem 3rem -2rem rgb(0 0 0 / 0.9)`): el inserto dentro del cartón.
- **Hueco troquelado** (`box-shadow: inset 0 0.75rem 1.5rem rgb(0 0 0 / 0.75), inset 0 -1px 0 rgb(255 255 255 / 0.05)`): cada cavidad del inserto.
- **Pieza apoyada** (`box-shadow: 0 1rem 1.5rem -1rem rgb(0 0 0 / 0.9)`): la ficha de papel dentro de su hueco.
- **Pegatina** (`box-shadow: 0 0.625rem 1rem -0.5rem rgb(30 0 4 / 0.7)`): precios sobre la funda.
- **Lomo del manual** (`box-shadow: inset ±2.5rem 0 2.5rem -2.5rem rgb(0 0 0 / 0.35)`): sombra hacia el pliegue central de las dos páginas.

### Named Rules
**The Die-Cut Rule.** Las piezas de la caja no flotan en tarjetas: se alojan en huecos hundidos de una sola plancha de espuma.

## Shapes

Esquinas de cartón: pequeñas y firmes. Pegatinas y papel con 0.125rem; huecos y etiquetas con 0.25rem; pestañas, botones, inserto y aviso con 0.375rem; ventanas de foto con 0.5rem; la tarjeta del jugador con 1.25rem. Lo redondo es siempre un objeto pegado: sellos de logro, pegatinas de precio, sello holográfico y la barra de RR.

Los bordes son de imprenta: filetes punteados de 1,5 px (rosado al 50 % sobre carmesí, grafito sobre cartón, tinta al 30–40 % sobre papel), perforaciones con puntos de 2 px y troqueles con forma propia (el hueco hexagonal del emblema, las siluetas de arma trazadas con el filo de troquel). Los objetos pegados entran girados entre 6° y 12°; los sellos de logro alternan −7°, 0° y 7°.

## Components

### Buttons
Tácticos y de papel: se tiran, no se pulsan.
- **Shape:** esquinas de cartón (0.375rem), alto mínimo 3.25rem.
- **Pestaña perforada (primaria):** blanco de impresión con tinta, Geist 600 e icono de trazo propio; cuando lleva un dato, una perforación punteada separa la acción del dato en mono («Copiar Riot ID ┆ zero#LAT»).
- **Hover / Focus:** sube 2 px y gira −0,6° en 220 ms con curva de salida; al presionar baja 1 px. Foco: contorno de 2 px en el color del texto, a 3 px.
- **Botón punteado (secundario):** sin fondo, borde punteado de 1,5 px en rosado al 70 %; en hover el borde pasa a blanco y el fondo a carmesí hondo. Para Discord junto a la pestaña.

### Chips
- **Pegatina «Muestra»:** blanco de impresión con texto carmesí, 0.75rem en mayúsculas y 600, esquinas de 0.125rem. Vive en la navegación mientras los datos sean de ejemplo.
- **Estado de artículo:** tinta con blanco, 0.25rem, girado 6°, colgando bajo la pegatina de precio (Reservado, Vendido).

### Cards / Containers
- **Inserto de espuma:** una sola plancha por sección (espuma, 0.375rem, 1–2rem de relleno). Todo lo que contiene va en huecos.
- **Hueco:** fondo de hueco, 0.25rem, sombra interior; relleno de 0.75–1rem.
- **Ficha de papel:** papel con tinta, 0.125rem, girada −1°, dentro de un hueco; filas separadas por filetes de puntos.
- **Página de manual:** papel, 1.5–2.5rem de relleno, se abre desde el lomo con el scroll en pantallas anchas.

### Navigation
Franja superior de la funda: número de serie en mono rosado, pegatina «Muestra» y enlaces en Geist 500 a 0.9375rem en blanco de impresión, con subrayado al pasar el puntero. En móvil la lista se desplaza en horizontal y se desvanece por la derecha; desde 48rem se alinea a la derecha sin máscara. Debajo, un pliegue.

### Pegatina de precio
Disco de blanco de impresión (6–7rem) girado −6°, con el precio en rótulo condensado y cifras tabulares. Al pasar el puntero por la fila se despega desde la esquina superior derecha (−7°, 260 ms). Vendido: precio tachado y nombre en rosado atenuado.

### Sello holográfico
El único objeto iridiscente: disco de 6–7rem girado 12° sobre la esquina de la escena 3D, con brillo radial y un degradado cónico pastel, texto en tinta.

### Sello de certificación
Sello de goma en SVG: anillo exterior de 3 px, anillo interior, texto en arco en mono (categoría, año, rareza) y número en rótulo condensado. Carmesí para épico y legendario, tinta para común y raro, anillo punteado y tinta al 35 % si está bloqueado. Gira 25° al pasar el puntero (400 ms, curva de bisagra).

### Despiece del setup
Dibujo de línea del escritorio con llamadas numeradas (círculos de 2.75rem, mono) y una tabla de especificaciones; ambas eligen la misma pieza. La pieza activa se marca en tinta en el dibujo y en carmesí hondo en la tabla.

### Aviso
Tira de blanco de impresión con tinta, 0.375rem, que sube desde abajo (300 ms, curva de bisagra) al copiar algo.

## Do's and Don'ts

### Do:
- **Do** asignar a cada sección nueva un material de la caja: funda carmesí, cartón y espuma, o papel impreso.
- **Do** separar filas con filetes punteados de 1,5 px y secciones del mismo material con un pliegue.
- **Do** alojar las piezas de una sección de cartón en huecos de un único inserto de espuma.
- **Do** usar la pestaña perforada para toda acción de copiar o escribir, con el dato en mono tras la perforación.
- **Do** mover solo `transform` y `opacity`, con la curva de bisagra (cubic-bezier(0.16, 1, 0.3, 1)) o la de salida (cubic-bezier(0.23, 1, 0.32, 1)), y apagarlo todo con `prefers-reduced-motion`.
- **Do** medir el contraste: blanco de impresión o rosado sobre carmesí; tinta o grafito sobre papel.

### Don't:
- **Don't** poner texto en tinta sobre carmesí (2,4:1).
- **Don't** añadir una segunda superficie iridiscente, brillos de neón, RGB o HUD de ciencia ficción.
- **Don't** usar la marca, la fuente ni la estética oficial de Riot.
- **Don't** acercarse al portafolio del dueño: negro frío, acento lila, serif cursiva o tarjetas de vidrio.
- **Don't** usar Geist Mono para frases, estados o avisos.
- **Don't** poner antetítulos pequeños sobre los títulos de sección: el título y su metadato a la derecha bastan.
- **Don't** resolver una sección con una grilla de tarjetas iguales flotando sobre el fondo.
