import type { Articulo, EstadoVenta, Logro, Perfil } from './perfil';

const solesEnteros = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
  maximumFractionDigits: 0,
});
const solesConCentimos = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
  minimumFractionDigits: 2,
});

/** 18000 → "S/ 180"; 18050 → "S/ 180.50". Los céntimos solo aparecen cuando existen. */
export function formatearSoles(centimos: number): string {
  if (!Number.isInteger(centimos) || centimos < 0) {
    throw new RangeError(`Precio inválido: ${centimos}`);
  }
  const formato = centimos % 100 === 0 ? solesEnteros : solesConCentimos;
  return formato.format(centimos / 100).replace(/ /g, ' ');
}

/** Porcentaje entero entre 0 y 100. */
export function porcentaje(actual: number, meta: number): number {
  if (meta <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((actual / meta) * 100)));
}

export function riotIdTexto(riotId: Perfil['persona']['riotId']): string {
  return `${riotId.nombre}#${riotId.tag}`;
}

const fechaCorta = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Lima',
});

/** "2026-11-21" → "21 nov 2026", leído como fecha de Lima. */
export function formatearFecha(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number);
  if (!a || !m || !d) throw new RangeError(`Fecha inválida: ${iso}`);
  // Mediodía UTC cae el mismo día en Lima (UTC−5): no hay corrimiento.
  return fechaCorta
    .format(new Date(Date.UTC(a, m - 1, d, 12)))
    .replace('.', '');
}

const ORDEN_VENTA: Record<EstadoVenta, number> = {
  disponible: 0,
  reservado: 1,
  vendido: 2,
};

/** Lo disponible primero y lo vendido al final; dentro de cada grupo, el orden original. */
export function ordenarTienda(articulos: readonly Articulo[]): Articulo[] {
  return articulos
    .map((articulo, i) => ({ articulo, i }))
    .sort(
      (a, b) =>
        ORDEN_VENTA[a.articulo.estado] - ORDEN_VENTA[b.articulo.estado] ||
        a.i - b.i,
    )
    .map(({ articulo }) => articulo);
}

export function resumenLogros(logros: readonly Logro[]): {
  desbloqueados: number;
  total: number;
} {
  return {
    desbloqueados: logros.filter((l) => l.desbloqueado).length,
    total: logros.length,
  };
}

/**
 * Barras de un código de barras decorativo y determinista para un texto:
 * anchos 1–3 alternando barra y espacio, con guardas al inicio y al final.
 * Es un dibujo, no un código legible por escáner.
 */
export function barrasDe(texto: string): number[] {
  const barras = [1, 1, 1];
  let h = 2166136261;
  for (const ch of texto) {
    h = Math.imul(h ^ (ch.codePointAt(0) ?? 0), 16777619) >>> 0;
    for (let k = 0; k < 3; k += 1) {
      barras.push(((h >>> (k * 5)) % 3) + 1);
    }
  }
  if (barras.length % 2 === 1) barras.push(1);
  barras.push(1, 1, 1);
  return barras;
}

/** Número de serie corto y estable a partir del alias: "ZERO" → "ZR-0427". */
export function numeroDeSerie(alias: string): string {
  const letras = alias.toUpperCase().replace(/[^A-Z]/g, '');
  const prefijo = `${letras[0] ?? 'X'}${letras[letras.length - 1] ?? 'X'}`;
  let h = 7;
  for (const ch of alias) h = (h * 31 + (ch.codePointAt(0) ?? 0)) % 10000;
  return `${prefijo}-${String(h).padStart(4, '0')}`;
}
