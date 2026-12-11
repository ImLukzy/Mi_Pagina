import { z } from 'zod';

/** Forma del contenido de la página. Todo lo que se muestra sale de un objeto que cumple este esquema. */

const texto = z.string().trim().min(1);

export const TIPOS_ARMA = [
  'rifle',
  'francotirador',
  'pistola',
  'cuchillo',
  'subfusil',
  'escopeta',
] as const;

export const ESTADOS_VENTA = ['disponible', 'reservado', 'vendido'] as const;

export const esquemaPerfil = z.object({
  /** true mientras los datos sean de ejemplo: la página lo avisa. */
  ejemplo: z.boolean(),
  persona: z.object({
    alias: texto.max(12),
    riotId: z.object({ nombre: texto, tag: texto.max(5) }),
    discord: texto,
    ubicacion: texto,
    lema: texto.max(140),
    estado: texto.max(40),
    abiertoADuos: z.boolean(),
    actualizado: z.iso.date(),
  }),
  ahora: z
    .array(z.object({ etiqueta: texto, valor: texto }))
    .min(1)
    .max(4),
  valorant: z.object({
    temporada: texto,
    rango: z.object({
      nombre: texto,
      division: z.int().min(1).max(3),
      rr: z.int().min(0).max(100),
    }),
    pico: z.object({ nombre: texto, temporada: texto }),
    stats: z.object({
      kd: z.number().positive(),
      hsPct: z.number().min(0).max(100),
      winPct: z.number().min(0).max(100),
      acs: z.int().positive(),
      partidas: z.int().nonnegative(),
    }),
    mains: z
      .array(z.object({ agente: texto, rol: texto }))
      .min(1)
      .max(3),
    mira: z.object({
      codigo: texto,
      color: z.string().regex(/^#[0-9a-f]{6}$/i),
      largo: z.int().min(0).max(20),
      grosor: z.int().min(1).max(10),
      separacion: z.int().min(0).max(20),
    }),
    sensibilidad: z.object({
      valor: z.number().positive(),
      dpi: z.int().positive(),
    }),
  }),
  skins: z
    .array(
      z.object({
        arma: texto,
        tipo: z.enum(TIPOS_ARMA),
        nombre: texto,
        nota: texto,
      }),
    )
    .min(1)
    .max(8),
  setup: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z-]+$/),
        pieza: texto,
        modelo: texto,
        detalle: texto,
      }),
    )
    .min(1),
  logros: z
    .array(
      z.object({
        titulo: texto,
        detalle: texto,
        categoria: texto,
        fecha: z.iso.date().optional(),
        desbloqueado: z.boolean(),
        rareza: z.enum(['comun', 'raro', 'epico', 'legendario']),
      }),
    )
    .min(1),
  misiones: z
    .array(
      z.object({
        titulo: texto,
        actual: z.number().nonnegative(),
        meta: z.number().positive(),
        unidad: texto,
      }),
    )
    .min(1),
  galeria: z
    .array(
      z.object({
        titulo: texto,
        categoria: texto,
        /** Ruta en /public. Sin foto, la página muestra el hueco reservado. */
        src: z.string().startsWith('/').optional(),
        proporcion: z.enum(['4/5', '1/1', '3/2']),
      }),
    )
    .min(1),
  tienda: z
    .array(
      z.object({
        nombre: texto,
        condicion: texto,
        detalle: texto,
        estado: z.enum(ESTADOS_VENTA),
        precioCentimos: z.int().positive(),
      }),
    )
    .min(1),
  redes: z
    .array(
      z.object({
        red: texto,
        usuario: texto,
        url: z.url({ protocol: /^https$/ }),
      }),
    )
    .min(1),
});

export type Perfil = z.infer<typeof esquemaPerfil>;
export type TipoArma = (typeof TIPOS_ARMA)[number];
export type EstadoVenta = (typeof ESTADOS_VENTA)[number];
export type Logro = Perfil['logros'][number];
export type Articulo = Perfil['tienda'][number];

export function definirPerfil(perfil: Perfil): Perfil {
  return esquemaPerfil.parse(perfil);
}
