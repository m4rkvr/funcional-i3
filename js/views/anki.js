/* ============================================================
   views/anki.js — el Anki: ¿qué dice? y ¿de dónde es?

   De integracion-i3 (la ronda, las teclas, el giro), con dos mazos:
     · TEOREMAS: al frente el rótulo y el nombre («Corolario 3.4 ·
       Funcional que anula un subespacio cerrado»); al dorso, la caja
       Hip. / Tesis / Símb. Es para poder recitar el formulario legal.
     · EJERCICIOS: al frente SOLO el enunciado; al dorso de dónde es
       («Ej 3.1.4 del apunte · guía E2», «Simulacro 1 · P2»), su jugada y
       los enlaces a la solución.
   Como en Anki: «La sabía» saca la tarjeta del mazo; «Otra vez» la
   devuelve tres cartas más atrás. Sin memoria: la ronda vive en este
   módulo mientras la pestaña está abierta y nada se guarda.
   Rutas: #/anki (todo), #/anki/teoremas, #/anki/ejercicios.
   ============================================================ */

import { md, mdInline, tipografiar } from '../math.js';
import { REFS, rotulo } from '../../content/index.js';
import { EJERCICIOS, ejercicio } from '../../content/ejercicios.js';
import { PROBLEMAS, problema, simulacro } from '../../content/simulacros.js';
import { grupoDe } from '../../content/memoria.js';
import { fichaHTML } from './bloques.js';
import { noEncontrado, titular } from './comun.js';
import { icono } from './ornamentos.js';
import * as ui from '../sonido/interfaz.js';

const TEOREMAS = [...REFS.keys()].map(id => 'ref:' + id);
const ENUNCIADOS = EJERCICIOS.map(e => 'ej:' + e.id).concat(PROBLEMAS.map(p => 'sim:' + p.id));

export const MAZOS = [
  { id: 'todo', ruta: '#/anki', nombre: 'Todo el mazo', corto: 'Todo', refs: TEOREMAS.concat(ENUNCIADOS) },
  { id: 'teoremas', ruta: '#/anki/teoremas', nombre: 'Teoremas: ¿qué dice?', corto: 'Teoremas', refs: TEOREMAS },
  { id: 'ejercicios', ruta: '#/anki/ejercicios', nombre: 'Enunciados: ¿de dónde es?', corto: 'Enunciados', refs: ENUNCIADOS }
];

const ATRAS = 3;
const est = { mazo: null, cola: [], total: 0, primera: 0, costaron: new Set(), volteada: false };

function barajar(xs) {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function nuevaRonda(refs) {
  est.cola = barajar(refs);
  est.total = refs.length;
  est.primera = 0;
  est.costaron = new Set();
  est.volteada = false;
}

/* ------------------------------------------------------------ las caras */

function caras(ref) {
  const [tipo, id] = [ref.slice(0, ref.indexOf(':')), ref.slice(ref.indexOf(':') + 1)];
  if (tipo === 'ref') {
    const b = REFS.get(id).bloque;
    const rot = b.t === 'extra' ? 'Extra · ' + b.rotulo : rotulo(b);
    return {
      pregunta: '¿Qué dice? Hipótesis y tesis',
      frente: `<div class="anki-rot">${mdInline(rot)}</div><div class="anki-nombre">${mdInline(b.nombre || '')}</div>`,
      dorso: `${b.def ? `<div class="res-def">${md(b.def)}</div>` : fichaHTML(b)}${b.ojo ? `<div class="res-ojo"><span class="etq">Ojo</span>${md(b.ojo)}</div>` : ''}`,
      origen: rot,
      enlaces: [[`#/ref/${id}`, 'En la materia →'], [`#/formulario/${id}`, 'En el formulario →']]
    };
  }
  if (tipo === 'ej') {
    const e = ejercicio(id);
    const g = grupoDe(ref);
    const de = e.seccion === 'pasadas' ? 'Prueba pasada' : e.guia ? `Apunte · guía ${e.guia.e}` : (/^A\d/.test(e.rotulo) ? 'Ayudantía' : 'Apunte del profesor');
    return {
      pregunta: '¿De dónde es este enunciado? ¿Qué jugada?',
      frente: `<div class="anki-enunciado">${md(e.md)}</div>`,
      dorso: `<div class="anki-origen">${de}</div><div class="anki-num">${mdInline(e.rotulo)}</div><div class="anki-tit">${mdInline(e.titulo)}</div>${g ? `<div class="anki-jugada"><span class="etq">Jugada</span> ${g.id} · ${g.nombre}</div>` : ''}`,
      enlaces: [[`#/ejercicios/${id}`, 'Enunciado y solución →']].concat(g ? [[`#/memoria/${g.id}/ej-${id}`, 'Su gol →']] : [])
    };
  }
  const p = problema(id);
  const s = simulacro(p.sim);
  const g = grupoDe(ref);
  return {
    pregunta: '¿De dónde es este enunciado? ¿Qué jugada?',
    frente: `<div class="anki-enunciado">${md(p.md)}${p.partes.map(q => `<p class="anki-parte">(${q.et}) ${mdInline(q.md)}</p>`).join('')}</div>`,
    dorso: `<div class="anki-origen">Simulacro ${s.n} · ${mdInline(s.tema)}</div><div class="anki-num">P${p.n}</div><div class="anki-tit">${mdInline(p.titulo)}</div>${g ? `<div class="anki-jugada"><span class="etq">Jugada</span> ${g.id} · ${g.nombre}</div>` : ''}`,
    enlaces: [[`#/simulacros/${id}`, 'Enunciado y pauta →']].concat(g ? [[`#/memoria/${g.id}/sim-${id}`, 'Su gol →']] : [])
  };
}

export function cartaHTML(ref) {
  const c = caras(ref);
  return `<div class="anki-carta">
    <div class="anki-carta-in">
      <section class="anki-cara anki-frente" aria-label="La pregunta">
        <div class="anki-cara-etq">${c.pregunta}</div>
        <div class="anki-frente-cuerpo">${c.frente}</div>
        <div class="anki-pista">Clic o espacio: dar vuelta</div>
      </section>
      <section class="anki-cara anki-dorso" aria-label="La respuesta" aria-hidden="true">
        <div class="anki-cara-etq">${c.origen ? mdInline(c.origen) : 'Es de'}</div>
        <div class="anki-dorso-cuerpo">${c.dorso}</div>
        <div class="anki-enlaces">${c.enlaces.map(([h, t]) => `<a class="anki-ir" href="${h}">${t}</a>`).join('')}</div>
      </section>
    </div>
  </div>
  <div class="anki-acciones">
    <button class="btn lleno anki-voltear" type="button">Dar vuelta</button>
    <button class="btn anki-otra" type="button">Otra vez</button>
    <button class="btn lleno anki-sabia" type="button">${icono('bien')} La sabía</button>
  </div>`;
}

function finHTML() {
  const c = est.costaron.size;
  const resto = !c ? '¡Todas a la primera!' : c === 1 ? 'Una costó: la repetiste hasta saberla.' : `${c} costaron: las repetiste hasta saberlas.`;
  return `<div class="anki-fin">
    <div class="etq">Mazo terminado · a la primera</div>
    <div class="anki-fin-num">${est.primera}<span>/${est.total}</span></div>
    <p class="anki-fin-txt">${resto}</p>
    <div class="anki-acciones">
      <button class="btn lleno anki-barajar" type="button">Barajar de nuevo</button>
      ${c ? `<button class="btn anki-repasar" type="button">Solo las que costaron · ${c}</button>` : ''}
    </div>
  </div>`;
}

function cuentaTexto() {
  const nb = ' ';
  if (!est.cola.length) return `${est.total} de${nb}${est.total} hechas`;
  return `Quedan${nb}${est.cola.length} · a la primera${nb}${est.primera} · costaron${nb}${est.costaron.size}`;
}

/* ------------------------------------------------------------ jugar */

function voltear(raiz) {
  const mesa = raiz.querySelector('.anki-mesa');
  if (!mesa || !est.cola.length) return;
  est.volteada = !est.volteada;
  mesa.classList.toggle('volteada', est.volteada);
  ui.voltear();
  const frente = mesa.querySelector('.anki-frente');
  const dorso = mesa.querySelector('.anki-dorso');
  if (frente) frente.setAttribute('aria-hidden', String(est.volteada));
  if (dorso) dorso.setAttribute('aria-hidden', String(!est.volteada));
}

function otraVez(raiz) {
  if (!est.volteada || !est.cola.length) return;
  const ref = est.cola.shift();
  est.costaron.add(ref);
  est.cola.splice(Math.min(ATRAS, est.cola.length), 0, ref);
  ui.mal();
  pintarMesa(raiz, true);
}

function laSabia(raiz) {
  if (!est.volteada || !est.cola.length) return;
  const ref = est.cola.shift();
  if (!est.costaron.has(ref)) est.primera++;
  if (est.cola.length) ui.bien(); else ui.logro();
  pintarMesa(raiz, true);
}

function deNuevo(raiz, refs) {
  nuevaRonda(refs);
  ui.barajar();
  pintarMesa(raiz, true);
}

const mazoActual = () => MAZOS.find(m => m.id === est.mazo) || MAZOS[0];

function pintarMesa(raiz, mover) {
  est.volteada = false;
  const mesa = raiz.querySelector('.anki-mesa');
  const cuenta = raiz.querySelector('.anki-cuenta');
  if (cuenta) cuenta.textContent = cuentaTexto();
  if (!mesa) return;
  mesa.classList.remove('volteada');
  mesa.innerHTML = est.cola.length ? cartaHTML(est.cola[0]) : finHTML();

  const en = (sel, fn) => mesa.querySelectorAll(sel).forEach(b => b.addEventListener('click', fn));
  en('.anki-carta', ev => {
    if (ev.target && ev.target.closest && ev.target.closest('a')) return;
    const sel = window.getSelection && window.getSelection();
    if (sel && String(sel).length) return;
    voltear(raiz);
  });
  en('.anki-voltear', () => voltear(raiz));
  en('.anki-otra', () => otraVez(raiz));
  en('.anki-sabia', () => laSabia(raiz));
  en('.anki-barajar', () => deNuevo(raiz, mazoActual().refs));
  en('.anki-repasar', () => deNuevo(raiz, [...est.costaron]));

  tipografiar([mesa]);
  if (mover) {
    mesa.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const primero = mesa.querySelector('.anki-voltear') || mesa.querySelector('.anki-barajar');
    if (primero) primero.focus({ preventScroll: true });
  }
}

let conTeclas = false;
function ponerTeclas() {
  if (conTeclas) return;
  conTeclas = true;
  window.addEventListener('keydown', ev => {
    const raiz = document.querySelector('.anki');
    if (!raiz || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const t = ev.target;
    const tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return;
    if (ev.key === ' ' && tag !== 'BUTTON' && tag !== 'A') { ev.preventDefault(); voltear(raiz); }
    else if (ev.key === 'ArrowLeft' && est.volteada) { ev.preventDefault(); otraVez(raiz); }
    else if (ev.key === 'ArrowRight' && est.volteada) { ev.preventDefault(); laSabia(raiz); }
  });
}

/* ------------------------------------------------------------ la pantalla */

export function vistaAnki(host, id) {
  const mazo = MAZOS.find(m => m.id === (id || 'todo'));
  if (!mazo) {
    return noEncontrado(host, {
      que: 'Ese mazo no existe',
      sub: `Hay ${MAZOS.length} mazos: ${MAZOS.map(m => m.corto.toLowerCase()).join(', ')}.`,
      volver: '#/anki', volverTxt: 'Ir al Anki'
    });
  }
  titular('Anki', `Anki · ${mazo.nombre}`);
  if (est.mazo !== mazo.id) {
    est.mazo = mazo.id;
    nuevaRonda(mazo.refs);
  }

  host.innerHTML = `
  <div class="pagina-media anki">
    <header class="cab-pagina">
      <span class="etq sobre">${TEOREMAS.length} teoremas · ${ENUNCIADOS.length} enunciados · nada se guarda</span>
      <h1 class="titulo-display">Anki</h1>
      <p class="bajada">Dos preguntas. En los <em>teoremas</em>, el rótulo: recita las hipótesis y la tesis antes de dar vuelta la tarjeta. En los <em>enunciados</em>, el problema: di de dónde es y qué jugada lo resuelve. Si la sabías, sale del mazo; si no, vuelve tres cartas después.</p>
    </header>

    <div class="anki-barra">
      <nav class="anki-mazos" aria-label="Mazos">
        ${MAZOS.map(m => `<a class="anki-mazo${m.id === mazo.id ? ' activa' : ''}" href="${m.ruta}">${m.corto} · ${m.refs.length}</a>`).join('')}
      </nav>
      <button class="btn anki-barajar-todo" type="button">Barajar</button>
    </div>

    <div class="etq anki-cuenta" aria-live="polite">${cuentaTexto()}</div>
    <div class="anki-mesa"></div>

    <p class="anki-atajos"><kbd>Espacio</kbd> dar vuelta · <kbd>←</kbd> otra vez · <kbd>→</kbd> la sabía</p>
  </div>`;

  const raiz = host.querySelector('.anki');
  if (!raiz) return;
  const b = raiz.querySelector('.anki-barajar-todo');
  if (b) b.addEventListener('click', () => deNuevo(raiz, mazo.refs));
  pintarMesa(raiz, false);
  ponerTeclas();
}
