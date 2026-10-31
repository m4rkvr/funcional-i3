/* ============================================================
   views/plan.js — el plan de la guía, como página de almanaque

   Los once días del calendario (Parte 0 de la guía) y el de la prueba.
   El de hoy va rodeado en burdeos; los que ya pasaron, en gris. Debajo,
   qué hacer si uno se atrasa y cómo se corrige un simulacro.
   ============================================================ */

import { md, tipografiar } from '../math.js';
import { PLAN, SI_TE_ATRASAS, CORREGIR } from '../../content/plan.js';
import { titular } from './comun.js';

const TIPOS = { lectura: 'Lectura y práctica', simulacro: 'Simulacro', repaso: 'Repaso', prueba: 'La prueba' };

function estado(fecha, hoy) {
  const d = new Date(fecha[0], fecha[1] - 1, fecha[2]);
  const h = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return d < h ? 'paso' : d > h ? 'viene' : 'hoy';
}

export function vistaPlan(host) {
  titular('Plan', 'El plan · once días hasta la prueba');
  const hoy = new Date();
  host.innerHTML = `
  <div class="pagina plan">
    <header class="cab-pagina">
      <span class="etq sobre">Guía · Parte 0</span>
      <h1 class="titulo-display">El plan</h1>
      <p class="bajada">Once días, del viernes 30 de octubre al lunes 9 de noviembre. Primero se lee y se practica con el formulario de <em>estudio</em>; la última semana, los simulacros en condiciones de prueba —dos horas, sin mirar la pauta—: del 1 al 3 con el de estudio, del 4 al 6 <em>solo con el legal</em>.</p>
    </header>

    <ol class="almanaque">
      ${PLAN.map(f => {
        const e = estado(f.fecha, hoy);
        const [dsem, num, mes] = f.dia.split(' ');
        return `<li class="dia est-${e} tipo-${f.tipo}">
          <div class="dia-fecha">
            <span class="dia-sem">${dsem}</span>
            <span class="dia-num">${num}</span>
            <span class="dia-mes">${mes}</span>
          </div>
          <div class="dia-cuerpo">
            <div class="dia-cab"><span class="etq dia-tipo">${TIPOS[f.tipo]}</span>${f.horas ? `<span class="dia-horas">${f.horas}</span>` : ''}${e === 'hoy' ? '<span class="dia-hoy">hoy</span>' : ''}</div>
            <div class="dia-md">${md(f.md)}</div>
            <div class="dia-ir">${f.ir.map(([h, t]) => `<a class="chip chip-mini" href="${h}">${t}</a>`).join('')}</div>
          </div>
        </li>`;
      }).join('')}
    </ol>

    <div class="plan-dos">
      <section class="plan-caja">
        <h2 class="plan-caja-tit">Si te atrasas un día</h2>
        <ol class="plan-lista">${SI_TE_ATRASAS.map(x => `<li>${md(x)}</li>`).join('')}</ol>
      </section>
      <section class="plan-caja">
        <h2 class="plan-caja-tit">Cómo corregir un simulacro</h2>
        <ol class="plan-lista">${CORREGIR.map(x => `<li>${md(x)}</li>`).join('')}</ol>
      </section>
    </div>
  </div>`;
  tipografiar([host]);
}
