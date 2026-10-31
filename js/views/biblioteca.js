/* ============================================================
   views/biblioteca.js — los PDF del usuario, como lomos en un estante

   Los cuatro documentos que armó en LaTeX (interr_3/), copiados a pdf/:
   el formulario legal (el que se imprime y se lleva), el de estudio, el
   apunte mejorado y la guía. Nada del profesor ni de Conway.
   ============================================================ */

import { mdInline } from '../math.js';
import { DOCUMENTOS } from '../../content/curso.js';
import { titular } from './comun.js';
import { icono } from './ornamentos.js';

export function vistaBiblioteca(host) {
  titular('Biblioteca', 'Biblioteca · los PDF');
  host.innerHTML = `
  <div class="pagina biblioteca">
    <header class="cab-pagina">
      <span class="etq sobre">Lo que armaste en LaTeX</span>
      <h1 class="titulo-display">Biblioteca</h1>
      <p class="bajada">Los cuatro PDF de la I3. El <em>formulario legal</em> es el que se imprime a doble faz (3 hojas = 6 planas) y se lleva a la prueba; la página lo reproduce caja por caja en el <a href="#/formulario">Formulario</a>, con la plana y la columna de cada una.</p>
    </header>
    <ul class="estante">
      ${DOCUMENTOS.map(d => `<li class="libro">
        <a class="libro-tapa" href="${d.archivo}" target="_blank" rel="noopener">
          <img src="${d.portada}" alt="Primera página de ${d.titulo}" loading="lazy" width="300" height="388">
        </a>
        <div class="libro-txt">
          <h2 class="libro-tit">${d.titulo}</h2>
          <span class="etq libro-pags">${d.paginas} páginas</span>
          <p class="libro-sub">${mdInline(d.sub)}</p>
          <div class="libro-acc">
            <a class="btn" href="${d.archivo}" target="_blank" rel="noopener">${icono('libro')} Abrir</a>
            <a class="btn" href="${d.archivo}" download>${icono('descarga')} Descargar</a>
          </div>
        </div>
      </li>`).join('')}
    </ul>
  </div>`;
}
