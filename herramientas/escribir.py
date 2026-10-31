#!/usr/bin/env python3
"""escribir.py — de herramientas/borrador/borrador.json a los módulos de content/.

Segunda mitad de la conversión de una vez (la primera es tex2js.py).
Escribe en herramientas/borrador/content/ los módulos con la forma que
leen las vistas; de ahí se copian a content/ y se curan a mano. No pisa
content/ nunca.

    python3 herramientas/tex2js.py && python3 herramientas/escribir.py
"""

import json, os, re

AQUI = os.path.dirname(os.path.abspath(__file__))
BORR = os.path.join(AQUI, 'borrador')
OUT = os.path.join(BORR, 'content')
D = json.load(open(os.path.join(BORR, 'borrador.json'), encoding='utf-8'))

# ============================================================ JS

IDENT = re.compile(r'^[A-Za-z_$][\w$]*$')


def s_js(s):
    s = str(s)
    if '`' in s or '${' in s:
        raise ValueError('texto con ` o ${: ' + s[:80])
    if s.endswith('\\'):
        s = s.rstrip('\\').rstrip()
    if re.search(r"[\\$*`\n']", s) or len(s) > 60:
        return 'r`' + s + '`'
    return "'" + s + "'"


def corto(v):
    """Una representación de una línea, o None si no cabe."""
    if v is None:
        return 'null'
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, (int, float)):
        return str(v) if not isinstance(v, float) or not v.is_integer() else str(int(v))
    if isinstance(v, str):
        r = s_js(v)
        return r if '\n' not in r and len(r) < 90 else None
    if isinstance(v, list):
        partes = [corto(x) for x in v]
        if all(p is not None for p in partes):
            t = '[' + ', '.join(partes) + ']'
            return t if len(t) < 100 else None
        return None
    if isinstance(v, dict):
        partes = []
        for k, x in v.items():
            c = corto(x)
            if c is None:
                return None
            partes.append(f'{k if IDENT.match(k) else s_js(k)}: {c}')
        t = '{ ' + ', '.join(partes) + ' }'
        return t if len(t) < 110 else None
    raise TypeError(type(v))


def js(v, ind=0):
    c = corto(v)
    if c is not None:
        return c
    pad, pad2 = '  ' * ind, '  ' * (ind + 1)
    if isinstance(v, str):
        return s_js(v)
    if isinstance(v, list):
        return '[\n' + ',\n'.join(pad2 + js(x, ind + 1) for x in v) + '\n' + pad + ']'
    if isinstance(v, dict):
        filas = []
        for k, x in v.items():
            clave = k if IDENT.match(k) else s_js(k)
            filas.append(f'{pad2}{clave}: {js(x, ind + 1)}')
        return '{\n' + ',\n'.join(filas) + '\n' + pad + '}'
    raise TypeError(type(v))


def escribir(rel, cabecera, cuerpo):
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8') as f:
        f.write(cabecera.strip() + '\n\nconst r = String.raw;\n\n' + cuerpo.strip() + '\n')
    print('  ', os.path.relpath(p, AQUI))


def limpio(d):
    """Sin claves vacías."""
    return {k: v for k, v in d.items() if v not in (None, '', [], {})}


# ============================================================ ids de los extras

def id_extra(rotulo):
    r = rotulo.strip()
    if r.startswith('Lema 3.2.A'):
        return 'lema-3.2a'
    m = re.match(r'^H(\d)(?:\(([ab])\))?', r)
    if m:
        return 'h' + m.group(1) + (m.group(2) or '')
    return re.sub(r'[^a-z0-9]+', '-', r.lower()).strip('-')


# ============================================================ 1 · enunciados

def enunciados():
    filas = []
    for e in D['enunciados']:
        x = {k: e[k] for k in ('id', 'clave', 'kind', 'rotulo', 'num', 'nombre', 'ref') if k in e}
        for k in ('hip', 'tes', 'sim', 'ojo', 'def'):
            if k in e:
                x[k] = e[k]
        filas.append(x)
    escribir('enunciados.js', '''
/* ============================================================
   content/enunciados.js — los 43 enunciados, una sola vez

   Traducidos de interr_3/contenido_I3.tex (\\SetR{ID}{campo}{…}), que es
   la fuente que comparten el apunte mejorado y los dos formularios en
   LaTeX. Aquí los leen la materia, el formulario, las tarjetas flotantes
   y el Anki: el mismo texto en todas partes, como \\GetR allá.

   Numeración = la del apunte del profesor. Los campos son los de los
   formularios del usuario: `hip`, `tes`, `sim` (el enunciado en símbolos,
   listo para copiar), `ojo` (la hipótesis que el apunte omite: errata
   corregida) y `def` en las dos cajas de definiciones. `ref` es la
   referencia a Conway (página del libro; en el PDF, +14).
   ============================================================ */''',
            'export const ENUNCIADOS = ' + js(filas) + ''';

const POR_ID = new Map(ENUNCIADOS.map(e => [e.id, e]));

/** El enunciado de un id del sitio ('cor-3.4'), o null. */
export function enunciado(id) {
  return POR_ID.get(id) || null;
}''')


# ============================================================ 2 · materia

CAPITULOS = {
    'a31': dict(id='s31', num='3.1', romano='I', vineta='dual', paginas='pp. 13–14',
                titulo='El espacio dual de un espacio normado', corto='El dual y el bidual',
                bajada='El dual es Banach; el bidual y la inyección canónica; cómo se calcula una norma dual.'),
    'a32': dict(id='s32', num='3.2', romano='II', vineta='separacion', paginas='pp. 13–16',
                titulo='El teorema de Hahn–Banach y sus consecuencias', corto='Hahn–Banach',
                bajada='Extender bajo una función convexa y separar convexos: funcionales normantes, distancias, densidad y núcleos cerrados.'),
    'a33': dict(id='s33', num='3.3', romano='III', vineta='ondas', paginas='pp. 16–20',
                titulo='Topologías débiles', corto='Topologías débiles',
                bajada='La débil y la débil*, Mazur, las sucesiones, Banach–Alaoglu y la metrizabilidad de la bola dual.'),
    'a34': dict(id='s34', num='3.4', romano='IV', vineta='espejo', paginas='pp. 20–23',
                titulo='Espacios reflexivos', corto='Reflexivos',
                bajada='Helly, Goldstine y Kakutani; convexidad uniforme y Milman–Pettis; qué espacios no son reflexivos y por qué.'),
    'a35': dict(id='s35', num='3.5', romano='V', vineta='holder', paginas='pp. 23–25',
                titulo='Representación de (algunos) espacios duales', corto='Representación',
                bajada=r'Mazur–Ulam; los duales de $(\R^d,\nm\cdot_p)$, $\ell^p$, $c_0$ y $\ell^\infty$; Riesz.'),
}

# De dónde es cada demostración (a0_intro.tex, «Qué cambia respecto al apunte original»).
ORIGEN = {
    'prop-3.4': 'nuestra', 'prop-3.7': 'nuestra', 'cor-3.10': 'nuestra', 'cor-3.11': 'nuestra',
    'teo-3.11': 'nuestra', 'teo-3.13': 'nuestra', 'teo-3.14': 'nuestra',
    'teo-3.2': 'reordenada', 'teo-3.3': 'reordenada', 'teo-3.8': 'reordenada', 'teo-3.9': 'reordenada',
}


def bloque_materia(b):
    t = b['t']
    if t == 'thm':
        x = {'t': 'thm', 'id': b['id']}
        if b['id'] in ORIGEN:
            x['origen'] = ORIGEN[b['id']]
        for k in ('idea', 'demo', 'demo_titulo', 'demos_extra', 'obs', 'conway', 'notas'):
            if k in b:
                x[k] = b[k]
        return x
    if t == 'def':
        return limpio({'t': 'def', 'id': b['id'], 'obs': b.get('obs'), 'conway': b.get('conway')})
    if t == 'extra':
        x = {'t': 'extra', 'id': id_extra(b['rotulo']), 'rotulo': b['rotulo'], 'nombre': b['nombre'],
             'fuente': b['fuente'], 'hip': b['hip'], 'tes': b['tes'], 'sim': b['sim']}
        for k in ('idea', 'demo', 'obs', 'conway', 'notas'):
            if k in b:
                x[k] = b[k]
        return x
    if t == 'ejercicio':
        return {'t': 'ejercicio', 'ej': b['ej']}
    if t == 'tabla':
        return limpio({'t': 'tabla', 'cols': b['cols'], 'filas': b['filas']})
    if t == 'nota':
        return limpio({'t': 'nota', 'tono': b['tono'], 'titulo': b.get('titulo'), 'md': b['md']})
    return {k: v for k, v in b.items()}


def materia():
    for cap, meta in CAPITULOS.items():
        bloques = [bloque_materia(b) for b in D['materia'][cap]]
        sec = dict(meta)
        sec['partes'] = [{'id': meta['num'].replace('.', '-'), 'num': meta['num'], 'titulo': meta['titulo'],
                          'resumen': meta['bajada'], 'bloques': bloques}]
        escribir(f'materia/{meta["id"]}.js', f'''
/* ============================================================
   content/materia/{meta["id"]}.js — §{meta["num"]} · {meta["titulo"]}

   Del apunte mejorado (interr_3/apunte/{cap}.tex), en el orden del
   apunte. Los resultados con número traen SOLO su id: el enunciado vive en
   content/enunciados.js y se junta en content/index.js. Las demostraciones
   son pasos {{ md, por }}: `por` es la justificación que va a la derecha,
   entre corchetes, como en los formularios.
   ============================================================ */''', 'export default ' + js(sec) + ';')


# ============================================================ 3 · formulario

def formulario():
    u = D['ubicaciones']
    secciones = []
    for s in D['formulario']:
        grupos = []
        for g in s['grupos']:
            x = {}
            if g.get('id'):
                x['id'] = g['id']
                if g['id'] in u:
                    x['ubic'] = u[g['id']]
            if g.get('sub') and not g.get('cajas') and not g.get('cons'):
                grupos.append({'titulo': g['sub']})
                continue
            if g.get('subs'):
                x['titulo'] = g['subs'][0]
            cajas = []
            for c in g['cajas']:
                if c['tipo'] == 'extra':
                    cajas.append(limpio({'tipo': 'extra', 'id': c['id'], 'rotulo': c['rotulo'], 'nombre': c['nombre'],
                                         'fuente': c['fuente'], 'hip': c['hip'], 'tes': c['tes'], 'sim': c['sim'],
                                         'hot': c['hot'] or None}))
                else:
                    cajas.append(limpio({'tipo': c['tipo'], 'ref': c['ref'], 'hot': c['hot'] or None}))
            if cajas:
                x['cajas'] = cajas
            if g.get('cons'):
                x['cons_de'] = g.get('cons_de', '')
                x['cons'] = [limpio({'titulo': c['titulo'], 'md': c['md'], 'por': c.get('por'), 'hot': c.get('hot') or None})
                             for c in g['cons']]
            if g.get('infos'):
                x['infos'] = g['infos']
            grupos.append(limpio(x))
        secciones.append({'titulo': s['titulo'], 'paginas': s['paginas'], 'grupos': grupos})
    escribir('formulario.js', '''
/* ============================================================
   content/formulario.js — el formulario LEGAL, caja por caja

   De interr_3/formulario_I3_legal.tex: las mismas secciones, en el mismo
   orden, con cada caja (que trae su enunciado de content/enunciados.js por
   `ref`, o el suyo propio si es un extra H) y sus Consecuencias numeradas
   con [de qué se deducen]. `hot` es la ★ de «resultado central».

   `ubic` es la plana (1–6) y la columna (izq/der) donde EMPIEZA la caja en
   el PDF impreso: sale del .aux del LaTeX (zref), como el \\Donde de la
   guía. Sirve para los simulacros 4–6, que se hacen con el papel.
   ============================================================ */''', 'export const SECCIONES_F = ' + js(secciones) + ';')


# ============================================================ 4 · ejercicios

GEMELOS = {'E1': 'ej-3.1.2', 'E2': 'ej-3.1.4', 'E3': 'ej-3.1.3', 'E4': 'ej-3.1.1', 'E5': 'a10-1',
           'E6': 'a10-2', 'E7': 'ej-3.2.1', 'E8': 'a9-1', 'E9': 'ej-3.3.5', 'E10': 'ej-3.3.6',
           'E11': 'e11', 'E12': 'e12', 'E13': 'e13'}
SECCION_DE = {'ej-3.1.1': '3.1', 'ej-3.1.2': '3.1', 'ej-3.1.3': '3.1', 'ej-3.1.4': '3.1',
              'ej-3.2.1': '3.2', 'a9-1': '3.2', 'a10-1': '3.2', 'a10-2': '3.2',
              'ej-3.3.5': '3.3', 'ej-3.3.6': '3.3', 'ej-3.3.10': '3.3',
              'e11': '3.4', 'e12': '3.4', 'ej-3.4.2': '3.4', 'ej-3.4.1': '3.4',
              'a9-2': '3.5', 'e13': '3.5'}
ORDEN = ['ej-3.1.1', 'ej-3.1.2', 'ej-3.1.3', 'ej-3.1.4', 'ej-3.2.1', 'a9-1', 'a10-1', 'a10-2',
         'ej-3.3.5', 'ej-3.3.6', 'ej-3.3.10', 'e11', 'e12', 'ej-3.4.2', 'ej-3.4.1', 'a9-2', 'e13']


def ejercicios():
    por_id = {}
    for e in D['ejercicios']:
        rot = e['rotulo']
        x = {'id': e['id'], 'rotulo': re.sub(r'\s*\(=.*\)$', '', rot), 'titulo': e['titulo'],
             'fuente': e['fuente'], 'seccion': SECCION_DE.get(e['id'], ''),
             'md': e['md'], 'soluciones': e.get('soluciones', []), 'obs': e.get('obs', [])}
        m = re.search(r'\(=\s*(.*)\)', rot)
        if m:
            x['alias'] = m.group(1)
        por_id[e['id']] = x
    for g in D['guiados']:
        destino = GEMELOS[g['e']]
        guia = limpio({'e': g['e'], 'min': g['min'], 'titulo': g['titulo'], 'fuente': g['fuente'],
                       'hot': g['hot'] or None, 'senal': g.get('senal'), 'abro': g.get('abro'),
                       'idea': g.get('idea'), 'ojo': g.get('ojo'), 'conexion': g.get('conexion'),
                       'mira': g.get('mira'), 'pasos': g.get('pasos')})
        if destino in por_id:
            por_id[destino]['guia'] = guia
            if g['hot']:
                por_id[destino]['hot'] = True
        else:
            rot = {'a10-1': 'A10.1', 'a10-2': 'A10.2'}.get(destino, g['e'])
            por_id[destino] = limpio({'id': destino, 'rotulo': rot, 'titulo': g['titulo'], 'fuente': g['fuente'],
                                      'seccion': SECCION_DE.get(destino, ''), 'md': g['md'], 'guia': guia,
                                      'hot': g['hot'] or None})
    filas = [limpio(por_id[i]) for i in ORDEN if i in por_id]
    faltan = set(por_id) - set(ORDEN)
    if faltan:
        print('   ejercicios sin orden:', faltan)
    escribir('ejercicios.js', '''
/* ============================================================
   content/ejercicios.js — los ejercicios del §3, una ficha cada uno

   Juntan dos fuentes que en LaTeX estaban separadas:
     · el apunte mejorado (los Ej 3.k.n del profesor y las ayudantías 9–10,
       con su solución completa paso a paso y sus observaciones);
     · la guía (Parte II): el mismo ejercicio «como se resuelve en la
       prueba»: Señal, qué caja abrir, Idea, la solución corta con el
       rótulo de cada paso, Ojo y Conexión. Va en `guia`.
   E1–E10 de la guía son ejercicios del apunte (E1 = Ej 3.1.2…): aquí son
   UNA ficha con las dos capas. E11–E13 solo están en la guía.
   ============================================================ */''', 'export const EJERCICIOS = ' + js(filas) + ''';

/** El ejercicio de id `id` ('ej-3.2.1', 'a9-1', 'e12'), o null. */
export function ejercicio(id) {
  return EJERCICIOS.find(e => e.id === id) || null;
}''')


# ============================================================ 5 · simulacros

def pts(s):
    m = re.search(r'(\d+(?:,\d+)?)', s or '')
    return float(m.group(1).replace(',', '.')) if m else None


def simulacros():
    sims, probs = [], []
    material = {1: 'estudio', 2: 'estudio', 3: 'estudio', 4: 'legal', 5: 'legal', 6: 'legal'}
    for s in D['simulacros']:
        n = s['n']
        ids = []
        for k, p in enumerate(s['problemas'], 1):
            pid = f'sim-{n}-p{k}'
            ids.append(pid)
            pa = next((x for x in D['pautas'][str(n)] if x['n'] == k), None)
            x = {'id': pid, 'sim': f'sim-{n}', 'n': k, 'arquetipo': f'P{k}', 'titulo': p['titulo'],
                 'tiempo': p['tiempo'].replace('$\\approx$', '≈').strip(), 'md': p.get('md', ''),
                 'partes': [{'et': q['et'], 'md': q['md'], 'pts': pts(q['pts'])} for q in p['partes']]}
            if p.get('cola'):
                x['cola'] = p['cola']
            if pa:
                x['pauta'] = limpio({'idea': pa['idea'], 'intro': pa.get('intro'), 'partes': pa['partes'],
                                     'errores': pa.get('errores'), 'puntaje': pa.get('puntaje')})
            probs.append(limpio(x))
        tema = re.sub(r'\s*·\s*con formulario legal', '', s['tema'])
        sims.append({'id': f'sim-{n}', 'n': n, 'tema': tema, 'material': material[n], 'minutos': 120,
                     'problemas': ids})
    escribir('simulacros.js', '''
/* ============================================================
   content/simulacros.js — los seis simulacros de la guía, con su pauta

   De interr_3/guia/g3_simulacros.tex (los enunciados) y g4–g5 (las
   pautas). Formato de la I2 del profesor: tres problemas de 6 puntos
   —P1 teoría guiada, P2 cálculo concreto, P3 estructural o aplicado—,
   cada uno con partes (a), (b), (c) y sus puntos. 2 horas.

   Material: los simulacros 1–3 se hacen con el formulario de ESTUDIO y
   los 4–6 SOLO con el legal, como dice el calendario (la cabecera del
   LaTeX decía «legal» en los seis).

   La pauta: la Idea (qué caja abrir), los pasos de cada parte con su
   [justificación], los errores típicos y el puntaje sugerido.
   ============================================================ */''',
            'export const SIMULACROS = ' + js(sims) + ';\n\nexport const PROBLEMAS = ' + js(probs) + ''';

export function simulacro(id) {
  return SIMULACROS.find(s => s.id === id) || null;
}

export function problema(id) {
  return PROBLEMAS.find(p => p.id === id) || null;
}''')


# ============================================================ 6 · la guía (pronóstico, relámpago, final)

def guia():
    f = D['final']
    claves = list(f.keys())
    enun = f[claves[0]]['items']
    resp = f[claves[1]]['items']
    relampago = []
    for k, (e, r) in enumerate(zip(enun, resp), 1):
        m = re.match(r'^(?:La primera )?\*\*([VF])\*\*[:.]?\s*(.*)$', r)
        if m:
            v, just = m.group(1), m.group(2).strip()
        else:
            v, just = '?', r
        just = re.sub(r'^\((.*)\)\.?$', r'\1', just)
        relampago.append({'n': k, 'md': e, 'v': v, 'por': just})
    demos = f[claves[2]]['items']
    check = f[claves[3]]['items']
    escribir('guia.js', '''
/* ============================================================
   content/guia.js — lo de la guía que no es ni ejercicio ni simulacro

   De interr_3/guia/g0_uso.tex (el método), g1_profe.tex (qué puede
   preguntar el profe) y g6_final.tex (test relámpago, demostraciones de
   memoria y checklist).
   ============================================================ */''',
            'export const RELAMPAGO = ' + js(relampago) + ';\n\nexport const DEMOSTRACIONES = ' + js(demos) +
            ';\n\nexport const CHECKLIST = ' + js(check) + ';\n\nexport const PRONOSTICO_CRUDO = ' + js(D['pronostico']) +
            ';\n\nexport const USO_CRUDO = ' + js(D['uso']) + ';')


def main():
    os.makedirs(OUT, exist_ok=True)
    enunciados()
    materia()
    formulario()
    ejercicios()
    simulacros()
    guia()


if __name__ == '__main__':
    main()
