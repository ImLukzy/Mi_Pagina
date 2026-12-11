import {
  ACESFilmicToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface Lienzo {
  renderer: WebGLRenderer;
  escena: Scene;
  camara: PerspectiveCamera;
  reducido: boolean;
  /** Pide un cuadro más (por ejemplo al hacer scroll con el bucle detenido). */
  pedirCuadro: () => void;
  destruir: () => void;
}

export interface OpcionesLienzo {
  fov: number;
  /** Ajusta la cámara al tamaño del lienzo; recibe ancho / alto. */
  encuadrar: (camara: PerspectiveCamera, aspecto: number) => void;
  /** Un paso de animación. Devuelve true mientras quiera más cuadros seguidos. */
  paso: (t: number, dt: number) => boolean;
}

/**
 * Renderer con entorno de estudio, tamaño ligado al contenedor y un bucle
 * que solo corre mientras el lienzo está en pantalla y la pestaña visible.
 */
export function crearLienzo(
  canvas: HTMLCanvasElement,
  opciones: OpcionesLienzo,
): Lienzo {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const movil = matchMedia('(pointer: coarse)').matches;

  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, movil ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const escena = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const entorno = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  escena.environment = entorno;
  escena.environmentIntensity = 0.85;
  pmrem.dispose();

  const camara = new PerspectiveCamera(opciones.fov, 1, 0.1, 50);

  let visible = false;
  let corriendo = false;
  let ultimo = 0;
  let inicio = 0;
  let pendiente = false;

  function ajustar(): void {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    opciones.encuadrar(camara, w / h);
    camara.updateProjectionMatrix();
  }

  function cuadro(ahora: number): void {
    if (!inicio) inicio = ahora;
    const dt = Math.min(0.05, (ahora - (ultimo || ahora)) / 1000);
    ultimo = ahora;
    const seguir = opciones.paso((ahora - inicio) / 1000, dt);
    renderer.render(escena, camara);
    pendiente = false;
    if (seguir && visible && !document.hidden) {
      requestAnimationFrame(cuadro);
    } else {
      corriendo = false;
      ultimo = 0;
    }
  }

  function arrancar(): void {
    if (corriendo) return;
    corriendo = true;
    requestAnimationFrame(cuadro);
  }

  function pedirCuadro(): void {
    if (corriendo || pendiente) return;
    pendiente = true;
    arrancar();
  }

  const observador = new IntersectionObserver(
    ([entrada]) => {
      visible = Boolean(entrada?.isIntersecting);
      if (visible) arrancar();
    },
    { rootMargin: '120px' },
  );
  observador.observe(canvas);

  const redimension = new ResizeObserver(() => {
    ajustar();
    pedirCuadro();
  });
  redimension.observe(canvas);

  const alCambiarPestana = (): void => {
    if (!document.hidden && visible) arrancar();
  };
  document.addEventListener('visibilitychange', alCambiarPestana);

  ajustar();

  return {
    renderer,
    escena,
    camara,
    reducido,
    pedirCuadro,
    destruir() {
      observador.disconnect();
      redimension.disconnect();
      document.removeEventListener('visibilitychange', alCambiarPestana);
      entorno.dispose();
      renderer.dispose();
    },
  };
}

/** Ease-out exponencial: arranque firme, asentamiento largo (bisagras con peso). */
export function salidaExpo(x: number): number {
  return x >= 1 ? 1 : 1 - 2 ** (-10 * Math.max(0, x));
}

export function limitar(x: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, x));
}
