import { definirPerfil } from './lib/perfil';

/**
 * TODO el contenido de la página vive aquí. Edita, guarda y haz push.
 *
 * Los datos de abajo son de EJEMPLO. Cuando pongas los tuyos, cambia
 * `ejemplo` a `false` y la página dejará de avisar que son de muestra.
 * El esquema (src/lib/perfil.ts) valida todo al compilar: si algo falta
 * o está mal escrito, `npm run build` te dice qué campo es.
 */
export const perfil = definirPerfil({
  ejemplo: true,
  persona: {
    alias: 'ZERO',
    riotId: { nombre: 'zero', tag: 'LAT' },
    discord: 'zero.lat',
    ubicacion: 'Lima, Perú',
    lema: 'Rankeo de noche, armo setups de día y vendo lo que ya no uso.',
    estado: 'Jugando rankeds',
    abiertoADuos: true,
    actualizado: '2026-12-11',
  },
  ahora: [
    { etiqueta: 'Jugando', valor: 'Valorant, Acto 6' },
    { etiqueta: 'Escuchando', valor: 'Lo-fi para rankeds' },
    { etiqueta: 'Aprendiendo', valor: 'Three.js y motion' },
    { etiqueta: 'Ahorrando para', valor: 'Monitor OLED 360 Hz' },
  ],
  valorant: {
    temporada: 'Episodio 11 · Acto 3',
    rango: { nombre: 'Ascendant', division: 2, rr: 68 },
    pico: { nombre: 'Immortal 1', temporada: 'Episodio 8' },
    stats: { kd: 1.34, hsPct: 27.4, winPct: 56.1, acs: 248, partidas: 212 },
    mains: [
      { agente: 'Jett', rol: 'Duelista' },
      { agente: 'Omen', rol: 'Controlador' },
      { agente: 'Sova', rol: 'Iniciador' },
    ],
    mira: {
      codigo: '0;P;c;5;h;0;f;0;0l;4;0o;2;0a;1;0f;0;1b;0',
      color: '#00ffff',
      largo: 4,
      grosor: 2,
      separacion: 2,
    },
    sensibilidad: { valor: 0.32, dpi: 800 },
  },
  skins: [
    {
      arma: 'Vandal',
      tipo: 'rifle',
      nombre: 'Tu skin favorita',
      nota: 'La que más uso',
    },
    {
      arma: 'Phantom',
      tipo: 'rifle',
      nombre: 'La del bundle',
      nota: 'Para rondas de ahorro',
    },
    {
      arma: 'Cuchillo',
      tipo: 'cuchillo',
      nombre: 'El que inspecciono',
      nota: 'Siempre en la mano',
    },
    {
      arma: 'Operator',
      tipo: 'francotirador',
      nombre: 'Los días de AWP',
      nota: 'Solo en Breeze',
    },
    {
      arma: 'Sheriff',
      tipo: 'pistola',
      nombre: 'One-taps de eco',
      nota: 'Ronda de pistolas',
    },
  ],
  setup: [
    {
      id: 'monitor',
      pieza: 'Monitor',
      modelo: '27" 1440p 240 Hz',
      detalle: 'IPS en brazo de gas, a la altura de los ojos.',
    },
    {
      id: 'pc',
      pieza: 'PC',
      modelo: 'Ryzen 7 7800X3D · RTX 4070 Super',
      detalle: '32 GB DDR5 y 2 TB NVMe en gabinete blanco.',
    },
    {
      id: 'teclado',
      pieza: 'Teclado',
      modelo: '75 % con switches lineales',
      detalle: 'Keycaps PBT, lubricado a mano.',
    },
    {
      id: 'mouse',
      pieza: 'Mouse',
      modelo: 'Inalámbrico de 60 g',
      detalle: 'Agarre claw, skates de vidrio.',
    },
    {
      id: 'audifonos',
      pieza: 'Audífonos',
      modelo: 'Cerrados con DAC',
      detalle: 'Para oír pasos al otro lado del mapa.',
    },
    {
      id: 'pad',
      pieza: 'Mousepad',
      modelo: 'XL de control · 90 × 40 cm',
      detalle: 'Superficie de tela, base de caucho.',
    },
  ],
  logros: [
    {
      titulo: 'Primer ACE',
      detalle: 'Cinco bajas en una ronda, en Ascent.',
      categoria: 'Juego',
      fecha: '2023-05-14',
      desbloqueado: true,
      rareza: 'raro',
    },
    {
      titulo: 'Immortal',
      detalle: 'Pico del Episodio 8.',
      categoria: 'Juego',
      fecha: '2024-06-02',
      desbloqueado: true,
      rareza: 'epico',
    },
    {
      titulo: 'Top 3 en torneo local',
      detalle: 'Equipo de cinco, premio en efectivo.',
      categoria: 'Juego',
      fecha: '2025-02-22',
      desbloqueado: true,
      rareza: 'epico',
    },
    {
      titulo: 'PC armada a mano',
      detalle: 'Pieza por pieza, sin tutorial a la mitad.',
      categoria: 'Vida',
      fecha: '2024-01-10',
      desbloqueado: true,
      rareza: 'comun',
    },
    {
      titulo: 'Graduado',
      detalle: 'Terminé la carrera.',
      categoria: 'Vida',
      fecha: '2025-12-15',
      desbloqueado: true,
      rareza: 'raro',
    },
    {
      titulo: 'Radiant',
      detalle: 'Todavía no. Algún día.',
      categoria: 'Juego',
      desbloqueado: false,
      rareza: 'legendario',
    },
  ],
  misiones: [
    { titulo: 'Llegar a Immortal 3', actual: 120, meta: 300, unidad: 'RR' },
    { titulo: 'Monitor OLED', actual: 2100, meta: 3000, unidad: 'S/' },
    { titulo: 'Correr 10 km', actual: 3, meta: 10, unidad: 'km' },
    { titulo: 'Un video por mes', actual: 10, meta: 12, unidad: 'videos' },
  ],
  galeria: [
    { titulo: 'El setup a las 3 a. m.', categoria: 'Setup', proporcion: '4/5' },
    { titulo: 'Mi gato juzgándome', categoria: 'Random', proporcion: '1/1' },
    { titulo: 'Final del torneo', categoria: 'Juego', proporcion: '3/2' },
    { titulo: 'Comida post-ranked', categoria: 'Random', proporcion: '4/5' },
    { titulo: 'Teclado nuevo', categoria: 'Setup', proporcion: '1/1' },
    {
      titulo: 'Atardecer en la Costa Verde',
      categoria: 'Random',
      proporcion: '3/2',
    },
  ],
  tienda: [
    {
      nombre: 'Mouse gamer 80 g',
      condicion: 'Usado · 6 meses',
      detalle: 'Con caja y cable original.',
      estado: 'disponible',
      precioCentimos: 18000,
    },
    {
      nombre: 'Monitor 24" 144 Hz',
      condicion: 'Usado · impecable',
      detalle: 'Sin píxeles muertos.',
      estado: 'reservado',
      precioCentimos: 52000,
    },
    {
      nombre: 'Set de keycaps PBT',
      condicion: 'Nuevo · sellado',
      detalle: 'Perfil cherry, 129 teclas.',
      estado: 'disponible',
      precioCentimos: 9500,
    },
    {
      nombre: 'Silla gamer',
      condicion: 'Usada',
      detalle: 'Reclinable, apoyabrazos 3D.',
      estado: 'vendido',
      precioCentimos: 30000,
    },
    {
      nombre: 'Audífonos in-ear',
      condicion: 'Nuevo',
      detalle: 'Tres tamaños de almohadilla.',
      estado: 'disponible',
      precioCentimos: 14000,
    },
  ],
  redes: [
    { red: 'Instagram', usuario: '@zero', url: 'https://instagram.com/' },
    { red: 'TikTok', usuario: '@zero.clips', url: 'https://www.tiktok.com/' },
    { red: 'Twitch', usuario: 'zero_live', url: 'https://www.twitch.tv/' },
    { red: 'YouTube', usuario: 'Zero Clips', url: 'https://www.youtube.com/' },
    {
      red: 'Tracker',
      usuario: 'Stats de Valorant',
      url: 'https://tracker.gg/valorant',
    },
  ],
});
