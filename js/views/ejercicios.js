/* ============================================================
   views/ejercicios.js — los ejercicios del §3, una ficha cada uno

   Una sola pantalla, como en integracion-i3: #/ejercicios/<id> baja a
   una ficha; leer los vecinos es parte de practicar. Agrupados por
   capítulo, y al final las pruebas pasadas que tocan dualidad.

   Cada ficha junta lo que en LaTeX estaba en dos documentos:
     · la VERSIÓN GUIADA de la guía (E1–E13): cómo reconocerlo, qué caja
       abrir —con su plana y columna—, la idea, la solución como se
       escribe en la prueba, el ojo y la conexión;
     · la SOLUCIÓN COMPLETA del apunte mejorado, paso a paso, con la
       justificación de cada paso a la derecha, y sus observaciones.
   Las dos van plegadas: primero se intenta, después se mira. Todo esto
   es nuestro (no del profesor): va con el filete azul.
   ============================================================ */

import { md, mdInline, tipografiar } from '../math.js';
import { EJERCICIOS, ejercicio } from '../../content/ejercicios.js';
import { SECCIONES } from '../../content/index.js';
import { grupoDe } from '../../content/memoria.js';
import { chipsMateria, pasosHTML } from './bloques.js';
import { compactoPlegadoHTML } from './compacto.js';
import { resaltar, titular } from './comun.js';
import { ponerUbicaciones } from './cajas.js';
import { icono } from './ornamentos.js';

const BLOQUES = [
  ...SECCIONES.map(s => ({ id: s.num, titulo: `§${s.num} · ${s.corto}`, sub: s.titulo, parte: s.partes[0].id, romano: s.romano })),
  { id: 'pasadas', titulo: 'Pruebas pasadas', sub: 'Lo de dualidad que ya salió en interrogaciones del curso', romano: 'P' }
];

function guiaHTML(g) {
  const fila = (etq, txt, clase = '') => txt
    ? `<div class="guia-fila${clase}"><span class="etq guia-etq">${etq}</span><div class="guia-txt">${md(txt)}</div></div>` : '';
  return `<details class="ej-plegable ej-guia">
    <summary class="ej-sum">${icono('plegar', 'demo-flecha')}<span class="ej-sum-tit">Versión guiada</span><span class="ej-sum-sub">guía · ${g.e} · ${g.min}</span></summary>
    <div class="ej-plegable-cuerpo">
      <p class="ej-aviso">Como se resuelve en la prueba, con el formulario legal al lado: primero tapa lo que sigue a «Abro» e inténtalo.</p>
      ${fila('Señal', g.senal)}
      ${fila('Abro', g.abro, ' guia-abro')}
      ${fila('Idea', g.idea, ' guia-idea')}
      ${g.pasos && g.pasos.length ? `<div class="guia-fila guia-sol"><span class="etq guia-etq">Solución</span><div class="guia-txt">${pasosHTML(g.pasos)}</div></div>` : ''}
      ${fila('Ojo', g.ojo, ' guia-ojo')}
      ${fila('Conexión', g.conexion)}
    </div>
  </details>`;
}

function solucionHTML(e) {
  if (!e.soluciones || !e.soluciones.length) return '';
  const n = e.soluciones.reduce((t, s) => t + s.pasos.length, 0);
  return `<details class="ej-plegable ej-sol">
    <summary class="ej-sum">${icono('plegar', 'demo-flecha')}<span class="ej-sum-tit">Solución completa</span><span class="ej-sum-sub">${e.nuevo || e.seccion === 'pasadas' ? 'nuestra' : 'del apunte mejorado'} · ${n} pasos</span></summary>
    <div class="ej-plegable-cuerpo">
      ${e.soluciones.map(s => `${e.soluciones.length > 1 || s.titulo !== 'Solución' ? `<h4 class="ej-sol-tit">${mdInline(s.titulo)}</h4>` : ''}${pasosHTML(s.pasos)}`).join('')}
      ${(e.obs || []).map(o => `<div class="ej-obs"><span class="etq">Observación</span>${md(o)}</div>`).join('')}
    </div>
  </details>`;
}

function fichaHTML(e) {
  const g = grupoDe('ej:' + e.id);
  const hot = e.hot ? `<span class="res-hot" title="Central">${icono('estrella')}</span>` : '';
  return `<article class="ej" id="${e.id}">
    <header class="ej-cab">
      <a class="ej-rot" href="#/ejercicios/${e.id}">${mdInline(e.rotulo)}</a>
      ${e.alias ? `<span class="ej-alias">= ${mdInline(e.alias)}</span>` : ''}
      ${e.guia ? `<span class="ej-e" title="Ejercicio guiado de la guía">${e.guia.e} · ${e.guia.min}</span>` : ''}
      ${hot}
      <h3 class="ej-tit">${mdInline(e.titulo)}</h3>
      <span class="ej-fuente">${mdInline(e.fuente)}</span>
    </header>
    <div class="ej-md">${md(e.md)}</div>
    ${e.usa && e.usa.length ? `<footer class="ej-usa"><span class="etq">Conviene tener delante</span>${chipsMateria(e.usa)}</footer>` : ''}
    ${e.guia ? guiaHTML(e.guia) : ''}
    ${solucionHTML(e)}
    ${compactoPlegadoHTML('ej:' + e.id)}
    ${g ? `<a class="ej-gol" href="#/memoria/${g.id}/ej-${e.id}">Su gol en la memoria · ${g.nombre} →</a>` : ''}
  </article>`;
}

export function vistaEjercicios(host, destino) {
  titular('Ejercicios', 'Ejercicios · del apunte, las ayudantías y la guía');
  const nGuia = EJERCICIOS.filter(e => e.guia).length;
  host.innerHTML = `
  <div class="pagina-media ejercicios">
    <header class="cab-pagina">
      <span class="etq sobre">Apunte · ayudantías 8–10 · guía · pruebas pasadas</span>
      <h1 class="titulo-display">Ejercicios</h1>
      <p class="bajada">Los ${EJERCICIOS.length} ejercicios del §3: los del apunte del profesor, los de las ayudantías y los ${nGuia} guiados de la guía —que son los mismos del apunte resueltos «como en la prueba»—, más lo que ya salió en interrogaciones. Cada ficha trae la versión guiada y la solución completa, plegadas: primero se intenta.</p>
      <nav class="ej-saltos" aria-label="Capítulos">${BLOQUES.map(b =>
        `<a class="chip chip-mini" href="#/ejercicios/b-${b.id.replace('.', '-')}">${b.romano} · ${mdInline(b.titulo.replace(/^§[\d.]+ · /, ''))}</a>`).join('')}</nav>
    </header>

    ${BLOQUES.map(b => {
      const es = EJERCICIOS.filter(e => e.seccion === b.id);
      if (!es.length) return '';
      return `<section class="ej-bloque" id="b-${b.id.replace('.', '-')}">
        <header class="ej-bloque-cab">
          <span class="ej-bloque-rom">${b.romano}</span>
          <div>
            <h2 class="ej-bloque-tit">${mdInline(b.titulo)}</h2>
            <p class="ej-bloque-sub">${mdInline(b.sub)}${b.parte ? ` · <a href="#/materia/${b.parte}">leer el capítulo</a>` : ''}</p>
          </div>
        </header>
        ${es.map(fichaHTML).join('')}
      </section>`;
    }).join('')}
  </div>`;

  ponerUbicaciones(host);
  tipografiar([host]).then(() => {
    if (!destino) return;
    if (ejercicio(destino)) {
      const d = host.querySelector('#' + CSS.escape(destino) + ' .ej-guia') || host.querySelector('#' + CSS.escape(destino) + ' .ej-sol');
      resaltar(host, destino);
      return d;
    }
    resaltar(host, destino);
  });
}
