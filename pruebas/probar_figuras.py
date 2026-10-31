#!/usr/bin/env python3
r"""Las figuras interactivas (js/viz/), en dos capas, como en integracion-i3.

1. Dibujo. Cada figura registrada se dibuja en el estado inicial, en cada
   extremo de cada control, en cada opción y en combinaciones al azar, a
   320, 390, 640 y 900 px: no revienta, no escribe NaN ni undefined, el SVG
   cierra sus etiquetas, toda clase que usa existe en css/figuras.css, y
   los arrastres dejan un estado finito.

2. Matemáticas. Los modelos de las figuras, contra las fórmulas del apunte:
     · la norma dual en (R², ‖·‖_p) es el máximo de ⟨c,x⟩ en la bola, y el
       punto normante está en la esfera (Teo 3.11);
     · las extensiones de igual norma son únicas en ℓ² y un segmento en ℓ¹
       con Y un eje, y el intervalo del Lema 3.2.A es la cara de la bola
       dual leída en e (Cor 3.1);
     · distancia a una recta: mínimo primal = máximo dual (H1);
     · módulo de convexidad: 1 − √(1 − ε²/4) en ℓ², 0 en ℓ¹ y ℓ^∞ (H9);
     · funcional de Minkowski: 1 en el borde, homogéneo, subaditivo, ≤ ‖x‖/r;
     · separación: el hiperplano separa con una banda del ancho de la
       distancia (Cor 3.8–3.9);
     · ∫|sin nπt| = 2/π; ∫₀¹ sin(nπt) dt = (1 − cos nπ)/(nπ); ∫ n t^{n−1}t^k
       = n/(n+k); el testigo de ‖ψ_n − δ₁‖ se acerca a 2 (Ej 3.1.4, S1·P2);
     · normas de los promedios de e_n: 1/√N, 1, 1/N (Mazur);
     · ∑_{i≤N} 2^{−i} = 1 − 2^{−N} y f(x_k) = 1 − 1/k (normas que no se
       alcanzan);
     · la vecindad débil contiene el núcleo común y su dimensión es 3 − k.

    python3 pruebas/probar_figuras.py
"""

import os, re, sys, json
SP = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, SP)
import motor

RAIZ = os.path.dirname(SP)

SONDA = r"""
var fallos = [];
function falla(m) { fallos.push(m); }
var azar = (function (s) { return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; })(12345);
var ANCHOS = [320, 390, 640, 900];
var clases = {};

function ctxDe(def, w) {
  var prop = typeof def.proporcion === 'function' ? def.proporcion(w) : (def.proporcion || 0.56);
  var h = Math.round(Math.min(Math.max(w * prop, def.altoMin || 240), def.altoMax || 460));
  return { w: w, h: h, uid: 'p', estrecho: w < 520 };
}
function lim(c, e, cual) { var v = c[cual]; return typeof v === 'function' ? v(e) : v; }

function revisarSVG(nombre, svg, donde) {
  if (/NaN|undefined|Infinity/.test(svg)) falla(nombre + ' ' + donde + ': el SVG tiene NaN, undefined o Infinity');
  var abre = {}, re = /<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g, m;
  while ((m = re.exec(svg))) {
    var tag = m[2];
    if (m[4] === '/') continue;
    abre[tag] = (abre[tag] || 0) + (m[1] ? -1 : 1);
  }
  Object.keys(abre).forEach(function (t) { if (abre[t] !== 0) falla(nombre + ' ' + donde + ': <' + t + '> sin cerrar (' + abre[t] + ')'); });
  var rc = /class="([^"]*)"/g, c;
  while ((c = rc.exec(svg))) c[1].split(/\s+/).forEach(function (k) { if (k) clases[k] = nombre; });
}

function dibujar(nombre, def, e, w, donde) {
  var r;
  try { r = def.dibujar(e, ctxDe(def, w)); }
  catch (err) { falla(nombre + ' ' + donde + ' @' + w + 'px: ' + err.message); return; }
  if (!r || typeof r.svg !== 'string') { falla(nombre + ' ' + donde + ': no devuelve svg'); return; }
  revisarSVG(nombre, r.svg, donde + ' @' + w + 'px');
  (r.lecturas || []).forEach(function (l) {
    if (/NaN|undefined/.test(String(l[0]) + String(l[1]))) falla(nombre + ' ' + donde + ': lectura con NaN o undefined: ' + l.join(' = '));
  });
}

var dibujos = 0;
Object.keys(FIGURAS).forEach(function (nombre) {
  var def = FIGURAS[nombre];
  ['alt', 'inicial', 'dibujar'].forEach(function (c) { if (!def[c]) falla(nombre + ': falta ' + c); });
  var estados = [def.inicial()];
  (def.controles || []).forEach(function (c) {
    var base = def.inicial();
    if (c.tipo === 'rango' || c.tipo === 'entero') {
      [lim(c, base, 'min'), lim(c, base, 'max'), (lim(c, base, 'min') + lim(c, base, 'max')) / 2].forEach(function (v) {
        var e = def.inicial(); e[c.id] = c.tipo === 'entero' ? Math.round(v) : v; estados.push(e);
      });
    } else if (c.tipo === 'opciones') {
      c.opciones.forEach(function (o) { var e = def.inicial(); e[c.id] = o[0]; if (def.alCambiar) def.alCambiar(e, c.id); estados.push(e); });
    } else if (c.tipo === 'interruptor') {
      [true, false].forEach(function (v) { var e = def.inicial(); e[c.id] = v; estados.push(e); });
    } else if (c.tipo === 'botones') {
      c.opciones.forEach(function (o) { var e = def.inicial(); c.alElegir(e, o[0]); estados.push(e); });
    }
  });
  for (var k = 0; k < 24; k++) {
    var e = def.inicial();
    (def.controles || []).forEach(function (c) {
      if (c.tipo === 'rango') { var a = lim(c, e, 'min'), b = lim(c, e, 'max'); e[c.id] = a + (b - a) * azar(); }
      else if (c.tipo === 'entero') { var a2 = lim(c, e, 'min'), b2 = lim(c, e, 'max'); e[c.id] = a2 + Math.floor(azar() * (b2 - a2 + 1)); }
      else if (c.tipo === 'opciones') e[c.id] = c.opciones[Math.floor(azar() * c.opciones.length)][0];
      else if (c.tipo === 'interruptor') e[c.id] = azar() < 0.5;
    });
    estados.push(e);
  }
  estados.forEach(function (e, i) {
    ANCHOS.forEach(function (w) { dibujar(nombre, def, e, w, 'estado ' + i + ' ' + JSON.stringify(e).slice(0, 80)); dibujos++; });
  });
  if (def.arrastre) ANCHOS.forEach(function (w) {
    var e = def.inicial(), ctx = ctxDe(def, w);
    for (var t = 0; t < 12; t++) {
      var x = azar() * ctx.w, y = azar() * ctx.h;
      try {
        if (def.arrastre.inicio(e, x, y, ctx)) def.arrastre.mover(e, x, y, ctx);
        def.arrastre.mover(e, azar() * ctx.w, azar() * ctx.h, ctx);
        if (def.arrastre.fin) def.arrastre.fin(e);
      } catch (err) { falla(nombre + ': el arrastre revienta: ' + err.message); break; }
      Object.keys(e).forEach(function (kk) { if (typeof e[kk] === 'number' && !isFinite(e[kk])) falla(nombre + ': el arrastre deja ' + kk + ' = ' + e[kk]); });
      dibujar(nombre, def, e, w, 'tras arrastrar');
    }
  });
});

/* ============================================================ matemáticas */
function cerca(a, b, tol, que) { if (!(Math.abs(a - b) <= tol)) falla(que + ': ' + a + ' ≠ ' + b); }
var INF = Infinity;
var PS = [1, 1.3, 2, 3.5, INF];

/* norma dual = máximo muestreado; punto normante en la esfera */
PS.forEach(function (p) {
  var q = conjugado(p);
  [[0.75, 0.45], [-0.3, 1.2], [1, 0], [1, 1], [0.2, -0.9]].forEach(function (c) {
    var r = normante(c, p);
    cerca(r.valor, normaP(c[0], c[1], q), 1e-12, 'normante(' + c + ', p=' + p + ') valor');
    var S = esfera(p, 4000), m = -INF;
    S.forEach(function (x) { m = Math.max(m, c[0] * x[0] + c[1] * x[1]); });
    cerca(m, r.valor, 2e-3 * (1 + r.valor), 'máx ⟨c,x⟩ en B_p (p=' + p + ', c=' + c + ')');
    [r.a, r.b].forEach(function (x) {
      cerca(normaP(x[0], x[1], p), 1, 1e-9, 'el punto normante está en la esfera (p=' + p + ')');
      cerca(c[0] * x[0] + c[1] * x[1], r.valor, 1e-9, 'el punto normante alcanza ‖c‖_q (p=' + p + ')');
    });
  });
});

/* extensiones de igual norma: únicas en ℓ²; un segmento en ℓ¹ con Y un eje; el intervalo del lema es la cara */
[0, 0.4, 1.1, 2.3].forEach(function (th) {
  var u = [Math.cos(th), Math.sin(th)];
  if (!extensiones(u, 2).unica) falla('en ℓ² la extensión de igual norma debe ser única (θ=' + th + ')');
});
if (extensiones([1, 0], 1).unica) falla('en ℓ¹ con Y = eje, las extensiones deben ser un segmento');
if (!extensiones([1, 0], INF).unica) falla('en ℓ^∞ con Y = eje, la extensión es única (la bola de ℓ¹ expone un vértice)');
if (extensiones([Math.cos(Math.PI / 4), Math.sin(Math.PI / 4)], INF).unica) falla('en ℓ^∞ con Y = diagonal, las extensiones deben ser un segmento');
[1, 1.15, 1.5, 2, 4, INF].forEach(function (p) {
  [0, 0.3, Math.PI / 4, 1.2, Math.PI / 2, 2.5].forEach(function (th) {
    var u = direccion(th), ev = [-u[1], u[0]], donde = ' (p=' + p + ', θ=' + th.toFixed(4) + ')';
    var ex = extensiones(u, p), iv = intervaloLema(u, ev, p), nu = normaP(u[0], u[1], p);
    var va = ex.a[0] * ev[0] + ex.a[1] * ev[1], vb = ex.b[0] * ev[0] + ex.b[1] * ev[1];
    /* el intervalo del lema es la cara de la bola dual leída en e (Cor 3.1) */
    cerca(iv[0], Math.min(va, vb), 1e-9, 'Lema 3.2.A = cara dual, extremo inferior' + donde);
    cerca(iv[1], Math.max(va, vb), 1e-9, 'Lema 3.2.A = cara dual, extremo superior' + donde);
    if (p > 1 && p < INF && iv[1] - iv[0] > 1e-12) falla('con 1 < p < ∞ el intervalo debe ser un punto' + donde);
    /* y es el ínfimo y el supremo de la demostración: cota de todos, y se acercan con μ → ∞ */
    var g = function (m) { return normaP(m * u[0] + ev[0], m * u[1] + ev[1], p) - m * nu; };
    var h = function (m) { return m * nu - normaP(m * u[0] - ev[0], m * u[1] - ev[1], p); };
    var mg = INF, mh = -INF;
    for (var k = -40; k <= 40; k++) {
      var m = k / 4;
      if (g(m) < iv[1] - 1e-9) falla('c⁺ no es cota inferior de ‖μu + e‖ − μ‖u‖ en μ=' + m + donde);
      if (h(m) > iv[0] + 1e-9) falla('c₋ no es cota superior de μ‖u‖ − ‖μu − e‖ en μ=' + m + donde);
    }
    for (var k2 = 0; k2 <= 8; k2++) { mg = Math.min(mg, g(Math.pow(10, k2))); mh = Math.max(mh, h(Math.pow(10, k2))); }
    /* en un eje y con p cerca de 1 el cociente baja como μ^{1−p}/p: lento */
    var holgura = 2e-2 + (p > 1 && p < INF ? Math.pow(1e8, 1 - p) / p : 0);
    if (mg - iv[1] > holgura) falla('‖μu + e‖ − μ‖u‖ no baja a c⁺ con μ → ∞' + donde + ': ' + mg + ' vs ' + iv[1]);
    if (iv[0] - mh > holgura) falla('μ‖u‖ − ‖μu − e‖ no sube a c₋ con μ → ∞' + donde + ': ' + mh + ' vs ' + iv[0]);
  });
});

/* distancia: primal = dual */
PS.forEach(function (p) {
  for (var i = 0; i < 12; i++) {
    var th = azar() * Math.PI, u = [Math.cos(th), Math.sin(th)], x0 = [4 * azar() - 2, 4 * azar() - 2];
    cerca(distanciaPrimal(x0, u, p).d, distanciaDual(x0, u, p), 1e-6, 'distancia primal = dual (p=' + p + ')');
  }
});

/* módulo de convexidad */
[0.4, 1, 1.6].forEach(function (eps) {
  /* en el disco muestreado con N puntos, δ queda entre el exacto y el de la cuerda un paso más larga */
  var md = moduloConvexidad(2, eps, 400).delta, ex = deltaHilbert(eps);
  var paso = (1 - Math.cos(Math.asin(eps / 2) + Math.PI / 400)) - ex;
  if (!(md >= ex - 1e-12 && md <= ex + paso + 1e-12)) falla('δ(ε) del disco, ε=' + eps + ': ' + md + ' fuera de [' + ex + ', ' + (ex + paso) + ']');
  cerca(moduloConvexidad(1, eps, 400).delta, 0, 1e-9, 'δ(ε) de ℓ¹, ε=' + eps);
  cerca(moduloConvexidad(INF, eps, 400).delta, 0, 1e-9, 'δ(ε) de ℓ^∞, ε=' + eps);
  if (!(moduloConvexidad(3, eps, 300).delta > 1e-3)) falla('δ(ε) de ℓ³ debe ser positivo, ε=' + eps);
});

/* Minkowski */
Object.keys(FORMAS).forEach(function (f) {
  var V = FORMAS[f], r = radioInterior(V);
  V.forEach(function (v) { cerca(galga(V, v), 1, 1e-9, 'la galga vale 1 en los vértices (' + f + ')'); });
  for (var i = 0; i < 40; i++) {
    var x = [4 * azar() - 2, 4 * azar() - 2], y = [4 * azar() - 2, 4 * azar() - 2], t = 3 * azar();
    cerca(galga(V, [t * x[0], t * x[1]]), t * galga(V, x), 1e-9, 'la galga es homogénea (' + f + ')');
    if (galga(V, [x[0] + y[0], x[1] + y[1]]) > galga(V, x) + galga(V, y) + 1e-9) falla('la galga no es subaditiva (' + f + ')');
    if (galga(V, x) > Math.hypot(x[0], x[1]) / r + 1e-9) falla('falla p(x) ≤ ‖x‖/r (' + f + ')');
  }
});

/* separación: banda del ancho de la distancia */
for (var s = 0; s < 30; s++) {
  var A = FORMAS.hexagono, dx = 6 * azar() - 3, dy = 6 * azar() - 3;
  var B = FORMAS.triangulo.map(function (v) { return [0.5 * v[0] + dx, 0.5 * v[1] + dy]; });
  var sp = separador(A, B), dm = distanciaPoligonos(A, B);
  if (!sp) { if (dm.d > 1e-9) falla('separación: hay distancia pero no separador'); continue; }
  A.forEach(function (v) { if (sp.n[0] * v[0] + sp.n[1] * v[1] > sp.alfa + 1e-9) falla('separación: un vértice de A pasa α'); });
  B.forEach(function (v) { if (sp.n[0] * v[0] + sp.n[1] * v[1] < sp.beta - 1e-9) falla('separación: un vértice de B queda antes de β'); });
  cerca(sp.beta - sp.alfa, sp.d, 1e-7, 'separación: el ancho de la banda es la distancia');
  var bruto = INF;
  for (var i2 = 0; i2 < A.length; i2++) for (var j2 = 0; j2 < B.length; j2++) {
    var a0 = A[i2], a1 = A[(i2 + 1) % A.length];
    for (var t2 = 0; t2 <= 200; t2++) {
      var pa = [a0[0] + (a1[0] - a0[0]) * t2 / 200, a0[1] + (a1[1] - a0[1]) * t2 / 200];
      var b0 = B[j2], b1 = B[(j2 + 1) % B.length];
      for (var u2 = 0; u2 <= 20; u2++) {
        var pb = [b0[0] + (b1[0] - b0[0]) * u2 / 20, b0[1] + (b1[1] - b0[1]) * u2 / 20];
        bruto = Math.min(bruto, Math.hypot(pa[0] - pb[0], pa[1] - pb[1]));
      }
    }
  }
  if (sp.d > bruto + 1e-9) falla('separación: la distancia calculada (' + sp.d + ') supera la de fuerza bruta (' + bruto + ')');
  if (bruto - sp.d > 0.05) falla('separación: la distancia calculada (' + sp.d + ') es menor que la real (' + bruto + ')');
}

/* núcleos, t^n, Mazur, normas que no se alcanzan */
for (var n = 1; n <= 20; n++) {
  cerca(normaNucleo('seno', n), 2 / Math.PI, 2e-4, '∫|sin nπt| = 2/π (n=' + n + ')');
  cerca(normaNucleo('concentra', n), 1, 1e-6, '∫ n t^{n−1} = 1 (n=' + n + ')');
  cerca(valorNucleo('seno', n, function () { return 1; }), (1 - Math.cos(n * Math.PI)) / (n * Math.PI), 1e-7, '∫ sin nπt (n=' + n + ')');
  [0, 1, 3].forEach(function (k) { cerca(valorNucleo('concentra', n, function (t) { return Math.pow(t, k); }), n / (n + k), 1e-6, '∫ n t^{n−1} t^k (n=' + n + ', k=' + k + ')'); });
  var tg = testigo(n, 40 * n);
  if (!(tg > 1.9 && tg <= 2 + 1e-9)) falla('el testigo de ‖ψ_n − δ₁‖ debe estar cerca de 2 (n=' + n + '): ' + tg);
}
[1, 4, 16].forEach(function (N) {
  cerca(normaPromedio('l2', N), 1 / Math.sqrt(N), 1e-12, 'Mazur en ℓ²');
  cerca(normaPromedio('l1', N), 1, 1e-12, 'Mazur en ℓ¹');
  cerca(normaPromedio('c0', N), 1 / N, 1e-12, 'Mazur en c₀');
});
for (var N2 = 1; N2 <= 14; N2++) cerca(valorTruncado(N2), 1 - Math.pow(2, -N2), 1e-12, '∑ 2^{−i} hasta N=' + N2);
[2, 3, 5, 10, 15].forEach(function (k) { cerca(fMitades(function (t) { return poligonal(k, t); }), 1 - 1 / k, 2e-5, 'f(x_k) = 1 − 1/k (k=' + k + ')'); });

/* la vecindad débil contiene el núcleo común */
[1, 2, 3].forEach(function (k) {
  var eps = 0.3, V = vertices(k, eps), nc = nucleoComun(k);
  if (nc.dim !== 3 - k) falla('vecindad: dim del núcleo con k=' + k + ' es ' + nc.dim);
  if (V.length < 4) falla('vecindad: muy pocos vértices con k=' + k);
  var P = planos(k, eps);
  V.forEach(function (v) { P.forEach(function (p) { if (p.a[0] * v[0] + p.a[1] * v[1] + p.a[2] * v[2] > p.b + 1e-7) falla('vecindad: un vértice viola una restricción'); }); });
  nc.base.forEach(function (u) {
    for (var i = 0; i < k; i++) cerca(FUNCIONALES[i][0] * u[0] + FUNCIONALES[i][1] * u[1] + FUNCIONALES[i][2] * u[2], 0, 1e-12, 'vecindad: la base del núcleo anula f_' + (i + 1));
  });
});

return JSON.stringify({ FALLOS: fallos, CLASES: clases, figuras: Object.keys(FIGURAS).length, dibujos: dibujos });
"""

GLOBALES = {
    'js/viz/figuras.js': ['FIGURAS'],
    'js/viz/normas.js': ['direccion', 'conjugado', 'normaP', 'esfera', 'normante', 'extensiones', 'intervaloLema', 'distanciaPrimal',
                         'distanciaDual', 'moduloConvexidad', 'deltaHilbert'],
    'js/viz/convexos.js': ['FORMAS', 'galga', 'radioInterior', 'separador', 'distanciaPoligonos'],
    'js/viz/sucesiones.js': ['normaNucleo', 'valorNucleo', 'testigo', 'normaPromedio', 'valorTruncado', 'fMitades', 'poligonal'],
    'js/viz/vecindad.js': ['vertices', 'nucleoComun', 'planos', 'FUNCIONALES'],
}


def main():
    d = motor.correr(SONDA, GLOBALES, 'bundle_figuras.js', entrada='js/viz/figuras.js')
    css = re.sub(r'/\*[\s\S]*?\*/', '', open(os.path.join(RAIZ, 'css/figuras.css'), encoding='utf-8').read())
    definidas = set(re.findall(r'\.([A-Za-z_][\w-]*)', css))
    fallos = list(d['FALLOS'])
    for c, fig in sorted(d['CLASES'].items()):
        if c not in definidas:
            fallos.append(f'{fig}: la clase "{c}" no está en css/figuras.css')
    print(f"figuras: {d['figuras']} figuras, {d['dibujos']} dibujos y sus matemáticas")
    for f in fallos[:60]:
        print('  FALLO', f)
    if len(fallos) > 60:
        print(f'  … y {len(fallos) - 60} más')
    print('OK' if not fallos else f'{len(fallos)} FALLOS')
    return 0 if not fallos else 1


if __name__ == '__main__':
    sys.exit(main())
