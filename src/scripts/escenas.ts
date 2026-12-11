/**
 * Carga Three.js solo cuando un lienzo 3D se acerca a la pantalla, para que el
 * texto de la página esté listo antes que el 3D. Sin WebGL se queda la versión impresa.
 */
import type { DatosTarjeta } from './3d/texturas';

function cuandoSeAcerque(el: Element, accion: () => void): void {
  const obs = new IntersectionObserver(
    (entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        obs.disconnect();
        accion();
      }
    },
    { rootMargin: '300px' },
  );
  obs.observe(el);
}

function webglDisponible(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'));
  } catch {
    return false;
  }
}

function iniciar(): void {
  if (!webglDisponible()) return;

  const caja = document.querySelector<HTMLCanvasElement>(
    'canvas[data-escena="caja"]',
  );
  const hero = document.getElementById('funda');
  if (caja && hero && caja.dataset.tarjeta) {
    const datos = JSON.parse(caja.dataset.tarjeta) as DatosTarjeta;
    cuandoSeAcerque(caja, () => {
      import('./3d/caja')
        .then(({ montarCaja }) => montarCaja(caja, datos, hero))
        .catch(() => {
          delete caja.dataset.listo;
        });
    });
  }

  const emblema = document.querySelector<HTMLCanvasElement>(
    'canvas[data-escena="emblema"]',
  );
  if (emblema) {
    const division = Number(emblema.dataset.division ?? '1');
    cuandoSeAcerque(emblema, () => {
      import('./3d/emblema')
        .then(({ montarEmblema }) => montarEmblema(emblema, division))
        .catch(() => {});
    });
  }
}

iniciar();
