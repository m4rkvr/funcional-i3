/* ============================================================
   views/portada.js — la portadilla

   Un póster: el curso en mono espaciada, «DUALIDAD» grande, la
   fecha de la prueba, el emblema (que se dibuja a trazo al llegar) y, en
   vez de un índice de capítulos, las puertas de la página con puntos guía.
   Encima de las puertas, lo que más se usa un día cualquiera: cuántos días
   faltan y qué toca HOY según el calendario de la guía.
   ============================================================ */

import { md, mdInline, tipografiar } from '../math.js';
import { CURSO, diasQueFaltan } from '../../content/curso.js';
import { PLAN, filaDe } from '../../content/plan.js';
import { REFS } from '../../content/index.js';
import { SECCIONES_F } from '../../content/formulario.js';
import { EJERCICIOS } from '../../content/ejercicios.js';
import { SIMULACROS, PROBLEMAS } from '../../content/simulacros.js';
import { GRUPOS } from '../../content/memoria.js';
import { RELAMPAGO } from '../../content/guia.js';
import { ERRATAS } from '../../content/erratas.js';
import { emblema } from './ornamentos.js';
import { titular } from './comun.js';
import { portada as sonarPortada } from '../sonido/interfaz.js';

function cuentaHTML() {
  const d = diasQueFaltan();
  if (d < 0) return `<p class="po-cuenta"><span class="po-cuenta-txt">La ${CURSO.prueba} ya fue. Que haya salido bien.</span></p>`;
  if (d === 0) return `<p class="po-cuenta"><span class="po-cuenta-num">Hoy</span><span class="po-cuenta-txt">es la prueba · quince minutos antes, «Si piden → usa» y la lista de trampas</span></p>`;
  return `<p class="po-cuenta"><span class="po-cuenta-num">${d}</span><span class="po-cuenta-txt">${d === 1 ? 'día para la prueba: es mañana' : 'días para la prueba'}</span></p>`;
}

function hoyHTML() {
  const ahora = new Date();
  let fila = filaDe(ahora);
  let rotulo = 'Hoy, según el plan';
  if (!fila) {
    const [a, m, d] = PLAN[0].fecha;
    if (ahora < new Date(a, m - 1, d)) { fila = PLAN[0]; rotulo = 'El plan empieza'; }
  }
  if (!fila) return '';
  return `<section class="po-hoy" aria-label="${rotulo}">
    <div class="po-hoy-cab">
      <span class="etq po-hoy-etq">${rotulo}</span>
      <span class="po-hoy-dia">${fila.dia}</span>
      ${fila.horas ? `<span class="po-hoy-horas">${fila.horas}</span>` : ''}
    </div>
    <div class="po-hoy-md">${md(fila.md)}</div>
    <div class="po-hoy-ir">
      ${fila.ir.map(([h, t]) => `<a class="chip" href="${h}">${t}</a>`).join('')}
      <a class="po-hoy-plan" href="#/plan">El plan completo →</a>
    </div>
  </section>`;
}

const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function puertas() {
  const nRes = [...REFS.values()].filter(e => e.bloque.t !== 'extra').length;
  const nCajas = SECCIONES_F.reduce((s, sec) => s + sec.grupos.filter(g => g.cajas || g.cons).length, 0);
  return [
    ['#/materia', 'Materia', 'El §3 del apunte en cinco capítulos, con todas las demostraciones', `${nRes} resultados`],
    ['#/formulario', 'Formulario', 'Las cajas que llevas a la prueba, con su plana y su columna', `${nCajas} cajas`],
    ['#/ejercicios', 'Ejercicios', 'Del apunte, de las ayudantías y de la guía, resueltos paso a paso', `${EJERCICIOS.length} fichas`],
    ['#/simulacros', 'Simulacros', 'Seis pruebas de dos horas con cronómetro y pauta', `${SIMULACROS.length} × 3 problemas`],
    ['#/memoria', 'Memoria', 'Las jugadas que se repiten y el gol de cada problema', GRUPOS.length ? `${GRUPOS.length} jugadas` : 'jugadas'],
    ['#/anki', 'Anki', 'Teoremas y enunciados en tarjetas: ¿qué dice?, ¿de dónde es?', `${REFS.size + EJERCICIOS.length + PROBLEMAS.length} tarjetas`],
    ['#/relampago', 'Test relámpago', 'Verdadero o falso en veinte minutos, y las demostraciones de memoria', `${RELAMPAGO.length} preguntas`],
    ['#/pronostico', 'Pronóstico', 'Qué puede preguntar el profe y las trampas que cuestan puntos', 'Parte I de la guía'],
    ['#/erratas', 'Fe de erratas', 'Lo que el apunte dice mal, con su contraejemplo', `${ERRATAS.length} erratas`],
    ['#/plan', 'Plan', 'Once días hasta la prueba, uno por uno', `${PLAN.length - 1} días`],
    ['#/biblioteca', 'Biblioteca', 'Tus PDF: el formulario legal, el de estudio, el apunte y la guía', '4 libros']
  ];
}

export function vistaPortada(host) {
  titular('', '');
  host.innerHTML = `
  <div class="portada">
    <section class="po-titulo">
      <span class="etq po-sobre">${CURSO.nombre} · ${CURSO.sigla} · ${CURSO.semestre}</span>
      <h1 class="po-dualidad">${CURSO.tema}</h1>
      <p class="po-sub">${CURSO.prueba} · <em>${CURSO.fechaLarga}</em></p>
      <div class="po-emblema">${emblema('emblema-grande', true)}</div>
      ${cuentaHTML()}
    </section>

    ${hoyHTML()}

    <nav class="po-puertas" aria-label="Secciones">
      <h2 class="po-puertas-tit">Índice</h2>
      <ol class="po-lista">
        ${puertas().map(([href, tit, sub, cuenta], i) => `<li>
          <a class="po-puerta" href="${href}">
            <span class="po-num">${ROMANOS[i]}</span>
            <span class="po-txt"><span class="po-tit">${tit}</span><span class="po-sub-p">${sub}</span></span>
            <span class="po-guia" aria-hidden="true"></span>
            <span class="po-cuenta-p">${cuenta}</span>
          </a>
        </li>`).join('')}
      </ol>
    </nav>

    <p class="po-pie">Prof. ${CURSO.profesor} · ayudante ${CURSO.ayudante} · ${mdInline(CURSO.alcance)}</p>
  </div>`;

  /* El emblema se dibuja a trazos: suena con él (si el audio ya despertó). */
  sonarPortada();
  tipografiar([host]);
}
