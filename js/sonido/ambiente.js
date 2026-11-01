/* ============================================================
   sonido/ambiente.js — el fondo: una estación a la deriva

   El póster es ciencia ficción de los setenta y el fondo suena a eso: un
   colchón de sintetizador lento, estrellas que titilan, una señal lejana
   de vez en cuando y el ruido de fondo del universo. Cuatro capas, todas
   por el bus «ambiente» y todas en Re dórico (escala.js):

   · COLCHÓN   cuatro acordes del modo que se funden despacio (24 s cada
               uno, 8 s de fundido): Rem9 → Fa maj7 → Do add9 → Sol/Re.
               Cada voz, dos sierras desafinadas ±6–8 centésimas; todas por
               un lowpass que se abre y se cierra con el acorde (respira),
               y un sub en la fundamental. El Mi4 está en los cuatro: un
               hilo que no se corta.
   · ESTRELLAS notas sueltas de la pentatónica menor de Re (Re Fa Sol La Do,
               de La4 a Re6), de campana FM breve, que pasean por la escala
               a pasos cortos, cada 2,6–8 s y a veces de a tres; con eco y
               mucha sala.
   · SEÑAL     un ping de sonar en La5, y su eco, cada 38–78 s: algo allá
               afuera.
   · FONDO     ruido rosa por un bandpass que deriva despacio (53 s): el
               fondo cósmico, apenas.

   Como en Duna, `programar(a0, a1)` escribe lo que toca en una ventana de
   tiempo de audio: en vivo se llama cada medio segundo con los 3 s
   siguientes; para medir sin altavoces, una vez con la ventana entera. A
   diferencia de Duna, cada ambiente es una INSTANCIA (`crearAmbiente`):
   así medir no toca el que está sonando.
   ============================================================ */

import * as M from './motor.js';
import { RE } from './escala.js';

const DUR = 24, CRUCE = 8;              // cada acorde, y su fundido con el siguiente
const SUBIDA = 6;                       // lo que tarda el ambiente en aparecer
const BASE = RE / 2;                    // Re3: las voces se cuentan en semitonos desde aquí

/** Los acordes del colchón, en semitonos sobre Re3 (todos del modo). */
export const ACORDES = [
  { nombre: 'Rem9',    voces: [0, 7, 14, 15],  bajo: -12 },   // Re La Mi Fa, sobre Re2
  { nombre: 'Fa maj7', voces: [3, 7, 10, 14],  bajo: -9 },    // Fa La Do Mi, sobre Fa2
  { nombre: 'Do add9', voces: [-2, 5, 12, 14], bajo: -14 },   // Do Sol Re Mi, sobre Do2
  { nombre: 'Sol/Re',  voces: [0, 5, 9, 14],   bajo: -7 }     // Re Sol Si Mi, sobre Sol2
];

/** Las estrellas: la pentatónica menor de Re, en semitonos sobre Re5. */
export const ESTRELLAS = [-5, -2, 0, 3, 5, 7, 10, 12];

const PANEO = [-0.55, -0.18, 0.2, 0.55];
const NIVEL = { colchon: 0.02, sub: 0.012, estrella: 0.026, senal: 0.028, fondo: 0.045 };

/**
 * Un ambiente sobre el grafo que esté montado (el real o uno offline).
 * Devuelve { programar(a0, a1), encender(t), apagar(fundido), estado(), ahora() }.
 */
export function crearAmbiente({ semilla = 1 } = {}) {
  if (!M.vivo()) return null;
  const ctx = M.contexto();
  const bus = M.bus('ambiente');
  const rng = M.azar(semilla);
  const fuentes = [];                   // { nodo, desde, fin }: lo que hay que parar al apagar
  const t0 = ctx.currentTime + 0.05;

  const gan = v => { const n = ctx.createGain(); n.gain.value = v; return n; };
  const filtro = (tipo, f, q) => {
    const n = ctx.createBiquadFilter();
    n.type = tipo; n.frequency.value = f; n.Q.value = q;
    return n;
  };
  /** Un paneo que ya va conectado a `destino` (o `destino` mismo, si no hay paneo). */
  const paneo = (p, destino) => {
    if (!ctx.createStereoPanner) return destino;
    const n = ctx.createStereoPanner();
    n.pan.value = p;
    n.connect(destino);
    return n;
  };
  function osc(tipo, f, det, desde, hasta) {
    const o = ctx.createOscillator();
    o.type = tipo; o.frequency.value = f;
    if (det) o.detune.value = det;
    o.start(desde);
    if (hasta !== undefined) o.stop(hasta);
    fuentes.push({ nodo: o, desde, fin: hasta === undefined ? Infinity : hasta });
    return o;
  }

  /* Dos faders que se mueven juntos: lo seco va al bus; lo húmedo, a la reverb. */
  const seco = gan(0), humedo = gan(0);
  seco.connect(bus);
  M.aReverb(humedo, 1);
  const envio = (nodo, cuanto) => { const s = gan(cuanto); nodo.connect(s); s.connect(humedo); };

  /* El eco de las estrellas y de la señal: 0,52 s, realimentado por un lowpass. */
  const eco = ctx.createDelay(2);
  eco.delayTime.value = 0.52;
  const ecoLp = filtro('lowpass', 2400, 0.5), ecoVuelta = gan(0.4), ecoSale = gan(0.6);
  eco.connect(ecoLp); ecoLp.connect(ecoVuelta); ecoVuelta.connect(eco);
  ecoLp.connect(ecoSale); ecoSale.connect(seco); envio(ecoSale, 0.7);

  /* ---- fondo cósmico */
  const fondo = ctx.createBufferSource();
  fondo.buffer = M.ruido('rosa');
  fondo.loop = true;
  fondo.start(t0, rng() * 7);
  fuentes.push({ nodo: fondo, desde: t0, fin: Infinity });
  const bp = filtro('bandpass', 650, 0.6), hp = filtro('highpass', 160, 0.5), gf = gan(NIVEL.fondo);
  const deriva = osc('sine', 1 / 53, 0, t0), hondo = gan(320);
  deriva.connect(hondo); hondo.connect(bp.frequency);
  fondo.connect(bp); bp.connect(hp); hp.connect(gf);
  const pf = paneo(0, seco);
  if (pf !== seco) {
    const vaiven = osc('sine', 1 / 71, 0, t0), ancho = gan(0.4);
    vaiven.connect(ancho); ancho.connect(pf.pan);
  }
  gf.connect(pf);
  envio(gf, 0.35);

  /* ---- colchón: el acorde k, de T a T + DUR + CRUCE */
  function acorde(T, k) {
    const ac = ACORDES[k % ACORDES.length];
    const fin = T + DUR + CRUCE;
    const lp = filtro('lowpass', 300, 0.7);
    lp.frequency.setValueAtTime(300, T);
    lp.frequency.linearRampToValueAtTime(950 + 450 * rng(), T + (DUR + CRUCE) * 0.45);
    lp.frequency.linearRampToValueAtTime(340, fin);
    const v = gan(0);
    v.gain.setValueAtTime(0, T);
    v.gain.linearRampToValueAtTime(NIVEL.colchon, T + CRUCE);
    v.gain.setValueAtTime(NIVEL.colchon, T + DUR);
    v.gain.linearRampToValueAtTime(0, fin);
    lp.connect(v); v.connect(seco); envio(v, 0.55);
    ac.voces.forEach((s, i) => {
      const f = BASE * Math.pow(2, s / 12);
      const gv = gan(i === 3 ? 0.7 : 1);              // la voz de arriba, más suave
      gv.connect(paneo(PANEO[i], lp));
      osc('sawtooth', f, -6 - rng() * 2, T, fin + 0.05).connect(gv);
      osc('sawtooth', f, 6 + rng() * 2, T, fin + 0.05).connect(gv);
    });
    const gs = gan(0);
    gs.gain.setValueAtTime(0, T);
    gs.gain.linearRampToValueAtTime(NIVEL.sub, T + CRUCE);
    gs.gain.setValueAtTime(NIVEL.sub, T + DUR);
    gs.gain.linearRampToValueAtTime(0, fin);
    osc('sine', BASE * Math.pow(2, ac.bajo / 12), 0, T, fin + 0.05).connect(gs);
    gs.connect(seco);
  }

  /* ---- estrellas: campana FM breve; la próxima, a un paso corto de esta */
  let indice = 3;
  function estrella(t, pico) {
    const f = RE * 2 * Math.pow(2, ESTRELLAS[indice] / 12);
    const dur = 2.6 + rng() * 1.6;
    const car = osc('sine', f, 0, t, t + dur + 0.05);
    const mod = osc('sine', f * 2, 0, t, t + dur + 0.05);
    const prof = gan(0);
    prof.gain.setValueAtTime(f * 0.9, t);
    prof.gain.exponentialRampToValueAtTime(f * 0.01, t + 0.9);
    mod.connect(prof); prof.connect(car.frequency);
    const v = gan(0);
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(pico, t + 0.012);
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    car.connect(v);
    v.connect(paneo(rng() * 1.4 - 0.7, seco));
    v.connect(eco);
    envio(v, 0.9);
    indice += [-2, -1, 1, 2][Math.floor(rng() * 4)];
    if (indice < 0) indice = -indice;
    if (indice >= ESTRELLAS.length) indice = 2 * (ESTRELLAS.length - 1) - indice;
  }

  /* ---- la señal: un ping de sonar y su eco */
  function senal(t) {
    const f = RE * 2 * Math.pow(2, 7 / 12);           // La5
    [[0, 1, -0.5], [1.15, 0.4, 0.5]].forEach(([dt, k, p]) => {
      const o = osc('sine', f, 0, t + dt, t + dt + 2.5);
      const v = gan(0);
      v.gain.setValueAtTime(0.0001, t + dt);
      v.gain.exponentialRampToValueAtTime(NIVEL.senal * k, t + dt + 0.004);
      v.gain.exponentialRampToValueAtTime(0.0001, t + dt + 2.4);
      o.connect(v);
      v.connect(paneo(p, seco));
      v.connect(eco);
      envio(v, 1);
    });
  }

  /* ---- la ventana [a0, a1) */
  const A = {
    sigAcorde: t0, k: 0,
    sigEstrella: t0 + 3 + rng() * 2,
    sigSenal: t0 + 20 + rng() * 20,
    hasta: t0,
    n: { acordes: 0, estrellas: 0, senales: 0 }
  };
  function programar(a0, a1) {
    const ahora = ctx.currentTime;
    while (A.sigAcorde < a1) {
      acorde(Math.max(A.sigAcorde, ahora), A.k++);
      A.n.acordes++;
      A.sigAcorde += DUR;
    }
    while (A.sigEstrella < a1) {
      const t = Math.max(A.sigEstrella, ahora);
      const pico = NIVEL.estrella * (0.6 + 0.6 * rng());
      estrella(t, pico);
      A.n.estrellas++;
      if (rng() < 0.25) {                              // a veces, de a tres
        estrella(t + 0.22, pico * 0.8);
        estrella(t + 0.44, pico * 0.65);
        A.n.estrellas += 2;
      }
      A.sigEstrella += 2.6 + rng() * 5.4;
    }
    while (A.sigSenal < a1) {
      senal(Math.max(A.sigSenal, ahora));
      A.n.senales++;
      A.sigSenal += 38 + rng() * 40;
    }
    A.hasta = Math.max(A.hasta, a1);
    /* Las que ya sonaron no hace falta pararlas: en una hora serían miles. */
    if (fuentes.length > 240) {
      for (let i = fuentes.length - 1; i >= 0; i--) if (fuentes[i].fin < ahora) fuentes.splice(i, 1);
    }
  }

  let encendidoEn = null;
  function encender(t = ctx.currentTime) {
    [seco, humedo].forEach(f => {
      f.gain.cancelScheduledValues(t);
      f.gain.setValueAtTime(0, t);
      f.gain.linearRampToValueAtTime(1, t + SUBIDA);
    });
    encendidoEn = t;
  }

  /** Se va en `fundido` segundos; después se paran sus fuentes y se desarma. */
  function apagar(fundido = 1.2) {
    const t = ctx.currentTime;
    /* Desde donde iba la subida (no se puede leer un parámetro automatizado). */
    const v = encendidoEn === null ? 0 : Math.min(1, Math.max(0, (t - encendidoEn) / SUBIDA));
    [seco, humedo].forEach(f => {
      f.gain.cancelScheduledValues(t);
      f.gain.setValueAtTime(v, t);
      f.gain.setTargetAtTime(0, t, fundido / 4);
    });
    const fin = t + fundido * 1.5 + 0.2;
    fuentes.forEach(x => {
      /* Las que estaban programadas para más adelante no llegan a sonar: se cortan en su inicio. */
      const corte = Math.max(fin, x.desde);
      if (x.fin <= corte) return;
      try { x.nodo.stop(corte); } catch (e) { /* ya parada */ }
      x.fin = corte;
    });
    if (typeof setTimeout === 'function') {
      setTimeout(() => {
        [seco, humedo, eco, ecoVuelta].forEach(n => { try { n.disconnect(); } catch (e) { /* nada */ } });
      }, (fin - t + 0.3) * 1000);
    }
  }

  return {
    programar, encender, apagar,
    ahora: () => ctx.currentTime,
    estado: () => ({ fuentes: fuentes.length, hasta: A.hasta, ...A.n })
  };
}

/* ------------------------------------------------------------ el que suena */

let actual = null;
let intervalo = 0;

/** Arranca el ambiente de la página (si no está ya). Desde un gesto. */
export function iniciarAmbiente() {
  if (!M.vivo() || actual) return false;
  actual = crearAmbiente({ semilla: (Date.now() % 100000) + 1 });
  if (!actual) return false;
  actual.encender();
  actual.programar(actual.ahora(), actual.ahora() + 3);
  if (typeof setInterval === 'function') {
    const este = actual;
    intervalo = setInterval(() => {
      if (actual !== este) return;
      este.programar(Math.max(este.ahora(), este.estado().hasta), este.ahora() + 3);
    }, 500);
  }
  return true;
}

export function pararAmbiente(fundido = 1.2) {
  if (!actual) return false;
  if (intervalo && typeof clearInterval === 'function') clearInterval(intervalo);
  intervalo = 0;
  actual.apagar(fundido);
  actual = null;
  return true;
}

/** Lo que hay en marcha, para las pruebas. */
export function estadoAmbiente() {
  return actual ? actual.estado() : null;
}
