/* ============================================================
   sonido/escala.js — la única escala de la página: Re dórico

   Todo lo que suena con altura —el ambiente y cada efecto— sale de aquí,
   así que nada desafina contra nada: un clic en medio de un acorde del
   ambiente siempre cae dentro del modo.

   ¿Por qué el dórico? Es el único modo que es SU PROPIO ESPEJO: sus
   intervalos (T S T T T S T) se leen igual al revés, así que reflejar una
   melodía en torno a un Re da otra melodía del mismo modo. Como un espacio
   reflexivo, que es su bidual. Eso es `dual()` —en torno a Re5, el centro
   de lo que suena: el grado i pasa a 14 − i— y de ahí salen los pares de
   la interfaz: «cerrar» es el dual de «abrir», «pausa» el de «reproducir»,
   «entregar» el de «comenzar». Y «mal» es el dual de «bien»: el espejo de
   una tríada mayor es una menor.
   (pruebas/probar_sonido.py comprueba el espejo y los pares.)
   ============================================================ */

export const RE = 293.66;                         // Re4: el grado 0
export const MODO = [0, 2, 3, 5, 7, 9, 10];       // Re dórico: Re Mi Fa Sol La Si Do
export const EJE = 7;                             // Re5: el espejo de dual()

/** Semitonos sobre Re del grado `i` (sube de octava al pasarse; admite negativos). */
export function semitonos(i) {
  const n = MODO.length;
  return MODO[((i % n) + n) % n] + 12 * Math.floor(i / n);
}

/** Frecuencia del grado `i` sobre `base` (Re4 si no se dice). */
export function grado(i, base = RE) {
  return base * Math.pow(2, semitonos(i) / 12);
}

/** El reflejo de un motivo en torno al Re del grado `eje` (un múltiplo de 7): i pasa a 2·eje − i. */
export function dual(motivo, eje = EJE) {
  return motivo.map(i => 2 * eje - i);
}

/** ¿Cae la frecuencia `f` en el modo? (a menos de 2 centésimas de semitono) */
export function enModo(f, base = RE) {
  if (!(f > 0)) return false;
  const s = 12 * Math.log2(f / base);
  const r = Math.round(s);
  return Math.abs(s - r) < 0.02 && MODO.indexOf(((r % 12) + 12) % 12) !== -1;
}
