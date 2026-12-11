import {
  BufferAttribute,
  type BufferGeometry,
  Shape,
  ShapeGeometry,
} from 'three';

/** Rectángulo de esquinas redondeadas centrado en el origen. */
export function rectRedondeado(
  ancho: number,
  alto: number,
  radio: number,
): Shape {
  const x = -ancho / 2;
  const y = -alto / 2;
  const s = new Shape();
  s.moveTo(x + radio, y);
  s.lineTo(x + ancho - radio, y);
  s.quadraticCurveTo(x + ancho, y, x + ancho, y + radio);
  s.lineTo(x + ancho, y + alto - radio);
  s.quadraticCurveTo(x + ancho, y + alto, x + ancho - radio, y + alto);
  s.lineTo(x + radio, y + alto);
  s.quadraticCurveTo(x, y + alto, x, y + alto - radio);
  s.lineTo(x, y + radio);
  s.quadraticCurveTo(x, y, x + radio, y);
  return s;
}

/** Cara plana de una forma con UV normalizadas de 0 a 1, para poner una textura entera. */
export function caraConUV(
  forma: Shape,
  ancho: number,
  alto: number,
  segmentos = 8,
): BufferGeometry {
  const g = new ShapeGeometry(forma, segmentos);
  const pos = g.getAttribute('position');
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i += 1) {
    uv[i * 2] = pos.getX(i) / ancho + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / alto + 0.5;
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  return g;
}

/** Hexágono regular apuntando hacia arriba. */
export function hexagono(radio: number): Shape {
  const s = new Shape();
  for (let i = 0; i < 6; i += 1) {
    const a = Math.PI / 2 + (i * Math.PI) / 3;
    const px = Math.cos(a) * radio;
    const py = Math.sin(a) * radio;
    if (i === 0) s.moveTo(px, py);
    else s.lineTo(px, py);
  }
  s.closePath();
  return s;
}

/** Galón (chevron) apuntando hacia arriba, para marcar la división del rango. */
export function galon(ancho: number, grosor: number): Shape {
  const m = ancho / 2;
  const s = new Shape();
  s.moveTo(-m, 0);
  s.lineTo(0, m * 0.62);
  s.lineTo(m, 0);
  s.lineTo(m, -grosor);
  s.lineTo(0, m * 0.62 - grosor);
  s.lineTo(-m, -grosor);
  s.closePath();
  return s;
}
