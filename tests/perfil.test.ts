import { describe, expect, it } from 'vitest';
import { esquemaPerfil } from '../src/lib/perfil';
import { perfil } from '../src/perfil.config';

describe('perfil.config', () => {
  it('cumple el esquema', () => {
    expect(esquemaPerfil.safeParse(perfil).success).toBe(true);
  });

  it('tiene ids de setup únicos', () => {
    const ids = perfil.setup.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('esquemaPerfil', () => {
  it('rechaza un RR fuera de rango y nombra el campo', () => {
    const malo = structuredClone(perfil);
    malo.valorant.rango.rr = 140;
    const r = esquemaPerfil.safeParse(malo);
    expect(r.success).toBe(false);
    expect(r.error?.issues[0]?.path).toEqual(['valorant', 'rango', 'rr']);
  });

  it('rechaza redes sin https', () => {
    const malo = structuredClone(perfil);
    malo.redes[0] = { red: 'X', usuario: 'x', url: 'http://inseguro.test' };
    expect(esquemaPerfil.safeParse(malo).success).toBe(false);
  });
});
