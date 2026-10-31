/* ============================================================
   views/bloques.js — cómo se pinta un bloque de la materia

   Heredero del de integracion-i3, con la regla que allí se protegía y
   aquí también: lo que dice el apunte del profesor y lo que añadimos
   nosotros no se mezclan.
     · Tinta: el enunciado (con su número del apunte) y la demostración.
     · Tinta azul, AL MARGEN: la idea en una frase, las observaciones, las
       notas de estudio, las figuras. Es nuestro, y lo dice.
     · Bermellón: el «Ojo» de una hipótesis que el apunte omite (errata
       corregida) y las erratas.
   Cada demostración dice de dónde es: del apunte, reordenada por
   nosotros, o nuestra (cuando el apunte la deja como ejercicio).

   La caja de un resultado es la de los formularios del usuario: Hip.,
   Tesis y Símb. (el enunciado en símbolos, listo para copiar).

   Diseño: cada bloque se pinta como un par «texto + margen». El
   contenedor (.cuerpo) es una rejilla de dos columnas; el margen cae a
   la derecha del bloque en pantallas anchas y debajo en las angostas.
   ============================================================ */

import { md, mdInline, plano } from '../math.js';
import { REFS, parte, KINDS, rotulo, etiquetaCorta, etiquetaRef } from '../../content/index.js';
import { ejercicio } from '../../content/ejercicios.js';
import { figuraHTML } from '../viz/figuras.js';
import { icono } from './ornamentos.js';

/* ------------------------------------------------------------ piezas */

const ORIGENES = {
  apunte:     'del apunte',
  reordenada: 'reordenada: la del apunte, por pasos',
  nuestra:    'nuestra: el apunte la deja como ejercicio',
  conway:     'de Conway'
};

/** Una demostración: pasos con la justificación a la derecha, plegada. */
export function demoHTML(pasos, opciones = {}) {
  if (!pasos || !pasos.length) return '';
  const titulo = opciones.titulo || 'Demostración';
  const origen = opciones.origen ? ORIGENES[opciones.origen] || opciones.origen : '';
  const clase = opciones.origen === 'nuestra' ? 'demo-origen es-nuestra' : 'demo-origen';
  return `<details class="demo"${opciones.abierta ? ' open' : ''}>
    <summary class="demo-sum">
      ${icono('plegar', 'demo-flecha')}
      <span class="demo-tit">${mdInline(titulo)}</span>
      ${origen ? `<span class="${clase}">${origen}</span>` : ''}
      <span class="demo-n">${pasos.length} ${pasos.length === 1 ? 'paso' : 'pasos'}</span>
    </summary>
    ${pasosHTML(pasos)}
  </details>`;
}

/** La lista de pasos { md, por } (también la usan ejercicios y pautas). */
export function pasosHTML(pasos, clase = 'pasos') {
  return `<ol class="${clase}">${pasos.map(p => typeof p === 'string'
    ? `<li class="paso"><div class="paso-md">${md(p)}</div></li>`
    : `<li class="paso"><div class="paso-md">${md(p.md)}</div>${p.por ? `<span class="paso-por">[${mdInline(p.por)}]</span>` : ''}</li>`
  ).join('')}</ol>`;
}

/** La ficha Hip. / Tesis / Símb. */
export function fichaHTML(b) {
  const fila = (etq, txt, clase = '') => txt
    ? `<div class="ficha-fila${clase}"><dt>${etq}</dt><dd>${md(txt)}</dd></div>` : '';
  return `<dl class="ficha">
    ${fila('Hip.', b.hip)}
    ${fila('Tesis', b.tes)}
    ${fila('Símb.', b.sim, ' ficha-sim')}
  </dl>`;
}

/** Las notas al margen de un bloque (idea, observaciones, Conway, notas). */
function margenHTML(b) {
  const notas = [];
  if (b.idea) notas.push(`<div class="nota-m tono-idea"><span class="nota-m-etq">Idea</span>${md(b.idea)}</div>`);
  (b.notas || []).forEach(n => notas.push(
    `<div class="nota-m tono-trampa"><span class="nota-m-etq">${mdInline(n.titulo || 'Ojo')}</span>${md(n.md)}</div>`));
  (b.obs || []).forEach(o => notas.push(`<div class="nota-m tono-obs"><span class="nota-m-etq">Observación</span>${md(o)}</div>`));
  (b.conway || []).forEach(c => notas.push(`<div class="nota-m tono-conway"><span class="nota-m-etq">Conway</span>${md(c)}</div>`));
  if (!notas.length) return '';
  return `<aside class="margen" aria-label="Notas de estudio">${notas.join('')}</aside>`;
}

function tablaHTML(b) {
  return `<div class="tabla-wrap">
    ${b.titulo ? `<div class="tabla-tit">${mdInline(b.titulo)}</div>` : ''}
    <table class="tabla">
      <thead><tr>${b.cols.map(c => `<th>${mdInline(c)}</th>`).join('')}</tr></thead>
      <tbody>${b.filas.map(f => `<tr>${f.map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>`;
}

function hot(b) {
  return b.hot ? `<span class="res-hot" title="Resultado central">${icono('estrella')}</span>` : '';
}

/* ------------------------------------------------------------ resultados */

/** Un resultado con número (o un extra): la caja entera, sin el margen. */
export function resultadoHTML(b, opciones = {}) {
  const k = KINDS[b.kind] || KINDS.teorema;
  const esExtra = b.t === 'extra';
  const clases = ['res', 'k-' + (esExtra ? 'extra' : b.kind)];
  const rot = esExtra ? `Extra · ${b.rotulo}` : rotulo(b);
  const fuente = esExtra ? b.fuente : b.ref;
  /* En la materia, H1 vive partido en h1a y h1b: la caja del formulario lleva a la primera parte. */
  const destino = REFS.has(b.id) ? b.id : REFS.has(b.id + 'a') ? b.id + 'a' : null;
  const enlace = opciones.sinEnlace || !destino ? `<span class="res-rot">${mdInline(rot)}</span>`
    : `<a class="res-rot" href="#/ref/${destino}">${mdInline(rot)}</a>`;
  const clase = clases.join(' ');
  return `<div class="${clase}"${opciones.conId === false ? '' : ` id="${b.id}"`}>
    <header class="res-cab">
      ${enlace}
      ${b.nombre ? `<h3 class="res-nombre">${mdInline(b.nombre)}</h3>` : ''}
      ${hot(b)}
      ${fuente ? `<span class="res-fuente">${mdInline(fuente)}</span>` : ''}
    </header>
    ${b.def ? `<div class="res-def">${md(b.def)}</div>` : fichaHTML(b)}
    ${b.ojo ? `<div class="res-ojo"><span class="etq">Ojo · ${k.et === 'Definición' ? 'ojo' : 'errata corregida'}</span>${md(b.ojo)}</div>` : ''}
    ${opciones.sinDemo ? '' : demoHTML(b.demo, { origen: b.demo && b.demo.length ? (b.origen || (esExtra ? '' : 'apunte')) : '', titulo: b.demo_titulo })}
    ${opciones.sinDemo ? '' : (b.demos_extra || []).map(d => demoHTML(d.pasos, { titulo: d.titulo || 'Demostración' })).join('')}
  </div>`;
}

/* ------------------------------------------------------------ bloques */

export function bloqueHTML(b, i) {
  switch (b.t) {

    case 'h':
      return `<h2 class="sub" id="sub-${i}"><span class="sub-floron" aria-hidden="true">❧</span>${mdInline(b.txt)}</h2>`;

    case 'p':
      return `<div class="parrafo">${md(b.md)}</div>`;

    case 'thm':
    case 'def':
    case 'extra':
      return resultadoHTML(b) + margenHTML(b);

    case 'ejercicio': {
      const e = ejercicio(b.ej);
      if (!e) return '';
      return `<div class="ej-materia" id="m-${e.id}">
        <header class="ej-materia-cab">
          <a class="ej-materia-rot" href="#/ejercicios/${e.id}">${mdInline(e.rotulo)}${e.alias ? ` <span class="ej-materia-alias">= ${mdInline(e.alias)}</span>` : ''}</a>
          <h3 class="ej-materia-tit">${mdInline(e.titulo)}</h3>
          ${hot(e)}
        </header>
        <div class="ej-materia-md">${md(e.md)}</div>
        <a class="ej-materia-ir" href="#/ejercicios/${e.id}">Solución paso a paso${e.guia ? ' y versión guiada' : ''} →</a>
      </div>` + margenHTML({ obs: e.obs });
    }

    case 'nota':
      return `<aside class="nota tono-${b.tono}">
        <span class="nota-etq">Nota de estudio${b.titulo ? ' · ' + mdInline(b.titulo) : ''}</span>
        <div class="nota-cuerpo">${md(b.md)}</div>
      </aside>`;

    case 'errata':
      return `<aside class="errata"><span class="etq">Errata del apunte</span>${md(b.md)}</aside>`;

    case 'fig':
      return figuraHTML(b);

    case 'tabla':
      return tablaHTML(b);

    default:
      return '';
  }
}

/**
 * Chips hacia la materia. Aceptan ids de REFS ('teo-3.2') o de partes
 * ('3-2'); lo que no resuelve se descarta (la prueba de contenido falla
 * antes de que llegue aquí).
 */
export function chipsMateria(ids) {
  return (ids || []).map(id => {
    if (REFS.has(id)) {
      return `<a class="chip" href="#/ref/${id}" data-ref="${id}" title="${plano(etiquetaRef(id))}">${mdInline(etiquetaCorta(id))}</a>`;
    }
    const p = parte(id);
    if (p) return `<a class="chip chip-parte" href="#/materia/${p.id}">§${p.num} ${mdInline(p.seccion.corto)}</a>`;
    return '';
  }).join('');
}
