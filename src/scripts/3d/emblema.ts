import {
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
} from 'three';
import { crearLienzo } from './base';
import { galon, hexagono } from './formas';

/**
 * Emblema de rango: hexágono de acero con biseles y galones de esmalte carmesí,
 * uno por cada división. Es un objeto propio, no el emblema oficial del juego.
 */
export function montarEmblema(
  canvas: HTMLCanvasElement,
  division: number,
): void {
  const estado = { giro: 0, meta: 0, arrastre: 0 };

  const lienzo = crearLienzo(canvas, {
    fov: 28,
    encuadrar(camara) {
      camara.position.set(0, 0.15, 4.6);
      camara.lookAt(0, 0, 0);
    },
    paso(t, dt) {
      const k = 1 - 0.001 ** dt;
      estado.giro += (estado.meta - estado.giro) * k;
      const vaiven = lienzo.reducido ? 0 : Math.sin(t * 0.6) * 0.45;
      emblema.rotation.y = vaiven + estado.giro + estado.arrastre;
      emblema.rotation.x = lienzo.reducido ? 0 : Math.sin(t * 0.4) * 0.08;
      return !lienzo.reducido;
    },
  });

  const { escena } = lienzo;
  escena.add(new HemisphereLight(0xffffff, 0x2a0306, 0.5));
  const clave = new DirectionalLight(0xffffff, 2.6);
  clave.position.set(2, 3, 4);
  escena.add(clave);
  const contra = new DirectionalLight(0xff5b60, 2);
  contra.position.set(-3, -1, -2);
  escena.add(contra);

  const acero = new MeshPhysicalMaterial({
    color: 0xc9c3c4,
    metalness: 1,
    roughness: 0.28,
    clearcoat: 0.4,
  });
  const esmalte = new MeshPhysicalMaterial({
    color: 0xa3101a,
    metalness: 0.1,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const fondo = new MeshStandardMaterial({
    color: 0x141011,
    roughness: 0.6,
    metalness: 0.4,
  });

  const emblema = new Group();
  const exterior = new Mesh(
    new ExtrudeGeometry(hexagono(1), {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.07,
      bevelSegments: 4,
    }),
    acero,
  );
  exterior.position.z = -0.11;
  emblema.add(exterior);

  const interior = new Mesh(
    new ExtrudeGeometry(hexagono(0.74), {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    }),
    fondo,
  );
  interior.position.z = 0.12;
  emblema.add(interior);

  const n = Math.max(1, Math.min(3, division));
  for (let i = 0; i < n; i += 1) {
    const g = new Mesh(
      new ExtrudeGeometry(galon(0.9, 0.16), {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 2,
      }),
      esmalte,
    );
    g.position.set(0, -0.32 + i * 0.27 - (n - 1) * 0.02, 0.22);
    emblema.add(g);
  }
  escena.add(emblema);

  let origen: number | null = null;
  let base = 0;
  canvas.addEventListener('pointerdown', (e) => {
    origen = e.clientX;
    base = estado.arrastre;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (origen === null) return;
    estado.arrastre =
      base + ((e.clientX - origen) / canvas.clientWidth) * Math.PI * 1.5;
    lienzo.pedirCuadro();
  });
  const soltar = (): void => {
    origen = null;
  };
  canvas.addEventListener('pointerup', soltar);
  canvas.addEventListener('pointercancel', soltar);

  lienzo.pedirCuadro();
  canvas.dataset.listo = '';
}
