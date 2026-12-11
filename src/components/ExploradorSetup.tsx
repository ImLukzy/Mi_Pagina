import { useState } from 'react';
import { DiagramaSetup, LLAMADAS } from './DiagramaSetup';

interface Pieza {
  id: string;
  pieza: string;
  modelo: string;
  detalle: string;
}

/** Despiece del setup: las llamadas del dibujo y la tabla de especificaciones se eligen juntas. */
export default function ExploradorSetup({ piezas }: { piezas: Pieza[] }) {
  const [activo, setActivo] = useState(piezas[0]?.id);
  const actual = piezas.find((p) => p.id === activo) ?? piezas[0];
  const numero = (id: string) => piezas.findIndex((p) => p.id === id) + 1;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="relative text-rosado lg:col-span-7">
        <DiagramaSetup activo={activo} />
        {piezas
          .filter((p) => LLAMADAS[p.id])
          .map((p) => {
            const pos = LLAMADAS[p.id] as { x: number; y: number };
            const on = p.id === activo;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                aria-label={p.pieza}
                onClick={() => setActivo(p.id)}
                className={`dato absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-[1.5px] text-sm font-semibold transition-[background-color,color,transform] duration-200 hover:scale-110 ${
                  on
                    ? 'border-tinta bg-tinta text-impresion'
                    : 'border-impresion bg-carmesi text-impresion'
                }`}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                {numero(p.id)}
              </button>
            );
          })}
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
        <ol className="flex flex-col">
          {piezas.map((p, i) => {
            const on = p.id === activo;
            return (
              <li
                key={p.id}
                className="border-t-[1.5px] border-dashed border-rosado/50 last:border-b-[1.5px]"
              >
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActivo(p.id)}
                  className={`grid w-full cursor-pointer grid-cols-[2rem_1fr] items-baseline gap-x-3 py-3.5 text-left transition-colors sm:grid-cols-[2rem_7rem_1fr] ${
                    on
                      ? 'bg-carmesi-hondo text-impresion'
                      : 'text-rosado hover:text-impresion'
                  }`}
                >
                  <span className="dato text-sm">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-semibold">{p.pieza}</span>
                  <span className="dato col-start-2 text-sm sm:col-start-auto">
                    {p.modelo}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        {actual && (
          <p
            aria-live="polite"
            className="max-w-[42ch] text-lg text-pretty text-impresion"
          >
            <strong className="font-semibold underline decoration-2 underline-offset-4">
              {actual.pieza}.
            </strong>{' '}
            {actual.detalle}
          </p>
        )}
      </div>
    </div>
  );
}
