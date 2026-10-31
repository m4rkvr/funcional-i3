/* ============================================================
   views/cajas.js — dónde está cada caja en el formulario impreso

   La guía en LaTeX decía «Cor 3.4 · p2 izq» junto a cada caja que había
   que abrir (\Ab{ID}{…}, con la posición sacada del .aux). Aquí cada
   enlace [[caja:id|…]] recibe ese mismo dato al pintarse: la plana (1–6)
   y la columna del formulario legal. Sirve en los simulacros 4–6, que se
   hacen con el papel en la mano.
   ============================================================ */

import { SECCIONES_F } from '../../content/formulario.js';

const UBIC = new Map();
SECCIONES_F.forEach(s => s.grupos.forEach(g => {
  if (g.id && g.ubic) UBIC.set(g.id, g.ubic);
}));

/** { plana, col } de una caja del formulario legal, o null. */
export function ubicacion(id) {
  return UBIC.get(id) || null;
}

/** «p2 izq»: la plana y la columna, como en la guía. */
export function ubicTexto(id) {
  const u = ubicacion(id);
  return u ? `p${u.plana} ${u.col}` : '';
}

/** Añade la ubicación junto a cada enlace a una caja dentro de `host`. */
export function ponerUbicaciones(host) {
  host.querySelectorAll('a.xref-caja[data-caja]').forEach(a => {
    const t = ubicTexto(a.getAttribute('data-caja'));
    if (!t || (a.nextElementSibling && a.nextElementSibling.classList.contains('chip-ubic'))) return;
    a.insertAdjacentHTML('afterend', `<span class="chip-ubic" title="Plana y columna en el formulario legal impreso">${t}</span>`);
  });
}
