/* ============================================================
   viz/normas.js — la dualidad en el plano: bolas de ℓ^p en R²

   Cuatro figuras sobre (R², ‖·‖_p), donde todo se ve:
     bolasDuales   la bola de ℓ^p, la de ℓ^q y un funcional c: su norma
                   dual es el máximo de ⟨c,x⟩ en la bola, alcanzado en el
                   punto normante (o en una cara entera);
     extension     Cor 3.1 / Lema 3.2.A: las extensiones de igual norma de
                   un funcional definido en una recta son una CARA de la
                   bola dual: un punto si la norma es lisa, un segmento si
                   no lo es (ℓ¹ y ℓ^∞);
     distanciaDual H1(a) y H1(b): la distancia de x₀ a una recta, calculada
                   como mínimo (inflando la bola) y como máximo dual;
     unifConvexo   Teo 3.9 / H9: el módulo de convexidad δ(ε).

   Los modelos (normas, punto normante, cara expuesta, distancia, módulo)
   son funciones puras exportadas: pruebas/probar_figuras.py las coteja con
   las fórmulas del apunte.
   ============================================================ */

import { clamp, fmt, linea, poligono, seg, circ, texto } from './util.js';

const INF = Infinity;

/* ------------------------------------------------------------ el modelo */

/** p a partir del deslizador u = 1/p ∈ [0, 1] (u = 0 es p = ∞). */
export function pDe(u) { return u <= 1e-9 ? INF : 1 / u; }

/** El exponente conjugado: 1/p + 1/q = 1. */
export function conjugado(p) {
  if (p === 1) return INF;
  if (p === INF) return 1;
  return p / (p - 1);
}

/** ‖(x, y)‖_p. */
export function normaP(x, y, p) {
  const a = Math.abs(x), b = Math.abs(y);
  if (p === INF) return Math.max(a, b);
  if (p === 1) return a + b;
  const m = Math.max(a, b);
  if (m === 0) return 0;
  return m * Math.pow(Math.pow(a / m, p) + Math.pow(b / m, p), 1 / p);
}

/** La dirección (cos θ, sin θ), con 0 exacto donde el redondeo deja 6·10⁻¹⁷: con
    p cerca de 1, |u_i|^{p−1} no es chico aunque u_i lo sea, y se notaría. */
export function direccion(th) {
  return [Math.cos(th), Math.sin(th)].map(v => (Math.abs(v) < 1e-12 ? 0 : v));
}

/** Puntos de la esfera unitaria de ℓ^p en R² (en orden, sin cerrar). */
export function esfera(p, N = 240) {
  const pts = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * 2 * Math.PI;
    const c = Math.cos(t), s = Math.sin(t);
    const r = normaP(c, s, p);
    pts.push([c / r, s / r]);
  }
  return pts;
}

/**
 * Dónde alcanza ⟨c, x⟩ su máximo en la bola de ℓ^p: devuelve { valor, a, b }
 * con el segmento [a, b] de puntos normantes (a = b si es uno solo). El
 * valor es ‖c‖_q (Teo 3.11).
 */
export function normante(c, p) {
  const [c1, c2] = c;
  const q = conjugado(p);
  const valor = normaP(c1, c2, q);
  const sg = v => (v > 0 ? 1 : v < 0 ? -1 : 0);
  const TOL = 1e-12;
  if (valor === 0) return { valor: 0, a: [0, 0], b: [0, 0] };
  if (p === 1) {
    const a1 = Math.abs(c1), a2 = Math.abs(c2);
    if (Math.abs(a1 - a2) <= TOL * valor) return { valor, a: [sg(c1), 0], b: [0, sg(c2)] };
    return a1 > a2 ? { valor, a: [sg(c1), 0], b: [sg(c1), 0] } : { valor, a: [0, sg(c2)], b: [0, sg(c2)] };
  }
  if (p === INF) {
    if (Math.abs(c1) <= TOL * valor) return { valor, a: [-1, sg(c2)], b: [1, sg(c2)] };
    if (Math.abs(c2) <= TOL * valor) return { valor, a: [sg(c1), -1], b: [sg(c1), 1] };
    return { valor, a: [sg(c1), sg(c2)], b: [sg(c1), sg(c2)] };
  }
  const x = [sg(c1) * Math.pow(Math.abs(c1), q - 1), sg(c2) * Math.pow(Math.abs(c2), q - 1)];
  const k = Math.pow(valor, q - 1);
  const xs = [x[0] / k, x[1] / k];
  return { valor, a: xs, b: xs };
}

/* La cara de la bola dual que expone u (los c con ‖c‖_q = 1 y ⟨c,u⟩ = ‖u‖_p):
   el conjunto de extensiones de igual norma. Es normante(u, q). */
export function extensiones(u, p) {
  const q = conjugado(p);
  const r = normante(u, q);
  return { a: r.a, b: r.b, unica: Math.hypot(r.a[0] - r.b[0], r.a[1] - r.b[1]) < 1e-9 };
}

/* El ínfimo de una función convexa de una variable (sección áurea en un
   intervalo amplio, tras acotarlo con una malla). */
function minimoConvexo(f, lo, hi) {
  let best = lo, fb = f(lo);
  const M = 400;
  for (let i = 1; i <= M; i++) {
    const t = lo + (hi - lo) * i / M, v = f(t);
    if (v < fb) { fb = v; best = t; }
  }
  let a = best - (hi - lo) / M, b = best + (hi - lo) / M;
  const g = (Math.sqrt(5) - 1) / 2;
  let x1 = b - g * (b - a), x2 = a + g * (b - a), f1 = f(x1), f2 = f(x2);
  for (let k = 0; k < 80; k++) {
    if (f1 < f2) { b = x2; x2 = x1; f2 = f1; x1 = b - g * (b - a); f1 = f(x1); }
    else { a = x1; x1 = x2; f1 = f2; x2 = a + g * (b - a); f2 = f(x2); }
  }
  const t = (a + b) / 2;
  return { t, valor: Math.min(f(t), fb) };
}

/**
 * El intervalo del Lema 3.2.A para extender ℓ(λu) = λ‖u‖_p a la dirección e
 * bajo f = ‖·‖_p: c ∈ [c₋, c⁺] con
 *   c⁺ = inf_μ ( ‖μu + e‖_p − μ‖u‖_p ),   c₋ = sup_μ ( μ‖u‖_p − ‖μu − e‖_p ).
 * Con μ ≤ 0 la desigualdad triangular da ≥ ‖e‖_p; con μ > 0 la expresión es
 * el cociente (‖u + se‖ − ‖u‖)/s con s = 1/μ, que decrece cuando s ↓ 0 (la
 * norma es convexa). El ínfimo es entonces el límite μ → ∞, la derivada
 * direccional f'(u; e), y c₋ = −f'(u; −e). No se alcanza en ningún μ finito
 * (con p cerca de 1 el cociente baja como μ^{1−p}), así que se calcula
 * exacta: con 1 < p < ∞ la norma es diferenciable fuera de 0 y el intervalo
 * es un punto; con p = 1 y p = ∞, la fórmula de la derivada de un máximo.
 */
export function intervaloLema(u, e, p) {
  const nu = normaP(u[0], u[1], p);
  const TOL = 1e-12 * nu;
  if (p === 1) {
    let fijo = 0, libre = 0;                         // las coordenadas con u_i = 0 suman |e_i| o −|e_i|
    for (let i = 0; i < 2; i++) {
      if (Math.abs(u[i]) <= TOL) libre += Math.abs(e[i]);
      else fijo += Math.sign(u[i]) * e[i];
    }
    return [fijo - libre, fijo + libre];
  }
  if (p === INF) {                                   // solo cuentan las coordenadas donde |u_i| = ‖u‖_∞
    const v = [0, 1].filter(i => Math.abs(u[i]) >= nu - TOL).map(i => Math.sign(u[i]) * e[i]);
    return [Math.min(...v), Math.max(...v)];
  }
  let d = 0;                                         // ⟨∇‖·‖_p(u), e⟩
  for (let i = 0; i < 2; i++) d += Math.sign(u[i]) * Math.pow(Math.abs(u[i]) / nu, p - 1) * e[i];
  return [d, d];
}

/** dist_p(x₀, R·u) por minimización, y el punto (o un punto) más cercano. */
export function distanciaPrimal(x0, u, p) {
  const r = minimoConvexo(t => normaP(x0[0] - t * u[0], x0[1] - t * u[1], p), -30, 30);
  return { d: r.valor, t: r.t, punto: [r.t * u[0], r.t * u[1]] };
}

/** La misma distancia como máximo dual (H1(a)): |⟨n, x₀⟩| / ‖n‖_q con n ⟂ u. */
export function distanciaDual(x0, u, p) {
  const nn = [-u[1], u[0]];
  const q = conjugado(p);
  return Math.abs(nn[0] * x0[0] + nn[1] * x0[1]) / normaP(nn[0], nn[1], q);
}

/**
 * El módulo de convexidad de la bola de ℓ^p en R² (muestreado):
 *   δ(ε) = inf { 1 − ‖(x+y)/2‖_p : ‖x‖_p = ‖y‖_p = 1, ‖x − y‖_p ≥ ε },
 * con el par que lo realiza.
 */
export function moduloConvexidad(p, eps, N = 200) {
  const S = esfera(p, N);
  let mejor = { delta: INF, x: S[0], y: S[0] };
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const x = S[i], y = S[j];
      if (normaP(x[0] - y[0], x[1] - y[1], p) < eps - 1e-12) continue;
      const d = 1 - normaP((x[0] + y[0]) / 2, (x[1] + y[1]) / 2, p);
      if (d < mejor.delta) mejor = { delta: d, x, y };
    }
  }
  if (mejor.delta === INF) mejor.delta = NaN;
  return mejor;
}

/** δ(ε) exacto para el disco (p = 2): 1 − √(1 − ε²/4). */
export function deltaHilbert(eps) { return 1 - Math.sqrt(Math.max(0, 1 - eps * eps / 4)); }

/* ------------------------------------------------------------ dibujo */

const fp = p => (p === INF ? '∞' : fmt(p, Math.abs(p - Math.round(p)) < 1e-6 ? 0 : 2));

/** Un plano cuadrado [-R, R]² centrado en la caja. */
function cuadrado(caja, R) {
  const lado = Math.min(caja.w, caja.h);
  const x0 = caja.x + (caja.w - lado) / 2, y0 = caja.y + (caja.h - lado) / 2;
  const k = lado / (2 * R);
  return {
    x0, y0, lado, R,
    sx: v => x0 + (v + R) * k,
    sy: v => y0 + (R - v) * k,
    ix: px => (px - x0) / k - R,
    iy: py => R - (py - y0) / k,
    k
  };
}

function ejesCruz(P) {
  return seg(P.sx(-P.R), P.sy(0), P.sx(P.R), P.sy(0), 'fg-eje-fino') + seg(P.sx(0), P.sy(-P.R), P.sx(0), P.sy(P.R), 'fg-eje-fino');
}

function camino(P, pts) { return pts.map(([x, y]) => [P.sx(x), P.sy(y)]); }

/* La recta {x : ⟨c, x⟩ = v} recortada al cuadrado. */
function rectaNivel(P, c, v) {
  const R = P.R * 1.2;
  const [a, b] = c;
  if (Math.abs(b) > Math.abs(a)) return [[-R, (v - a * -R) / b], [R, (v - a * R) / b]];
  return [[(v - b * -R) / a, -R], [(v - b * R) / a, R]];
}

/* ---------------------------------------------- 1 · las bolas duales */

function geomBolas(ctx) {
  return cuadrado({ x: 10, y: 10, w: ctx.w - 20, h: ctx.h - 20 }, 1.65);
}

export const bolasDuales = {
  alt: 'La bola unitaria de ℓ^p y la de ℓ^q en el plano, un funcional c como flecha, su recta soporte y el punto normante.',
  proporcion: 0.78, altoMin: 300, altoMax: 520,
  autoplay: true,
  inicial: () => ({ u: 0.5, c1: 0.75, c2: 0.45 }),
  controles: [
    { id: 'u', tipo: 'rango', etq: 'p', min: 0, max: 1, fmt: v => fp(pDe(v)) },
    { id: 'pres', tipo: 'botones', etq: 'Saltar a', opciones: [['1', 'p = 1'], ['2', 'p = 2'], ['inf', 'p = ∞']],
      alElegir: (e, v) => { e.u = v === '1' ? 1 : v === '2' ? 0.5 : 0; } }
  ],
  reproducir: { control: 'u', desde: 1, hasta: 0, seg: 7 },
  arrastre: {
    inicio: (e, x, y, ctx) => {
      const P = geomBolas(ctx);
      return Math.hypot(x - P.sx(e.c1), y - P.sy(e.c2)) < 30;
    },
    mover(e, x, y, ctx) {
      const P = geomBolas(ctx);
      let a = P.ix(x), b = P.iy(y);
      const r = Math.hypot(a, b);
      if (r > 1.5) { a *= 1.5 / r; b *= 1.5 / r; }
      if (r < 0.15) { const k = 0.15 / (r || 1); a *= k; b *= k; }
      e.c1 = a; e.c2 = b;
    }
  },
  dibujar(e, ctx) {
    const P = geomBolas(ctx);
    const p = pDe(e.u), q = conjugado(p);
    const c = [e.c1, e.c2];
    const r = normante(c, p);
    let s = ejesCruz(P);
    s += poligono(camino(P, esfera(q)), 'fg-a4') + linea(camino(P, esfera(q)).concat([camino(P, esfera(q))[0]]), 'fg-c2 fg-fino fg-punteado');
    s += poligono(camino(P, esfera(p)), 'fg-a2') + linea(camino(P, esfera(p)).concat([camino(P, esfera(p))[0]]), 'fg-c4');
    const [l1, l2] = rectaNivel(P, c, r.valor);
    s += seg(P.sx(l1[0]), P.sy(l1[1]), P.sx(l2[0]), P.sy(l2[1]), 'fg-c2 fg-fino');
    if (Math.hypot(r.a[0] - r.b[0], r.a[1] - r.b[1]) > 1e-6) {
      s += seg(P.sx(r.a[0]), P.sy(r.a[1]), P.sx(r.b[0]), P.sy(r.b[1]), 'fg-c2 fg-grueso');
    } else {
      s += circ(P.sx(r.a[0]), P.sy(r.a[1]), 5, 'fg-pv');
    }
    s += seg(P.sx(0), P.sy(0), P.sx(c[0]), P.sy(c[1]), 'fg-c3');
    s += circ(P.sx(c[0]), P.sy(c[1]), 7, 'fg-pt fg-asa') + circ(P.sx(c[0]), P.sy(c[1]), 13, 'fg-anillo');
    s += texto(P.sx(c[0]) + 12, P.sy(c[1]) - 10, 'c', 'fg-to');
    s += texto(P.sx(0.72), P.sy(-0.98), `B_{${fp(p)}}`, 'fg-ta');
    s += texto(P.sx(1.08), P.sy(1.25), `B_{${fp(q)}}  (dual)`, 'fg-tv');
    return {
      svg: s,
      lecturas: [
        ['p · q', `${fp(p)} · ${fp(q)}`],
        ['‖c‖_{q} = máx ⟨c,x⟩ en B_{p}', fmt(r.valor, 3), 'v'],
        ['punto normante', Math.hypot(r.a[0] - r.b[0], r.a[1] - r.b[1]) > 1e-6 ? 'una cara entera' : `(${fmt(r.a[0], 2)}, ${fmt(r.a[1], 2)})`, 'v'],
        ['c', `(${fmt(c[0], 2)}, ${fmt(c[1], 2)})`, 'l']
      ]
    };
  }
};

/* ---------------------------------------------- 2 · las extensiones de igual norma */

function geomExt(ctx) {
  const ancho = ctx.w >= 560;
  if (ancho) {
    const w = (ctx.w - 30) / 2;
    return { ancho, izq: cuadrado({ x: 10, y: 22, w, h: ctx.h - 32 }, 1.6), der: cuadrado({ x: 20 + w, y: 22, w, h: ctx.h - 32 }, 1.6) };
  }
  const h = (ctx.h - 40) / 2;
  return { ancho, izq: cuadrado({ x: 10, y: 22, w: ctx.w - 20, h }, 1.6), der: cuadrado({ x: 10, y: 34 + h, w: ctx.w - 20, h }, 1.6) };
}

export const extension = {
  alt: 'A la izquierda, la bola de ℓ^p y una recta Y; a la derecha, la bola dual y la cara que contiene todas las extensiones de igual norma.',
  proporcion: w => (w >= 560 ? 0.5 : 1.75), altoMin: 300, altoMax: 760,
  inicial: () => ({ u: 1, th: 0 }),
  controles: [
    { id: 'u', tipo: 'rango', etq: 'p', min: 0, max: 1, fmt: v => fp(pDe(v)) },
    { id: 'th', tipo: 'rango', etq: 'ángulo de Y', min: 0, max: Math.PI, fmt: v => fmt(v * 180 / Math.PI, 0) + '°' },
    { id: 'pres', tipo: 'botones', etq: 'Saltar a', opciones: [['1', 'ℓ¹, eje'], ['2', 'ℓ²'], ['inf', 'ℓ^{∞}, diagonal']],
      alElegir: (e, v) => { if (v === '1') { e.u = 1; e.th = 0; } else if (v === '2') { e.u = 0.5; } else { e.u = 0; e.th = Math.PI / 4; } } }
  ],
  dibujar(e, ctx) {
    const G = geomExt(ctx);
    const p = pDe(e.u), q = conjugado(p);
    const u = direccion(e.th);
    const nu = normaP(u[0], u[1], p);
    const uu = [u[0] / nu, u[1] / nu];
    const L = G.izq, D = G.der;
    let s = ejesCruz(L) + ejesCruz(D);
    s += poligono(camino(L, esfera(p)), 'fg-a2') + linea(camino(L, esfera(p)).concat([camino(L, esfera(p))[0]]), 'fg-c4');
    const t = 1.55 / Math.max(Math.abs(u[0]), Math.abs(u[1]));
    s += seg(L.sx(-t * u[0]), L.sy(-t * u[1]), L.sx(t * u[0]), L.sy(t * u[1]), 'fg-c1');
    s += circ(L.sx(uu[0]), L.sy(uu[1]), 5, 'fg-pt');
    s += texto(L.sx(1.25 * u[0]) + 6, L.sy(1.25 * u[1]) - 8, 'Y', 'fg-ti');
    s += texto(L.x0 + 4, L.y0 - 6, `X = (R², ‖·‖_{${fp(p)}})`, 'fg-t');

    s += poligono(camino(D, esfera(q)), 'fg-a4') + linea(camino(D, esfera(q)).concat([camino(D, esfera(q))[0]]), 'fg-c2 fg-fino');
    const [l1, l2] = rectaNivel(D, u, nu);
    s += seg(D.sx(l1[0]), D.sy(l1[1]), D.sx(l2[0]), D.sy(l2[1]), 'fg-g');
    const ex = extensiones(u, p);
    if (ex.unica) s += circ(D.sx(ex.a[0]), D.sy(ex.a[1]), 6, 'fg-pv');
    else s += seg(D.sx(ex.a[0]), D.sy(ex.a[1]), D.sx(ex.b[0]), D.sy(ex.b[1]), 'fg-c2 fg-grueso');
    s += texto(D.x0 + 4, D.y0 - 6, `X* = (R², ‖·‖_{${fp(q)}})`, 'fg-t');

    const e2 = [-u[1], u[0]];
    const [cmin, cmax] = intervaloLema(u, e2, p);
    return {
      svg: s,
      lecturas: [
        ['extensiones de igual norma', ex.unica ? 'una sola' : 'un segmento: muchas', 'v'],
        ['intervalo del Lema 3.2.A para ℓ(e)', cmax - cmin < 1e-9 ? `un punto: ${fmt(cmin, 3)}` : `[${fmt(cmin, 3)}, ${fmt(cmax, 3)}]`, 'v'],
        ['p · q', `${fp(p)} · ${fp(q)}`]
      ]
    };
  }
};

/* ---------------------------------------------- 3 · la distancia dual */

function geomDist(ctx) {
  return cuadrado({ x: 10, y: 10, w: ctx.w - 20, h: ctx.h - 20 }, 2.2);
}

export const distancia = {
  alt: 'Un punto x₀, una recta Y por el origen y la bola de ℓ^p centrada en x₀ inflada hasta tocar Y: su radio es la distancia.',
  proporcion: 0.72, altoMin: 300, altoMax: 520,
  inicial: () => ({ u: 0.5, th: 0.35, x: 0.9, y: 1.35 }),
  controles: [
    { id: 'u', tipo: 'rango', etq: 'p', min: 0, max: 1, fmt: v => fp(pDe(v)) },
    { id: 'th', tipo: 'rango', etq: 'ángulo de Y', min: 0, max: Math.PI, fmt: v => fmt(v * 180 / Math.PI, 0) + '°' }
  ],
  arrastre: {
    inicio: (e, x, y, ctx) => { const P = geomDist(ctx); return Math.hypot(x - P.sx(e.x), y - P.sy(e.y)) < 30; },
    mover(e, x, y, ctx) { const P = geomDist(ctx); e.x = clamp(P.ix(x), -2, 2); e.y = clamp(P.iy(y), -2, 2); }
  },
  dibujar(e, ctx) {
    const P = geomDist(ctx);
    const p = pDe(e.u);
    const u = direccion(e.th);
    const x0 = [e.x, e.y];
    const pr = distanciaPrimal(x0, u, p);
    const du = distanciaDual(x0, u, p);
    let s = ejesCruz(P);
    s += seg(P.sx(-3 * u[0]), P.sy(-3 * u[1]), P.sx(3 * u[0]), P.sy(3 * u[1]), 'fg-c1');
    s += texto(P.sx(2.0 * u[0]) + 4, P.sy(2.0 * u[1]) - 8, 'Y', 'fg-ti');
    const bola = esfera(p).map(([a, b]) => [x0[0] + pr.d * a, x0[1] + pr.d * b]);
    s += poligono(camino(P, bola), 'fg-a2') + linea(camino(P, bola).concat([camino(P, bola)[0]]), 'fg-c4');
    s += seg(P.sx(x0[0]), P.sy(x0[1]), P.sx(pr.punto[0]), P.sy(pr.punto[1]), 'fg-c2 fg-punteado');
    s += circ(P.sx(pr.punto[0]), P.sy(pr.punto[1]), 5, 'fg-pv');
    s += circ(P.sx(x0[0]), P.sy(x0[1]), 7, 'fg-pt fg-asa') + circ(P.sx(x0[0]), P.sy(x0[1]), 13, 'fg-anillo');
    s += texto(P.sx(x0[0]) + 12, P.sy(x0[1]) - 10, 'x_{0}', 'fg-to');
    return {
      svg: s,
      lecturas: [
        ['mín ‖x₀ − y‖_{p} (primal)', fmt(pr.d, 4), 'a'],
        ['|⟨n, x₀⟩| / ‖n‖_{q} (dual)', fmt(du, 4), 'v'],
        ['p', fp(p)]
      ]
    };
  }
};

/* ---------------------------------------------- 4 · la convexidad uniforme */

function geomUC(ctx) {
  return cuadrado({ x: 10, y: 10, w: ctx.w - 20, h: ctx.h - 20 }, 1.25);
}

export const unifConvexo = {
  alt: 'La bola de ℓ^p con el par de puntos x, y a distancia ε cuyo punto medio queda más cerca del borde: esa cercanía es δ(ε).',
  proporcion: 0.7, altoMin: 300, altoMax: 500,
  inicial: () => ({ u: 0.5, eps: 1 }),
  controles: [
    { id: 'u', tipo: 'rango', etq: 'p', min: 0, max: 1, fmt: v => fp(pDe(v)) },
    { id: 'eps', tipo: 'rango', etq: 'ε', min: 0.2, max: 1.9, fmt: v => fmt(v, 2) }
  ],
  reproducir: { control: 'u', desde: 0.5, hasta: 0, seg: 6 },
  dibujar(e, ctx) {
    const P = geomUC(ctx);
    const p = pDe(e.u);
    const m = moduloConvexidad(p, e.eps, 240);
    let s = ejesCruz(P);
    const S = camino(P, esfera(p));
    s += poligono(S, 'fg-a2') + linea(S.concat([S[0]]), 'fg-c4');
    const mid = [(m.x[0] + m.y[0]) / 2, (m.x[1] + m.y[1]) / 2];
    s += seg(P.sx(m.x[0]), P.sy(m.x[1]), P.sx(m.y[0]), P.sy(m.y[1]), 'fg-c1');
    s += circ(P.sx(m.x[0]), P.sy(m.x[1]), 5, 'fg-lleno') + circ(P.sx(m.y[0]), P.sy(m.y[1]), 5, 'fg-lleno');
    s += circ(P.sx(mid[0]), P.sy(mid[1]), 5, m.delta < 1e-6 ? 'fg-px' : 'fg-pv');
    s += texto(P.sx(m.x[0]) + 8, P.sy(m.x[1]) - 8, 'x', 'fg-ti') + texto(P.sx(m.y[0]) + 8, P.sy(m.y[1]) - 8, 'y', 'fg-ti');
    const lect = [['δ(ε) de B_{p}', isFinite(m.delta) ? fmt(m.delta, 4) : '—', m.delta < 1e-6 ? 'x' : 'v'], ['p', fp(p)]];
    if (p === 2) lect.push(['1 − √(1 − ε²/4)', fmt(deltaHilbert(e.eps), 4)]);
    if (m.delta < 1e-6) lect.push(['', 'cara plana: no es uniformemente convexa', 'x']);
    return { svg: s, lecturas: lect };
  }
};

