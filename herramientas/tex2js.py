#!/usr/bin/env python3
"""tex2js.py — el material LaTeX de interr_3/ pasado a datos, UNA vez.

No es parte del sitio (build.sh no lo copia). Lee los .tex que el usuario
compila con latexmk —enunciados compartidos, apunte mejorado, formulario
legal y guía— y deja en herramientas/borrador/ un JSON con todo y los
borradores de los módulos de content/. Después esos módulos se CURAN A
MANO (ids, enlaces, notas, figuras) y desde ahí los .js de content/ son la
fuente del sitio, como en integracion-i3: si se vuelve a correr esto, no
pisa content/.

    python3 herramientas/tex2js.py            # escribe herramientas/borrador/
    python3 herramientas/tex2js.py --avisos   # lista los comandos que no supo traducir

Cómo lee: un lector de macros con conteo de llaves (no expresiones
regulares sobre el TeX entero: los campos llevan llaves anidadas, saltos
de línea y fórmulas). Las fórmulas $…$, $$…$$ y \\[…\\] pasan intactas
—MathJax tiene las mismas macros que notacion_I3.tex— salvo \\not\\iso,
que pasa a \\ncong. El texto pasa al markdown mínimo de js/math.js.

Ojo con los nombres que chocan entre archivos: \\Extra es una caja
morada en el apunte y una fila «Conexión» en la guía; \\Idea, \\Sol, Caja
y Dem también cambian de sentido. Cada extractor sabe en qué archivo está.
"""

import json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
FUENTE = os.path.normpath(os.path.join(RAIZ, '..', 'interr_3'))
SALIDA = os.path.join(AQUI, 'borrador')

AVISOS = {}


def aviso(cmd, donde):
    AVISOS.setdefault(cmd, donde)


# ============================================================ lectura

def quitar_comentarios(s):
    lineas = []
    for l in s.split('\n'):
        m = re.search(r'(?<!\\)%', l)
        lineas.append(l[:m.start()] if m else l)
    return '\n'.join(lineas)


def leer(rel):
    return quitar_comentarios(open(os.path.join(FUENTE, rel), encoding='utf-8').read())


def saltar(s, i):
    while i < len(s) and s[i] in ' \t\n':
        i += 1
    return i


def grupo(s, i):
    """s[i] == '{': devuelve (contenido, posición tras la llave que cierra)."""
    if i >= len(s) or s[i] != '{':
        raise ValueError('se esperaba { en: ' + s[i:i + 60])
    prof, j = 0, i
    while j < len(s):
        c = s[j]
        if c == '\\':
            j += 2
            continue
        if c == '{':
            prof += 1
        elif c == '}':
            prof -= 1
            if prof == 0:
                return s[i + 1:j], j + 1
        j += 1
    raise ValueError('llave sin cerrar: ' + s[i:i + 80])


def opcional(s, i):
    j = saltar(s, i)
    if j < len(s) and s[j] == '[':
        prof, k = 0, j + 1
        while k < len(s):
            c = s[k]
            if c == '\\':
                k += 2
                continue
            if c == '{':
                prof += 1
            elif c == '}':
                prof -= 1
            elif c == ']' and prof == 0:
                return s[j + 1:k], k + 1
            k += 1
    return None, i


def args(s, i, n, opt=False):
    o = None
    if opt:
        o, i = opcional(s, i)
    vals = []
    for _ in range(n):
        i = saltar(s, i)
        v, i = grupo(s, i)
        vals.append(v)
    return o, vals, i


def fin_entorno(s, i, nombre):
    """Desde i (dentro del entorno), el cuerpo y la posición tras \\end{nombre}."""
    prof = 1
    pat = re.compile(r'\\(begin|end)\{' + re.escape(nombre) + r'\}')
    for m in pat.finditer(s, i):
        prof += 1 if m.group(1) == 'begin' else -1
        if prof == 0:
            return s[i:m.start()], m.end()
    raise ValueError('entorno sin cerrar: ' + nombre)


# ============================================================ ids

def id_resultado(clave):
    """La clave del LaTeX (T3.2, C3.4, LM…) → el id del sitio (teo-3.2, cor-3.4…)."""
    c = clave.strip()
    fijos = {'D3.1': 'def-dual', 'D3.3': 'def-3.1', 'LM': 'lema-minkowski', 'A10.2': 'prop-a10.2',
             'Tablas': 'tablas', 'cols': 'cols'}
    if c in fijos:
        return fijos[c]
    m = re.match(r'^([TCPL])(\d+\.\d+)$', c)
    if m:
        return {'T': 'teo', 'C': 'cor', 'P': 'prop', 'L': 'lema'}[m.group(1)] + '-' + m.group(2)
    m = re.match(r'^H(\d)([ab]?)$', c)
    if m:
        return 'h' + m.group(1) + m.group(2)
    m = re.match(r'^Ej\s*(\d\.\d)\.(\d+|x)$', c)
    if m:
        return ('ejs-' + m.group(1)) if m.group(2) == 'x' else ('ej-' + m.group(1) + '.' + m.group(2))
    m = re.match(r'^A(\d+)\.(\d+)$', c)
    if m:
        return 'a' + m.group(1) + '-' + m.group(2)
    return c.lower().replace(' ', '-')


def id_ejercicio(rotulo):
    """«Ej 3.2.1 (= A9.3)» → ej-3.2.1; «A9.1» → a9-1; «A9.2 (= Ej 3.3.3)» → a9-2."""
    r = rotulo.strip()
    m = re.match(r'^Ej\s*(\d\.\d\.\d+)', r)
    if m:
        return 'ej-' + m.group(1)
    m = re.match(r'^A(\d+)\.(\d+)', r)
    if m:
        return 'a' + m.group(1) + '-' + m.group(2)
    m = re.match(r'^E(\d+)', r)
    if m:
        return 'e' + m.group(1)
    return re.sub(r'[^a-z0-9.]+', '-', r.lower()).strip('-')


# ============================================================ TeX → markdown mínimo

SIMPLES = {
    'S': '§', '%': '%', '&': '&', '#': '#', '_': '_', '{': '{', '}': '}',
    'ldots': '…', 'dots': '…', ',': '\u202f', ' ': ' ', ';': ' ', ':': ' ', '!': '',
    'quad': ' ', 'qquad': ' ', 'hfill': ' ', 'hfil': ' ', 'noindent': '', 'par': '\n\n',
    'medskip': '', 'smallskip': '', 'bigskip': '', 'newline': ' \\\n', 'linebreak': '',
    'nopagebreak': '', 'allowbreak': '', 'Dl': '\n\n', 'nl': ' \\\n', 'hot': '', 'hotmark': '',
    'centering': '', 'raggedright': '', 'RaggedRight': '', 'clearpage': '', 'phantomsection': '',
    'small': '', 'footnotesize': '', 'scriptsize': '', 'large': '', 'Large': '', 'LARGE': '',
    'normalsize': '', 'sffamily': '', 'bfseries': '', 'itshape': '', 'mdseries': '', 'upshape': '',
    'selectfont': '', 'porfont': '', 'demfont': '', 'cuerpo': '', 'chico': '', 'unskip': '',
    'textbackslash': '\\', 'checkmark': '✓', 'tableofcontents': '', 'maketitle': '',
    'toprule': '', 'midrule': '', 'bottomrule': '', 'hline': '', 'break': '',
    'Sol': '', 'notacion': '', 'item': '\n- ',
}
DOS_MARCAS = {'textbf': ('**', '**'), 'emph': ('*', '*'), 'textit': ('*', '*'), 'textsl': ('*', '*'),
              'textsc': ('', ''), 'textsf': ('', ''), 'texttt': ('`', '`'), 'textrm': ('', ''),
              'mbox': ('', ''), 'text': ('', ''), 'underline': ('', ''), 'textup': ('', ''),
              'textnormal': ('', ''), 'textmd': ('', '')}
TRAGAR_1 = {'label', 'ref', 'pageref', 'needspace', 'vspace', 'hspace', 'Marca', 'Donde', 'cite',
            'setcounter', 'stepcounter', 'markboth', 'pagestyle', 'thispagestyle', 'rule'}


def arreglar_mate(m):
    m = m.replace(r'\not\iso', r'\ncong')
    # «${» se interpolaría dentro de una plantilla de JS: un espacio lo evita.
    if m.startswith('${'):
        m = '$ ' + m[1:]
    return m


def buscar_dolar(s, i):
    """Posición del $ que cierra el que abre en i (sin contar \\$)."""
    j = i
    while j < len(s):
        if s[j] == '\\':
            j += 2
            continue
        if s[j] == '$':
            return j
        j += 1
    raise ValueError('$ sin cerrar: ' + s[i - 1:i + 60])


def md(tex, donde='?'):
    """TeX → markdown de js/math.js. Las fórmulas pasan enteras."""
    s = tex
    out = []
    i = 0
    while i < len(s):
        c = s[i]
        if s.startswith('$$', i):
            j = s.index('$$', i + 2)
            out.append(arreglar_mate('$$' + s[i + 2:j] + '$$'))
            i = j + 2
            continue
        if c == '$':
            j = buscar_dolar(s, i + 1)
            out.append(arreglar_mate('$' + s[i + 1:j] + '$'))
            i = j + 1
            continue
        if s.startswith('\\[', i):
            j = s.index('\\]', i + 2)
            out.append('\n$$' + arreglar_mate(s[i + 2:j]).strip() + '$$\n')
            i = j + 2
            continue
        if s.startswith('\\(', i):
            j = s.index('\\)', i + 2)
            out.append('$' + arreglar_mate(s[i + 2:j]) + '$')
            i = j + 2
            continue
        if c == '\\':
            m = re.match(r'\\([A-Za-z]+|.)', s[i:])
            nombre = m.group(1)
            i += len(m.group(0))
            if nombre == '\\':                        # \\ en texto: salto
                _, i = opcional(s, i)
                out.append(' \\\n')
                continue
            if nombre in DOS_MARCAS:
                a, b = DOS_MARCAS[nombre]
                v, i = grupo(s, saltar(s, i))
                out.append(a + md(v, donde).strip() + b)
                continue
            if nombre in ('textcolor', 'colorbox'):
                _, (col, v), i = args(s, i, 2)
                out.append(md(v, donde))
                continue
            if nombre == 'fcolorbox':
                _, (a1, a2, v), i = args(s, i, 3)
                out.append(md(v, donde))
                continue
            if nombre == 'Ab':
                _, (clave, txt), i = args(s, i, 2)
                out.append('[[caja:' + id_resultado(clave) + '|' + md(txt, donde).strip() + ']]')
                continue
            if nombre == 'dir':
                _, (v,), i = args(s, i, 1)
                out.append('**(' + md(v, donde).strip() + ')** ')
                continue
            if nombre == 'por':
                _, (v,), i = args(s, i, 1)
                out.append('⟦POR⟧' + md(v, donde).strip() + '⟦/POR⟧')
                continue
            if nombre == 'pts':
                _, (v,), i = args(s, i, 1)
                out.append('⟦PTS⟧' + md(v, donde).strip() + '⟦/PTS⟧')
                continue
            if nombre == 'href':
                _, (url, txt), i = args(s, i, 2)
                out.append(md(txt, donde))
                continue
            if nombre == 'footnote':
                _, (v,), i = args(s, i, 1)
                out.append(' (' + md(v, donde).strip() + ')')
                continue
            if nombre in TRAGAR_1:
                _, _, i = args(s, i, 1, opt=True)
                continue
            if nombre in ('begin', 'end'):
                v, i = grupo(s, saltar(s, i))
                if nombre == 'begin':
                    _, i = opcional(s, i)
                    if v in ('itemize', 'enumerate', 'pasos'):
                        out.append('\n')
                    elif v not in ('center', 'flushleft', 'small', 'minipage'):
                        aviso('\\begin{' + v + '}', donde)
                    if v == 'minipage':
                        _, _, i = args(s, i, 1)
                else:
                    out.append('\n')
                continue
            if nombre in SIMPLES:
                out.append(SIMPLES[nombre])
                continue
            aviso('\\' + nombre, donde)
            out.append('\\' + nombre)
            continue
        if c == '{':
            v, i = grupo(s, i)
            out.append(md(v, donde))
            continue
        if c == '}':
            i += 1
            continue
        if c == '~':
            out.append('\u00a0')
            i += 1
            continue
        if s.startswith('---', i):
            out.append('—'); i += 3; continue
        if s.startswith('--', i):
            out.append('–'); i += 2; continue
        if s.startswith('``', i):
            out.append('«'); i += 2; continue
        if s.startswith("''", i):
            out.append('»'); i += 2; continue
        out.append(c)
        i += 1
    texto = ''.join(out)
    return limpiar(texto)


def limpiar(t):
    t = t.replace('\u202f', ' ')
    t = re.sub(r'[ \t]+\n', '\n', t)
    t = re.sub(r'\n[ \t]+', '\n', t)
    t = re.sub(r'(?<! )\\\n', ' \\\n', t)         # « \» siempre con su espacio
    t = re.sub(r' \\\n\n+', ' \\\n', t)             # \\nl seguido de un salto: uno solo
    t = re.sub(r'\n{3,}', '\n\n', t)
    t = re.sub(r'[ \t]{2,}', ' ', t)
    t = re.sub(r'\n- \n', '\n', t)
    return t.strip().rstrip('\\').strip()


def una_linea(t):
    """Un texto que va en una sola línea (título, celda): sin saltos fuera de las fórmulas."""
    partes = re.split(r'(\$\$[\s\S]*?\$\$|\$[^$]*\$)', t)
    return ''.join(p if p.startswith('$') else re.sub(r'\s*\n\s*', ' ', p) for p in partes).strip()


# ============================================================ pasos, listas y tablas

def items(cuerpo):
    """Los \\item de un entorno de lista, en crudo (TeX)."""
    piezas = re.split(r'\\item\b', cuerpo)
    return [p for p in piezas[1:]]


def paso(tex, donde):
    """Un paso: {md, por} (la justificación entre corchetes, si la hay)."""
    t = md(tex, donde)
    pors = re.findall(r'⟦POR⟧(.*?)⟦/POR⟧', t, re.S)
    t = re.sub(r'\s*⟦POR⟧.*?⟦/POR⟧\s*', ' ', t, flags=re.S).strip()
    d = {'md': t}
    if pors:
        d['por'] = '; '.join(p.strip() for p in pors)
    return d


def pasos_de(cuerpo, donde):
    """Cuerpo de Dem/Sol/pasos/enumerate → lista de pasos."""
    m = re.search(r'\\begin\{(pasos|enumerate)\}', cuerpo)
    if m:
        _, i = opcional(cuerpo, m.end())
        dentro, _ = fin_entorno(cuerpo, i, m.group(1))
        cuerpo = dentro
    return [paso(x, donde) for x in items(cuerpo) if x.strip()]


def lista_md(cuerpo, donde, ordenada=False):
    xs = [una_linea(md(x, donde)) for x in items(cuerpo) if x.strip()]
    return '\n'.join((f'{k + 1}. ' if ordenada else '- ') + x for k, x in enumerate(xs))


def partir_fuera(s, sep):
    """Parte s por `sep` (\\\\ o &) fuera de llaves y fórmulas."""
    out, prof, i, ini, en_mate = [], 0, 0, 0, False
    while i < len(s):
        c = s[i]
        if c == '\\' and not s.startswith(sep, i):
            i += 2
            continue
        if c == '$':
            en_mate = not en_mate
        elif c == '{':
            prof += 1
        elif c == '}':
            prof -= 1
        elif not en_mate and prof == 0 and s.startswith(sep, i):
            out.append(s[ini:i])
            i += len(sep)
            ini = i
            continue
        i += 1
    out.append(s[ini:])
    return out


def tabla(cuerpo, donde):
    """Cuerpo de tabular/tabularx (sin las especificaciones) → {cols, filas}."""
    cuerpo = re.sub(r'\\(toprule|midrule|bottomrule|hline)\b', '', cuerpo)
    cuerpo = re.sub(r'\\cmidrule(\([^)]*\))?\{[^}]*\}', '', cuerpo)
    cuerpo = re.sub(r'\\renewcommand\{\\arraystretch\}\{[^}]*\}', '', cuerpo)
    filas = []
    for f in partir_fuera(cuerpo, '\\\\'):
        f = f.strip()
        if f.startswith('['):
            f = re.sub(r'^\[[^\]]*\]', '', f).strip()
        if not f:
            continue
        filas.append([una_linea(md(c.strip(), donde)) for c in partir_fuera(f, '&')])
    if not filas:
        return None
    cols = [re.sub(r'^\*\*(.*)\*\*$', r'\1', c) for c in filas[0]]
    return {'cols': cols, 'filas': filas[1:]}


def entorno_tabla(s, i):
    """Desde \\begin{tabularx} (o tabular): (tabla cruda, fin)."""
    m = re.match(r'\\begin\{(tabularx|tabular)\}', s[i:])
    nombre = m.group(1)
    j = i + len(m.group(0))
    if nombre == 'tabularx':
        _, j = grupo(s, saltar(s, j))
    _, j = grupo(s, saltar(s, j))
    cuerpo, fin = fin_entorno(s, j, nombre)
    return cuerpo, fin


# ============================================================ 1 · enunciados

def titulo_partido(tt):
    """«Teorema 3.2 · Hahn--Banach analítico» → ('Teorema 3.2', 'Hahn–Banach analítico')."""
    t = una_linea(md(tt))
    if ' · ' in t:
        a, b = t.split(' · ', 1)
        return a.strip(), b.strip()
    return t, ''


def kind_de(rotulo):
    r = rotulo.lower()
    for k, pre in (('definicion', 'defini'), ('teorema', 'teorema'), ('corolario', 'corolario'),
                   ('proposicion', 'proposici'), ('lema', 'lema')):
        if r.startswith(pre):
            return k
    return 'teorema'


def num_de(rotulo):
    if rotulo.startswith('Definiciones'):
        return None
    m = re.search(r'\((A\d+\.\d+)\)', rotulo)
    if m:
        return m.group(1)
    m = re.search(r'(\d+\.\d+(?:\s*[–-]\s*\d+\.\d+)?)', rotulo)
    if m:
        return re.sub(r'\s*[–-]\s*', '–', m.group(1))
    m = re.search(r'\((A\d+\.\d+)\)', rotulo)
    return m.group(1) if m else None


def enunciados():
    s = leer('contenido_I3.tex')
    s = s[s.index('\\makeatother'):]            # tras las definiciones de \SetR y \GetR
    datos, orden = {}, []
    i = 0
    while True:
        k = s.find('\\SetR', i)
        if k < 0:
            break
        _, (clave, campo, valor), i = args(s, k + 5, 3)
        if clave not in datos:
            datos[clave] = {}
            orden.append(clave)
        datos[clave][campo] = valor
    salida = []
    for clave in orden:
        d = datos[clave]
        rot, nombre = titulo_partido(d['tt'])
        e = {'id': id_resultado(clave), 'clave': clave, 'kind': kind_de(rot), 'rotulo': rot,
             'num': num_de(rot), 'nombre': nombre, 'ref': una_linea(md(d.get('ref', ''), clave))}
        for campo in ('hip', 'tes', 'sim', 'ojo', 'def'):
            if campo in d:
                e[campo] = md(d[campo], clave + '.' + campo)
        salida.append(e)
    return salida


# ============================================================ 2 · el apunte

def bloques_apunte(rel):
    s = leer(rel)
    bloques, ejercicios = [], []
    ultimo = None          # el bloque al que se pegan Idea, Dem, Obs, Conway
    i, texto = 0, []

    def volcar():
        t = ''.join(texto).strip()
        texto.clear()
        if not t:
            return
        for parrafo in re.split(r'\n\s*\n', t):
            p = md(parrafo, rel).strip()
            if p:
                bloques.append({'t': 'p', 'md': p})

    while i < len(s):
        if s[i] != '\\':
            texto.append(s[i])
            i += 1
            continue
        m = re.match(r'\\([A-Za-z]+)', s[i:])
        if not m:
            texto.append(s[i:i + 2])
            i += 2
            continue
        cmd = m.group(1)
        j = i + len(m.group(0))
        if cmd in ('section', 'clearpage', 'needspace'):
            volcar()
            if cmd in ('section', 'needspace'):
                _, _, j = args(s, j, 1)
            i = j
            continue
        if cmd in ('subsection', 'subsubsection'):
            volcar()
            _, (t,), i = args(s, j, 1)
            bloques.append({'t': 'h', 'txt': una_linea(md(t, rel))})
            ultimo = None
            continue
        if cmd in ('Resultado', 'Corolario', 'Definiciones'):
            volcar()
            _, (clave,), i = args(s, j, 1)
            b = {'t': 'def' if cmd == 'Definiciones' else 'thm', 'id': id_resultado(clave)}
            bloques.append(b)
            ultimo = b
            continue
        if cmd == 'Extra':
            volcar()
            _, (t, f, h, te, si), i = args(s, j, 5)
            rot, nombre = titulo_partido(t)
            b = {'t': 'extra', 'rotulo': rot, 'nombre': nombre, 'fuente': una_linea(md(f, rel)),
                 'hip': md(h, rel), 'tes': md(te, rel), 'sim': md(si, rel)}
            bloques.append(b)
            ultimo = b
            continue
        if cmd == 'Idea':
            _, (v,), i = args(s, j, 1)
            if ultimo is not None:
                ultimo['idea'] = md(v, rel)
            else:
                bloques.append({'t': 'nota', 'tono': 'idea', 'md': md(v, rel)})
            continue
        if cmd in ('Obs', 'Conway'):
            volcar()
            _, (v,), i = args(s, j, 1)
            campo = 'obs' if cmd == 'Obs' else 'conway'
            if ultimo is not None:
                ultimo.setdefault(campo, []).append(md(v, rel))
            else:
                bloques.append({'t': 'nota', 'tono': 'metodo' if cmd == 'Obs' else 'conway', 'md': md(v, rel)})
            continue
        if cmd == 'Nota':
            volcar()
            _, (t, v), i = args(s, j, 2)
            n = {'titulo': una_linea(md(t, rel)), 'md': md(v, rel)}
            if ultimo is not None:
                ultimo.setdefault('notas', []).append(n)
            else:
                bloques.append({'t': 'nota', 'tono': 'trampa', 'titulo': n['titulo'], 'md': n['md']})
            continue
        if cmd == 'Errata':
            volcar()
            _, (v,), i = args(s, j, 1)
            bloques.append({'t': 'errata', 'md': md(v, rel)})
            continue
        if cmd == 'begin':
            v, k = grupo(s, saltar(s, j))
            if v == 'Dem':
                volcar()
                tit, k = opcional(s, k)
                cuerpo, i = fin_entorno(s, k, 'Dem')
                dem = pasos_de('\\begin{pasos}' + cuerpo + '\\end{pasos}', rel)
                if ultimo is not None:
                    if 'demo' in ultimo:
                        ultimo.setdefault('demos_extra', []).append({'titulo': md(tit or '', rel), 'pasos': dem})
                    else:
                        ultimo['demo'] = dem
                        if tit:
                            ultimo['demo_titulo'] = md(tit, rel)
                continue
            if v == 'Ejercicio':
                volcar()
                _, (rot, tit, fue), k2 = args(s, k, 3)
                cuerpo, i = fin_entorno(s, k2, 'Ejercicio')
                e = {'id': id_ejercicio(una_linea(md(rot, rel))), 'rotulo': una_linea(md(rot, rel)),
                     'titulo': una_linea(md(tit, rel)), 'fuente': una_linea(md(fue, rel)),
                     'md': md(cuerpo, rel), 'capitulo': rel}
                ejercicios.append(e)
                b = {'t': 'ejercicio', 'ej': e['id']}
                bloques.append(b)
                ultimo = e
                continue
            if v == 'Sol':
                volcar()
                tit, k = opcional(s, k)
                cuerpo, i = fin_entorno(s, k, 'Sol')
                pasos = pasos_de('\\begin{pasos}' + cuerpo + '\\end{pasos}', rel)
                if ultimo is not None:
                    ultimo.setdefault('soluciones', []).append({'titulo': md(tit or 'Solución', rel), 'pasos': pasos})
                continue
            if v in ('tabularx', 'tabular'):
                volcar()
                cuerpo, i = entorno_tabla(s, i)
                t = tabla(cuerpo, rel)
                if t:
                    bloques.append(dict({'t': 'tabla'}, **t))
                continue
            if v in ('itemize', 'enumerate'):
                volcar()
                _, k = opcional(s, k)
                cuerpo, i = fin_entorno(s, k, v)
                bloques.append({'t': 'p', 'md': lista_md(cuerpo, rel, v == 'enumerate')})
                continue
            if v == 'tikzpicture':
                volcar()
                _, i = fin_entorno(s, k, v)
                bloques.append({'t': 'mapa'})
                continue
            if v == 'center':
                i = k
                continue
            texto.append(s[i:k])
            i = k
            continue
        if cmd == 'end':
            _, k = grupo(s, saltar(s, j))
            i = k
            continue
        if cmd in ('renewcommand',):
            _, _, i = args(s, j, 2)
            continue
        # cualquier otro comando: al texto, que md() sabrá (o avisará)
        texto.append(s[i:j])
        i = j
    volcar()
    return bloques, ejercicios


# ============================================================ 3 · el formulario legal

def ubicaciones():
    """Plana y columna de cada grupo del formulario legal (de su .aux, zref)."""
    aux = open(os.path.join(FUENTE, 'formulario_I3_legal.aux'), encoding='utf-8').read()
    u = {}
    for m in re.finditer(r'\\zref@newlabel\{([^}]+):ini\}\{\\posx\{(\d+)\}\\posy\{(\d+)\}\\abspage\{(\d+)\}\}', aux):
        clave, x, y, p = m.group(1), int(m.group(2)), int(m.group(3)), int(m.group(4))
        u[id_resultado(clave)] = {'plana': p, 'col': 'izq' if x < 300 * 65536 else 'der'}
    return u


def formulario():
    s = leer('formulario_I3_legal.tex')
    s = s[s.index('\\begin{multicols*}'):]
    secciones, actual, grupo_act = [], None, None
    i = 0

    def nueva_caja(tipo, clave=None, extra=None, hot=False):
        nonlocal grupo_act
        c = {'tipo': tipo, 'hot': hot}
        if clave:
            c['ref'] = id_resultado(clave)
        if extra:
            c.update(extra)
        if grupo_act is not None:
            grupo_act['cajas'].append(c)
        else:
            actual['grupos'].append({'id': c.get('ref') or c.get('id'), 'cajas': [c], 'cons': [], 'textos': []})
        return c

    while i < len(s):
        m = re.compile(r'\\(Sec|Sub|Caja|CajaC|CajaD|CajaH|begin|end)\b').search(s, i)
        if not m:
            break
        cmd = m.group(1)
        j = m.end()
        if cmd == 'Sec':
            _, (t, pag), i = args(s, j, 2)
            actual = {'titulo': una_linea(md(t)), 'paginas': una_linea(md(pag)), 'grupos': []}
            secciones.append(actual)
            continue
        if cmd == 'Sub':
            _, (t,), i = args(s, j, 1)
            hot = '\\hotmark' in t or '\\hot' in t
            tit = una_linea(md(t))
            g = {'id': None, 'sub': tit, 'hot': hot, 'cajas': [], 'cons': [], 'textos': []}
            if grupo_act is not None:
                grupo_act['subs'] = grupo_act.get('subs', []) + [tit]
            else:
                actual['grupos'].append(g)
            continue
        if cmd in ('Caja', 'CajaC'):
            o, (clave,), i = args(s, j, 1, opt=True)
            nueva_caja('cor' if cmd == 'CajaC' else 'res', clave, hot=bool(o and 'hotmark' in o))
            continue
        if cmd == 'CajaD':
            _, (clave,), i = args(s, j, 1)
            nueva_caja('def', clave)
            continue
        if cmd == 'CajaH':
            _, (t, f, h, te, si), i = args(s, j, 5)
            rot, nombre = titulo_partido(t)
            nueva_caja('extra', extra={'id': id_resultado(rot.split()[0]), 'rotulo': rot, 'nombre': nombre,
                                       'fuente': una_linea(md(f)), 'hip': md(h), 'tes': md(te), 'sim': md(si)},
                       hot='hotmark' in t)
            continue
        if cmd == 'begin':
            v, k = grupo(s, saltar(s, j))
            if v == 'G':
                clave, k = grupo(s, saltar(s, k))
                grupo_act = {'id': id_resultado(clave), 'cajas': [], 'cons': [], 'textos': []}
                actual['grupos'].append(grupo_act)
                i = k
                continue
            if v == 'Cons':
                de, k = opcional(s, k)
                cuerpo, i = fin_entorno(s, k, 'Cons')
                cons = []
                for it in re.split(r'\\C\b', cuerpo)[1:]:
                    t, r = grupo(it, saltar(it, 0))
                    p = paso(it[r:], 'Cons')
                    p['titulo'] = una_linea(md(t))
                    p['hot'] = 'hotmark' in t
                    cons.append(p)
                destino = grupo_act if grupo_act is not None else actual['grupos'][-1]
                destino['cons'].extend(cons)
                if de:
                    destino['cons_de'] = una_linea(md(de))
                continue
            if v == 'Info':
                o, (t,), k = args(s, k, 1, opt=True)
                cuerpo, i = fin_entorno(s, k, 'Info')
                info = {'titulo': una_linea(md(t)), 'nota': una_linea(md(o or ''))}
                mt = re.search(r'\\begin\{(tabularx|tabular)\}', cuerpo)
                if mt:
                    tc, _ = entorno_tabla(cuerpo, mt.start())
                    info['tabla'] = tabla(tc, 'Info')
                else:
                    info['md'] = md(cuerpo)
                destino = grupo_act if grupo_act is not None else actual['grupos'][-1]
                destino.setdefault('infos', []).append(info)
                continue
            if v == 'tcolorbox':
                _, k = opcional(s, k)
                _, i = fin_entorno(s, k, 'tcolorbox')
                continue
            i = k
            continue
        if cmd == 'end':
            v, k = grupo(s, saltar(s, j))
            if v == 'G':
                grupo_act = None
            i = k
            continue
        i = j
    # Los textos sueltos tras un \Sub (ejercicios del formulario): se toman entre \Sub y el siguiente comando.
    return secciones


# ============================================================ 4 · la guía

def ejercicios_guiados():
    s = leer('guia/g2_practica.tex')
    out = []
    for m in re.finditer(r'\\begin\{EjG\}', s):
        _, (t, fue, mins), k = args(s, m.end(), 3)
        cuerpo, fin = fin_entorno(s, k, 'EjG')
        sig = s.find('\\begin{EjG}', fin)
        resto = s[fin:sig if sig > 0 else len(s)]
        sub = resto.find('\\subsection')
        if sub >= 0:
            resto = resto[:sub]
        rot, nombre = titulo_partido(t)
        e = {'e': rot, 'titulo': nombre, 'hot': '\\hot' in t, 'fuente': una_linea(md(fue)),
             'min': una_linea(md(mins)), 'md': md(cuerpo, rot)}
        r = 0
        while True:
            mm = re.compile(r'\\(Senal|Abro|Idea|Ojo|Extra|Mira|Sol)\b').search(resto, r)
            if not mm:
                break
            c = mm.group(1)
            if c == 'Sol':
                ini = mm.end()
                mp = re.search(r'\\begin\{pasos\}', resto[ini:])
                if mp:
                    cuerpo2, r = fin_entorno(resto, ini + mp.end(), 'pasos')
                    e['pasos'] = [paso(x, rot) for x in items(cuerpo2) if x.strip()]
                else:
                    r = ini
                continue
            if c == 'Mira':
                _, (clave, cap), r = args(resto, mm.end(), 2, opt=True)
                e.setdefault('mira', []).append(id_resultado(clave))
                continue
            o, (v,), r = args(resto, mm.end(), 1, opt=(c == 'Extra'))
            campo = {'Senal': 'senal', 'Abro': 'abro', 'Idea': 'idea', 'Ojo': 'ojo', 'Extra': 'conexion'}[c]
            e[campo] = md(v, rot)
        out.append(e)
    return out


def simulacros():
    s = leer('guia/g3_simulacros.tex')
    sims = []
    for m in re.finditer(r'\\prueba\{(\d)\}', s):
        _, (tema,), k = args(s, m.end(), 1)
        fin = s.find('\\prueba{', k)
        bloque = s[k:fin if fin > 0 else len(s)]
        sim = {'n': int(m.group(1)), 'tema': una_linea(md(tema)), 'problemas': []}
        for pm in re.finditer(r'\\problema', bloque):
            _, (tit, tiempo), q = args(bloque, pm.end(), 2)
            sig = bloque.find('\\problema', q)
            cuerpo = bloque[q:sig if sig > 0 else len(bloque)]
            pr = {'titulo': una_linea(md(tit)), 'tiempo': una_linea(md(tiempo)), 'partes': []}
            me = re.search(r'\\begin\{enumerate\}', cuerpo)
            if me:
                pr['md'] = md(cuerpo[:me.start()])
                _, a = opcional(cuerpo, me.end())
                lista, b = fin_entorno(cuerpo, a, 'enumerate')
                for n, it in enumerate(items(lista)):
                    t = md(it)
                    pts = re.findall(r'⟦PTS⟧(.*?)⟦/PTS⟧', t)
                    t = re.sub(r'\s*⟦PTS⟧.*?⟦/PTS⟧\s*', ' ', t).strip()
                    pr['partes'].append({'et': 'abcdefg'[n], 'md': t, 'pts': pts[0] if pts else ''})
                cola = md(cuerpo[b:]).strip()
                if cola:
                    pr['cola'] = cola
            else:
                pr['md'] = md(cuerpo)
            sim['problemas'].append(pr)
        sims.append(sim)
    return sims


def pautas():
    s = leer('guia/g4_pautas123.tex') + '\n' + leer('guia/g5_pautas456.tex')
    out = {}
    # La primera pauta usa \\section{Pauta del Simulacro 1}; las demás, \\pauta{n}.
    marcas = list(re.finditer(r'\\pauta\{(\d)\}|\\section\{Pauta del Simulacro (\d)\}', s))
    for k, m in enumerate(marcas):
        n = int(m.group(1) or m.group(2))
        fin = marcas[k + 1].start() if k + 1 < len(marcas) else len(s)
        bloque = s[m.end():fin]
        probs = []
        for pm in re.finditer(r'\\pprob', bloque):
            _, (num, idea), q = args(bloque, pm.end(), 2)
            sig = bloque.find('\\pprob', q)
            cuerpo = bloque[q:sig if sig > 0 else len(bloque)]
            pa = {'n': int(num), 'idea': md(idea), 'partes': []}
            me = re.search(r'\\Errores', cuerpo)
            mp = re.search(r'\\Puntaje', cuerpo)
            if me:
                _, (v,), _ = args(cuerpo, me.end(), 1)
                pa['errores'] = md(v)
            if mp:
                _, (v,), _ = args(cuerpo, mp.end(), 1)
                pa['puntaje'] = md(v)
            corte = min([x.start() for x in (me, mp) if x] or [len(cuerpo)])
            texto = cuerpo[:corte]
            trozos = re.split(r'\\parte\{([a-z])\}', texto)
            if trozos[0].strip():
                pa['intro'] = md(trozos[0])
            for k in range(1, len(trozos), 2):
                pa['partes'].append({'et': trozos[k], 'pasos': pasos_parrafo(trozos[k + 1])})
            probs.append(pa)
        out[n] = probs
    return out


def pasos_parrafo(tex):
    """Un párrafo con varias justificaciones \\por{} → un paso por justificación."""
    t = md(tex, 'pauta')
    piezas = re.split(r'(⟦POR⟧.*?⟦/POR⟧)', t, flags=re.S)
    pasos, acum = [], ''
    for p in piezas:
        if p.startswith('⟦POR⟧'):
            pasos.append({'md': acum.strip(), 'por': p[5:-6].strip()})
            acum = ''
        else:
            acum += p
    if acum.strip():
        pasos.append({'md': acum.strip()})
    return [x for x in pasos if x['md'] or x.get('por')]


def final_guia():
    s = leer('guia/g6_final.tex')
    secs = re.split(r'\\subsection\{', s)
    res = {}
    for sec in secs[1:]:
        tit, k = grupo('{' + sec, 0)
        cuerpo = sec[k - 1:]
        m = re.search(r'\\begin\{(enumerate|itemize)\}', cuerpo)
        intro = md(cuerpo[:m.start()]) if m else md(cuerpo)
        its = []
        if m:
            _, a = opcional(cuerpo, m.end())
            lista, _ = fin_entorno(cuerpo, a, m.group(1))
            its = [una_linea(md(re.sub(r'^\s*\[[^\]]*\]', '', x))) for x in items(lista) if x.strip()]
        res[una_linea(md(tit))] = {'intro': intro, 'items': its}
    return res


def texto_seccion(rel):
    """Una sección entera de la guía, como bloques simples (para curar a mano)."""
    return bloques_apunte(rel)[0]


# ============================================================ salida

def main():
    os.makedirs(SALIDA, exist_ok=True)
    datos = {
        'enunciados': enunciados(),
        'materia': {},
        'ejercicios': [],
        'formulario': formulario(),
        'ubicaciones': ubicaciones(),
        'guiados': ejercicios_guiados(),
        'simulacros': simulacros(),
        'pautas': pautas(),
        'final': final_guia(),
        'pronostico': texto_seccion('guia/g1_profe.tex'),
        'uso': texto_seccion('guia/g0_uso.tex'),
    }
    for cap in ('a0_intro', 'a31', 'a32', 'a33', 'a34', 'a35', 'a36_erratas'):
        b, e = bloques_apunte(f'apunte/{cap}.tex')
        datos['materia'][cap] = b
        datos['ejercicios'] += e
    with open(os.path.join(SALIDA, 'borrador.json'), 'w', encoding='utf-8') as f:
        json.dump(datos, f, ensure_ascii=False, indent=1)
    print('borrador:', os.path.relpath(os.path.join(SALIDA, 'borrador.json'), RAIZ))
    print(f"  {len(datos['enunciados'])} enunciados · {len(datos['ejercicios'])} ejercicios del apunte · "
          f"{len(datos['guiados'])} guiados · {len(datos['simulacros'])} simulacros · "
          f"{sum(len(v) for v in datos['pautas'].values())} pautas · "
          f"{sum(len(s['grupos']) for s in datos['formulario'])} grupos del formulario · "
          f"{len(datos['ubicaciones'])} ubicaciones")
    if '--avisos' in sys.argv or AVISOS:
        print('comandos sin traducir:', ', '.join(f'{k} ({v})' for k, v in sorted(AVISOS.items())) or 'ninguno')


if __name__ == '__main__':
    main()
