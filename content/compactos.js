/* ============================================================
   content/compactos.js — cada problema «como se escribe en la prueba»

   Riguroso pero corto: cada paso con su justificación y nada más (≤ 1200
   caracteres). En un verdadero o falso, abre con el veredicto. Las claves
   son las de la memoria: 'ej:<id>' o 'sim:<id>'. Lo pinta
   views/compacto.js en una tarjeta de papel con «∎» al pie.
   ============================================================ */

const r = String.raw;

export const COMPACTOS = {
};

export function compacto(ref) {
  return COMPACTOS[ref] || null;
}
