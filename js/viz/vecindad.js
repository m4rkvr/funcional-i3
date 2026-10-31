/* ============================================================
   viz/vecindad.js — las vecindades débiles contienen subespacios

   Una vecindad débil básica de 0 es V = {x : |f_i(x)| < ε, i = 1…k}: la
   deciden k funcionales, y contiene entero el subespacio ⋂ Ker f_i, de
   codimensión ≤ k. En R³ se ve: con k = 1 es una losa (contiene un
   plano), con k = 2 un tubo (contiene una recta) y con k = 3 una caja
   acotada. En dimensión infinita nunca se llega a la caja: siempre queda
   un núcleo ≠ {0}, y por eso todo abierto débil contiene una recta y no
   es acotado (Prop 3.3).

   Se dibuja V ∩ [−1,1]³ como un poliedro (vértices por intersección de
   tres planos, caras por plano), en proyección ortográfica que se gira.
   El modelo es puro y lo prueba pruebas/probar_figuras.py.
   ============================================================ */

import { clamp, fmt, poligono, linea, seg, texto } from './util.js';

/* ------------------------------------------------------------ el modelo */

const norm = v => { const r = Math.hypot(v[0], v[1], v[2]); return [v[0] / r, v[1] / r, v[2] / r]; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export const FUNCIONALES = [norm([1, 0.25, 0.45]), norm([-0.2, 1, 0.15]), norm([0.35, -0.3, 1])];

/** Los planos a·x = b que acotan V_k ∩ [−1,1]³ (cada uno con su lado ≤). */
export function planos(k, eps) {
  const P = [];
  for (let j = 0; j < 3; j++) {
    const e = [0, 0, 0]; e[j] = 1;
    P.push({ a: e, b: 1 });
    P.push({ a: e.map(v => -v), b: 1 });
  }
  for (let i = 0; i < k; i++) {
    const f = FUNCIONALES[i];
    P.push({ a: f, b: eps, f: i });
    P.push({ a: f.map(v => -v), b: eps, f: i });
  }
  return P;
}

function resolver3(A, b) {
  const det = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const D = det(A);
  if (Math.abs(D) < 1e-10) return null;
  const x = [];
  for (let c = 0; c < 3; c++) {
    const M = A.map((fila, i) => fila.map((v, j) => (j === c ? b[i] : v)));
    x.push(det(M) / D);
  }
  return x;
}

/** Los vértices del poliedro V_k ∩ [−1,1]³. */
export function vertices(k, eps) {
  const P = planos(k, eps);
  const V = [];
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (let l = j + 1; l < P.length; l++) {
    const x = resolver3([P[i].a, P[j].a, P[l].a], [P[i].b, P[j].b, P[l].b]);
    if (!x) continue;
    if (!P.every(p => dot(p.a, x) <= p.b + 1e-9)) continue;
    if (V.some(v => Math.hypot(v[0] - x[0], v[1] - x[1], v[2] - x[2]) < 1e-7)) continue;
    V.push(x);
  }
  return V;
}

/** El subespacio que V_k contiene entero: su dimensión y una base. */
export function nucleoComun(k) {
  if (k === 0) return { dim: 3, base: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] };
  if (k === 1) {
    const f = FUNCIONALES[0];
    const u = norm(cruz(f, [0, 0, 1]));
    return { dim: 2, base: [u, norm(cruz(f, u))] };
  }
  if (k === 2) return { dim: 1, base: [norm(cruz(FUNCIONALES[0], FUNCIONALES[1]))] };
  return { dim: 0, base: [] };
}

/* ------------------------------------------------------------ dibujo */

function camara(giro, elev) {
  const cg = Math.cos(giro), sg = Math.sin(giro), ce = Math.cos(elev), se = Math.sin(elev);
  return p => {
    const x1 = cg * p[0] - sg * p[1], y1 = sg * p[0] + cg * p[1];
    return { X: x1, Y: ce * p[2] - se * y1, Z: se * p[2] + ce * y1 };
  };
}

function caras(k, eps, V) {
  const P = planos(k, eps);
  const out = [];
  P.forEach(p => {
    const en = V.filter(v => Math.abs(dot(p.a, v) - p.b) < 1e-7);
    if (en.length < 3) return;
    const c = en.reduce((t, v) => [t[0] + v[0] / en.length, t[1] + v[1] / en.length, t[2] + v[2] / en.length], [0, 0, 0]);
    const u = norm(Math.abs(p.a[0]) < 0.9 ? cruz(p.a, [1, 0, 0]) : cruz(p.a, [0, 1, 0]));
    const w = cruz(p.a, u);
    en.sort((a, b) => Math.atan2(dot([a[0] - c[0], a[1] - c[1], a[2] - c[2]], w), dot([a[0] - c[0], a[1] - c[1], a[2] - c[2]], u)) -
                      Math.atan2(dot([b[0] - c[0], b[1] - c[1], b[2] - c[2]], w), dot([b[0] - c[0], b[1] - c[1], b[2] - c[2]], u)));
    out.push({ pts: en, centro: c, funcional: p.f !== undefined });
  });
  return out;
}

export const vecindadDebil = {
  alt: 'En el cubo [−1,1]³, la vecindad débil básica que deciden k funcionales: una losa con k = 1, un tubo con k = 2 y una caja con k = 3, y el subespacio que contiene entero.',
  proporcion: 0.72, altoMin: 300, altoMax: 520,
  autoplay: true,
  inicial: () => ({ k: 1, giro: 0.7, eps: 0.3 }),
  controles: [
    { id: 'k', tipo: 'entero', etq: 'funcionales k', min: 1, max: 3 },
    { id: 'eps', tipo: 'rango', etq: 'ε', min: 0.12, max: 0.6, fmt: v => fmt(v, 2) },
    { id: 'giro', tipo: 'rango', etq: 'girar', min: -Math.PI, max: Math.PI, fmt: v => fmt(v * 180 / Math.PI, 0) + '°' }
  ],
  reproducir: { control: 'giro', desde: -Math.PI, hasta: Math.PI, seg: 14 },
  arrastre: {
    inicio: () => true,
    mover(e, x, y, ctx) {
      if (e._x0 === undefined) { e._x0 = x; e._g0 = e.giro; return; }
      e.giro = clamp(e._g0 + (x - e._x0) / (ctx.w / 4), -Math.PI, Math.PI);
    },
    fin(e) { delete e._x0; delete e._g0; }
  },
  dibujar(e, ctx) {
    const cam = camara(e.giro, 0.5);
    const esc = Math.min(ctx.w, ctx.h) * 0.27;
    const cx = ctx.w / 2, cy = ctx.h / 2 + 6;
    const pr = p => { const q = cam(p); return [cx + esc * q.X, cy - esc * q.Y, q.Z]; };
    let s = '';
    /* el cubo, en alambre fino */
    const C = [-1, 1];
    const aristas = [];
    C.forEach(a => C.forEach(b => {
      aristas.push([[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]]);
    }));
    aristas.forEach(([p, q]) => { const P1 = pr(p), P2 = pr(q); s += seg(P1[0], P1[1], P2[0], P2[1], 'fg-eje-fino'); });
    /* el poliedro: caras de atrás hacia adelante */
    const V = vertices(e.k, e.eps);
    const F = caras(e.k, e.eps, V).map(f => ({ ...f, z: cam(f.centro).Z })).sort((a, b) => a.z - b.z);
    F.forEach(f => {
      const pts = f.pts.map(p => pr(p).slice(0, 2));
      s += poligono(pts, f.funcional ? 'fg-a2' : 'fg-a4') + linea(pts.concat([pts[0]]), f.funcional ? 'fg-c4 fg-fino' : 'fg-c4 fg-fino fg-tenue');
    });
    /* el subespacio que contiene entero */
    const nc = nucleoComun(e.k);
    if (nc.dim === 1) {
      const u = nc.base[0];
      const t = 1 / Math.max(Math.abs(u[0]), Math.abs(u[1]), Math.abs(u[2]));
      const A = pr(u.map(v => -t * v)), B = pr(u.map(v => t * v));
      s += seg(A[0], A[1], B[0], B[1], 'fg-c2 fg-grueso');
    } else if (nc.dim === 2) {
      const [u, w] = nc.base;
      const ring = Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * 2 * Math.PI;
        const d = [Math.cos(a) * u[0] + Math.sin(a) * w[0], Math.cos(a) * u[1] + Math.sin(a) * w[1], Math.cos(a) * u[2] + Math.sin(a) * w[2]];
        const t = 1 / Math.max(Math.abs(d[0]), Math.abs(d[1]), Math.abs(d[2]));
        return pr(d.map(v => t * v)).slice(0, 2);
      });
      s += linea(ring.concat([ring[0]]), 'fg-c2 fg-punteado');
    }
    const O = pr([0, 0, 0]);
    s += `<circle class="fg-lleno" cx="${O[0]}" cy="${O[1]}" r="3.5"/>`;
    s += texto(12, 20, e.k === 3 ? 'k = 3: una caja acotada' : e.k === 2 ? 'k = 2: un tubo que contiene una recta' : 'k = 1: una losa que contiene un plano', e.k === 3 ? 'fg-t' : 'fg-tv');
    return {
      svg: s,
      lecturas: [
        ['funcionales que deciden V', String(e.k)],
        ['dim ⋂ Ker f_{i} (dentro de V)', String(nc.dim), nc.dim ? 'v' : 'c1'],
        ['¿acotada?', e.k === 3 ? 'en R³ sí; en dim. infinita nunca' : 'no: contiene un subespacio', e.k === 3 ? 'c1' : 'x']
      ]
    };
  }
};
