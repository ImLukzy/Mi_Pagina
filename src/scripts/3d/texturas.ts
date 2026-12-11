import { CanvasTexture, SRGBColorSpace, type WebGLRenderer } from 'three';

/** Datos impresos en la tarjeta del jugador; llegan serializados desde el HTML. */
export interface DatosTarjeta {
  alias: string;
  riotId: string;
  serie: string;
  rango: string;
  rr: number;
  pico: string;
  temporada: string;
  stats: { etiqueta: string; valor: string }[];
  mains: string[];
  barras: number[];
}

const C = {
  carton: '#141011',
  carmesi: '#a3101a',
  impresion: '#f6f3f1',
  rosado: '#f4c9c6',
  gris: '#a99fa0',
};

export const ANCHO = 1024;
export const ALTO = 1434;

const DISPLAY = '"Archivo Variable", "Arial Narrow", sans-serif';
const MONO = '"Geist Mono Variable", ui-monospace, monospace';

export async function fuentesListas(): Promise<void> {
  try {
    await Promise.all([
      document.fonts.load(`900 120px ${DISPLAY}`),
      document.fonts.load(`500 40px ${MONO}`),
    ]);
  } catch {
    // Sin fuentes propias la tarjeta se imprime con las de respaldo.
  }
}

function lienzo(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = ANCHO;
  c.height = ALTO;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D no disponible');
  return [c, ctx];
}

function fuente(
  ctx: CanvasRenderingContext2D,
  peso: number,
  px: number,
  familia: string,
  ancho: CanvasFontStretch,
): void {
  ctx.font = `${peso} ${px}px ${familia}`;
  if ('fontStretch' in ctx) ctx.fontStretch = ancho;
}

/** Escribe ajustando el tamaño para que el texto quepa en `max` px de ancho. */
function ajustado(
  ctx: CanvasRenderingContext2D,
  texto: string,
  x: number,
  y: number,
  max: number,
  px: number,
  ancho: CanvasFontStretch,
): void {
  let tam = px;
  fuente(ctx, 900, tam, DISPLAY, ancho);
  while (ctx.measureText(texto).width > max && tam > 24) {
    tam -= 4;
    fuente(ctx, 900, tam, DISPLAY, ancho);
  }
  ctx.fillText(texto, x, y);
}

function barras(
  ctx: CanvasRenderingContext2D,
  anchos: number[],
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const total = anchos.reduce((a, b) => a + b, 0);
  const u = w / total;
  let cx = x;
  anchos.forEach((ancho, i) => {
    if (i % 2 === 0) ctx.fillRect(cx, y, ancho * u, h);
    cx += ancho * u;
  });
}

function textura(c: HTMLCanvasElement, renderer: WebGLRenderer): CanvasTexture {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return t;
}

export function anverso(
  d: DatosTarjeta,
  renderer: WebGLRenderer,
): CanvasTexture {
  const [c, ctx] = lienzo();
  const m = 72;
  ctx.fillStyle = C.carton;
  ctx.fillRect(0, 0, ANCHO, ALTO);

  ctx.fillStyle = C.carmesi;
  ctx.fillRect(0, 0, ANCHO, 236);
  ctx.fillStyle = C.impresion;
  fuente(ctx, 500, 34, MONO, 'normal');
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('EDICIÓN 1 DE 1', m, 104);
  ctx.textAlign = 'right';
  ctx.fillText(d.serie, ANCHO - m, 104);
  ctx.textAlign = 'left';
  fuente(ctx, 500, 28, MONO, 'normal');
  ctx.fillStyle = C.rosado;
  ctx.fillText(d.temporada.toUpperCase(), m, 168);

  ctx.fillStyle = C.impresion;
  ajustado(
    ctx,
    d.alias.toUpperCase(),
    m - 6,
    560,
    ANCHO - m * 2,
    330,
    'expanded',
  );

  ctx.fillStyle = C.gris;
  fuente(ctx, 500, 30, MONO, 'normal');
  ctx.fillText('RANGO ACTUAL', m, 720);
  ctx.fillStyle = C.impresion;
  ajustado(
    ctx,
    d.rango.toUpperCase(),
    m - 3,
    850,
    ANCHO - m * 2,
    140,
    'condensed',
  );

  const by = 900;
  ctx.fillStyle = '#2a2324';
  ctx.fillRect(m, by, ANCHO - m * 2, 18);
  ctx.fillStyle = C.carmesi;
  ctx.fillRect(m, by, ((ANCHO - m * 2) * d.rr) / 100, 18);
  ctx.fillStyle = C.gris;
  fuente(ctx, 500, 28, MONO, 'normal');
  ctx.fillText(`${d.rr} / 100 RR`, m, by + 70);
  ctx.textAlign = 'right';
  ctx.fillText(`PICO ${d.pico.toUpperCase()}`, ANCHO - m, by + 70);
  ctx.textAlign = 'left';

  ctx.strokeStyle = C.gris;
  ctx.setLineDash([10, 10]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(m, 1090);
  ctx.lineTo(ANCHO - m, 1090);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = C.gris;
  fuente(ctx, 500, 28, MONO, 'normal');
  ctx.fillText('RIOT ID', m, 1170);
  ctx.fillStyle = C.impresion;
  fuente(ctx, 600, 56, MONO, 'normal');
  ctx.fillText(d.riotId, m, 1250);
  ctx.fillStyle = C.impresion;
  barras(ctx, d.barras, m, 1300, 420, 64);
  return textura(c, renderer);
}

export function reverso(
  d: DatosTarjeta,
  renderer: WebGLRenderer,
): CanvasTexture {
  const [c, ctx] = lienzo();
  const m = 72;
  ctx.fillStyle = C.carmesi;
  ctx.fillRect(0, 0, ANCHO, ALTO);

  ctx.fillStyle = C.impresion;
  ajustado(ctx, 'FICHA', m - 4, 230, ANCHO - m * 2, 200, 'expanded');
  fuente(ctx, 500, 30, MONO, 'normal');
  ctx.fillStyle = C.rosado;
  ctx.fillText(`${d.alias.toUpperCase()} · ${d.serie}`, m, 300);

  let y = 420;
  for (const s of d.stats) {
    ctx.fillStyle = C.rosado;
    fuente(ctx, 500, 30, MONO, 'normal');
    ctx.fillText(s.etiqueta.toUpperCase(), m, y);
    ctx.fillStyle = C.impresion;
    ctx.textAlign = 'right';
    fuente(ctx, 900, 96, DISPLAY, 'condensed');
    ctx.fillText(s.valor, ANCHO - m, y + 18);
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(246,243,241,0.35)';
    ctx.fillRect(m, y + 46, ANCHO - m * 2, 2);
    y += 150;
  }

  ctx.fillStyle = C.rosado;
  fuente(ctx, 500, 30, MONO, 'normal');
  ctx.fillText('MAINS', m, y + 40);
  ctx.fillStyle = C.impresion;
  fuente(ctx, 800, 64, DISPLAY, 'condensed');
  ctx.fillText(d.mains.join(' · ').toUpperCase(), m, y + 120);
  return textura(c, renderer);
}

/** Cara interior de la tapa: impresión blanca sobre cartón negro. */
export function interiorTapa(
  alias: string,
  serie: string,
  renderer: WebGLRenderer,
): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1300;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D no disponible');
  ctx.fillStyle = '#151112';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = 'rgba(246,243,241,0.88)';
  ctx.textAlign = 'center';
  ajustado(ctx, alias.toUpperCase(), 512, 250, 860, 190, 'expanded');
  fuente(ctx, 500, 40, MONO, 'normal');
  ctx.fillStyle = 'rgba(246,243,241,0.6)';
  ctx.fillText(`EDICIÓN 1 DE 1 · ${serie}`, 512, 330);
  return textura(c, renderer);
}

/** Sombra de contacto suave bajo la caja. */
export function sombra(renderer: WebGLRenderer): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D no disponible');
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  g.addColorStop(0, 'rgba(30,0,4,0.7)');
  g.addColorStop(0.55, 'rgba(30,0,4,0.3)');
  g.addColorStop(1, 'rgba(30,0,4,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return textura(c, renderer);
}
