/* ============================================================
   views/comun.js — trozos que comparten varias vistas

   De integracion-i3 (noEncontrado, resaltar), con el emblema en vez del
   planeta, y `titular`: el título de la pestaña y la línea corrida de la
   cabecera, como el titulillo de un libro.
   ============================================================ */

import { emblema } from './ornamentos.js';
import { destello } from '../sonido/interfaz.js';

/**
 * La pantalla de «esto no existe». Un enlace viejo o mal copiado tiene
 * que dejar al lector dentro de la página, no delante de un <h1> a secas.
 */
export function noEncontrado(host, { que, sub = '', volver, volverTxt }) {
  titular(que);
  host.innerHTML = `
  <div class="vacio">
    ${emblema('vacio-emblema')}
    <h1>${que}</h1>
    <p class="muted">${sub ||
      'El enlace apunta a algo que no existe. Puede que se haya copiado a medias.'}</p>
    <div class="vacio-acciones">
      <a class="btn lleno" href="${volver}">${volverTxt}</a>
      <a class="btn" href="#/">Ir a la portada</a>
    </div>
  </div>`;
}

/** Resalta un bloque por id: scroll y un destello dorado. */
export function resaltar(host, id) {
  const el = host.querySelector('#' + CSS.escape(id));
  if (!el) return false;
  /* Si está dentro de algo plegado, se despliega primero. */
  let d = el.parentElement;
  while (d) {
    if (d.tagName === 'DETAILS' && !d.open) d.open = true;
    d = d.parentElement;
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.remove('destello');
  void el.offsetWidth;
  el.classList.add('destello');
  destello();
  setTimeout(() => el.classList.remove('destello'), 2200);
  return true;
}

/** El título de la pestaña y la línea corrida de la cabecera. */
export function titular(titulo, corrida) {
  if (typeof document === 'undefined') return;
  document.title = titulo ? `${titulo} · Dualidad · Funcional I3` : 'Dualidad · Funcional I3';
  const c = document.getElementById('corrida');
  if (c) c.textContent = corrida === undefined ? (titulo || '') : corrida;
}
