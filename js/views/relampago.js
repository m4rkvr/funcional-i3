/* ============================================================
   views/relampago.js — test relámpago, demostraciones de memoria y
   checklist (Parte V de la guía)

   Veintiséis verdadero o falso para veinte minutos: se responde con V o
   F, y al responder aparece si estaba bien y por qué (con el resultado
   que lo justifica). El cronómetro opcional vive en la dirección
   (?t0=…), como el de los simulacros; las respuestas, solo en la memoria
   de la pestaña: nada se guarda.

   Debajo, las doce demostraciones que hay que poder escribir sin
   formulario, con «Tapar» para recitarlas, y el checklist antes de
   entregar cada problema.
   ============================================================ */

import * as router from '../router.js';
import { md, mdInline, tipografiar } from '../math.js';
import { RELAMPAGO, DEMOSTRACIONES, CHECKLIST } from '../../content/guia.js';
import { titular, resaltar } from './comun.js';
import { icono } from './ornamentos.js';
import * as ui from '../sonido/interfaz.js';

/* Las respuestas de la ronda: número → 'V' | 'F'. Solo en memoria. */
const resp = new Map();

function cuenta() {
  let bien = 0;
  resp.forEach((v, n) => { if (RELAMPAGO[n - 1] && RELAMPAGO[n - 1].v === v) bien++; });
  return { hechas: resp.size, bien };
}

function itemHTML(q) {
  const r = resp.get(q.n);
  const estado = !r ? '' : r === q.v ? ' es-bien' : ' es-mal';
  return `<li class="rl-item${estado}" id="q-${q.n}" data-n="${q.n}">
    <span class="rl-n">${q.n}</span>
    <div class="rl-md">${md(q.md)}</div>
    <div class="rl-botones" role="group" aria-label="Verdadero o falso">
      <button class="rl-b" type="button" data-r="V" aria-pressed="${r === 'V'}">V</button>
      <button class="rl-b" type="button" data-r="F" aria-pressed="${r === 'F'}">F</button>
    </div>
    <div class="rl-por"${r ? '' : ' hidden'}>
      <span class="rl-veredicto">${r ? (r === q.v ? icono('bien') + ' Bien' : icono('mal') + ' No') : ''} — es <b>${q.v === 'V' ? 'verdadero' : 'falso'}</b>.</span>
      ${mdInline(q.por)}
    </div>
  </li>`;
}

function marcador() {
  const c = cuenta();
  return `Respondidas <b>${c.hechas}</b> de ${RELAMPAGO.length} · correctas <b>${c.bien}</b>`;
}

function demoHTML(d, i) {
  const m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(d);
  const tit = m ? m[1] : d;
  const resto = m ? m[2] : '';
  return `<li class="dm-item"><span class="dm-n">${i + 1}</span><div class="dm-cuerpo"><span class="dm-tit">${mdInline(tit)}</span> <span class="dm-resto">${mdInline(resto)}</span></div></li>`;
}

function reloj(seg) {
  const s = Math.max(0, Math.floor(seg));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function vistaRelampago(host, ancla, params = {}) {
  titular('Test relámpago', 'Test relámpago · demostraciones · checklist');
  const t0 = Number(params.t0) || 0;
  host.innerHTML = `
  <div class="pagina-media relampago">
    <header class="cab-pagina">
      <span class="etq sobre">Guía · Parte V</span>
      <h1 class="titulo-display">Test relámpago</h1>
      <p class="bajada">${RELAMPAGO.length} afirmaciones, veinte minutos: verdadero o falso. Al responder aparece por qué, con el resultado que lo decide. Después, las doce demostraciones que hay que saber sin formulario y el checklist antes de entregar.</p>
    </header>

    <div class="rl-barra">
      <span class="rl-marcador" aria-live="polite">${marcador()}</span>
      ${t0 ? `<span class="rl-reloj" role="timer">20:00</span>` : `<button class="btn rl-comenzar" type="button">${icono('reloj')} 20 minutos</button>`}
      <button class="btn rl-todas" type="button">Ver todas las respuestas</button>
      <button class="btn rl-limpiar" type="button">Borrar respuestas</button>
    </div>

    <ol class="rl-lista">${RELAMPAGO.map(itemHTML).join('')}</ol>

    <section id="demostraciones" class="dm">
      <div class="dm-cab">
        <h2 class="h-seccion"><span class="h-seccion-num">∴</span>Demostraciones que hay que saber sin formulario</h2>
        <button class="btn dm-tapar" type="button" aria-pressed="false">Tapar</button>
      </div>
      <p class="dm-txt">El formulario legal trae los enunciados y las consecuencias, no las demostraciones. Estas son las que el profe puede pedir como «demuestre», y caben en tres a seis líneas; la versión completa está en la <a href="#/materia">materia</a>. Con <b>Tapar</b> queda solo el nombre: recita la demostración y destapa.</p>
      <ol class="dm-lista">${DEMOSTRACIONES.map(demoHTML).join('')}</ol>
    </section>

    <section id="checklist" class="ck">
      <h2 class="h-seccion"><span class="h-seccion-num">✓</span>Checklist antes de entregar cada problema</h2>
      <ul class="ck-lista">${CHECKLIST.map((c, i) => `<li><label class="ck-item"><input type="checkbox" class="ck-in"><span>${mdInline(c)}</span></label></li>`).join('')}</ul>
    </section>
  </div>`;

  const lista = host.querySelector('.rl-lista');
  const marc = host.querySelector('.rl-marcador');
  const repintar = (n) => {
    const li = host.querySelector(`#q-${n}`);
    if (!li) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = itemHTML(RELAMPAGO[n - 1]);
    const nuevo = tmp.firstElementChild;
    li.replaceWith(nuevo);
    if (marc) marc.innerHTML = marcador();
    tipografiar([nuevo]);
  };
  if (lista) lista.addEventListener('click', ev => {
    const b = ev.target && ev.target.closest ? ev.target.closest('.rl-b') : null;
    if (!b) return;
    const n = Number(b.closest('.rl-item').dataset.n);
    resp.set(n, b.dataset.r);
    if (RELAMPAGO[n - 1] && RELAMPAGO[n - 1].v === b.dataset.r) ui.bien(); else ui.mal();
    repintar(n);
  });
  const todas = host.querySelector('.rl-todas');
  if (todas) todas.addEventListener('click', () => {
    ui.abrir();
    host.querySelectorAll('.rl-por').forEach(p => { p.hidden = false; });
    host.querySelectorAll('.rl-item').forEach(li => {
      const q = RELAMPAGO[Number(li.dataset.n) - 1];
      if (!resp.has(q.n)) li.querySelector('.rl-veredicto').innerHTML = `Es <b>${q.v === 'V' ? 'verdadero' : 'falso'}</b>.`;
    });
  });
  const limpiar = host.querySelector('.rl-limpiar');
  if (limpiar) limpiar.addEventListener('click', () => {
    ui.barajar();
    resp.clear();
    vistaRelampago(host, null, params);
  });
  const comenzar = host.querySelector('.rl-comenzar');
  if (comenzar) comenzar.addEventListener('click', () => {
    ui.comenzar();
    router.navegar(`/relampago?t0=${Date.now()}`, true);
  });
  const rel = host.querySelector('.rl-reloj');
  if (rel) {
    /* La alarma suena al vencer con la página abierta, no al recargar ya vencido. */
    let vencido = null;
    const tic = () => {
      if (!rel.isConnected) { clearInterval(id); return; }
      const resta = 20 * 60 - (Date.now() - t0) / 1000;
      rel.textContent = resta >= 0 ? reloj(resta) : 'tiempo';
      rel.classList.toggle('vencido', resta < 0);
      if (vencido === false && resta < 0) ui.alarma();
      vencido = resta < 0;
    };
    const id = setInterval(tic, 1000);
    tic();
  }
  const tapar = host.querySelector('.dm-tapar');
  const dm = host.querySelector('.dm');
  if (tapar && dm) tapar.addEventListener('click', () => {
    const on = dm.classList.toggle('tapado');
    tapar.setAttribute('aria-pressed', String(on));
    tapar.textContent = on ? 'Destapar' : 'Tapar';
    ui.tapar(on);
  });
  /* El checklist: cada casilla, un interruptor; la última, un logro. */
  const ck = host.querySelector('.ck-lista');
  if (ck) ck.addEventListener('change', ev => {
    const c = ev.target;
    if (!c || !c.classList || !c.classList.contains('ck-in')) return;
    const todas = Array.from(ck.querySelectorAll('.ck-in'));
    if (c.checked && todas.every(x => x.checked)) ui.logro(); else ui.interruptor(c.checked);
  });

  tipografiar([host]).then(() => { if (ancla) resaltar(host, ancla); });
}
