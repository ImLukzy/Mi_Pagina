import {
  BoxGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
} from 'three';
import { crearLienzo, limitar, salidaExpo } from './base';
import { caraConUV, rectRedondeado } from './formas';
import {
  anverso,
  type DatosTarjeta,
  fuentesListas,
  interiorTapa,
  reverso,
  sombra,
} from './texturas';

/** Medidas de la caja (unidades de escena) y de la tarjeta (proporción de naipe). */
const ANCHO = 1.5;
const FONDO = 1.9;
const ALTO = 0.32;
const PARED = 0.035;
const TARJETA = { ancho: 1, alto: 1.4, radio: 0.06, grosor: 0.018 };
const APERTURA = -1.86;
const INTRO = 1.6;

const carton = new MeshStandardMaterial({
  color: 0x151112,
  roughness: 0.82,
  metalness: 0,
});
const espuma = new MeshStandardMaterial({ color: 0x1e1a1b, roughness: 1 });
const hueco = new MeshStandardMaterial({ color: 0x090707, roughness: 1 });

function pared(
  ancho: number,
  alto: number,
  fondo: number,
  x: number,
  y: number,
  z: number,
): Mesh {
  const m = new Mesh(new BoxGeometry(ancho, alto, fondo), carton);
  m.position.set(x, y, z);
  return m;
}

function construirBase(): Group {
  const g = new Group();
  g.add(pared(ANCHO, PARED, FONDO, 0, PARED / 2, 0));
  g.add(pared(ANCHO, ALTO, PARED, 0, ALTO / 2, FONDO / 2 - PARED / 2));
  g.add(pared(ANCHO, ALTO, PARED, 0, ALTO / 2, -FONDO / 2 + PARED / 2));
  g.add(pared(PARED, ALTO, FONDO, ANCHO / 2 - PARED / 2, ALTO / 2, 0));
  g.add(pared(PARED, ALTO, FONDO, -ANCHO / 2 + PARED / 2, ALTO / 2, 0));

  const relleno = new Mesh(
    new BoxGeometry(ANCHO - PARED * 2, ALTO - 0.06, FONDO - PARED * 2),
    espuma,
  );
  relleno.position.y = (ALTO - 0.06) / 2;
  g.add(relleno);

  const troquel = new Mesh(
    caraConUV(rectRedondeado(TARJETA.ancho * 1.04, 0.5, 0.04), 1, 1),
    hueco,
  );
  troquel.rotation.x = -Math.PI / 2;
  troquel.position.set(0, ALTO - 0.059, 0.1);
  g.add(troquel);
  return g;
}

function construirTapa(
  datos: DatosTarjeta,
  renderer: Parameters<typeof interiorTapa>[2],
): Group {
  const bisagra = new Group();
  bisagra.position.set(0, ALTO, -FONDO / 2);
  const tapa = new Mesh(
    new BoxGeometry(ANCHO + 0.02, 0.03, FONDO + 0.02),
    carton,
  );
  tapa.position.set(0, 0.015, FONDO / 2);
  bisagra.add(tapa);

  const impresa = new Mesh(
    new PlaneGeometry(ANCHO * 0.96, FONDO * 0.96),
    new MeshStandardMaterial({
      map: interiorTapa(datos.alias, datos.serie, renderer),
      roughness: 0.9,
    }),
  );
  impresa.rotation.x = Math.PI / 2;
  impresa.position.set(0, -0.001, FONDO / 2);
  bisagra.add(impresa);
  return bisagra;
}

function construirTarjeta(
  datos: DatosTarjeta,
  renderer: Parameters<typeof anverso>[1],
): Group {
  const { ancho, alto, radio, grosor } = TARJETA;
  const forma = rectRedondeado(ancho, alto, radio);
  const g = new Group();

  const canto = new Mesh(
    new ExtrudeGeometry(forma, {
      depth: grosor,
      bevelEnabled: false,
      curveSegments: 8,
    }),
    new MeshStandardMaterial({ color: 0x0c0a0a, roughness: 0.5 }),
  );
  canto.position.z = -grosor / 2;
  g.add(canto);

  const foil = {
    roughness: 0.3,
    metalness: 0.15,
    clearcoat: 0.9,
    clearcoatRoughness: 0.22,
    iridescence: 0.6,
    iridescenceIOR: 1.55,
    iridescenceThicknessRange: [160, 520] as [number, number],
  };
  const frente = new Mesh(
    caraConUV(forma, ancho, alto),
    new MeshPhysicalMaterial({ map: anverso(datos, renderer), ...foil }),
  );
  frente.position.z = grosor / 2 + 0.0005;
  g.add(frente);

  const dorso = new Mesh(
    caraConUV(forma, ancho, alto),
    new MeshPhysicalMaterial({ map: reverso(datos, renderer), ...foil }),
  );
  dorso.rotation.y = Math.PI;
  dorso.position.z = -grosor / 2 - 0.0005;
  g.add(dorso);
  return g;
}

/** Monta la caja abierta con la tarjeta del jugador en el lienzo del hero. */
export async function montarCaja(
  canvas: HTMLCanvasElement,
  datos: DatosTarjeta,
  hero: HTMLElement,
): Promise<void> {
  await fuentesListas();

  const estado = {
    inclX: 0,
    inclY: 0,
    metaX: 0,
    metaY: 0,
    arrastre: 0,
    scroll: 0,
  };

  const lienzo = crearLienzo(canvas, {
    fov: 30,
    encuadrar(camara, aspecto) {
      const lejos = aspecto < 1 ? 1 / aspecto ** 0.55 : 1;
      camara.position.set(1.55 * lejos, 1.85 * lejos, 4.4 * lejos);
      camara.lookAt(0, 0.82, 0);
    },
    paso(t, dt) {
      const p = lienzo.reducido ? 1 : limitar(t / INTRO);
      tapa.rotation.x = APERTURA * salidaExpo(p);
      const subida = lienzo.reducido
        ? 1
        : salidaExpo(limitar((t - 0.35) / (INTRO - 0.2)));
      const flote = lienzo.reducido ? 0 : Math.sin(t * 1.1) * 0.018;
      soporte.position.y = 0.22 + subida * 0.86 + flote;

      const k = 1 - 0.0008 ** dt;
      estado.inclX += (estado.metaX - estado.inclX) * k;
      estado.inclY += (estado.metaY - estado.inclY) * k;
      tarjeta.rotation.x = -0.12 + estado.inclX;
      tarjeta.rotation.y =
        -0.32 + estado.inclY + estado.arrastre + estado.scroll * Math.PI;

      const quieto =
        Math.abs(estado.metaX - estado.inclX) +
          Math.abs(estado.metaY - estado.inclY) <
        0.0005;
      return !lienzo.reducido || t < INTRO || !quieto;
    },
  });

  const { escena, renderer } = lienzo;
  escena.add(new HemisphereLight(0xffffff, 0x3a0408, 0.6));
  const clave = new DirectionalLight(0xffffff, 2.4);
  clave.position.set(2.5, 4.5, 3.5);
  escena.add(clave);
  const contra = new DirectionalLight(0xff5b60, 1.4);
  contra.position.set(-3, 2, -2.5);
  escena.add(contra);

  const piso = new Mesh(
    new PlaneGeometry(ANCHO * 1.6, FONDO * 3.2),
    new MeshBasicMaterial({
      map: sombra(renderer),
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
    }),
  );
  piso.rotation.x = -Math.PI / 2;
  piso.position.y = -0.001;
  escena.add(piso);

  const caja = new Group();
  caja.rotation.y = -0.18;
  caja.add(construirBase());
  const tapa = construirTapa(datos, renderer);
  caja.add(tapa);
  const soporte = new Group();
  soporte.position.z = 0.1;
  const tarjeta = construirTarjeta(datos, renderer);
  soporte.add(tarjeta);
  caja.add(soporte);
  escena.add(caja);

  const fino = matchMedia('(pointer: fine)').matches;
  if (!lienzo.reducido && fino) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      estado.metaY = ((e.clientX - r.left) / r.width - 0.5) * 0.7;
      estado.metaX = ((e.clientY - r.top) / r.height - 0.5) * 0.35;
      lienzo.pedirCuadro();
    });
    hero.addEventListener('pointerleave', () => {
      estado.metaX = 0;
      estado.metaY = 0;
    });
  }

  // En el móvil: arrastrar en horizontal gira la tarjeta (el scroll vertical sigue libre).
  let origen: number | null = null;
  let base = 0;
  canvas.addEventListener('pointerdown', (e) => {
    origen = e.clientX;
    base = estado.arrastre;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (origen === null || e.pointerType === 'mouse') return;
    estado.arrastre =
      base + ((e.clientX - origen) / canvas.clientWidth) * Math.PI;
    lienzo.pedirCuadro();
  });
  const soltar = (): void => {
    origen = null;
  };
  canvas.addEventListener('pointerup', soltar);
  canvas.addEventListener('pointercancel', soltar);

  if (!lienzo.reducido) {
    const alScroll = (): void => {
      const r = hero.getBoundingClientRect();
      estado.scroll = limitar(-r.top / (r.height * 0.75));
      lienzo.pedirCuadro();
    };
    addEventListener('scroll', alScroll, { passive: true });
    alScroll();
  }

  lienzo.pedirCuadro();
  canvas.dataset.listo = '';
}
