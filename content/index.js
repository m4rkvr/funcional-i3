/* ============================================================
   content/index.js — el árbol de la materia y el índice de referencias

   La materia son los cinco capítulos del §3 del apunte (§3.1–§3.5), cada
   uno con sus PARTES —aquí una por capítulo: una parte = una pantalla =
   una ruta #/materia/<id>—. Igual que en integracion-i3.

   Lo nuevo: los bloques `thm` y `def` de la materia traen solo su id; el
   enunciado (Hip., Tesis, Símb., Ojo) vive UNA vez en enunciados.js y se
   junta aquí, al armar REFS. Los extras (H1–H9, el Lema 3.2.A) traen el
   suyo dentro del bloque, porque en el LaTeX tampoco eran compartidos.
   ============================================================ */

import s31 from './materia/s31.js';
import s32 from './materia/s32.js';
import s33 from './materia/s33.js';
import s34 from './materia/s34.js';
import s35 from './materia/s35.js';
import { enunciado } from './enunciados.js';

/** Un bloque de la materia con su enunciado (si es un resultado con número). */
function completar(b) {
  if ((b.t === 'thm' || b.t === 'def') && b.id) {
    const e = enunciado(b.id);
    return e ? Object.assign({}, e, b) : b;
  }
  return b;
}

export const SECCIONES = [s31, s32, s33, s34, s35].map(sec => Object.assign({}, sec, {
  partes: sec.partes.map(p => Object.assign({}, p, { bloques: p.bloques.map(completar) }))
}));

/** Todas las partes en orden de lectura, cada una con su sección. */
export const PARTES = SECCIONES.flatMap(sec => sec.partes.map(p => Object.assign({}, p, { seccion: sec })));

export function parte(id) {
  return PARTES.find(p => p.id === id) || null;
}

/* Los bloques que se pueden citar con [[id]] o desde un chip. */
const CITABLES = new Set(['def', 'thm', 'extra']);

/** id -> { bloque, parte } para todo resultado, definición y extra con id. */
export const REFS = (() => {
  const m = new Map();
  for (const p of PARTES) {
    for (const b of p.bloques) {
      if (CITABLES.has(b.t) && b.id) m.set(b.id, { bloque: b, parte: p });
    }
  }
  return m;
})();

/** Nombre de cada tipo de resultado, y su abreviatura para chips. */
export const KINDS = {
  teorema:     { et: 'Teorema',     abrev: 'Teo' },
  proposicion: { et: 'Proposición', abrev: 'Prop' },
  lema:        { et: 'Lema',        abrev: 'Lema' },
  corolario:   { et: 'Corolario',   abrev: 'Cor' },
  definicion:  { et: 'Definición',  abrev: 'Def' },
  extra:       { et: 'Extra',       abrev: '' }
};

/** El rótulo largo de un bloque: «Teorema 3.2», «Proposiciones 3.4–3.5», «H1(a)». */
export function rotulo(b) {
  if (!b) return '';
  if (b.t === 'extra') return b.rotulo;
  return b.rotulo || `${KINDS[b.kind] ? KINDS[b.kind].et : ''}${b.num ? ' ' + b.num : ''}`;
}

/** «Teorema 3.2 (Hahn–Banach analítico)», «H1(a) (Distancia dual…)». */
export function etiquetaRef(id) {
  const e = REFS.get(id);
  if (!e) return id;
  const b = e.bloque;
  return b.nombre ? `${rotulo(b)} (${b.nombre})` : rotulo(b);
}

/** Etiqueta corta para chips: «Teo 3.2», «Prop 3.4–3.5», «Lema de Minkowski», «H1(a)». */
export function etiquetaCorta(id) {
  const e = REFS.get(id);
  if (!e) return id;
  const b = e.bloque;
  if (b.t === 'extra') return b.rotulo;
  if (b.id === 'def-dual') return 'Def. §3.1';
  if (!b.num) return `${KINDS[b.kind].et} de ${b.nombre.replace(/^Funcional de /, '')}`;
  return `${KINDS[b.kind].abrev} ${b.num}`;
}
