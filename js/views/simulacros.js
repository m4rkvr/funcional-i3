/* ============================================================
   views/simulacros.js — los seis simulacros, con cronómetro y pauta

   Dos pantallas:
     #/simulacros            las seis tapas de cuadernillo y el método;
     #/simulacros/sim-3      un simulacro: los tres problemas con sus
                             partes y puntos; y debajo de cada uno, la
                             pauta, plegada.
     #/simulacros/sim-3-p2   baja al problema 2 del simulacro 3.

   El MODO PRUEBA: «Comenzar (2 h)» pone la hora de inicio en la dirección
   (?t0=…). Así una recarga no pierde el reloj, y la promesa de la página
   sigue en pie: nada se guarda en el navegador, solo el hash. Mientras
   corre, las pautas no se pintan. «Entregar» cambia t0 por el tiempo
   usado (?fin=…) y destapa las pautas, con una autocorrección por partes
   (en memoria: se pierde al recargar, a propósito) y la nota estimada.
   ============================================================ */

import * as router from '../router.js';
import { md, mdInline, tipografiar } from '../math.js';
import { SIMULACROS, PROBLEMAS, simulacro, problema } from '../../content/simulacros.js';
import { compactoPlegadoHTML } from './compacto.js';
import { pasosHTML, chipsMateria } from './bloques.js';
import { noEncontrado, resaltar, titular } from './comun.js';
import { ponerUbicaciones } from './cajas.js';
import { icono } from './ornamentos.js';
import * as ui from '../sonido/interfaz.js';

const ROMANOS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
const ARQUETIPOS = { P1: 'teoría guiada', P2: 'cálculo concreto', P3: 'estructural o aplicado' };
const MATERIAL = {
  estudio: 'formulario de estudio (con demostraciones)',
  legal: 'solo el formulario legal (6 planas)'
};

const de = s => s.problemas.map(problema);
const total = s => de(s).reduce((t, p) => t + p.partes.reduce((u, q) => u + (q.pts || 0), 0), 0);
const pts = x => String(x).replace('.', ',');

/** Nota en la escala chilena de 1 a 7 con 60 % de exigencia. */
export function nota(p, max) {
  const e = 0.6 * max;
  const n = p < e ? 1 + 3 * p / e : 4 + 3 * (p - e) / (max - e);
  return Math.round(Math.min(7, Math.max(1, n)) * 10) / 10;
}

function reloj(seg) {
  const s = Math.max(0, Math.floor(seg));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`;
}

/* ------------------------------------------------------------ la lista */

function tapaHTML(s) {
  const ps = de(s);
  return `<article class="tapa${s.material === 'legal' ? ' es-legal' : ''}">
    <a class="tapa-enlace" href="#/simulacros/${s.id}">
      <span class="etq tapa-sobre">Interrogación simulada</span>
      <span class="tapa-num">N.º ${ROMANOS[s.n]}</span>
      <span class="tapa-tema">${mdInline(s.tema)}</span>
      <span class="tapa-meta">${s.minutos} minutos · 3 problemas · ${pts(total(s))} puntos</span>
      <span class="tapa-material">${s.material === 'legal' ? 'Solo el formulario legal' : 'Con el formulario de estudio'}</span>
      <ol class="tapa-probs">${ps.map(p => `<li><span class="tapa-p">P${p.n}</span> ${mdInline(p.titulo)}</li>`).join('')}</ol>
    </a>
  </article>`;
}

export function vistaSimulacros(host) {
  titular('Simulacros', 'Simulacros · seis pruebas de dos horas');
  host.innerHTML = `
  <div class="pagina simulacros">
    <header class="cab-pagina">
      <span class="etq sobre">Guía · Partes III y IV</span>
      <h1 class="titulo-display">Simulacros</h1>
      <p class="bajada">Seis pruebas en el formato de tu I2: tres problemas de seis puntos —P1 teoría guiada, P2 cálculo concreto, P3 estructural o aplicado—, con partes (a), (b), (c). Se hacen con cronómetro (dos horas) y sin mirar la pauta: del 1 al 3 con el formulario de estudio; del 4 al 6, <em>solo con el legal</em>.</p>
    </header>
    <div class="tapas">${SIMULACROS.map(tapaHTML).join('')}</div>

    <section class="sim-metodo">
      <h2 class="h-seccion"><span class="h-seccion-num">§</span>Cómo se hace y cómo se corrige</h2>
      <ol class="sim-metodo-lista">
        <li>Abre el simulacro y pulsa <b>Comenzar</b>: corre un reloj de dos horas y las pautas desaparecen. El reloj vive en la dirección de la página: si recargas, sigue.</li>
        <li>Para cada problema: ¿qué me piden <b>concluir</b>? Búscalo en <a href="#/formulario/si-piden">Si piden → usa</a>, abre esa caja, verifica sus hipótesis <em>por escrito</em> y cita el rótulo en cada paso.</li>
        <li>Al <b>Entregar</b>, lee primero la línea <b>Idea</b> de cada pauta: dice qué caja había que abrir (y en qué plana del legal está).</li>
        <li>Compara paso a paso; un paso sin su justificación entre corchetes es puntaje perdido. Anota cuánto sacaste en cada parte y mira la nota estimada.</li>
        <li>Lo que no salió, a la lista de demostraciones de memoria del <a href="#/relampago/demostraciones">test relámpago</a>.</li>
      </ol>
    </section>
  </div>`;
  tipografiar([host]);
}

/* ------------------------------------------------------------ un simulacro */

function parteHTML(q) {
  return `<li class="sim-parte">
    <span class="sim-parte-et">(${q.et})</span>
    <div class="sim-parte-md">${md(q.md)}</div>
    <span class="sim-pts">${pts(q.pts)} pts</span>
  </li>`;
}

function pautaHTML(p, abierta) {
  const pa = p.pauta;
  if (!pa) return '';
  return `<details class="pauta"${abierta ? ' open' : ''}>
    <summary class="pauta-sum">${icono('plegar', 'demo-flecha')}<span class="pauta-sum-tit">Pauta</span><span class="pauta-sum-sub">idea, pasos, errores típicos y puntaje</span></summary>
    <div class="pauta-cuerpo">
      <div class="pauta-idea"><span class="etq">Idea</span>${md(pa.idea)}</div>
      ${pa.intro ? `<div class="pauta-intro">${md(pa.intro)}</div>` : ''}
      ${pa.partes.map(q => `<section class="pauta-parte">
        <span class="pauta-et">(${q.et})</span>
        ${pasosHTML(q.pasos, 'pasos pasos-pauta')}
      </section>`).join('')}
      ${pa.errores ? `<div class="pauta-nota pauta-errores"><span class="etq">Errores típicos</span>${md(pa.errores)}</div>` : ''}
      ${pa.puntaje ? `<div class="pauta-nota pauta-puntaje"><span class="etq">Puntaje sugerido</span>${md(pa.puntaje)}</div>` : ''}
    </div>
  </details>`;
}

function problemaHTML(p, modo) {
  const sum = p.partes.reduce((t, q) => t + (q.pts || 0), 0);
  return `<article class="sim-prob" id="${p.id}">
    <header class="sim-prob-cab">
      <span class="sim-prob-num">Problema ${p.n}</span>
      <h2 class="sim-prob-tit">${mdInline(p.titulo)}</h2>
      <span class="sim-prob-meta">${p.arquetipo} · ${ARQUETIPOS[p.arquetipo] || ''} · ${p.tiempo} · ${pts(sum)} puntos</span>
    </header>
    ${p.md ? `<div class="sim-prob-md">${md(p.md)}</div>` : ''}
    <ol class="sim-partes">${p.partes.map(parteHTML).join('')}</ol>
    ${p.cola ? `<div class="sim-prob-md">${md(p.cola)}</div>` : ''}
    ${p.usa && p.usa.length && modo !== 'prueba' ? `<footer class="sim-usa"><span class="etq">Conviene tener delante</span>${chipsMateria(p.usa)}</footer>` : ''}
    ${modo === 'prueba'
      ? '<p class="sim-tapada">La pauta se destapa al entregar.</p>'
      : pautaHTML(p, false) + compactoPlegadoHTML('sim:' + p.id)}
  </article>`;
}

function autocorreccionHTML(s) {
  const ps = de(s);
  return `<section class="autocorr" aria-label="Autocorrección">
    <h2 class="h-seccion"><span class="h-seccion-num">✓</span>Autocorrección</h2>
    <p class="autocorr-txt">Con la pauta a la vista, anota cuánto sacaste en cada parte. Nada se guarda: es solo para ver la cuenta.</p>
    <div class="autocorr-tabla">
      ${ps.map(p => `<div class="autocorr-prob">
        <span class="autocorr-p">P${p.n}</span>
        ${p.partes.map(q => `<label class="autocorr-parte">(${q.et})
          <input class="autocorr-in" type="number" inputmode="decimal" min="0" max="${q.pts}" step="0.5" data-max="${q.pts}" placeholder="–">
          <span class="autocorr-max">/ ${pts(q.pts)}</span></label>`).join('')}
      </div>`).join('')}
    </div>
    <p class="autocorr-total">Total <b class="autocorr-suma">0</b> de ${pts(total(s))} · nota estimada <b class="autocorr-nota">1,0</b> <span class="muted">(escala 1–7, 60 % de exigencia)</span></p>
  </section>`;
}

function engancharAutocorreccion(host, s) {
  const ins = Array.from(host.querySelectorAll('.autocorr-in'));
  const suma = host.querySelector('.autocorr-suma');
  const not = host.querySelector('.autocorr-nota');
  const max = total(s);
  const calcular = () => {
    const t = ins.reduce((a, i) => {
      const v = parseFloat(String(i.value).replace(',', '.'));
      const m = parseFloat(i.dataset.max);
      return a + (isFinite(v) ? Math.min(Math.max(v, 0), m) : 0);
    }, 0);
    if (suma) suma.textContent = pts(Math.round(t * 10) / 10);
    if (not) not.textContent = pts(nota(t, max).toFixed(1));
  };
  ins.forEach(i => i.addEventListener('input', calcular));
}

/* El reloj: un intervalo que se apaga solo cuando la vista deja de estar. */
function arrancarReloj(host, t0, minutos) {
  const caja = host.querySelector('.cronometro-tiempo');
  const barra = host.querySelector('.cronometro');
  if (!caja || !barra) return;
  const limite = minutos * 60;
  /* Avisa al entrar en los últimos diez minutos y al vencer, con la página
     abierta; recargar en medio no lo repite. */
  let fase = null;
  const tic = () => {
    if (!caja.isConnected) { clearInterval(id); return; }
    const usado = (Date.now() - t0) / 1000;
    const resta = limite - usado;
    caja.textContent = resta >= 0 ? reloj(resta) : '+' + reloj(-resta);
    barra.classList.toggle('vencido', resta < 0);
    barra.classList.toggle('ultimo', resta >= 0 && resta < 600);
    const ahora = resta < 0 ? 'vencido' : resta < 600 ? 'ultimo' : 'normal';
    if (fase && ahora !== fase) { if (ahora === 'vencido') ui.alarma(); else if (ahora === 'ultimo') ui.aviso(); }
    fase = ahora;
  };
  const id = setInterval(tic, 1000);
  tic();
}

export function vistaSimulacro(host, id, params = {}) {
  /* «sim-3-p2» baja al problema 2 de «sim-3». */
  const m = /^(sim-\d)(?:-p(\d))?$/.exec(id || '');
  const s = m ? simulacro(m[1]) : null;
  if (!s) {
    return noEncontrado(host, {
      que: 'Ese simulacro no existe',
      sub: `Hay ${SIMULACROS.length} simulacros, del 1 al ${SIMULACROS.length}.`,
      volver: '#/simulacros', volverTxt: 'Ver los simulacros'
    });
  }
  const t0 = Number(params.t0) || 0;
  const fin = params.fin !== undefined ? Number(params.fin) : null;
  const modo = t0 ? 'prueba' : fin !== null ? 'entregado' : 'libre';
  titular(`Simulacro ${s.n}`, `Simulacro N.º ${ROMANOS[s.n]} · ${s.tema}`);

  const i = SIMULACROS.indexOf(s);
  const prev = SIMULACROS[i - 1], sig = SIMULACROS[i + 1];

  host.innerHTML = `
  <div class="pagina-media simulacro modo-${modo}">
    <header class="cuadernillo">
      <span class="etq cuad-sobre">${'MAT2854/255I · Análisis Funcional (2026-2)'}</span>
      <h1 class="cuad-tit">Simulacro N.º ${ROMANOS[s.n]} <span class="cuad-guion">—</span> Interrogación 3</h1>
      <p class="cuad-meta">Tiempo: 2 horas · Material: ${MATERIAL[s.material]} · 3 problemas de 6 puntos · ${mdInline(s.tema)}</p>
      <p class="cuad-nota">no oficial · preparación personal</p>
      <div class="cuad-acciones">
        ${modo === 'libre' ? `<button class="btn lleno sim-comenzar" type="button">${icono('reloj')} Comenzar (2 h)</button>
          <span class="cuad-ayuda">Las pautas se esconden mientras corre el reloj.</span>` : ''}
        ${modo === 'entregado' ? `<span class="cuad-entregado">Entregado${fin > 0 ? ` a las ${reloj(fin)}` : ''}. Las pautas están abiertas debajo de cada problema.</span>
          <button class="btn sim-otra" type="button">Hacerlo de nuevo</button>` : ''}
      </div>
    </header>

    ${modo === 'prueba' ? `<div class="cronometro" role="timer" aria-live="off">
      <span class="etq cronometro-etq">Queda</span>
      <span class="cronometro-tiempo">2:00:00</span>
      <button class="btn lleno sim-entregar" type="button">Entregar</button>
    </div>` : ''}

    ${de(s).map(p => problemaHTML(p, modo)).join('<span class="floron" aria-hidden="true"></span>')}

    ${modo === 'entregado' ? autocorreccionHTML(s) : ''}

    <nav class="cap-nav" aria-label="Simulacro anterior y siguiente">
      ${prev ? `<a class="cap-nav-a" href="#/simulacros/${prev.id}"><span class="etq">← Simulacro ${prev.n}</span><span class="cap-nav-tit">${mdInline(prev.tema)}</span></a>`
        : `<a class="cap-nav-a" href="#/simulacros"><span class="etq">← Simulacros</span><span class="cap-nav-tit">Las seis tapas</span></a>`}
      ${sig ? `<a class="cap-nav-a sig" href="#/simulacros/${sig.id}"><span class="etq">Simulacro ${sig.n} →</span><span class="cap-nav-tit">${mdInline(sig.tema)}</span></a>`
        : `<a class="cap-nav-a sig" href="#/relampago"><span class="etq">Después →</span><span class="cap-nav-tit">El test relámpago</span></a>`}
    </nav>
  </div>`;

  const ir = (q) => router.navegar(`/simulacros/${s.id}${q}`, true);
  const bC = host.querySelector('.sim-comenzar');
  if (bC) bC.addEventListener('click', () => { ui.comenzar(); ir(`?t0=${Date.now()}`); });
  const bE = host.querySelector('.sim-entregar');
  if (bE) bE.addEventListener('click', () => {
    if (!window.confirm || window.confirm('¿Entregar? Se destapan las pautas.')) {
      ui.entregar();
      ir(`?fin=${Math.round((Date.now() - t0) / 1000)}`);
    }
  });
  const bO = host.querySelector('.sim-otra');
  if (bO) bO.addEventListener('click', () => { ui.rebobinar(); ir(''); });

  if (modo === 'prueba') arrancarReloj(host, t0, s.minutos);
  if (modo === 'entregado') {
    host.querySelectorAll('details.pauta').forEach(d => { d.open = true; });
    engancharAutocorreccion(host, s);
  }
  ponerUbicaciones(host);

  tipografiar([host]).then(() => {
    if (m[2]) resaltar(host, `${s.id}-p${m[2]}`);
  });
}

