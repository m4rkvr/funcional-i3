/* ============================================================
   views/compacto.js — la tarjeta del desarrollo compacto

   De integracion-i3: el desarrollo de un problema como se escribe en la
   prueba (content/compactos.js), en una tarjeta que imita la hoja —aquí
   papel de carta con renglones finos y el filete azul de lo que es
   nuestro—, con el «∎» al pie (lo pone el CSS).

   Dos maneras: a la vista (tarjetas de gol de la memoria) y plegada (las
   fichas de Ejercicios y Simulacros, donde primero se intenta).
   ============================================================ */

import { md } from '../math.js';
import { compacto } from '../../content/compactos.js';
import { icono } from './ornamentos.js';

/** La tarjeta, o '' si el problema no tiene desarrollo compacto. */
export function compactoHTML(ref) {
  const texto = compacto(ref);
  if (!texto) return '';
  return `<div class="compacto">
    <div class="compacto-cab">
      <span class="compacto-etq">Desarrollo compacto</span>
      <span class="compacto-sub">así se escribe en la prueba · nota de estudio</span>
    </div>
    <div class="compacto-cuerpo">${md(texto)}</div>
  </div>`;
}

/** La misma tarjeta, plegada. */
export function compactoPlegadoHTML(ref) {
  const caja = compactoHTML(ref);
  if (!caja) return '';
  return `<details class="compacto-plegado">
    <summary class="compacto-sum">${icono('plegar', 'demo-flecha')}<span class="compacto-sum-etq">Desarrollo compacto</span><span class="compacto-sum-n">así se escribe en la prueba</span></summary>
    ${caja}
  </details>`;
}
