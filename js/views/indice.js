/* ============================================================
   views/indice.js — el índice que se abre sobre la página

   Una tabla de contenidos de libro, con puntos guía: la materia capítulo
   por capítulo, el formulario por sección, los simulacros, y el resto de
   las puertas. Se arma cada vez que se abre (es barato) y no se guarda.
   ============================================================ */

import { mdInline } from '../math.js';
import { SECCIONES } from '../../content/index.js';
import { SECCIONES_F } from '../../content/formulario.js';
import { SIMULACROS } from '../../content/simulacros.js';
import { GRUPOS } from '../../content/memoria.js';

function item(href, num, txt, pag = '') {
  return `<li class="indice-item"><a href="${href}">
    <span class="indice-num">${num}</span><span class="indice-txt">${txt}</span>
    <span class="indice-guia" aria-hidden="true"></span><span class="indice-pag">${pag}</span>
  </a></li>`;
}

export function indiceHTML() {
  return `<div class="indice-in">
    <div class="indice-cab">
      <span class="indice-tit">Índice</span>
      <button class="btn indice-cerrar" type="button">Cerrar <kbd>Esc</kbd></button>
    </div>
    <div class="indice-cols">
      <div>
        <div class="indice-grupo">
          <a class="indice-grupo-tit" href="#/materia">Materia · el §3 del apunte</a>
          <ol class="indice-lista">
            ${SECCIONES.map(s => item(`#/materia/${s.partes[0].id}`, s.romano, mdInline(s.titulo), s.paginas)).join('')}
            ${item('#/materia', '§', 'Notación y mapa de dependencias')}
          </ol>
        </div>
        <div class="indice-grupo">
          <a class="indice-grupo-tit" href="#/formulario">Formulario legal</a>
          <ol class="indice-lista">
            ${SECCIONES_F.map((s, i) => item(`#/formulario/${(s.grupos.find(g => g.id) || {}).id || ''}`, String(i + 1), mdInline(s.titulo.replace(/^§[\d.]+ · /, '')), mdInline(s.titulo.match(/^§[\d.]+/) ? s.titulo.match(/^§[\d.]+/)[0] : ''))).join('')}
            ${item('#/formulario/si-piden', '→', 'Si piden… → usa')}
          </ol>
        </div>
      </div>
      <div>
        <div class="indice-grupo">
          <a class="indice-grupo-tit" href="#/simulacros">Práctica</a>
          <ol class="indice-lista">
            ${item('#/ejercicios', 'Ej', 'Ejercicios del apunte, las ayudantías y la guía')}
            ${SIMULACROS.map(s => item(`#/simulacros/${s.id}`, 'S' + s.n, `Simulacro ${s.n} · ${mdInline(s.tema)}`, s.material === 'legal' ? 'legal' : 'estudio')).join('')}
            ${item('#/relampago', 'V/F', 'Test relámpago y demostraciones de memoria')}
          </ol>
        </div>
        <div class="indice-grupo">
          <a class="indice-grupo-tit" href="#/memoria">Repaso</a>
          <ol class="indice-lista">
            ${GRUPOS.map(g => item(`#/memoria/${g.id}`, g.id, mdInline(g.nombre))).join('')}
            ${item('#/anki', 'A', 'Anki')}
            ${item('#/pronostico', 'P', 'Pronóstico: qué puede preguntar el profe')}
            ${item('#/erratas', 'E', 'Fe de erratas')}
            ${item('#/plan', 'D', 'El plan, día por día')}
            ${item('#/biblioteca', 'PDF', 'Biblioteca de PDF')}
          </ol>
        </div>
      </div>
    </div>
  </div>`;
}
