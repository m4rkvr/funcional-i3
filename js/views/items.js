/* ============================================================
   views/items.js — un problema, venga de donde venga

   De integracion-i3. La memoria y el Anki mezclan los ejercicios
   ('ej:a9-1') con los problemas de los simulacros ('sim:sim-1-p2').
   Esto los nombra y los enlaza igual, para que las vistas no tengan que
   distinguirlos. También arma, a partir de los pasos que ya existen (la
   versión guiada, la solución o la pauta), el desarrollo compacto de las
   tarjetas de gol, si content/compactos.js no trae uno escrito a mano.
   ============================================================ */

import { ejercicio } from '../../content/ejercicios.js';
import { problema, simulacro } from '../../content/simulacros.js';
import { compacto } from '../../content/compactos.js';
import { grupoDe } from '../../content/memoria.js';

/** { ref, tipo, obj, sigla, etiqueta, titulo, href, puntos } o null. */
export function item(ref) {
  if (typeof ref !== 'string') return null;
  if (ref.indexOf('ej:') === 0) {
    const e = ejercicio(ref.slice(3));
    if (!e) return null;
    return { ref, tipo: 'ej', obj: e, sigla: e.rotulo.replace(/ · /, ' '), etiqueta: e.rotulo,
      titulo: e.titulo, href: `#/ejercicios/${e.id}`, puntos: null, origen: e.seccion === 'pasadas' ? 'Prueba pasada' : e.guia ? `Apunte · guía ${e.guia.e}` : 'Apunte o ayudantía' };
  }
  if (ref.indexOf('sim:') === 0) {
    const p = problema(ref.slice(4));
    if (!p) return null;
    const s = simulacro(p.sim);
    return { ref, tipo: 'sim', obj: p, sigla: `S${s.n}·P${p.n}`, etiqueta: `Simulacro ${s.n} · P${p.n}`,
      titulo: p.titulo, href: `#/simulacros/${p.id}`, puntos: p.partes.reduce((t, q) => t + (q.pts || 0), 0), origen: `Simulacro ${s.n}` };
  }
  return null;
}

/** El ancla de la tarjeta de gol: 'ej:a9-1' → 'ej-a9-1', 'sim:sim-1-p2' → 'sim-sim-1-p2'. */
export function anclaGol(ref) {
  return ref.replace(':', '-');
}

/** El enlace a la tarjeta de gol de un problema, dentro de su grupo. */
export function hrefGol(ref) {
  const g = grupoDe(ref);
  return g ? `#/memoria/${g.id}/${anclaGol(ref)}` : '#/memoria';
}

/* Un paso, en una línea: el texto y su justificación entre corchetes. */
function enLinea(p) {
  const t = typeof p === 'string' ? p : p.md + (p.por ? ` [${p.por}]` : '');
  return t.replace(/\n{2,}/g, '\n');
}

/**
 * El desarrollo compacto de un problema: el escrito a mano si lo hay; si
 * no, los pasos que ya existen, seguidos —la versión guiada de la guía
 * (que ya está escrita «como en la prueba»), la pauta del simulacro o la
 * solución del apunte—.
 */
export function compactoDe(ref) {
  const propio = compacto(ref);
  if (propio) return propio;
  const it = item(ref);
  if (!it) return null;
  if (it.tipo === 'sim') {
    const pa = it.obj.pauta;
    return pa ? pa.partes.map(q => `**(${q.et})** ` + q.pasos.map(enLinea).join(' ')).join('\n\n') : null;
  }
  const e = it.obj;
  const pasos = e.guia && e.guia.pasos ? e.guia.pasos : e.soluciones && e.soluciones[0] ? e.soluciones[0].pasos : null;
  return pasos ? pasos.map(enLinea).join('\n\n') : null;
}
