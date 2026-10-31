/* ============================================================
   viz/sucesiones.js — débil, débil* y normas que no se alcanzan

     nucleos     los funcionales integrales x ↦ ∫₀¹ ρ_n x en C[0,1]: con
                 ρ_n = sin(nπt) convergen débil* a 0 con norma 2/π fija
                 (Ej 3.1.4); con ρ_n = n t^{n−1} convergen débil* a δ₁ y
                 sin embargo ‖ψ_n − δ₁‖ = 2 (Simulacro 1 · P2);
     tn          t^n en C[0,1]: acotada, y su límite puntual 1_{{1}} no
                 es continuo: ninguna subsucesión converge débil (H4);
     mazur       e_n y sus promedios en ℓ², ℓ¹ y c₀: débil a 0 (o no) y la
                 norma de los promedios, 1/√N, 1 o 1/N (Prop 3.2, H2);
     noAlcanza   un funcional cuya norma es un supremo que no se alcanza:
                 ∑2^{−i}x_i en c₀ y ∫₀^{1/2} − ∫_{1/2}^1 en C[0,1] (Cor 3.3,
                 Teo 3.13, H1(b), H7).

   Los modelos son funciones puras exportadas: los prueba
   pruebas/probar_figuras.py contra las fórmulas cerradas.
   ============================================================ */

import { clamp, fmt, integrar, linea, poligono, seg, circ, texto, rect, plano, dosPaneles, bajoCurva } from './util.js';

/* ------------------------------------------------------------ el modelo */

export function rho(nucleo, n, t) {
  return nucleo === 'concentra' ? n * Math.pow(t, n - 1) : Math.sin(n * Math.PI * t);
}

export const PRUEBAS_X = {
  lineal:  { nombre: 'x(t) = t', f: t => t },
  coseno:  { nombre: 'x(t) = cos 3t', f: t => Math.cos(3 * t) },
  campana: { nombre: 'una campana', f: t => Math.exp(-Math.pow((t - 0.7) / 0.15, 2)) },
  escalon: { nombre: 'un escalón suave', f: t => 1 / (1 + Math.exp(-(t - 0.5) / 0.04)) }
};

/** x_n^*(x) = ∫₀¹ ρ_n(t) x(t) dt (Simpson, con malla fina para las oscilaciones). */
export function valorNucleo(nucleo, n, x) {
  return integrar(t => rho(nucleo, n, t) * x(t), 0, 1, 400 + 60 * n);
}

/** ‖x_n^*‖ = ∫₀¹ |ρ_n|: 2/π para el seno, 1 para el que se concentra. */
export function normaNucleo(nucleo, n) {
  return integrar(t => Math.abs(rho(nucleo, n, t)), 0, 1, 400 + 60 * n);
}

/** La carpa del testigo: 1 en [0, 1 − 1/k] y lineal de 1 a −1 en [1 − 1/k, 1]. */
export function carpa(k, t) {
  const a = 1 - 1 / k;
  return t <= a ? 1 : 1 - 2 * (t - a) * k;
}

/** (ψ_n − δ₁)(x_k) = ∫ ρ_n x_k + 1, que tiende a 2 cuando k → ∞. */
export function testigo(n, k) {
  return valorNucleo('concentra', n, t => carpa(k, t)) - carpa(k, 1);
}

/** Norma en ℓ², ℓ¹ o c₀ del promedio (e_n + … + e_{n+N−1}) / N. */
export function normaPromedio(esp, N) {
  return esp === 'l2' ? 1 / Math.sqrt(N) : esp === 'l1' ? 1 : 1 / N;
}

/** ⟨y, e_n⟩ para un y fijo del dual: 1/n en ℓ², 2^{−n} en c₀ (dual ℓ¹), 1 en ℓ¹ (y = (1,1,…) ∈ ℓ^∞). */
export function pruebaDual(esp, n) {
  return esp === 'l2' ? 1 / n : esp === 'c0' ? Math.pow(2, -n) : 1;
}

/** ∑_{i≤N} 2^{−i}: el valor de f = ∑ 2^{−i}x_i en x^{(N)} = (1,…,1,0,…). */
export function valorTruncado(N) {
  let s = 0;
  for (let i = 1; i <= N; i++) s += Math.pow(2, -i);
  return s;
}

/** La poligonal x_k de C[0,1]: 1, rampa de ancho 2/k alrededor de ½, −1. */
export function poligonal(k, t) {
  const d = 1 / k;
  if (t <= 0.5 - d) return 1;
  if (t >= 0.5 + d) return -1;
  return 1 - (t - (0.5 - d)) / d;
}

/** f(x) = ∫₀^{1/2} x − ∫_{1/2}^1 x. */
export function fMitades(x) {
  return integrar(x, 0, 0.5, 400) - integrar(x, 0.5, 1, 400);
}

/* ------------------------------------------------------------ 1 · los núcleos */

export const nucleos = {
  alt: 'A la izquierda, el núcleo ρ_n y una función de prueba x en [0,1], con el producto sombreado; a la derecha, los valores x_k*(x) para k = 1, …, n.',
  proporcion: w => (w >= 560 ? 0.48 : 1.15), altoMin: 300, altoMax: 620,
  autoplay: true,
  inicial: () => ({ nucleo: 'seno', n: 1, x: 'lineal', testigo: false }),
  controles: [
    { id: 'nucleo', tipo: 'opciones', etq: 'Núcleo', opciones: [['seno', 'sin(nπt)'], ['concentra', 'n t^{n−1}']] },
    { id: 'x', tipo: 'opciones', etq: 'x', opciones: [['lineal', 't'], ['coseno', 'cos 3t'], ['campana', 'campana'], ['escalon', 'escalón']] },
    { id: 'n', tipo: 'entero', etq: 'n', min: 1, max: 30 },
    { id: 'testigo', tipo: 'interruptor', etq: 'testigo de la norma (solo n t^{n−1})' }
  ],
  reproducir: { control: 'n', cada: 650 },
  dibujar(e, ctx) {
    const D = dosPaneles(ctx, 0.55);
    const x = (PRUEBAS_X[e.x] || PRUEBAS_X.lineal).f;
    const conc = e.nucleo === 'concentra';
    const n = e.n;
    const xs = Array.from({ length: 361 }, (_, i) => i / 360);
    const rs = xs.map(t => rho(e.nucleo, n, t));
    const tope = conc ? Math.max(1.3, n * 1.05) : 1.25;
    const P = plano(ctx, D.izq, [0, 1], [conc ? -1.25 : -1.25, tope], 'n');
    let s = `<defs>${P.defs()}</defs>` + P.ejes({ xt: [0, 0.5, 1], yt: conc ? 4 : [-1, 0, 1] });
    s += P.abrir();
    const prod = xs.map((t, i) => [P.sx(t), P.sy(clamp(rs[i] * x(t), -1.25, tope))]);
    s += bajoCurva(prod, P.sy(0), 'fg-a2');
    s += linea(xs.map((t, i) => [P.sx(t), P.sy(clamp(rs[i], -1.25, tope))]), 'fg-c2 fg-fino');
    s += linea(xs.map(t => [P.sx(t), P.sy(x(t))]), 'fg-c1');
    if (conc && e.testigo) {
      const k = 20 * n;
      s += linea(xs.map(t => [P.sx(t), P.sy(carpa(k, t))]), 'fg-c3');
    }
    s += P.cerrar();
    s += texto(D.izq.x + 6, D.izq.y + 14, conc ? 'ρ_{n} = n t^{n−1}' : 'ρ_{n} = sin(nπt)', 'fg-tv');
    /* a la derecha: k ↦ x_k^*(x) */
    const vals = Array.from({ length: n }, (_, k) => valorNucleo(e.nucleo, k + 1, x));
    const lim = conc ? x(1) : 0;
    const lo = Math.min(-0.2, ...vals, lim) - 0.05, hi = Math.max(0.2, ...vals, lim) + 0.05;
    const Q = plano(ctx, D.der, [0.4, 30.6], [lo, hi], 'v');
    s += `<defs>${Q.defs()}</defs>` + Q.ejes({ xt: [1, 10, 20, 30], fx: v => String(v), yt: 4, ly: 'x_{k}^{*}(x)' });
    s += seg(Q.sx(0.4), Q.sy(lim), Q.sx(30.6), Q.sy(lim), 'fg-gl');
    const bw = Math.max(2, (Q.sx(2) - Q.sx(1)) * 0.6);
    vals.forEach((v, k) => {
      const y0 = Q.sy(0), y1 = Q.sy(v);
      s += rect(Q.sx(k + 1) - bw / 2, Math.min(y0, y1), bw, Math.abs(y1 - y0), k === n - 1 ? 'fg-barra-act' : 'fg-barra-v');
    });
    const lect = [
      ['x_{n}^{*}(x)', fmt(vals[n - 1], 4), 'v'],
      [conc ? 'límite: x(1)' : 'límite', fmt(lim, 4), 'l'],
      ['‖x_{n}^{*}‖ = ∫|ρ_{n}|', conc ? '1' : '2/π ≈ ' + fmt(2 / Math.PI, 4)]
    ];
    if (conc && e.testigo) lect.push(['(ψ_{n} − δ_{1})(x_{k}), k = 20n', fmt(testigo(n, 20 * n), 3) + ' → 2', 'x']);
    return { svg: s, lecturas: lect };
  }
};

/* ------------------------------------------------------------ 2 · t^n */

export const tn = {
  alt: 'Las funciones t, t², …, t^N en [0,1] y su límite puntual, que vale 0 en [0,1) y 1 en t = 1: no es continuo.',
  proporcion: 0.6, altoMin: 280, altoMax: 460,
  autoplay: true,
  inicial: () => ({ N: 1, t: 0.85 }),
  controles: [
    { id: 'N', tipo: 'entero', etq: 'N', min: 1, max: 40 },
    { id: 't', tipo: 'rango', etq: 't', min: 0, max: 1, fmt: v => fmt(v, 2) }
  ],
  reproducir: { control: 'N', cada: 260 },
  arrastre: {
    inicio: () => true,
    mover(e, px, py, ctx) {
      const P = plano(ctx, { x: 46, y: 14, w: ctx.w - 64, h: ctx.h - 48 }, [0, 1], [-0.05, 1.08], 't');
      e.t = clamp(P.ix(px), 0, 1);
    }
  },
  dibujar(e, ctx) {
    const P = plano(ctx, { x: 46, y: 14, w: ctx.w - 64, h: ctx.h - 48 }, [0, 1], [-0.05, 1.08], 't');
    let s = `<defs>${P.defs()}</defs>` + P.ejes({ xt: [0, 0.25, 0.5, 0.75, 1], yt: [0, 0.5, 1] });
    s += P.abrir();
    const xs = Array.from({ length: 241 }, (_, i) => i / 240);
    for (let k = 1; k <= e.N; k++) {
      const actual = k === e.N;
      s += linea(xs.map(t => [P.sx(t), P.sy(Math.pow(t, k))]), actual ? 'fg-c1' : 'fg-c1 fg-fino fg-tenue');
    }
    s += seg(P.sx(0), P.sy(0), P.sx(1), P.sy(0), 'fg-c5');
    s += P.cerrar();
    s += circ(P.sx(1), P.sy(0), 4.5, 'fg-hueco') + circ(P.sx(1), P.sy(1), 4.5, 'fg-px');
    s += seg(P.sx(e.t), P.sy(-0.05), P.sx(e.t), P.sy(1.08), 'fg-gl');
    s += circ(P.sx(e.t), P.sy(Math.pow(e.t, e.N)), 6, 'fg-pt fg-asa');
    s += texto(P.sx(0.95), P.sy(0.08), ctx.estrecho ? 'límite: 0 en [0,1), 1 en t = 1' : 'límite puntual: 0 en [0,1), 1 en t = 1', 'fg-tx', 'end');
    return {
      svg: s,
      lecturas: [
        ['‖t^{N}‖_{∞}', '1'],
        ['δ_{t}(t^{N}) = t^{N}', fmt(Math.pow(e.t, e.N), 4), 'c1'],
        ['límite puntual en t', e.t >= 1 ? '1' : '0', 'x'],
        ['¿subsucesión débil?', 'no: el límite no es continuo', 'x']
      ]
    };
  }
};

/* ------------------------------------------------------------ 3 · Mazur con e_n */

const NOMBRE_ESP = { l2: 'ℓ²', l1: 'ℓ¹', c0: 'c₀' };

export const mazur = {
  alt: 'Las coordenadas de e_n (una barra de altura 1) y del promedio de N vectores e_k consecutivos (N barras de altura 1/N), con sus normas.',
  proporcion: 0.55, altoMin: 260, altoMax: 420,
  autoplay: true,
  inicial: () => ({ esp: 'l2', n: 4, N: 1 }),
  controles: [
    { id: 'esp', tipo: 'opciones', etq: 'Espacio', opciones: [['l2', 'ℓ²'], ['l1', 'ℓ¹'], ['c0', 'c₀']] },
    { id: 'n', tipo: 'entero', etq: 'n', min: 1, max: 12 },
    { id: 'N', tipo: 'entero', etq: 'N (promedio)', min: 1, max: 24 }
  ],
  reproducir: { control: 'N', cada: 380 },
  dibujar(e, ctx) {
    const K = 36;
    const P = plano(ctx, { x: 46, y: 18, w: ctx.w - 62, h: ctx.h - 54 }, [0.3, K + 0.7], [0, 1.08], 'm');
    let s = `<defs>${P.defs()}</defs>` + P.ejes({ xt: [1, 10, 20, 30], fx: v => String(v), yt: [0, 0.5, 1], lx: 'coordenada k' });
    const bw = Math.max(2, (P.sx(2) - P.sx(1)) * 0.38);
    s += rect(P.sx(e.n) - bw - 1, P.sy(1), bw, P.sy(0) - P.sy(1), 'fg-barra-c');
    for (let k = e.n; k < e.n + e.N && k <= K; k++) {
      const h = 1 / e.N;
      s += rect(P.sx(k) + 1, P.sy(h), bw, P.sy(0) - P.sy(h), 'fg-barra-v');
    }
    s += texto(P.sx(e.n) - bw, P.sy(1) - 6, 'e_{n}', 'fg-tb');
    if (e.N > 1) s += texto(P.sx(e.n + e.N / 2), P.sy(1 / e.N) - 8, `promedio de ${e.N}`, 'fg-tv', 'middle');
    const nr = normaPromedio(e.esp, e.N);
    const pd = pruebaDual(e.esp, e.n);
    const msg = e.esp === 'l1' ? 'e_{n} no converge débil: y = (1,1,…) ∈ ℓ^{∞} da 1' : 'e_{n} ⇀ 0, y los promedios → 0 en norma';
    return {
      svg: s,
      lecturas: [
        [`‖e_{n}‖ en ${NOMBRE_ESP[e.esp]}`, '1', 'c1'],
        [`‖promedio‖ en ${NOMBRE_ESP[e.esp]}`, fmt(nr, 4), e.esp === 'l1' ? 'x' : 'v'],
        [e.esp === 'l2' ? '⟨y, e_{n}⟩ con y_{k} = 1/k' : e.esp === 'c0' ? '⟨y, e_{n}⟩ con y_{k} = 2^{−k}' : '⟨(1,1,…), e_{n}⟩', fmt(pd, 4), e.esp === 'l1' ? 'x' : 'a'],
        ['en resumen', msg, e.esp === 'l1' ? 'x' : 'v']
      ]
    };
  }
};

/* ------------------------------------------------------------ 4 · la norma que no se alcanza */

export const noAlcanza = {
  alt: 'Un funcional cuyo supremo en la bola no se alcanza: los candidatos se acercan, pero el que lo alcanzaría no está en el espacio.',
  proporcion: 0.6, altoMin: 280, altoMax: 460,
  autoplay: true,
  inicial: () => ({ modo: 'c0', N: 1 }),
  controles: [
    { id: 'modo', tipo: 'opciones', etq: 'Espacio', opciones: [['c0', 'c₀ y ∑ 2^{−i}x_{i}'], ['c01', 'C[0,1] y ∫₀^{½} − ∫_{½}^{1}']] },
    { id: 'N', tipo: 'entero', etq: 'N', min: 1, max: 14 }
  ],
  reproducir: { control: 'N', cada: 520 },
  dibujar(e, ctx) {
    let s = '';
    if (e.modo === 'c0') {
      const K = 16;
      const P = plano(ctx, { x: 46, y: 18, w: ctx.w - 62, h: ctx.h - 54 }, [0.3, K + 0.7], [0, 1.12], 'a');
      s += `<defs>${P.defs()}</defs>` + P.ejes({ xt: [1, 4, 8, 12, 16], fx: v => String(v), yt: [0, 0.5, 1], lx: 'coordenada i' });
      const bw = Math.max(2, (P.sx(2) - P.sx(1)) * 0.36);
      for (let i = 1; i <= K; i++) {
        const y = Math.pow(2, -i);
        s += rect(P.sx(i) + 1, P.sy(y), bw, P.sy(0) - P.sy(y), 'fg-barra-a');
        if (i <= e.N) s += rect(P.sx(i) - bw - 1, P.sy(1), bw, P.sy(0) - P.sy(1), 'fg-barra-c');
        else s += rect(P.sx(i) - bw - 1, P.sy(1), bw, P.sy(0) - P.sy(1), 'fg-a5');
      }
      s += texto(P.sx(K) - 4, P.sy(1) - 8, '(1,1,1,…) ∉ c_{0}', 'fg-tx', 'end');
      s += texto(P.sx(1), P.sy(0.55), 'y_{i} = 2^{−i}', 'fg-ta');
      return {
        svg: s,
        lecturas: [
          ['f(x^{(N)}) = 1 − 2^{−N}', fmt(valorTruncado(e.N), 5), 'v'],
          ['‖f‖ = ‖y‖_{1}', '1'],
          ['¿se alcanza?', 'no: haría falta x_{i} = 1 para todo i', 'x']
        ]
      };
    }
    const k = e.N + 1;
    const P = plano(ctx, { x: 46, y: 14, w: ctx.w - 62, h: ctx.h - 48 }, [0, 1], [-1.25, 1.25], 'b');
    s += `<defs>${P.defs()}</defs>` + P.ejes({ xt: [0, 0.5, 1], yt: [-1, 0, 1] });
    const xs = Array.from({ length: 241 }, (_, i) => i / 240);
    s += seg(P.sx(0), P.sy(1), P.sx(0.5), P.sy(1), 'fg-c5 fg-punteado') + seg(P.sx(0.5), P.sy(-1), P.sx(1), P.sy(-1), 'fg-c5 fg-punteado');
    s += circ(P.sx(0.5), P.sy(-1), 4, 'fg-hueco');
    s += linea(xs.map(t => [P.sx(t), P.sy(poligonal(k, t))]), 'fg-c1');
    s += texto(P.sx(0.62), P.sy(0.72), 'sgn: el extremal, no continuo', 'fg-tx');
    s += texto(P.sx(0.05), P.sy(-0.7), 'x_{k}: la poligonal', 'fg-t');
    return {
      svg: s,
      lecturas: [
        ['f(x_{k}) = 1 − 1/k', fmt(fMitades(t => poligonal(k, t)), 4), 'v'],
        ['‖f‖', '1'],
        ['¿se alcanza?', 'no: el extremal es discontinuo', 'x'],
        ['H1(b)', 'ningún x₀ ∉ Ker f tiene punto más cercano', 'x']
      ]
    };
  }
};
