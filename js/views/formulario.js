/* ============================================================
   views/formulario.js — el formulario legal, caja por caja

   El mismo que se imprime y se lleva a la prueba (interr_3/
   formulario_I3_legal.pdf): las mismas secciones, en el mismo orden, con
   cada caja Hip. / Tesis / Símb., sus Consecuencias numeradas con
   [de qué se deducen] y la ★ de lo central. Cada caja dice en qué PLANA y
   COLUMNA está en el papel, para encontrarla rápido en los simulacros 4–6.

   Tres ayudas que el papel no tiene:
     · «Si piden → usa» con buscador: lo que piden concluir → qué caja abrir;
     · «Solo ★»: deja solo los resultados centrales;
     · «Tapar»: deja el rótulo y las hipótesis, y esconde lo demás, para
       recitar la tesis antes de mirar (un clic en la caja la destapa).
   Las tres son clases en el DOM: no se guarda nada.

   #/formulario/<id> baja a una caja (lo usan los enlaces [[caja:…]]).
   ============================================================ */

import { md, mdInline, plano, tipografiar } from '../math.js';
import { SECCIONES_F, SI_PIDEN, METODO } from '../../content/formulario.js';
import { REFS } from '../../content/index.js';
import { resultadoHTML } from './bloques.js';
import { titular, resaltar } from './comun.js';
import { ponerUbicaciones } from './cajas.js';
import { icono } from './ornamentos.js';
import * as ui from '../sonido/interfaz.js';

const COLUMNA = { izq: 'columna izquierda', der: 'columna derecha' };

function bloqueDeCaja(c) {
  if (c.tipo === 'extra') return Object.assign({ t: 'extra' }, c);
  const e = REFS.get(c.ref);
  return e ? Object.assign({}, e.bloque, { hot: c.hot }) : null;
}

function consecuenciasHTML(g) {
  if (!g.cons || !g.cons.length) return '';
  return `<div class="f-cons">
    <div class="f-cons-cab"><span class="etq">Consecuencias</span>${g.cons_de ? `<span class="f-cons-de">${mdInline(g.cons_de)}</span>` : ''}</div>
    <ol class="f-cons-lista">${g.cons.map(c => `<li class="f-con">
      <div class="f-con-md"><span class="f-con-tit">${mdInline(c.titulo)}${c.hot ? ` ${icono('estrella', 'f-con-hot')}` : ''}.</span> ${mdInline(c.md)}</div>
      ${c.por ? `<span class="paso-por">[${mdInline(c.por)}]</span>` : ''}
    </li>`).join('')}</ol>
  </div>`;
}

function infoHTML(i) {
  const id = /Si piden/.test(i.titulo) ? ' id="si-piden-tabla"' : '';
  return `<div class="f-info"${id}>
    <div class="f-info-tit">${mdInline(i.titulo)}</div>
    ${i.tabla ? `<div class="tabla-wrap"><table class="tabla">
      <thead><tr>${i.tabla.cols.map(c => `<th>${mdInline(c)}</th>`).join('')}</tr></thead>
      <tbody>${i.tabla.filas.map(f => `<tr>${f.map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>` : `<div class="f-info-md">${md(i.md || '')}</div>`}
  </div>`;
}

function grupoHTML(g) {
  if (!g.cajas && !g.cons && !g.infos) {
    return `<h3 class="f-subsec">${mdInline(g.titulo)}</h3>`;
  }
  const hot = (g.cajas || []).some(c => c.hot);
  const cajas = (g.cajas || []).map(bloqueDeCaja).filter(Boolean);
  const ref = cajas.length && cajas[0].t !== 'extra' ? cajas[0].id : null;
  const u = g.ubic;
  const enMateria = ref ? `<a class="f-ir" href="#/ref/${ref}">la demostración, en la materia →</a>`
    : (cajas.length && REFS.has(cajas[0].id)) ? `<a class="f-ir" href="#/ref/${cajas[0].id}">en la materia →</a>` : '';
  const clases = hot ? 'f-grupo es-hot' : 'f-grupo';
  return `<section class="${clases}"${g.id ? ` id="${g.id}"` : ''}>
    ${g.titulo && !cajas.length ? `<header class="f-cab-sub"><h3 class="f-sub-tit">${mdInline(g.titulo)}</h3>${g.fuente ? `<span class="res-fuente">${mdInline(g.fuente)}</span>` : ''}</header>` : ''}
    ${cajas.map(b => resultadoHTML(b, { sinDemo: true, conId: false })).join('')}
    ${u || enMateria ? `<div class="f-meta">${u ? `<span class="f-ubic" title="Dónde está en el PDF impreso">plana ${u.plana} · ${COLUMNA[u.col]}</span>` : ''}${enMateria}</div>` : ''}
    ${consecuenciasHTML(g)}
    ${(g.infos || []).map(infoHTML).join('')}
  </section>`;
}

function seccionHTML(s, k) {
  const corto = s.titulo.replace(/^§[\d.]+ · /, '');
  const num = (s.titulo.match(/^§[\d.]+/) || [''])[0];
  return `<section class="f-sec" id="f-sec-${k + 1}">
    <header class="f-sec-cab">
      <h2 class="h-seccion"><span class="h-seccion-num">${num}</span>${mdInline(corto)}</h2>
      <span class="f-sec-pags">${mdInline(s.paginas)}</span>
    </header>
    <div class="f-columnas">${s.grupos.map(grupoHTML).join('')}</div>
  </section>`;
}

function siPidenHTML() {
  return `<section class="si-piden" id="si-piden">
    <h2 class="h-seccion"><span class="h-seccion-num">→</span>Si piden… → usa</h2>
    <p class="si-piden-txt">El primer paso del método: lo que el enunciado pide <em>concluir</em> dice qué caja abrir. Cada rótulo lleva a su caja, con su plana y columna en el papel.</p>
    <label class="si-piden-buscar">
      <span class="etq">Buscar</span>
      <input class="si-piden-in" type="search" placeholder="denso, separar, mínimo, reflexivo…" autocomplete="off" spellcheck="false">
    </label>
    <ul class="si-piden-lista">${SI_PIDEN.map(f => `<li class="si-piden-fila" data-txt="${plano(f.pide + ' ' + f.usa).toLowerCase()}">
      <span class="si-piden-pide">${mdInline(f.pide)}</span>
      <span class="si-piden-flecha" aria-hidden="true">→</span>
      <span class="si-piden-usa">${mdInline(f.usa)}</span>
    </li>`).join('')}</ul>
    <p class="si-piden-nada" hidden>Nada con esa palabra. Prueba con el verbo del enunciado: «separar», «extender», «converge»…</p>
  </section>`;
}

function metodoHTML() {
  return `<aside class="f-metodo">
    <span class="etq f-metodo-etq">El método, siempre el mismo</span>
    <ol class="f-metodo-lista">${METODO.map(m => `<li>${mdInline(m)}</li>`).join('')}</ol>
  </aside>`;
}

export function vistaFormulario(host, id) {
  titular('Formulario', 'Formulario legal · seis planas');
  const nCajas = SECCIONES_F.reduce((s, sec) => s + sec.grupos.filter(g => g.cajas || g.cons).length, 0);
  host.innerHTML = `
  <div class="pagina formulario">
    <header class="cab-pagina">
      <span class="etq sobre">El que se lleva a la prueba · 6 planas</span>
      <h1 class="titulo-display">Formulario legal</h1>
      <p class="bajada">Las ${nCajas} cajas del formulario legal, en el orden del PDF, con la plana y la columna donde está cada una en el papel. Enunciados en el formato de tus formularios —Hip., Tesis, Símb.— y debajo las consecuencias, con el resultado del que se deducen entre corchetes. Las demostraciones están en la <a href="#/materia">materia</a>; el PDF, en la <a href="#/biblioteca">biblioteca</a>.</p>
    </header>

    <div class="f-arriba">
      ${metodoHTML()}
      ${siPidenHTML()}
    </div>

    <div class="f-barra" role="toolbar" aria-label="Ver el formulario">
      <nav class="f-saltos" aria-label="Secciones">
        ${SECCIONES_F.map((s, k) => `<a class="chip chip-mini" href="#/formulario" data-salto="f-sec-${k + 1}">${mdInline((s.titulo.match(/^§[\d.]+/) || [s.titulo])[0])}</a>`).join('')}
        <a class="chip chip-mini" href="#/formulario" data-salto="tablas">Tablas</a>
      </nav>
      <div class="f-botones">
        <button class="btn f-hot" type="button" aria-pressed="false">${icono('estrella')} Solo lo central</button>
        <button class="btn f-tapar" type="button" aria-pressed="false">Tapar</button>
      </div>
    </div>
    <p class="f-tapar-ayuda" hidden>Tapado: queda el rótulo y las hipótesis. Recita la tesis y un clic en la caja la destapa.</p>

    <div class="f-planas">${SECCIONES_F.map(seccionHTML).join('')}</div>
  </div>`;

  const raiz = host.querySelector('.formulario');
  const bHot = host.querySelector('.f-hot');
  const bTapar = host.querySelector('.f-tapar');
  const ayuda = host.querySelector('.f-tapar-ayuda');
  if (bHot) bHot.addEventListener('click', () => {
    const on = raiz.classList.toggle('solo-hot');
    bHot.setAttribute('aria-pressed', String(on));
    ui.interruptor(on);
  });
  if (bTapar) bTapar.addEventListener('click', () => {
    const on = raiz.classList.toggle('tapado');
    bTapar.setAttribute('aria-pressed', String(on));
    ui.tapar(on);
    bTapar.textContent = on ? 'Destapar todo' : 'Tapar';
    if (ayuda) ayuda.hidden = !on;
    host.querySelectorAll('.f-grupo.destapada').forEach(g => g.classList.remove('destapada'));
  });
  host.querySelectorAll('.f-grupo').forEach(g => g.addEventListener('click', ev => {
    if (!raiz.classList.contains('tapado')) return;
    if (ev.target && ev.target.closest && ev.target.closest('a')) return;
    ui.tapar(!g.classList.toggle('destapada'));
  }));
  host.querySelectorAll('[data-salto]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    resaltar(host, a.dataset.salto);
  }));

  /* El buscador de «Si piden → usa». */
  const entrada = host.querySelector('.si-piden-in');
  const nada = host.querySelector('.si-piden-nada');
  if (entrada) entrada.addEventListener('input', () => {
    ui.escribir();
    const q = entrada.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    let vistas = 0;
    host.querySelectorAll('.si-piden-fila').forEach(f => {
      const t = f.dataset.txt.normalize('NFD').replace(/[̀-ͯ]/g, '');
      const ve = !q || t.indexOf(q) !== -1;
      f.hidden = !ve;
      if (ve) vistas++;
    });
    if (nada) nada.hidden = vistas > 0;
  });

  ponerUbicaciones(host);
  tipografiar([host]).then(() => { if (id) resaltar(host, id); });
}

