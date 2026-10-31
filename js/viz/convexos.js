/* ============================================================
   viz/convexos.js — Hahn–Banach geométrico en el plano

     minkowski   el funcional de Minkowski de un convexo C con 0 en su
                 interior: p(x) = ínf{t > 0 : x ∈ tC}, sus niveles
                 {p = t} (copias de C), la cota p(x) ≤ ‖x‖/r y C = {p < 1};
     separacion  un hiperplano entre un punto y un convexo cerrado
                 (Cor 3.8), entre dos convexos cerrados, uno compacto, con
                 una banda (Cor 3.9), y dónde falla: dos cerrados disjuntos
                 a distancia 0 no se separan estrictamente.

   Los convexos son polígonos dados por sus vértices (en sentido
   antihorario). El modelo —la galga como máximo de cocientes, la
   proyección sobre un polígono, la distancia entre polígonos— está en
   funciones puras que prueba pruebas/probar_figuras.py.
   ============================================================ */

import { clamp, fmt, linea, poligono, seg, circ, texto } from './util.js';

/* ------------------------------------------------------------ el modelo */

/** Los semiplanos a·x ≤ b de un polígono convexo (vértices antihorarios). */
export function semiplanos(V) {
  const H = [];
  for (let i = 0; i < V.length; i++) {
    const [x1, y1] = V[i], [x2, y2] = V[(i + 1) % V.length];
    const a = [y2 - y1, x1 - x2];             // normal exterior (antihorario)
    H.push({ a, b: a[0] * x1 + a[1] * y1 });
  }
  return H;
}

/** El funcional de Minkowski de un polígono con 0 en su interior: máx_i (a_i·x)/b_i, y 0 como mínimo. */
export function galga(V, x) {
  let m = 0;
  for (const { a, b } of semiplanos(V)) m = Math.max(m, (a[0] * x[0] + a[1] * x[1]) / b);
  return m;
}

/** El radio de la mayor bola centrada en 0 dentro del polígono: mín_i b_i/‖a_i‖. */
export function radioInterior(V) {
  return Math.min(...semiplanos(V).map(({ a, b }) => b / Math.hypot(a[0], a[1])));
}

function proySeg(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = dx * dx + dy * dy;
  const t = L ? clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L, 0, 1) : 0;
  return [a[0] + t * dx, a[1] + t * dy];
}

export function dentro(V, x) {
  return semiplanos(V).every(({ a, b }) => a[0] * x[0] + a[1] * x[1] <= b + 1e-12);
}

/** El punto del polígono más cercano a x (euclidiano) y su distancia. */
export function proyeccion(V, x) {
  if (dentro(V, x)) return { punto: x.slice(), d: 0 };
  let mejor = null;
  for (let i = 0; i < V.length; i++) {
    const q = proySeg(x, V[i], V[(i + 1) % V.length]);
    const d = Math.hypot(x[0] - q[0], x[1] - q[1]);
    if (!mejor || d < mejor.d) mejor = { punto: q, d };
  }
  return mejor;
}

function cortan(s1, s2) {
  const o = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const d1 = o(s1[0], s1[1], s2[0]), d2 = o(s1[0], s1[1], s2[1]);
  const d3 = o(s2[0], s2[1], s1[0]), d4 = o(s2[0], s2[1], s1[1]);
  return d1 * d2 < 0 && d3 * d4 < 0;
}

/** La distancia entre dos polígonos convexos y el par más cercano (0 si se cortan). */
export function distanciaPoligonos(A, B) {
  for (let i = 0; i < A.length; i++) {
    if (dentro(B, A[i])) return { d: 0, a: A[i], b: A[i] };
  }
  for (let j = 0; j < B.length; j++) {
    if (dentro(A, B[j])) return { d: 0, a: B[j], b: B[j] };
  }
  for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) {
    if (cortan([A[i], A[(i + 1) % A.length]], [B[j], B[(j + 1) % B.length]])) return { d: 0, a: A[i], b: B[j] };
  }
  let mejor = null;
  const prueba = (p, P, deA) => {
    for (let k = 0; k < P.length; k++) {
      const q = proySeg(p, P[k], P[(k + 1) % P.length]);
      const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
      if (!mejor || d < mejor.d) mejor = deA ? { d, a: p, b: q } : { d, a: q, b: p };
    }
  };
  A.forEach(p => prueba(p, B, true));
  B.forEach(p => prueba(p, A, false));
  return mejor;
}

/**
 * El hiperplano que separa estrictamente dos polígonos disjuntos: el
 * mediador del par más cercano. Devuelve la normal unitaria n (de A hacia
 * B) y α, β: sup_A ⟨n,·⟩ = α < β = inf_B ⟨n,·⟩, con β − α = distancia.
 */
export function separador(A, B) {
  const r = distanciaPoligonos(A, B);
  if (!r || r.d <= 1e-12) return null;
  const n = [(r.b[0] - r.a[0]) / r.d, (r.b[1] - r.a[1]) / r.d];
  const alfa = Math.max(...A.map(v => n[0] * v[0] + n[1] * v[1]));
  const beta = Math.min(...B.map(v => n[0] * v[0] + n[1] * v[1]));
  return { n, alfa, beta, d: r.d, a: r.a, b: r.b };
}

export const FORMAS = {
  hexagono: [[1, -0.35], [1.15, 0.45], [0.35, 1.05], [-0.7, 0.85], [-1.1, -0.1], [-0.45, -0.85]],
  triangulo: [[1.25, -0.6], [-0.3, 1.2], [-0.9, -0.75]],
  ovalo: Array.from({ length: 28 }, (_, k) => {
    const t = (k / 28) * 2 * Math.PI;
    return [0.25 + 1.05 * Math.cos(t), 0.15 + 0.7 * Math.sin(t)];
  })
};

/* ------------------------------------------------------------ dibujo */

function cuadrado(caja, R, c = [0, 0]) {
  const lado = Math.min(caja.w, caja.h);
  const x0 = caja.x + (caja.w - lado) / 2, y0 = caja.y + (caja.h - lado) / 2;
  const k = lado / (2 * R);
  return {
    R, x0, y0, k,
    sx: v => x0 + (v - c[0] + R) * k,
    sy: v => y0 + (R - (v - c[1])) * k,
    ix: px => (px - x0) / k - R + c[0],
    iy: py => R - (py - y0) / k + c[1]
  };
}

const cam = (P, pts) => pts.map(([x, y]) => [P.sx(x), P.sy(y)]);
const cerrado = pts => pts.concat([pts[0]]);

/* ---------------------------------------------- el funcional de Minkowski */

function geomMk(ctx) { return cuadrado({ x: 10, y: 10, w: ctx.w - 20, h: ctx.h - 20 }, 2.4); }

export const minkowski = {
  alt: 'Un convexo C que contiene al origen, sus dilatados tC y un punto x: la galga p(x) es el factor por el que hay que agrandar C para alcanzar x.',
  proporcion: 0.72, altoMin: 300, altoMax: 520,
  inicial: () => ({ forma: 'hexagono', x: 1.5, y: 1.1 }),
  controles: [
    { id: 'forma', tipo: 'opciones', etq: 'Convexo', opciones: [['hexagono', 'hexágono'], ['triangulo', 'triángulo'], ['ovalo', 'óvalo']] }
  ],
  arrastre: {
    inicio: (e, x, y, ctx) => { const P = geomMk(ctx); return Math.hypot(x - P.sx(e.x), y - P.sy(e.y)) < 30; },
    mover(e, x, y, ctx) { const P = geomMk(ctx); e.x = clamp(P.ix(x), -2.3, 2.3); e.y = clamp(P.iy(y), -2.3, 2.3); }
  },
  dibujar(e, ctx) {
    const P = geomMk(ctx);
    const V = FORMAS[e.forma] || FORMAS.hexagono;
    const x = [e.x, e.y];
    const pv = galga(V, x);
    const r = radioInterior(V);
    let s = seg(P.sx(-2.4), P.sy(0), P.sx(2.4), P.sy(0), 'fg-eje-fino') + seg(P.sx(0), P.sy(-2.4), P.sx(0), P.sy(2.4), 'fg-eje-fino');
    [2, 1.5, 0.5].forEach(t => { s += linea(cerrado(cam(P, V.map(([a, b]) => [t * a, t * b]))), 'fg-c4 fg-fino fg-punteado'); });
    s += poligono(cam(P, V), 'fg-a2') + linea(cerrado(cam(P, V)), 'fg-c4');
    const bola = Array.from({ length: 60 }, (_, k) => [r * Math.cos(k / 60 * 2 * Math.PI), r * Math.sin(k / 60 * 2 * Math.PI)]);
    s += linea(cerrado(cam(P, bola)), 'fg-g');
    if (pv > 1e-9) {
      const bx = [x[0] / pv, x[1] / pv];
      s += seg(P.sx(0), P.sy(0), P.sx(x[0] * 1.15), P.sy(x[1] * 1.15), 'fg-rayo');
      s += linea(cerrado(cam(P, V.map(([a, b]) => [pv * a, pv * b]))), 'fg-c2 fg-fino');
      s += circ(P.sx(bx[0]), P.sy(bx[1]), 5, 'fg-pv');
      s += texto(P.sx(bx[0]) + 8, P.sy(bx[1]) + 16, 'x / p(x)', 'fg-tv');
    }
    s += circ(P.sx(0), P.sy(0), 3, 'fg-lleno');
    s += circ(P.sx(x[0]), P.sy(x[1]), 7, 'fg-pt fg-asa') + circ(P.sx(x[0]), P.sy(x[1]), 13, 'fg-anillo');
    s += texto(P.sx(x[0]) + 12, P.sy(x[1]) - 10, 'x', 'fg-to');
    s += texto(P.sx(V[1][0]) + 6, P.sy(V[1][1]) - 6, 'C', 'fg-ta');
    const nx = Math.hypot(x[0], x[1]);
    return {
      svg: s,
      lecturas: [
        ['p(x)', fmt(pv, 3), 'v'],
        ['‖x‖ / r', fmt(nx / r, 3)],
        ['¿x ∈ C?', pv < 1 ? 'sí: p(x) < 1' : pv === 1 ? 'en el borde' : 'no: p(x) > 1', pv < 1 ? 'a' : 'x']
      ]
    };
  }
};

/* ---------------------------------------------- la separación */

function geomSep(ctx) { return cuadrado({ x: 10, y: 10, w: ctx.w - 20, h: ctx.h - 20 }, 2.6, [0.3, 0]); }

const K0 = [[-1.6, -0.9], [0.2, -1.2], [0.8, 0.1], [-0.2, 1.1], [-1.5, 0.6]];
const B0 = [[0, 0], [0.75, -0.25], [0.95, 0.45], [0.25, 0.75]];

function recta(P, n, v) {
  const R = 4;
  if (Math.abs(n[1]) > Math.abs(n[0])) return [[-R, (v + R * n[0]) / n[1]], [R, (v - R * n[0]) / n[1]]];
  return [[(v + R * n[1]) / n[0], -R], [(v - R * n[1]) / n[0], R]];
}

export const separacion = {
  alt: 'Convexos en el plano y el hiperplano que los separa, con la banda entre ellos; y el caso de dos cerrados a distancia cero, que no se separan estrictamente.',
  proporcion: 0.7, altoMin: 300, altoMax: 520,
  inicial: () => ({ modo: 'punto', x: 1.7, y: 1.2 }),
  controles: [
    { id: 'modo', tipo: 'opciones', etq: 'Caso', opciones: [['punto', 'punto y convexo'], ['dos', 'dos convexos'], ['falla', 'dónde falla']] }
  ],
  alCambiar(e, id) { if (id === 'modo') { if (e.modo === 'dos') { e.x = 1.1; e.y = 0.2; } else if (e.modo === 'punto') { e.x = 1.7; e.y = 1.2; } } },
  arrastre: {
    inicio: (e, x, y, ctx) => {
      if (e.modo === 'falla') return false;
      const P = geomSep(ctx);
      if (e.modo === 'punto') return Math.hypot(x - P.sx(e.x), y - P.sy(e.y)) < 30;
      const cB = B0.reduce((t, v) => [t[0] + v[0] / B0.length, t[1] + v[1] / B0.length], [0, 0]);
      return Math.hypot(x - P.sx(e.x + cB[0]), y - P.sy(e.y + cB[1])) < 45;
    },
    mover(e, x, y, ctx) {
      const P = geomSep(ctx);
      if (e.modo === 'punto') { e.x = clamp(P.ix(x), -2.2, 2.8); e.y = clamp(P.iy(y), -2.4, 2.4); return; }
      const cB = B0.reduce((t, v) => [t[0] + v[0] / B0.length, t[1] + v[1] / B0.length], [0, 0]);
      e.x = clamp(P.ix(x) - cB[0], -2.4, 2.4); e.y = clamp(P.iy(y) - cB[1], -2.4, 2.4);
    }
  },
  dibujar(e, ctx) {
    const P = geomSep(ctx);
    let s = '';
    if (e.modo === 'falla') {
      /* A = {x > 0, y ≥ 1/x} y B = {y ≤ 0}: cerrados, convexos, disjuntos, a distancia 0. */
      const curva = [];
      for (let i = 0; i <= 80; i++) { const t = 0.38 + i * (2.8 - 0.38) / 80; curva.push([t, 1 / t]); }
      const A = [[0.38, 2.6]].concat(curva, [[2.9, 2.6]]);
      s += poligono(cam(P, A), 'fg-a2') + linea(cam(P, curva), 'fg-c4');
      s += poligono(cam(P, [[-2.3, 0], [2.9, 0], [2.9, -2.3], [-2.3, -2.3]]), 'fg-a4');
      s += seg(P.sx(-2.3), P.sy(0), P.sx(2.9), P.sy(0), 'fg-c2');
      s += texto(P.sx(1.4), P.sy(1.35), 'A = {y ≥ 1/x}', 'fg-ta') + texto(P.sx(-1.9), P.sy(-0.9), 'B = {y ≤ 0}', 'fg-t');
      s += texto(P.sx(1.1), P.sy(0.15), 'el único separador: y = 0, sin banda', 'fg-tx');
      return {
        svg: s,
        lecturas: [
          ['dist(A, B)', '0 (no se alcanza)', 'x'],
          ['separación estricta', 'imposible: ninguno es compacto', 'x'],
          ['Cor 3.9', 'pide los dos cerrados y uno compacto']
        ]
      };
    }
    s += poligono(cam(P, K0), 'fg-a2') + linea(cerrado(cam(P, K0)), 'fg-c4');
    s += texto(P.sx(-1.2), P.sy(-0.2), 'K', 'fg-ta');
    if (e.modo === 'punto') {
      const x = [e.x, e.y];
      const pr = proyeccion(K0, x);
      if (pr.d > 1e-9) {
        const nn = [(x[0] - pr.punto[0]) / pr.d, (x[1] - pr.punto[1]) / pr.d];
        const alfa = Math.max(...K0.map(v => nn[0] * v[0] + nn[1] * v[1]));
        const beta = nn[0] * x[0] + nn[1] * x[1];
        const banda = [recta(P, nn, alfa), recta(P, nn, beta)];
        s += poligono(cam(P, [banda[0][0], banda[0][1], banda[1][1], banda[1][0]]), 'fg-a3');
        const med = recta(P, nn, (alfa + beta) / 2);
        s += seg(P.sx(med[0][0]), P.sy(med[0][1]), P.sx(med[1][0]), P.sy(med[1][1]), 'fg-c2');
        s += seg(P.sx(x[0]), P.sy(x[1]), P.sx(pr.punto[0]), P.sy(pr.punto[1]), 'fg-g');
        s += circ(P.sx(pr.punto[0]), P.sy(pr.punto[1]), 4, 'fg-pv');
      }
      s += circ(P.sx(x[0]), P.sy(x[1]), 7, pr.d > 1e-9 ? 'fg-pt fg-asa' : 'fg-px fg-asa') + circ(P.sx(x[0]), P.sy(x[1]), 13, 'fg-anillo');
      s += texto(P.sx(x[0]) + 12, P.sy(x[1]) - 10, 'x_{0}', 'fg-to');
      return {
        svg: s,
        lecturas: pr.d > 1e-9
          ? [['dist(x₀, K)', fmt(pr.d, 3), 'v'], ['x*(x₀) − sup_{K} x*', fmt(pr.d, 3), 'v'], ['Cor 3.8', 'separación estricta']]
          : [['x₀ ∈ K', 'no hay nada que separar', 'x']]
      };
    }
    const B = B0.map(([a, b]) => [a + e.x, b + e.y]);
    const sp = separador(K0, B);
    s += poligono(cam(P, B), 'fg-a4') + linea(cerrado(cam(P, B)), 'fg-c1');
    const cB = B.reduce((t, v) => [t[0] + v[0] / B.length, t[1] + v[1] / B.length], [0, 0]);
    s += circ(P.sx(cB[0]), P.sy(cB[1]), 7, 'fg-pt fg-asa') + circ(P.sx(cB[0]), P.sy(cB[1]), 13, 'fg-anillo');
    s += texto(P.sx(cB[0]) + 12, P.sy(cB[1]) - 12, 'C (compacto)', 'fg-to');
    if (sp) {
      const banda = [recta(P, sp.n, sp.alfa), recta(P, sp.n, sp.beta)];
      s += poligono(cam(P, [banda[0][0], banda[0][1], banda[1][1], banda[1][0]]), 'fg-a3');
      const med = recta(P, sp.n, (sp.alfa + sp.beta) / 2);
      s += seg(P.sx(med[0][0]), P.sy(med[0][1]), P.sx(med[1][0]), P.sy(med[1][1]), 'fg-c2');
      s += seg(P.sx(sp.a[0]), P.sy(sp.a[1]), P.sx(sp.b[0]), P.sy(sp.b[1]), 'fg-g');
    }
    return {
      svg: s,
      lecturas: sp
        ? [['ancho de la banda', fmt(sp.d, 3), 'v'], ['α < β', `${fmt(sp.alfa, 2)} < ${fmt(sp.beta, 2)}`, 'v'], ['Cor 3.9', 'separación estricta']]
        : [['se cortan', 'ningún hiperplano los separa', 'x']]
    };
  }
};
