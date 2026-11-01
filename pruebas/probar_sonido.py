#!/usr/bin/env python3
"""El sonido, contra un AudioContext de mentira que apunta el grafo.

De integracion-i3/pruebas/probar_duna_sonido.py. Lo que se oye no se prueba
aquí (los niveles los mide sonido/medir.js en Chromium, desde
pruebas/navegador.cjs), pero sí todo lo que decide si está BIEN montado:

  1. nada se crea antes de despertar(): sin gesto, silencio absoluto;
  2. el grafo: buses → master → limitador → medidor → salida, y la reverb
     también por el limitador (el silencio y el volumen mandan en todo);
  3. el ambiente llega SOLO a su bus; cada sonido de la interfaz, SOLO al
     suyo, y cada uno queda contado en sonados();
  4. toda fuente de un disparo tiene su stop (una que no lo tenga sigue
     sonando —o gastando— para siempre); las del ambiente, al apagarlo;
  5. ninguna automatización con valores no finitos, ninguna rampa
     exponencial a 0 (en Web Audio eso lanza), ninguna ganancia de señal > 1;
  6. una ráfaga de 50 clics en el mismo instante no pasa del límite de voces;
  7. silenciar lleva el master a 0 y volver lo devuelve al volumen;
  8. la escala: Re dórico, su propio espejo, y cada pareja de motivos es un
     motivo y su dual (bien, una tríada mayor; mal, la menor);
  9. NADA DESAFINA: toda frecuencia que suena —ambiente o interfaz— cae en
     Re dórico, y las estrellas en su pentatónica;
 10. el ambiente en 200 s: un acorde cada 24 s, en el orden del colchón, y
     estrellas y señales en la cantidad prevista;
 11. medir no toca el sonido de verdad (conGrafo devuelve el contexto);
 12. el botón: Sonido → Efectos → Silencio → Sonido, con lo que toca a cada uno;
 13. al cambiar de página suena el viaje —con el aire hacia donde se va—,
     y no al bajar a un ancla de la misma, ni en la redirección de #/ref/.

    python3 pruebas/probar_sonido.py
"""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import motor

AUDIO_FALSO = r"""
var __nodos = [], __malos = [];
function Param(nombre, valor, nodo) { this.nombre = nombre; this.value = valor; this.nodo = nodo; this.eventos = []; }
['setValueAtTime', 'linearRampToValueAtTime', 'exponentialRampToValueAtTime', 'setTargetAtTime'].forEach(function (m) {
  Param.prototype[m] = function (v, t, c) {
    this.eventos.push({ m: m, v: v, t: t });
    if (!isFinite(v) || !isFinite(t)) __malos.push(this.nodo.tipo + '.' + this.nombre + '.' + m + '(' + v + ', ' + t + ')');
    if (m === 'exponentialRampToValueAtTime' && !(v > 0)) __malos.push('rampa exponencial de ' + this.nodo.tipo + '.' + this.nombre + ' a ' + v);
    if (m === 'setTargetAtTime' && !(c > 0)) __malos.push('setTargetAtTime de ' + this.nodo.tipo + '.' + this.nombre + ' con constante ' + c);
    return this;
  };
});
Param.prototype.cancelScheduledValues = function () { return this; };
function NodoA(tipo, ctx) { this.tipo = tipo; this.ctx = ctx; this.salidas = []; this.nace = ctx.currentTime; __nodos.push(this); }
NodoA.prototype.connect = function (d) { this.salidas.push(d); return d; };
NodoA.prototype.disconnect = function () { this.salidas = []; };
function Fuente(tipo, ctx) { NodoA.call(this, tipo, ctx); this.inicio = null; this.fin = null; }
Fuente.prototype = Object.create(NodoA.prototype);
Fuente.prototype.start = function (t) { this.inicio = t || 0; };
Fuente.prototype.stop = function (t) { this.fin = t || 0; };
function AudioFalso() { this.currentTime = 0; this.sampleRate = 8000; this.state = 'running'; this.destination = new NodoA('salida', this); }
AudioFalso.prototype.createGain = function () { var n = new NodoA('gain', this); n.gain = new Param('gain', 1, n); return n; };
AudioFalso.prototype.createBiquadFilter = function () { var n = new NodoA('filtro', this); n.frequency = new Param('frequency', 350, n); n.Q = new Param('Q', 1, n); return n; };
AudioFalso.prototype.createOscillator = function () { var n = new Fuente('osc', this); n.frequency = new Param('frequency', 440, n); n.detune = new Param('detune', 0, n); return n; };
AudioFalso.prototype.createBufferSource = function () { return new Fuente('buffer', this); };
AudioFalso.prototype.createBuffer = function (ch, len, sr) {
  var d = []; for (var c = 0; c < ch; c++) d.push(new Float32Array(len));
  return { numberOfChannels: ch, length: len, sampleRate: sr, duration: len / sr, getChannelData: function (c) { return d[c]; } };
};
AudioFalso.prototype.createDynamicsCompressor = function () {
  var n = new NodoA('limitador', this);
  ['threshold', 'knee', 'ratio', 'attack', 'release'].forEach(function (k) { n[k] = new Param(k, 0, n); });
  return n;
};
AudioFalso.prototype.createAnalyser = function () {
  var n = new NodoA('medidor', this); n.frequencyBinCount = 256; n.getFloatFrequencyData = function (a) { for (var i = 0; i < a.length; i++) a[i] = -120; }; return n;
};
AudioFalso.prototype.createConvolver = function () { return new NodoA('reverb', this); };
AudioFalso.prototype.createDelay = function () { var n = new NodoA('retardo', this); n.delayTime = new Param('delayTime', 0, n); return n; };
AudioFalso.prototype.createStereoPanner = function () { var n = new NodoA('paneo', this); n.pan = new Param('pan', 0, n); return n; };
AudioFalso.prototype.resume = function () { this.state = 'running'; };
AudioFalso.prototype.suspend = function () { this.state = 'suspended'; };
"""

SONDA = r"""
var fallos = [];
function chk(ok, msg) { if (!ok) fallos.push(msg); }
var M = __mod_js_sonido_motor_js, AM = __mod_js_sonido_ambiente_js, UI = __mod_js_sonido_interfaz_js,
    ES = __mod_js_sonido_escala_js, MA = __mod_js_sonido_mando_js, AJ = M.AJUSTES;

/** ¿Llega `n` a `destino` siguiendo conexiones? (sin contar parámetros) */
function llega(n, destino, visto) {
  if (n === destino) return true;
  visto = visto || [];
  if (visto.indexOf(n) !== -1) return false;
  visto.push(n);
  return (n.salidas || []).some(function (s) { return s instanceof NodoA && llega(s, destino, visto); });
}
function nuevos(desde) { return __nodos.slice(desde); }
/** Un modulador (LFO, moduladora de FM) no es audio: sus salidas acaban en parámetros. */
function modulador(n, visto) {
  visto = visto || [];
  if (visto.indexOf(n) !== -1) return false;
  visto.push(n);
  return (n.salidas || []).some(function (s) { return s instanceof Param || (s instanceof NodoA && modulador(s, visto)); })
      && !llega(n, M.contexto().destination);
}
function fuentes(lista) { return lista.filter(function (n) { return n instanceof Fuente; }); }
function frecuencias(o) { return o.frequency.eventos.length ? o.frequency.eventos.map(function (e) { return e.v; }) : [o.frequency.value]; }
function desafinadas(lista, quien) {
  fuentes(lista).forEach(function (o) {
    if (o.tipo !== 'osc' || modulador(o)) return;
    frecuencias(o).forEach(function (f) { chk(ES.enModo(f), quien + ' toca ' + f.toFixed(2) + ' Hz, fuera de Re dórico'); });
  });
}
function porBus(nombre, desde, quien) {
  var otro = nombre === 'ambiente' ? 'interfaz' : 'ambiente';
  fuentes(nuevos(desde)).forEach(function (f) {
    if (modulador(f)) return;
    chk(f.salidas.length && llega(f, M.bus(nombre)), quien + ': una fuente (' + f.tipo + ') no llega al bus «' + nombre + '»');
    chk(!llega(f, M.bus(otro)), quien + ': una fuente (' + f.tipo + ') se cuela en el bus «' + otro + '»');
  });
}

/* 1 · sin gesto no hay nada */
UI.clic(); UI.bien(); UI.portada(); UI.deslizar(0.4); AM.iniciarAmbiente();
MA.sonarRuta({ partes: ['materia'] }); MA.sonarRuta({ partes: ['anki'] });
chk(__nodos.length === 0, 'antes de despertar() se crearon ' + __nodos.length + ' nodos');
chk(M.despertar() === false, 'despertar() dice que sí sin AudioContext');
chk(M.contexto() === null, 'hay contexto sin AudioContext');
window.AudioContext = AudioFalso;
chk(M.despertar() === true, 'despertar() no arranca con un AudioContext disponible');
var ctx = M.contexto();

/* 2 · el grafo */
var salida = ctx.destination;
['ambiente', 'interfaz'].forEach(function (b) { chk(M.bus(b) && llega(M.bus(b), salida), 'el bus «' + b + '» no llega a la salida'); });
chk(M.bus('efectos') === null, 'hay un bus que no es ni ambiente ni interfaz');
var reverbs = __nodos.filter(function (n) { return n.tipo === 'reverb'; });
var limitadores = __nodos.filter(function (n) { return n.tipo === 'limitador'; });
chk(reverbs.length === 1 && llega(reverbs[0], salida), 'la reverb no llega a la salida');
chk(limitadores.length === 1, 'hay ' + limitadores.length + ' limitadores');
['ambiente', 'interfaz'].forEach(function (b) { chk(llega(M.bus(b), limitadores[0]), 'el bus «' + b + '» se salta el limitador'); });
chk(llega(reverbs[0], limitadores[0]), 'la reverb se salta el limitador');
var master = limitadores.length ? __nodos.filter(function (n) { return n.tipo === 'gain' && n.salidas.indexOf(limitadores[0]) !== -1; })[0] : null;
chk(master && Math.abs(master.gain.value - AJ.volumen) < 1e-9, 'el master no arranca en el volumen');

/* 3 · el ambiente que suena, por su bus */
var n0 = __nodos.length;
chk(AM.iniciarAmbiente() === true, 'el ambiente no arranca');
chk(AM.iniciarAmbiente() === false, 'el ambiente arranca dos veces');
var ambientales = fuentes(nuevos(n0));
chk(ambientales.length >= 12, 'el ambiente arrancó solo ' + ambientales.length + ' fuentes (colchón, sub, fondo…)');
porBus('ambiente', n0, 'ambiente');
desafinadas(nuevos(n0), 'el ambiente');
chk(ambientales.every(function (f) { return f.inicio != null; }), 'hay fuentes del ambiente que no arrancan');
var faders = nuevos(n0).filter(function (n) { return n.tipo === 'gain' && n.gain.eventos.some(function (e) { return e.m === 'linearRampToValueAtTime' && e.v === 1; }); });
chk(faders.length === 2, 'el ambiente no tiene sus dos faders (seco y húmedo) subiendo: ' + faders.length);

/* 3 · cada sonido de la interfaz, por su bus, y contado */
var ARGS = { tic: [3], navegar: [4, 1], tema: [true], tapar: [true], interruptor: [true], elegir: [2], deslizar: [0.5], paso: [5] };
var AYUDANTES = ['sonados', 'olvidar', 'soltarDeslizador'];
var SONIDOS = Object.keys(UI).filter(function (k) { return typeof UI[k] === 'function' && AYUDANTES.indexOf(k) === -1; });
chk(SONIDOS.length >= 25, 'la interfaz exporta solo ' + SONIDOS.length + ' sonidos');
var CATALOGO = __mod_js_sonido_medir_js.CATALOGO;
SONIDOS.forEach(function (s) { chk(CATALOGO[s], 'sonido/medir.js no mide «' + s + '» (falta en CATALOGO)'); });
UI.olvidar();
SONIDOS.forEach(function (s) {
  ctx.currentTime += 1;                           // separados en el tiempo: que no los frene el límite
  if (s === 'deslizar') UI.soltarDeslizador();
  var d = __nodos.length;
  UI[s].apply(null, ARGS[s] || []);
  chk(fuentes(nuevos(d)).length > 0, 'interfaz: «' + s + '» no suena');
  chk(UI.sonados()[s] === 1, 'interfaz: «' + s + '» no queda contado una vez en sonados() (' + UI.sonados()[s] + ')');
  porBus('interfaz', d, 'interfaz «' + s + '»');
  desafinadas(nuevos(d), 'interfaz «' + s + '»');
});
/* «tapar» y «tema» tienen dos caras: la otra también */
[['tapar', [false]], ['tema', [false]], ['interruptor', [false]]].forEach(function (p) {
  ctx.currentTime += 1;
  var d = __nodos.length;
  UI[p[0]].apply(null, p[1]);
  chk(fuentes(nuevos(d)).length > 0, 'interfaz: «' + p[0] + '(false)» no suena');
  porBus('interfaz', d, 'interfaz «' + p[0] + '(false)»');
  desafinadas(nuevos(d), 'interfaz «' + p[0] + '(false)»');
});

/* 10 · el ambiente en 200 s, en una instancia aparte */
ctx.currentTime = 10;
var n1 = __nodos.length;
var inst = AM.crearAmbiente({ semilla: 7 });
inst.encender(10);
inst.programar(10, 210);
var est = inst.estado();
chk(est.acordes === 9, 'en 200 s hubo ' + est.acordes + ' acordes (uno cada 24 s: 9)');
chk(est.estrellas >= 25 && est.estrellas <= 110, 'en 200 s hubo ' + est.estrellas + ' estrellas (se esperan entre 25 y 110)');
chk(est.senales >= 2 && est.senales <= 6, 'en 200 s hubo ' + est.senales + ' señales (se esperan de 2 a 6)');
porBus('ambiente', n1, 'ambiente largo');
desafinadas(nuevos(n1), 'el ambiente largo');
var PENTA = [0, 3, 5, 7, 10];                     // Re Fa Sol La Do
var agudos = fuentes(nuevos(n1)).filter(function (o) { return o.tipo === 'osc' && o.type === 'sine' && !modulador(o) && o.frequency.value > 400; });
chk(agudos.length >= est.estrellas, 'faltan osciladores de estrella: ' + agudos.length);
agudos.forEach(function (o) {
  var s = Math.round(12 * Math.log2(o.frequency.value / ES.RE));
  chk(PENTA.indexOf(((s % 12) + 12) % 12) !== -1, 'una estrella toca ' + o.frequency.value.toFixed(1) + ' Hz, fuera de la pentatónica menor de Re');
});
/* los acordes, en el orden del colchón */
var sierras = fuentes(nuevos(n1)).filter(function (o) { return o.type === 'sawtooth'; });
var porInicio = {};
sierras.forEach(function (o) { var k = o.inicio.toFixed(3); (porInicio[k] = porInicio[k] || []).push(o.frequency.value); });
Object.keys(porInicio).sort(function (a, b) { return a - b; }).forEach(function (k, i) {
  var esperado = AM.ACORDES[i % AM.ACORDES.length].voces.map(function (s) { return ES.RE / 2 * Math.pow(2, s / 12); });
  var tiene = porInicio[k];
  chk(tiene.length === 2 * esperado.length && esperado.every(function (f) { return tiene.filter(function (g) { return Math.abs(g - f) < 1e-6; }).length === 2; }),
      'el acorde ' + (i + 1) + ' no es ' + AM.ACORDES[i % AM.ACORDES.length].nombre + ' (dos sierras por voz)');
});
chk(Object.keys(porInicio).length === 9, 'los acordes empiezan en ' + Object.keys(porInicio).length + ' instantes distintos');
inst.apagar(1);
chk(fuentes(nuevos(n1)).every(function (f) { return f.fin != null && f.fin <= 210 + 30; }), 'al apagar el ambiente largo quedan fuentes sin stop');

/* 4 · stops */
var sueltas = fuentes(__nodos).filter(function (f) { return ambientales.indexOf(f) === -1 && f.fin == null && f.inicio != null; });
chk(sueltas.length === 0, sueltas.length + ' fuentes de un disparo sin stop (' + sueltas.map(function (f) { return f.tipo; }).slice(0, 5).join(', ') + ')');
var malOrden = fuentes(__nodos).filter(function (f) { return f.fin != null && f.inicio != null && f.fin < f.inicio; });
chk(malOrden.length === 0, malOrden.length + ' fuentes que paran antes de empezar');

/* 5 · automatizaciones sanas */
__malos.forEach(function (m) { fallos.push('automatización inválida: ' + m); });
__nodos.forEach(function (n) {
  if (n.tipo !== 'gain') return;
  if (n.salidas.some(function (s) { return s instanceof Param; })) return;   // profundidad de un modulador: puede pasar de 1
  [n.gain.value].concat(n.gain.eventos.map(function (e) { return e.v; })).forEach(function (v) {
    if (v > 1) fallos.push('una ganancia de señal pasa de 1: ' + v);
  });
});

/* 6 · límite de voces */
ctx.currentTime = 1000;
UI.olvidar();
for (var i = 0; i < 50; i++) UI.clic();
var clics = UI.sonados().clic || 0;
chk(clics <= M.MAX_VOCES, '50 clics a la vez sonaron ' + clics + ' veces (límite ' + M.MAX_VOCES + ')');
chk(clics >= 1, 'el límite de voces no deja sonar ni un clic');

/* 7 · silencio y volumen */
M.silenciar(true);
var ult = master.gain.eventos[master.gain.eventos.length - 1];
chk(ult && ult.v === 0, 'silenciar no lleva el master a 0');
chk(M.vivo() === false, 'silenciado, todavía se puede sonar');
M.silenciar(false);
ult = master.gain.eventos[master.gain.eventos.length - 1];
chk(ult && Math.abs(ult.v - AJ.volumen) < 1e-9, 'al volver, el master no vuelve al volumen');
M.volumen(0.4);
ult = master.gain.eventos[master.gain.eventos.length - 1];
chk(ult && Math.abs(ult.v - 0.4) < 1e-9, 'el volumen no llega al master');
M.volumen(0.7);

/* 8 · la escala y los duales */
chk(JSON.stringify(ES.MODO) === JSON.stringify([0, 2, 3, 5, 7, 9, 10]), 'la escala no es Re dórico');
chk(Math.abs(ES.grado(0) - 293.66) < 0.01, 'el grado 0 no es Re4');
chk(Math.abs(ES.grado(7) - 2 * ES.grado(0)) < 1e-9 && Math.abs(ES.grado(-7) - ES.grado(0) / 2) < 1e-9, 'el grado ±7 no es la octava');
for (var k = -21; k <= 21; k++) {
  chk(ES.semitonos(-k) === -ES.semitonos(k), 'el dórico no es su propio espejo en el grado ' + k);
  chk(Math.abs(ES.grado(2 * ES.EJE - k) * ES.grado(k) - Math.pow(ES.grado(ES.EJE), 2)) < 1e-6, 'el dual en torno a Re5 no refleja el grado ' + k);
}
[['abrir', 'cerrar'], ['bien', 'mal'], ['comenzar', 'entregar'], ['reproducir', 'pausa'], ['si', 'no'], ['encender', 'apagar']].forEach(function (p) {
  var a = UI.MOTIVOS[p[0]], b = UI.MOTIVOS[p[1]];
  chk(a && b && a.length === b.length && a.every(function (g, i) { return b[i] === 2 * ES.EJE - g; }), '«' + p[1] + '» no es el dual de «' + p[0] + '»');
});
function intervalos(m) {
  var s = m.map(ES.semitonos).sort(function (x, y) { return x - y; });
  return [s[1] - s[0], s[2] - s[1]].join(',');
}
chk(intervalos(UI.MOTIVOS.bien) === '4,3', '«bien» no es una tríada mayor: ' + intervalos(UI.MOTIVOS.bien));
chk(intervalos(UI.MOTIVOS.mal) === '3,4', '«mal» no es una tríada menor: ' + intervalos(UI.MOTIVOS.mal));
chk(ES.enModo(440) && !ES.enModo(466.16) && !ES.enModo(311.13), 'enModo no distingue La de La♯ o Re♯');

/* 4 · al parar el ambiente se paran sus fuentes */
AM.pararAmbiente();
chk(ambientales.every(function (f) { return f.fin != null; }), 'al parar el ambiente quedan fuentes sin stop');
chk(AM.estadoAmbiente() === null, 'el ambiente sigue vivo tras pararlo');
chk(faders.every(function (f) { return f.gain.eventos.some(function (e) { return e.m === 'setTargetAtTime' && e.v === 0; }); }), 'al pararlo, el ambiente no se desvanece');

/* 11 · medir no toca el sonido de verdad */
var otro = new AudioFalso();
var d5 = __nodos.length;
AJ.sonido = false;
M.conGrafo(otro, function () { UI.clic(); });
chk(M.contexto() === ctx, 'conGrafo no devuelve el contexto de verdad');
chk(AJ.sonido === false, 'conGrafo no devuelve el silencio como estaba');
chk(nuevos(d5).length > 0 && nuevos(d5).every(function (n) { return n.ctx === otro; }), 'conGrafo montó algo fuera del contexto offline');
AJ.sonido = true;

/* 12 · el botón */
AJ.ambiente = true;
AM.iniciarAmbiente();
chk(MA.modo() === 'todo', 'al entrar el sonido no está en «Sonido»: ' + MA.modo());
MA.ciclar();
chk(MA.modo() === 'efectos' && AM.estadoAmbiente() === null, 'en «Efectos» sigue el ambiente');
chk(M.vivo(), 'en «Efectos» no suenan los efectos');
MA.ciclar();
chk(MA.modo() === 'mudo' && !M.vivo(), 'en «Silencio» todavía suena algo');
ult = master.gain.eventos[master.gain.eventos.length - 1];
chk(ult && ult.v === 0, 'en «Silencio» el master no va a 0');
MA.ciclar();
chk(MA.modo() === 'todo' && AM.estadoAmbiente() !== null, 'al volver a «Sonido» no vuelve el ambiente');
ult = master.gain.eventos[master.gain.eventos.length - 1];
chk(ult && Math.abs(ult.v - AJ.volumen) < 1e-9, 'al volver a «Sonido» el master no vuelve al volumen');

/* 13 · cambiar de página */
ctx.currentTime = 2000;
UI.olvidar();
var d6 = __nodos.length;
MA.sonarRuta({ partes: ['materia', '3-1'] });               // de Anki a la materia: viaje
MA.sonarRuta({ partes: ['materia', '3-1', 'teo-3.2'] });    // un ancla en la misma: nada
MA.sonarRuta({ partes: ['ref', 'teo-3.2'] });               // la redirección: nada
var d7 = __nodos.length;
MA.sonarRuta({ partes: ['materia', '3-2'] });               // el capítulo siguiente: viaje hacia adelante
var adelante = nuevos(d7).filter(function (n) { return n.tipo === 'paneo' && n.pan.eventos.length === 2; })[0];
var d8 = __nodos.length;
MA.sonarRuta({ partes: ['materia', '3-1'] });               // y de vuelta: hacia atrás
var atras = nuevos(d8).filter(function (n) { return n.tipo === 'paneo' && n.pan.eventos.length === 2; })[0];
MA.sonarRuta({ partes: [] });                               // la portada suena sola
chk(UI.sonados().navegar === 3, 'cambiar de página sonó ' + (UI.sonados().navegar || 0) + ' veces (se esperaban 3)');
chk(adelante && adelante.pan.eventos[0].v > 0 && adelante.pan.eventos[1].v < 0, 'hacia adelante, el aire no cruza de derecha a izquierda');
chk(atras && atras.pan.eventos[0].v < 0 && atras.pan.eventos[1].v > 0, 'hacia atrás, el aire no cruza de izquierda a derecha');

return JSON.stringify({ FALLOS: fallos, nodos: __nodos.length, sonidos: SONIDOS.length, estrellas: est.estrellas });
"""


def main():
    d = motor.correr(SONDA, {'js/sonido/medir.js': []}, 'bundle_sonido.js', entorno=AUDIO_FALSO)
    print(f"sonido: {d['sonidos']} sonidos y el ambiente, {d['nodos']} nodos de audio revisados")
    for f in d['FALLOS']:
        print('  FALLO', f)
    print('OK' if not d['FALLOS'] else f"{len(d['FALLOS'])} FALLOS")
    return 0 if not d['FALLOS'] else 1


if __name__ == '__main__':
    sys.exit(main())
