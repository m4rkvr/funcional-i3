/* ============================================================
   views/pronostico.js — ¿qué puede preguntar el profe?

   La Parte I de la guía: la evidencia (las pruebas de este semestre y del
   anterior, y las ayudantías), los tres arquetipos de problema con las
   cajas que abre cada uno, el ranking de lo esperable y las trampas que
   cuestan puntos. Es un pronóstico NUESTRO, no del profesor: va en la
   tinta azul de las notas de estudio.
   ============================================================ */

import { md, mdInline, tipografiar } from '../math.js';
import { EVIDENCIA, ARQUETIPOS, RANKING, TRAMPAS } from '../../content/guia.js';
import { titular, resaltar } from './comun.js';
import { ponerUbicaciones } from './cajas.js';

export function vistaPronostico(host, ancla) {
  titular('Pronóstico', 'Pronóstico · qué puede preguntar el profe');
  host.innerHTML = `
  <div class="pagina-media pronostico">
    <header class="cab-pagina">
      <span class="etq sobre">Guía · Parte I · nota de estudio</span>
      <h1 class="titulo-display">Pronóstico</h1>
      <p class="bajada">Qué puede preguntar el profe, leído de lo que ya preguntó. No es una filtración ni una promesa: es la apuesta con la que están armados los seis simulacros, que siguen este ranking.</p>
    </header>

    <section id="evidencia">
      <h2 class="h-seccion"><span class="h-seccion-num">I</span>La evidencia</h2>
      <dl class="pr-evid">${EVIDENCIA.map(e => `<div class="pr-evid-fila"><dt>${md(e.que)}</dt><dd>${md(e.leccion)}</dd></div>`).join('')}</dl>
    </section>

    <section id="arquetipos">
      <h2 class="h-seccion"><span class="h-seccion-num">II</span>Los tres arquetipos</h2>
      <div class="pr-arq">${ARQUETIPOS.map(a => `<article class="pr-arq-c">
        <span class="pr-arq-id">${a.id}</span>
        <h3 class="pr-arq-nom">${a.nombre}</h3>
        <div class="pr-arq-md">${md(a.md)}</div>
        <div class="pr-arq-cajas"><span class="etq">Abre</span> ${mdInline(a.cajas)}</div>
      </article>`).join('')}</div>
    </section>

    <section id="ranking">
      <h2 class="h-seccion"><span class="h-seccion-num">III</span>Ranking de lo esperable</h2>
      <ol class="pr-rank">${RANKING.map((r, i) => `<li class="pr-rank-n nivel-${i + 1}">
        <span class="pr-rank-etq">${r.nivel}</span>
        <ul class="pr-rank-lista">${r.items.map(x => `<li>${mdInline(x)}</li>`).join('')}</ul>
      </li>`).join('')}</ol>
    </section>

    <section id="trampas">
      <h2 class="h-seccion"><span class="h-seccion-num">IV</span>Trampas que cuestan puntos</h2>
      <ol class="pr-trampas">${TRAMPAS.map(t => `<li>${mdInline(t)}</li>`).join('')}</ol>
    </section>
  </div>`;
  ponerUbicaciones(host);
  tipografiar([host]).then(() => { if (ancla) resaltar(host, ancla); });
}
