#!/usr/bin/env python3
r"""El contenido, comprobado contra sí mismo y contra el apunte.

De integracion-i3/pruebas/probar_contenido.py, para este curso. Aquí no se
pinta nada: se cargan los datos de content/ (con motor.py y node) y se
comprueba que

  · están los resultados numerados del §3 del apunte del profesor (CANON),
    una vez cada uno: Def 3.1, Teo 3.1–3.17, Cor 3.1–3.12, Prop 3.1–3.10 y
    Lema 3.1–3.4 (los bloques que juntan dos o tres —«Proposiciones
    3.4–3.5»— los cuentan a todos), y que cada enunciado de
    enunciados.js está en la materia exactamente una vez;
  · cada bloque tiene sus campos, y las demostraciones sus pasos;
  · todo lo que se cita existe: [[id]], [[ej:…]], [[sim:…]], [[caja:…]],
    los `usa` de ejercicios y problemas, las `ref` del formulario y de la
    memoria;
  · los seis simulacros tienen tres problemas, cada problema suma 6 puntos
    y su pauta trae una parte por cada parte del enunciado;
  · cada problema (ejercicio o de simulacro) está en UNA jugada de la
    memoria, con su tarjeta de gol y herramientas que existen;
  · el test relámpago responde V o F con su justificación;
  · toda figura registrada se usa una vez;
  · las fórmulas cierran sus $ y sus llaves, y todo comando de TeX es uno
    revisado o una macro de index.html (así se cazan las erratas tipo
    \infy, o una macro que falta en MathJax).

    python3 pruebas/probar_contenido.py
"""

import os, re, sys
SP = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, SP)
import motor

RAIZ = os.path.dirname(SP)

# El canon del §3 del apunte del profesor (Normados y Banach, pp. 13–25).
CANON = (['definicion 3.1'] +
         ['teorema 3.%d' % i for i in range(1, 18)] +
         ['corolario 3.%d' % i for i in range(1, 13)] +
         ['proposicion 3.%d' % i for i in range(1, 11)] +
         ['lema 3.%d' % i for i in range(1, 5)])

# Comandos de TeX revisados a mano: todos existen en MathJax 3.2.2. Uno nuevo
# hace fallar la prueba hasta que alguien lo mire.
TEX_REVISADOS = set('''
Big Leftarrow Phi Psi Rightarrow alpha bar begin beta big bigcap bigcup cap cdot cdots circ cong cos
cup delta dfrac dim dots ell emptyset end equiv exists forall frac gamma ge hookrightarrow iff in inf
infty int iota kappa lambda langle le leftrightarrow lim liminf limsup mapsto mathbb mathcal max min mu
ncong ne ni not notin omega oplus perp phi pi pm preceq prod psi qquad quad rangle rho setminus sigma sin
sqrt subseteq subsetneq sum sup supseteq supsetneq text textstyle tfrac times to underbrace underline
varphi xi xrightarrow
'''.split())


def macros_de_index():
    """Las macros que define index.html para MathJax: la única lista."""
    html = open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()
    bloque = re.search(r'macros:\s*\{([\s\S]*?)\n\s*\}', html).group(1)
    return set(re.findall(r'(?:^|[\s,{])([A-Za-z]+)\s*:', bloque))


SONDA = r"""
var fallos = [];
function falla(m) { fallos.push(m); }

/* Todas las cadenas del contenido, con dónde viven. */
var textos = [];
function recoger(obj, donde) {
  if (typeof obj === 'string') { textos.push({ s: obj, donde: donde }); return; }
  if (Array.isArray(obj)) { obj.forEach(function (x, i) { recoger(x, donde + '[' + i + ']'); }); return; }
  if (obj && typeof obj === 'object') for (var k in obj) {
    if (k === 'seccion' && typeof obj[k] === 'object') continue;   // back-reference en PARTES
    recoger(obj[k], donde + '.' + k);
  }
}
SECCIONES.forEach(function (s) { recoger(s, s.id); });
recoger(ENUNCIADOS, 'enunciados');
recoger(SECCIONES_F, 'formulario');
recoger(SI_PIDEN, 'si-piden');
recoger(METODO_F, 'metodo-formulario');
EJERCICIOS.forEach(function (e) { recoger(e, 'ejercicio ' + e.id); });
recoger(SIMULACROS, 'simulacros');
PROBLEMAS.forEach(function (p) { recoger(p, 'problema ' + p.id); });
GRUPOS.forEach(function (g) { recoger(g, 'jugada ' + g.id); });
recoger(GOLES, 'goles'); recoger(HERRAMIENTAS, 'herramientas'); recoger(PARENTESCOS, 'parentescos'); recoger(METODO, 'metodo');
recoger(EVIDENCIA, 'evidencia'); recoger(ARQUETIPOS, 'arquetipos'); recoger(RANKING, 'ranking'); recoger(TRAMPAS, 'trampas');
recoger(RELAMPAGO, 'relampago'); recoger(DEMOSTRACIONES, 'demostraciones'); recoger(CHECKLIST, 'checklist');
recoger(ERRATAS, 'erratas'); recoger(TIPOGRAFICAS, 'tipograficas'); recoger(DIFERENCIAS, 'diferencias');
recoger(PLAN, 'plan'); recoger(NOTACION, 'notacion'); recoger(MAPA, 'mapa'); recoger(CAMBIOS, 'cambios');
recoger(COMPACTOS, 'compactos'); recoger(CURSO, 'curso'); recoger(DOCUMENTOS, 'documentos');

/* ---- ids únicos en la materia ---- */
var vistos = {};
PARTES.forEach(function (p) {
  if (vistos[p.id]) falla('id repetido: ' + p.id);
  vistos[p.id] = 1;
  p.bloques.forEach(function (b) {
    if (!b.id) return;
    if (vistos[b.id]) falla('id repetido: ' + b.id + ' (en ' + p.id + ')');
    vistos[b.id] = 1;
  });
});

/* ---- cada bloque, con sus campos ---- */
var TIPOS = { h: ['txt'], p: ['md'], def: ['id'], thm: ['id', 'kind'], extra: ['id', 'rotulo', 'hip', 'tes', 'sim'],
  ejercicio: ['ej'], tabla: ['cols', 'filas'], nota: ['tono', 'md'], errata: ['md'], fig: ['fig', 'titulo', 'md'] };
var usadas = {}, enMateria = {}, canon = {};
PARTES.forEach(function (p) {
  ['id', 'num', 'titulo', 'resumen'].forEach(function (c) { if (!p[c]) falla('parte ' + p.id + ': falta "' + c + '"'); });
  p.bloques.forEach(function (b, i) {
    var donde = p.id + '[' + i + ']';
    if (!TIPOS[b.t]) { falla(donde + ': tipo de bloque desconocido "' + b.t + '"'); return; }
    TIPOS[b.t].forEach(function (c) { if (!b[c]) falla(donde + ' (' + b.t + '): falta "' + c + '"'); });
    if (b.t === 'thm' || b.t === 'def') {
      if (!enunciado(b.id)) falla(donde + ': ' + b.id + ' no está en enunciados.js');
      enMateria[b.id] = (enMateria[b.id] || 0) + 1;
      if (!KINDS[b.kind]) falla(donde + ': kind desconocido "' + b.kind + '"');
      if (b.num && /^\d/.test(b.num)) {
        var m = /^(\d+)\.(\d+)(?:–\d+\.(\d+))?$/.exec(b.num);
        if (!m) falla(donde + ': número raro "' + b.num + '"');
        else for (var k = +m[2]; k <= +(m[3] || m[2]); k++) {
          var c = b.kind + ' ' + m[1] + '.' + k;
          canon[c] = (canon[c] || 0) + 1;
        }
      }
    }
    if (b.t === 'thm' || b.t === 'extra') (b.demo || []).forEach(function (s, j) {
      if (!s || !(s.md || typeof s === 'string')) falla(donde + ': el paso ' + j + ' de la demostración está vacío');
    });
    if (b.t === 'ejercicio' && !ejercicio(b.ej)) falla(donde + ': el ejercicio ' + b.ej + ' no existe');
    if (b.t === 'tabla') b.filas.forEach(function (f, j) {
      if (f.length !== b.cols.length) falla(donde + ': la fila ' + j + ' tiene ' + f.length + ' celdas y hay ' + b.cols.length + ' columnas');
    });
    if (b.t === 'fig') {
      if (!FIGURAS[b.fig]) falla(donde + ': la figura "' + b.fig + '" no existe en js/viz/figuras.js');
      usadas[b.fig] = (usadas[b.fig] || 0) + 1;
    }
  });
});
ENUNCIADOS.forEach(function (e) {
  if (enMateria[e.id] !== 1) falla('el enunciado ' + e.id + ' está ' + (enMateria[e.id] || 0) + ' veces en la materia (debe estar 1)');
  if (e.kind !== 'definicion' && !(e.hip && e.tes && e.sim)) falla('el enunciado ' + e.id + ' no tiene Hip., Tesis y Símb.');
});
CANON.forEach(function (c) { if (canon[c] !== 1) falla('canon: «' + c + '» está ' + (canon[c] || 0) + ' veces'); });
Object.keys(canon).forEach(function (c) { if (CANON.indexOf(c) === -1) falla('canon: «' + c + '» no es del apunte'); });
Object.keys(FIGURAS).forEach(function (f) { if (usadas[f] !== 1) falla('la figura ' + f + ' se usa ' + (usadas[f] || 0) + ' veces (debe ser 1)'); });

/* ---- todo lo citado existe ---- */
var CAJAS = {};
SECCIONES_F.forEach(function (s) { s.grupos.forEach(function (g) {
  if (!g.id) return;
  if (CAJAS[g.id]) falla('formulario: grupo repetido ' + g.id);
  CAJAS[g.id] = 1;
  if (g.ubic && !(g.ubic.plana >= 1 && g.ubic.plana <= 6 && (g.ubic.col === 'izq' || g.ubic.col === 'der'))) falla('formulario: ubicación rara en ' + g.id);
  (g.cajas || []).forEach(function (c) { if (c.ref && !REFS.has(c.ref)) falla('formulario: la caja ' + c.ref + ' no está en la materia'); });
}); });
CAJAS['si-piden'] = 1;
function existe(ref) {
  if (ref.indexOf('ej:') === 0) return !!ejercicio(ref.slice(3));
  if (ref.indexOf('sim:') === 0) return !!(simulacro(ref.slice(4)) || problema(ref.slice(4)));
  if (ref.indexOf('caja:') === 0) return !!CAJAS[ref.slice(5)];
  return REFS.has(ref);
}
textos.forEach(function (t) {
  var re = /\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, m;
  while ((m = re.exec(t.s))) if (!existe(m[1])) falla(t.donde + ': [[' + m[1] + ']] no existe');
});
EJERCICIOS.concat(PROBLEMAS).forEach(function (e) {
  (e.usa || []).forEach(function (u) { if (!REFS.has(u)) falla((e.id) + ': usa «' + u + '», que no está en la materia'); });
});

/* ---- ejercicios ---- */
var ids = {};
EJERCICIOS.forEach(function (e) {
  if (ids[e.id]) falla('ejercicio repetido: ' + e.id);
  ids[e.id] = 1;
  ['id', 'rotulo', 'titulo', 'md', 'seccion'].forEach(function (c) { if (!e[c]) falla('ejercicio ' + e.id + ': falta ' + c); });
  if (!(e.usa && e.usa.length)) falla('ejercicio ' + e.id + ': sin «usa»');
  var pasos = (e.soluciones || []).reduce(function (t, s) { return t + s.pasos.length; }, 0) + ((e.guia && e.guia.pasos) || []).length;
  if (!pasos) falla('ejercicio ' + e.id + ': no trae solución');
});

/* ---- simulacros ---- */
if (SIMULACROS.length !== 6) falla('hay ' + SIMULACROS.length + ' simulacros (deben ser 6)');
SIMULACROS.forEach(function (s) {
  if (s.problemas.length !== 3) falla(s.id + ': tiene ' + s.problemas.length + ' problemas');
  s.problemas.forEach(function (pid) { if (!problema(pid)) falla(s.id + ': el problema ' + pid + ' no existe'); });
});
PROBLEMAS.forEach(function (p) {
  var suma = p.partes.reduce(function (t, q) { return t + (q.pts || 0); }, 0);
  if (Math.abs(suma - 6) > 1e-9) falla(p.id + ': las partes suman ' + suma + ' puntos (deben ser 6)');
  if (!p.pauta || !p.pauta.idea) { falla(p.id + ': sin pauta o sin Idea'); return; }
  var ets = p.partes.map(function (q) { return q.et; }).join(','), pets = p.pauta.partes.map(function (q) { return q.et; }).join(',');
  if (ets !== pets) falla(p.id + ': las partes del enunciado (' + ets + ') no son las de la pauta (' + pets + ')');
  p.pauta.partes.forEach(function (q) { if (!q.pasos.length) falla(p.id + ' (' + q.et + '): la pauta no tiene pasos'); });
});

/* ---- memoria ---- */
var todos = EJERCICIOS.map(function (e) { return 'ej:' + e.id; }).concat(PROBLEMAS.map(function (p) { return 'sim:' + p.id; }));
var enGrupo = {};
GRUPOS.forEach(function (g) {
  ['id', 'nombre', 'titulo', 'mantra', 'imagen', 'cadena', 'parentesco'].forEach(function (c) { if (!g[c]) falla('jugada ' + g.id + ': falta ' + c); });
  ['detector', 'esqueleto', 'formulas', 'trampas', 'items'].forEach(function (c) { if (!(g[c] && g[c].length)) falla('jugada ' + g.id + ': ' + c + ' vacío'); });
  g.formulas.forEach(function (f, i) {
    if (!f.nombre || !f.tex || !f.cuando) falla('jugada ' + g.id + ': la fórmula ' + i + ' está incompleta');
    if (f.tex && f.tex.indexOf('$$') !== 0) falla('jugada ' + g.id + ': la fórmula ' + i + ' no va en display');
    if (f.ref && !REFS.has(f.ref)) falla('jugada ' + g.id + ': la fórmula ' + i + ' cita ' + f.ref + ', que no existe');
  });
  g.items.forEach(function (r) { enGrupo[r] = (enGrupo[r] || 0) + 1; if (todos.indexOf(r) === -1) falla('jugada ' + g.id + ': ' + r + ' no existe'); });
});
var hs = {};
HERRAMIENTAS.forEach(function (h) {
  hs[h.id] = 1;
  if (!REFS.has(h.ref)) falla('herramienta ' + h.id + ': ' + h.ref + ' no existe');
  if (h.nombre.indexOf('$') !== -1) falla('herramienta ' + h.id + ': el nombre va sin TeX (sale en un title)');
});
todos.forEach(function (r) {
  if (enGrupo[r] !== 1) falla(r + ' está en ' + (enGrupo[r] || 0) + ' jugadas (debe estar en 1)');
  var g = GOLES[r];
  if (!g) { falla(r + ': sin tarjeta de gol'); return; }
  ['tener', 'jugada', 'h'].forEach(function (c) { if (!(g[c] && g[c].length)) falla(r + ': la tarjeta no tiene ' + c); });
  if (!g.gol || g.gol.indexOf('$$') !== 0) falla(r + ': el gol no va en display');
  if (!g.ojo) falla(r + ': la tarjeta no tiene ojo');
  (g.h || []).forEach(function (h) { if (!hs[h]) falla(r + ': herramienta desconocida ' + h); });
});
Object.keys(GOLES).forEach(function (r) { if (todos.indexOf(r) === -1) falla('gol de algo que no existe: ' + r); });
PARENTESCOS.forEach(function (p) { p.items.forEach(function (r) { if (todos.indexOf(r) === -1) falla('parentesco con ' + r + ', que no existe'); }); });

/* ---- la guía ---- */
RELAMPAGO.forEach(function (q, i) {
  if (q.n !== i + 1) falla('relámpago: el ' + (i + 1) + ' dice ser el ' + q.n);
  if (q.v !== 'V' && q.v !== 'F') falla('relámpago ' + q.n + ': respuesta «' + q.v + '»');
  if (!q.md || !q.por) falla('relámpago ' + q.n + ': falta el enunciado o la justificación');
});
if (DEMOSTRACIONES.length !== 12) falla('las demostraciones de memoria son ' + DEMOSTRACIONES.length + ' (deben ser 12)');

/* ---- fórmulas: $ y $$ cerrados, llaves balanceadas, comandos conocidos ---- */
var comandos = {};
textos.forEach(function (t) {
  var s = t.s.replace(/\\\$/g, '');
  if ((s.split('$$').length - 1) % 2) { falla(t.donde + ': $$ sin cerrar'); return; }
  var sin = s.replace(/\$\$[\s\S]*?\$\$/g, '');
  if ((sin.split('$').length - 1) % 2) falla(t.donde + ': $ sin cerrar -> ' + sin.slice(0, 90));
  (s.match(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g) || []).forEach(function (f) {
    var re = /\\([A-Za-z]+)/g, m;
    while ((m = re.exec(f))) comandos[m[1]] = comandos[m[1]] || t.donde;
    var ab = (f.match(/\{/g) || []).length - (f.match(/\\\{/g) || []).length;
    var ce = (f.match(/\}/g) || []).length - (f.match(/\\\}/g) || []).length;
    if (ab !== ce) falla(t.donde + ': llaves desbalanceadas en ' + f.slice(0, 80));
  });
});

return JSON.stringify({ FALLOS: fallos, COMANDOS: comandos, textos: textos.length, canon: Object.keys(canon).length });
"""

GLOBALES = {
    'content/index.js': ['SECCIONES', 'PARTES', 'REFS', 'KINDS'],
    'content/enunciados.js': ['ENUNCIADOS', 'enunciado'],
    'content/formulario.js': ['SECCIONES_F', 'SI_PIDEN'],
    'content/ejercicios.js': ['EJERCICIOS', 'ejercicio'],
    'content/simulacros.js': ['SIMULACROS', 'PROBLEMAS', 'simulacro', 'problema'],
    'content/memoria.js': ['GRUPOS', 'GOLES', 'HERRAMIENTAS', 'PARENTESCOS', 'METODO'],
    'content/guia.js': ['EVIDENCIA', 'ARQUETIPOS', 'RANKING', 'TRAMPAS', 'RELAMPAGO', 'DEMOSTRACIONES', 'CHECKLIST'],
    'content/erratas.js': ['ERRATAS', 'TIPOGRAFICAS', 'DIFERENCIAS'],
    'content/plan.js': ['PLAN'],
    'content/intro.js': ['NOTACION', 'MAPA', 'CAMBIOS'],
    'content/compactos.js': ['COMPACTOS'],
    'content/curso.js': ['CURSO', 'DOCUMENTOS'],
    'js/viz/figuras.js': ['FIGURAS'],
}


def main():
    sonda = ('var CANON = %s;\nvar METODO_F = __mod_content_formulario_js.METODO;\n' % CANON) + SONDA
    d = motor.correr(sonda, GLOBALES, 'bundle_contenido.js', entrada='content/index.js')
    macros = macros_de_index()
    fallos = list(d['FALLOS'])
    for cmd, donde in sorted(d['COMANDOS'].items()):
        if cmd not in TEX_REVISADOS and cmd not in macros:
            fallos.append(f'{donde}: comando de TeX sin revisar \\{cmd} (¿errata, o falta la macro en index.html?)')
    print(f"contenido: {d['textos']} textos revisados · {d['canon']} resultados del canon · {len(macros)} macros")
    for f in fallos:
        print('  FALLO', f)
    print('OK' if not fallos else f'{len(fallos)} FALLOS')
    return 0 if not fallos else 1


if __name__ == '__main__':
    sys.exit(main())
