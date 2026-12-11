/** Dibujo de línea del escritorio, como el despiece impreso en una caja. viewBox 800×520. */

/** Dónde va la llamada de cada pieza conocida, en % del dibujo. */
export const LLAMADAS: Record<string, { x: number; y: number }> = {
  monitor: { x: 47, y: 22 },
  pc: { x: 87, y: 40 },
  teclado: { x: 40, y: 75 },
  mouse: { x: 66, y: 77 },
  audifonos: { x: 13, y: 48 },
  pad: { x: 24, y: 88 },
};

export function DiagramaSetup({ activo }: { activo: string | undefined }) {
  const trazo = (id: string) =>
    id === activo ? 'var(--color-tinta)' : 'currentColor';
  return (
    <svg
      viewBox="0 0 800 520"
      className="block h-auto w-full"
      fill="none"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M20 400H780"
        stroke="currentColor"
        strokeDasharray="8 8"
        opacity="0.5"
      />
      <g stroke={trazo('monitor')}>
        <rect x="220" y="40" width="340" height="200" rx="8" />
        <rect x="236" y="56" width="308" height="168" rx="3" opacity="0.6" />
        <path d="M380 240v70M350 316h60l10 18h-80z" />
      </g>
      <g stroke={trazo('pc')}>
        <rect x="640" y="130" width="120" height="270" rx="10" />
        <path d="M660 150h80M660 168h80" opacity="0.6" />
        <circle cx="700" cy="230" r="26" />
        <circle cx="700" cy="310" r="26" />
        <circle cx="700" cy="230" r="8" opacity="0.6" />
        <circle cx="700" cy="310" r="8" opacity="0.6" />
      </g>
      <g stroke={trazo('pad')}>
        <rect x="80" y="420" width="560" height="74" rx="10" />
      </g>
      <g stroke={trazo('teclado')}>
        <rect x="190" y="372" width="260" height="62" rx="8" />
        <path
          d="M204 390h232M204 404h232M204 418h170"
          opacity="0.6"
          strokeDasharray="14 6"
        />
      </g>
      <g stroke={trazo('mouse')}>
        <path d="M520 380c0-14 11-24 24-24s24 10 24 24v34c0 14-11 24-24 24s-24-10-24-24z" />
        <path d="M544 356v26" opacity="0.6" />
      </g>
      <g stroke={trazo('audifonos')}>
        <path d="M70 330v-60a50 50 0 0 1 100 0v60" />
        <rect x="58" y="300" width="26" height="54" rx="10" />
        <rect x="156" y="300" width="26" height="54" rx="10" />
      </g>
    </svg>
  );
}
