/* ============================================================
   sonido/mando.js — dónde se engancha el sonido a la página

   · El PRIMER GESTO (tocar, hacer clic o una tecla) despierta el audio y
     arranca el ambiente: antes, el navegador no deja sonar nada. Como en
     Duna, el sonido está encendido al entrar.
   · El BOTÓN de la cabecera tiene tres estados y pasa de uno a otro:
       Sonido    ambiente y efectos
       Efectos   sin ambiente (el fondo se va en un segundo)
       Silencio  nada
     La tecla S hace lo mismo. Sus cuatro barras son el espectro de la
     salida, de grave a agudo; con el ratón encima aparece el volumen.
   · Un CLIC suave en todo lo pulsable que no suena por su cuenta (los que
     sí: SUENAN_SOLOS); abrir o cerrar un desplegable suena a abrir o a
     cerrar, y una casilla, a interruptor.
   · PASAR el ratón por las puertas (pestañas, índice, mapa, portada) toca
     una nota por puerta, que sube hacia abajo de la lista.
   · CAMBIAR DE PÁGINA suena a aire que cruza hacia donde se va, con la
     nota de la sección; leyendo un rato en la misma, el ambiente baja un
     poco, y vuelve al navegar.
   · Con la pestaña oculta, el audio se suspende.

   Nada se guarda: al recargar, el sonido vuelve a «Sonido» y al 70 %.
   ============================================================ */

import * as M from './motor.js';
import * as ambiente from './ambiente.js';
import * as ui from './interfaz.js';

/* Los que ya suenan por su cuenta no se doblan con un clic. */
const SUENAN_SOLOS = [
  '#sonidoBtn', '.cab-volumen', '#botonTema', '#botonIndice', '.indice-cerrar',
  '.fg-controles', '.anki-mesa', '.anki-barajar-todo',
  '.rl-b', '.rl-todas', '.rl-limpiar', '.rl-comenzar', '.dm-tapar', '.ck-lista',
  '.sim-comenzar', '.sim-entregar', '.sim-otra',
  '.f-hot', '.f-tapar', '.me-tapar', '.gol-destapar'
].join(', ');

const PULSABLE = 'a[href], button, summary, input[type="checkbox"], input[type="radio"]';

/* Las puertas: al pasar, la i-ésima de su lista toca el grado i. */
const PUERTAS = ['.cab-nav a', '.po-puerta', '.indice-item a', '.mapa-nodo', '.anki-mazo', '.cap-nav-a'];

/* El orden de las secciones: la nota de cada una y hacia dónde cruza el aire. */
const SECCIONES = ['', 'materia', 'formulario', 'ejercicios', 'simulacros', 'memoria', 'anki',
                   'relampago', 'pronostico', 'erratas', 'plan', 'biblioteca'];

const ETIQUETA = { todo: 'Sonido', efectos: 'Efectos', mudo: 'Silencio' };
const AYUDA = {
  todo: 'Sonido: ambiente y efectos. Pulsa para dejar solo los efectos (S)',
  efectos: 'Sonido: solo los efectos, sin ambiente. Pulsa para silenciar (S)',
  mudo: 'Sonido apagado. Pulsa para encender el ambiente y los efectos (S)'
};

export function modo() {
  if (!M.AJUSTES.sonido) return 'mudo';
  return M.AJUSTES.ambiente ? 'todo' : 'efectos';
}

/* ------------------------------------------------------------ despertar */

function despertar() {
  if (!M.AJUSTES.sonido || !M.despertar()) return false;
  if (M.AJUSTES.ambiente) ambiente.iniciarAmbiente();
  medidor();
  return true;
}

/* ------------------------------------------------------------ el botón */

function pintar() {
  const b = typeof document !== 'undefined' && document.getElementById('sonidoBtn');
  if (!b) return;
  const m = modo();
  const txt = b.querySelector('.cab-sonido-txt');
  if (txt) txt.textContent = ETIQUETA[m];
  b.setAttribute('aria-label', AYUDA[m]);
  b.title = AYUDA[m];
  b.classList.toggle('mudo', m === 'mudo');
  b.classList.toggle('sin-ambiente', m === 'efectos');
}

/** Sonido → Efectos → Silencio → Sonido. */
export function ciclar() {
  const m = modo();
  if (m === 'todo') {
    M.AJUSTES.ambiente = false;
    ambiente.pararAmbiente();
    ui.cerrar();
  } else if (m === 'efectos') {
    ui.apagar();
    M.silenciar(true, 0.35);
  } else {
    M.AJUSTES.ambiente = true;
    M.silenciar(false);
    despertar();
    ui.encender();
  }
  pintar();
}

/* Las barras son el espectro de la salida (grave → agudo), a ~15 cuadros por segundo. */
const REPOSO = [0.45, 0.8, 0.6, 0.35];
let midiendo = false;
function medidor() {
  if (midiendo || typeof requestAnimationFrame !== 'function' || typeof document === 'undefined') return;
  const barras = Array.from(document.querySelectorAll('#sonidoBtn .barra'));
  if (!barras.length) return;
  let quieto = false;
  try { quieto = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { /* sin matchMedia */ }
  midiendo = true;
  let ultimo = 0;
  const cuadro = ts => {
    if (!M.vivo()) {
      midiendo = false;
      barras.forEach(b => { b.style.transform = ''; });
      return;
    }
    requestAnimationFrame(cuadro);
    if (ts - ultimo < 66) return;
    ultimo = ts;
    const e = quieto ? REPOSO : M.espectro();
    barras.forEach((b, i) => {
      const f = quieto ? REPOSO[i] : 0.12 + 0.88 * Math.min(1, e[i] || 0);
      b.style.transform = `scaleY(${f.toFixed(3)})`;
    });
  };
  requestAnimationFrame(cuadro);
}

/* ------------------------------------------------------------ clics y puertas */

function alClic(ev) {
  if (!M.vivo()) return;
  const el = ev.target && ev.target.closest ? ev.target.closest(PULSABLE) : null;
  if (!el || el.disabled || el.closest(SUENAN_SOLOS)) return;
  if (el.tagName === 'SUMMARY') {
    /* En este momento el desplegable todavía no cambió: si está abierto, se cierra. */
    const d = el.parentElement;
    if (d && d.tagName === 'DETAILS') { if (d.open) ui.cerrar(); else ui.abrir(); return; }
  }
  /* Una casilla ya cambió cuando llega su clic (también si se pulsó su rótulo). */
  if (el.tagName === 'INPUT') { ui.interruptor(!!el.checked); return; }
  ui.clic();
}

let sobre = null;
function alPasar(ev) {
  if ((ev.pointerType && ev.pointerType !== 'mouse') || !M.vivo()) return;
  const el = ev.target && ev.target.closest ? ev.target.closest(PUERTAS.join(', ')) : null;
  if (!el || el === sobre) return;
  sobre = el;
  const sel = PUERTAS.find(s => el.matches(s));
  const i = Array.prototype.indexOf.call(document.querySelectorAll(sel), el);
  ui.tic(Math.max(0, i));
}

function alSalir(ev) {
  if (sobre && !(ev.relatedTarget && sobre.contains(ev.relatedTarget))) sobre = null;
}

function alTeclear(ev) {
  if (ev.key !== 's' && ev.key !== 'S') return;
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const t = ev.target;
  const tag = t && t.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
  ciclar();
}

/* ------------------------------------------------------------ cambiar de página */

function posicion(partes) {
  const s = Math.max(0, SECCIONES.indexOf(partes[0] || ''));
  const sub = partes[1] || '';
  const num = /(\d+)\D*$/.exec(sub);
  const k = num ? Number(num[1]) : /^[A-G]$/.test(sub) ? sub.charCodeAt(0) - 64 : sub ? 1 : 0;
  return { s, k };
}

let antes = null;
let lectura = 0;

/** Lo llama app.js en cada cambio de ruta (antes de pintar la vista). */
export function sonarRuta(r) {
  const partes = (r && r.partes) || [];
  if (partes[0] === 'ref') return;            // redirige: suena la llegada
  const clave = (partes[0] || '') + '/' + (partes[1] || '');
  const pos = posicion(partes);
  const previa = antes;
  antes = { clave, pos };
  /* Un ancla en la misma página o solo otra consulta (?t0=…): ya suena lo que la pidió. */
  if (!previa || previa.clave === clave) return;
  if (typeof clearTimeout === 'function') clearTimeout(lectura);
  M.nivelAmbiente(1, 2);
  if (typeof setTimeout === 'function') lectura = setTimeout(() => M.nivelAmbiente(0.7, 6), 25000);
  if (!partes[0]) return;                     // la portada suena sola (portada.js)
  const adelante = pos.s !== previa.pos.s ? pos.s > previa.pos.s : pos.k >= previa.pos.k;
  ui.navegar(pos.s + pos.k, adelante ? 1 : -1);
}

/* ------------------------------------------------------------ instalar */

export function instalarSonido() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const gesto = () => { despertar(); };
  ['pointerdown', 'pointerup', 'keydown', 'touchend'].forEach(t => window.addEventListener(t, gesto, true));
  document.addEventListener('click', alClic);
  document.addEventListener('pointerover', alPasar);
  document.addEventListener('pointerout', alSalir);
  window.addEventListener('keydown', alTeclear);
  document.addEventListener('visibilitychange', () => M.suspender(document.hidden));

  const b = document.getElementById('sonidoBtn');
  if (b) b.addEventListener('click', ciclar);
  const vol = document.getElementById('volumen');
  if (vol) {
    vol.value = String(Math.round(M.AJUSTES.volumen * 100));
    vol.addEventListener('input', () => {
      const v = Number(vol.value) / 100;
      M.volumen(v);
      ui.deslizar(v);
    });
  }
  pintar();
}
