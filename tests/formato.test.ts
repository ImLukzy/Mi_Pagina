import { describe, expect, it } from 'vitest';
import {
  barrasDe,
  formatearFecha,
  formatearSoles,
  numeroDeSerie,
  ordenarTienda,
  porcentaje,
  resumenLogros,
} from '../src/lib/formato';
import type { Articulo } from '../src/lib/perfil';

describe('formatearSoles', () => {
  it('muestra soles sin céntimos cuando son exactos', () => {
    expect(formatearSoles(18000)).toBe('S/ 180');
    expect(formatearSoles(300000)).toBe('S/ 3,000');
  });
  it('muestra dos decimales cuando hay céntimos', () => {
    expect(formatearSoles(18050)).toBe('S/ 180.50');
  });
  it('rechaza montos negativos o no enteros', () => {
    expect(() => formatearSoles(-1)).toThrow(RangeError);
    expect(() => formatearSoles(10.5)).toThrow(RangeError);
  });
});

describe('porcentaje', () => {
  it('redondea y limita entre 0 y 100', () => {
    expect(porcentaje(120, 300)).toBe(40);
    expect(porcentaje(2, 3)).toBe(67);
    expect(porcentaje(500, 300)).toBe(100);
    expect(porcentaje(-5, 10)).toBe(0);
  });
  it('devuelve 0 si la meta no es positiva', () => {
    expect(porcentaje(5, 0)).toBe(0);
  });
});

describe('formatearFecha', () => {
  it('lee la fecha como día de Lima, sin corrimiento', () => {
    expect(formatearFecha('2026-01-01')).toBe('1 ene 2026');
    expect(formatearFecha('2025-12-31')).toBe('31 dic 2025');
  });
  it('rechaza fechas mal escritas', () => {
    expect(() => formatearFecha('ayer')).toThrow(RangeError);
  });
});

describe('ordenarTienda', () => {
  const art = (nombre: string, estado: Articulo['estado']): Articulo => ({
    nombre,
    estado,
    condicion: 'Nuevo',
    detalle: 'x',
    precioCentimos: 100,
  });
  it('pone lo disponible primero y lo vendido al final, conservando el orden', () => {
    const orden = ordenarTienda([
      art('a', 'vendido'),
      art('b', 'disponible'),
      art('c', 'reservado'),
      art('d', 'disponible'),
    ]).map((a) => a.nombre);
    expect(orden).toEqual(['b', 'd', 'c', 'a']);
  });
});

describe('resumenLogros', () => {
  it('cuenta desbloqueados sobre el total', () => {
    const base = { detalle: 'x', categoria: 'Juego', rareza: 'comun' as const };
    expect(
      resumenLogros([
        { ...base, titulo: 'a', desbloqueado: true },
        { ...base, titulo: 'b', desbloqueado: false },
      ]),
    ).toEqual({ desbloqueados: 1, total: 2 });
  });
});

describe('barrasDe', () => {
  it('es determinista, con guardas y anchos de 1 a 3', () => {
    const a = barrasDe('zero#LAT');
    expect(barrasDe('zero#LAT')).toEqual(a);
    expect(a.slice(0, 3)).toEqual([1, 1, 1]);
    expect(a.slice(-3)).toEqual([1, 1, 1]);
    expect(a.every((w) => w >= 1 && w <= 3)).toBe(true);
    expect(a.length % 2).toBe(1);
  });
  it('cambia con el texto', () => {
    expect(barrasDe('zero#LAT')).not.toEqual(barrasDe('zero#LAN'));
  });
});

describe('numeroDeSerie', () => {
  it('es estable y lleva las iniciales', () => {
    expect(numeroDeSerie('ZERO')).toBe(numeroDeSerie('ZERO'));
    expect(numeroDeSerie('ZERO')).toMatch(/^ZO-\d{4}$/);
  });
});
