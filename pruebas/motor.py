#!/usr/bin/env python3
"""Enlazador mínimo + DOM de mentira + node.

Copia de integracion-i3/pruebas/motor.py. Allá corría en un Mac sin `node`
(JavaScriptCore vía `osascript`); aquí, en Linux, el motor es `node`: solo
cambia `correr()`, que le pasa el paquete por la entrada estándar y lee la
salida estándar (las advertencias de node van a stderr y no la ensucian).
Este módulo:

  1. envuelve cada módulo ES en una función que solo publica lo que EXPORTA,
     y resuelve sus `import` contra el módulo que toca (así dos funciones
     auxiliares del mismo nombre en dos vistas no se pisan);
  2. ordena los módulos SOLO, siguiendo los imports desde `js/app.js` — aquí
     no hay una lista a mano que olvidar actualizar;
  3. antepone un DOM de mentira suficiente para pintar (copiado y recortado
     del de casino-medida/pruebas/probar_vistas.py: esta app es otro repo);
  4. ejecuta y devuelve lo que la sonda devuelva con `return`.

Lo usan probar_contenido.py y probar_figuras.py.
"""

import re, json, subprocess, os

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)
ENTRADA = 'js/app.js'

IMPORT = re.compile(
    r"""^\s*import\s+(?P<que>[^;]*?)\s+from\s*['"](?P<de>[^'"]+)['"]\s*;?""", re.M | re.S)
EXPORTA_DECL = re.compile(
    r"^\s*export\s+(?:const|let|var|function|async function|class)\s+([A-Za-z_$][\w$]*)", re.M)
ES_FUNCION = re.compile(r"^\s*export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)", re.M)


def leer(ruta):
    return open(os.path.join(RAIZ, ruta), encoding='utf-8').read()


def resolver(desde, de):
    base = os.path.dirname(os.path.join(RAIZ, desde))
    return os.path.relpath(os.path.normpath(os.path.join(base, de)), RAIZ)


def imports_de(ruta):
    return [resolver(ruta, m.group('de')) for m in IMPORT.finditer(leer(ruta))]


def orden(entrada=ENTRADA):
    """Orden topológico por imports: cada módulo va después de lo que importa."""
    visto, salida = set(), []

    def visitar(r, pila):
        if r in visto:
            return
        if r in pila:
            raise SystemExit(f'ciclo de imports: {" -> ".join(pila + [r])}')
        for d in imports_de(r):
            visitar(d, pila + [r])
        visto.add(r)
        salida.append(r)

    visitar(entrada, [])
    return salida


def clave(ruta):
    return '__mod_' + re.sub(r'[^a-zA-Z0-9]', '_', ruta)


def fuente_normalizada(ruta):
    """`export default X` pasa a ser un export con nombre: `__default`."""
    return re.sub(r"^\s*export\s+default\s+", "export const __default = ", leer(ruta), flags=re.M)


def enlaces(ruta, src):
    salida = []
    for m in IMPORT.finditer(src):
        que, destino = m.group('que').strip(), resolver(ruta, m.group('de'))
        mod = clave(destino)
        funciones = set(ES_FUNCION.findall(fuente_normalizada(destino)))

        estrella = re.match(r"\*\s+as\s+([A-Za-z_$][\w$]*)", que)
        if estrella:
            salida.append(f'var {estrella.group(1)} = {mod};')
            continue
        suelto = que.split('{')[0].strip().rstrip(',').strip()
        if suelto:
            salida.append(f'var {suelto} = {mod}.__default;')
        llaves = re.search(r"\{(.*)\}", que, re.S)
        if llaves:
            for parte in llaves.group(1).split(','):
                parte = parte.strip()
                if not parte:
                    continue
                origen, local = ([x.strip() for x in parte.split(' as ')]
                                 if ' as ' in parte else (parte, parte))
                # Las funciones se enlazan en vivo (resuelven al llamarlas),
                # como hacen los módulos ES de verdad.
                if origen in funciones:
                    salida.append(f'function {local}() {{ return {mod}.{origen}.apply(this, arguments); }}')
                else:
                    salida.append(f'var {local} = {mod}.{origen};')
    return salida


def envolver(ruta):
    src = fuente_normalizada(ruta)
    nombres = sorted(set(EXPORTA_DECL.findall(src)))
    cuerpo = IMPORT.sub('', src)
    cuerpo = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s",
                    r"\1 ", cuerpo, flags=re.M)
    devuelve = ', '.join(f'{n}: typeof {n} === "undefined" ? undefined : {n}' for n in nombres)
    entrada = '\n'.join(enlaces(ruta, src))
    k = clave(ruta)
    return (f'var {k} = {{}};\n{k} = (function () {{\n{entrada}\n{cuerpo}\n'
            f'return {{ {devuelve} }};\n}})();\n')


ENTORNO = r"""
/* ---------- DOM de mentira: lo justo para pintar y enganchar ---------- */
var HTML = [];

function Lista(a) { this.a = a || []; this.length = this.a.length; }
Lista.prototype.forEach = function (f) { for (var i = 0; i < this.a.length; i++) f(this.a[i], i); };

function Clases() { this.s = {}; }
Clases.prototype.add = function () { for (var i = 0; i < arguments.length; i++) this.s[arguments[i]] = 1; };
Clases.prototype.remove = function () { for (var i = 0; i < arguments.length; i++) delete this.s[arguments[i]]; };
Clases.prototype.toggle = function (c, v) { if (v === undefined) v = !this.s[c]; if (v) this.s[c] = 1; else delete this.s[c]; return !!v; };
Clases.prototype.contains = function (c) { return !!this.s[c]; };

function Nodo(tag) {
  this.tagName = (tag || 'div').toUpperCase();
  this.style = {}; this.dataset = {}; this.classList = new Clases();
  this.hidden = false; this.isConnected = true; this._html = '';
}
Object.defineProperty(Nodo.prototype, 'innerHTML', {
  get: function () { return this._html; },
  set: function (v) { this._html = String(v); HTML.push(this._html); }
});
Nodo.prototype.querySelector = function () { return new Nodo(); };
Nodo.prototype.querySelectorAll = function () { return new Lista([]); };
Nodo.prototype.addEventListener = function () {};
Nodo.prototype.removeEventListener = function () {};
Nodo.prototype.setAttribute = function () {};
Nodo.prototype.getAttribute = function () { return null; };
Nodo.prototype.scrollIntoView = function () {};
Nodo.prototype.focus = function () {};
Object.defineProperty(Nodo.prototype, 'offsetWidth', { get: function () { return 100; } });

var __porId = {};
var document = {
  documentElement: new Nodo('html'),
  fonts: { ready: { then: function () {} } },
  getElementById: function (id) { return __porId[id] || (__porId[id] = new Nodo()); },
  querySelector: function () { return new Nodo(); },
  querySelectorAll: function () { return new Lista([]); },
  createElement: function (t) { return new Nodo(t); },
  addEventListener: function () {},
  body: new Nodo('body'),
  readyState: 'complete'
};

var __timers = [];
function setTimeout(fn) { __timers.push(fn); return __timers.length; }
function clearTimeout() {}
function setInterval() { return 0; }
function vaciarTimers() {
  for (var v = 0; v < 4 && __timers.length; v++) {
    var t = __timers; __timers = [];
    t.forEach(function (f) { try { f(); } catch (e) {} });
  }
}

var location = { hash: '#/', origin: 'https://ejemplo.test', pathname: '/', href: '' };
var history = { replaceState: function (_, __, h) { location.hash = h; } };
var window = {
  addEventListener: function () {}, removeEventListener: function () {},
  matchMedia: function () { return { matches: false, addEventListener: function () {}, addListener: function () {} }; },
  scrollTo: function () {},
  MathJax: null
};
var console = { log: function () {}, warn: function () {}, error: function () {} };
var CSS = { escape: function (s) { return String(s); } };
"""


def bundle(sonda, globales, entrada=ENTRADA, entorno=''):
    """`globales`: {ruta: [nombres]} que la sonda necesita ver sueltos.
    `entrada`: el módulo desde el que se sigue el grafo de imports (la app
    clásica es `js/app.js`; la de Duna, `duna/js/app.js`).
    `entorno`: JS que se ejecuta DESPUÉS del DOM de mentira y ANTES de los
    módulos — para ampliar el DOM (canvas, IntersectionObserver…) o
    gobernar el reloj."""
    # Los módulos que la sonda pide y la app no importa (content/formulario.js,
    # que solo usa el PDF) entran también, con sus dependencias.
    modulos = orden(entrada)
    for ruta in globales:
        modulos += [m for m in orden(ruta) if m not in modulos]
    partes = [ENTORNO, entorno] + [envolver(r) for r in modulos]
    for ruta, nombres in globales.items():
        for n in nombres:
            partes.append(f'var {n} = {clave(ruta)}.{n};')
    return '\n'.join(partes) + '\n' + sonda


RUNNER = r"""
const vm = require('vm');
let s = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', c => { s += c; }).on('end', () => {
  let r;
  try {
    /* Contexto nuevo: sin los globales de node (process, fetch, navigator…). */
    r = String(vm.runInNewContext('(function () {\n' + s + '\n})()', {}, { timeout: 120000 }));
  } catch (e) {
    r = 'EXCEPCION: ' + e.message + '\n' + (e.stack || '');
  }
  process.stdout.write(r);
});
"""


def correr(sonda, globales, nombre, entrada=ENTRADA, entorno=''):
    """Ejecuta la sonda con node y devuelve lo que devuelva (JSON). `nombre`
    es el archivo donde queda el paquete, para mirarlo si algo falla."""
    paquete = bundle(sonda, globales, entrada, entorno)
    open(os.path.join(SP, nombre), 'w', encoding='utf-8').write(paquete)
    r = subprocess.run(['node', '-e', RUNNER], input=paquete, capture_output=True,
                       text=True, encoding='utf-8')
    salida = (r.stdout or '').strip()
    try:
        return json.loads(salida)
    except Exception:
        raise SystemExit('No se pudo leer la salida del motor:\n' + (salida + '\n' + (r.stderr or ''))[:3000])


if __name__ == '__main__':
    import sys
    print('\n'.join(orden(sys.argv[1] if len(sys.argv) > 1 else ENTRADA)))
