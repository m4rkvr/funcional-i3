/* ============================================================
   views/erratas.js — fe de erratas

   Como la hoja suelta que traían los libros: dónde, «dice», «debe
   decir». Primero los cuatro enunciados que hay que corregir (con su
   contraejemplo: son los que costarían puntos), después las erratas
   tipográficas y lo que conviene saber al citar.
   ============================================================ */

import { md, mdInline, tipografiar } from '../math.js';
import { ERRATAS, TIPOGRAFICAS, DIFERENCIAS } from '../../content/erratas.js';
import { titular, resaltar } from './comun.js';

function enlace(ver, txt) {
  if (!ver) return txt;
  const href = ver.indexOf('ej:') === 0 ? `#/ejercicios/${ver.slice(3)}` : `#/ref/${ver}`;
  return `<a class="errata-donde" href="${href}">${txt}</a>`;
}

export function vistaErratas(host, ancla) {
  titular('Fe de erratas', 'Fe de erratas del §3');
  host.innerHTML = `
  <div class="pagina-media erratas">
    <header class="cab-pagina">
      <span class="etq sobre">Apunte del profesor · §3</span>
      <h1 class="titulo-display">Fe de erratas</h1>
      <p class="bajada">Cuatro enunciados que el apunte da mal —si se citan tal cual en la prueba, se cita algo falso— y cinco erratas de imprenta. En la materia y en el formulario los enunciados ya van corregidos, con su «Ojo» en bermellón.</p>
    </header>

    <ol class="fe">
      ${ERRATAS.map((e, i) => `<li class="fe-item" id="${e.id}">
        <div class="fe-num">${i + 1}</div>
        <div class="fe-cuerpo">
          <h2 class="fe-tit">${enlace(e.ver, mdInline(e.donde))} · ${mdInline(e.titulo)}</h2>
          <dl class="fe-tabla">
            <div class="fe-fila fe-dice"><dt>Dice</dt><dd>${md(e.dice)}</dd></div>
            <div class="fe-fila fe-debe"><dt>Debe decir</dt><dd>${md(e.debe)}</dd></div>
            <div class="fe-fila fe-contra"><dt>Contraejemplo</dt><dd>${md(e.contra)}</dd></div>
          </dl>
        </div>
      </li>`).join('')}
    </ol>

    <span class="floron" aria-hidden="true">❦</span>

    <section id="tipograficas">
      <h2 class="h-seccion"><span class="h-seccion-num">§</span>Erratas de imprenta</h2>
      <div class="tabla-wrap">
        <table class="tabla fe-tipo">
          <thead><tr><th>Dónde</th><th>Dice</th><th>Debe decir</th></tr></thead>
          <tbody>${TIPOGRAFICAS.map(t => `<tr><td>${enlace(t.ver, mdInline(t.donde))}</td><td>${mdInline(t.dice)}</td><td>${mdInline(t.debe)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
    </section>

    <section id="diferencias">
      <h2 class="h-seccion"><span class="h-seccion-num">§</span>Al citar, conviene saber</h2>
      <ul class="fe-dif">${DIFERENCIAS.map(d => `<li>${md(d)}</li>`).join('')}</ul>
    </section>
  </div>`;
  tipografiar([host]).then(() => { if (ancla) resaltar(host, ancla); });
}
