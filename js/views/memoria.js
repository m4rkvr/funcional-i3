/* ============================================================
   views/memoria.js — la sección de memoria

   De integracion-i3. Dos pantallas:
     #/memoria               el método, las siete jugadas, el mapa de
                             relaciones (problema × herramienta), los
                             parentescos y la hoja de fórmulas completa;
     #/memoria/:g[/:ancla]   una jugada: PRIMERO lo que hay que tener
                             (mantra, cómo reconocerla, imagen, esqueleto,
                             fórmulas, cómo se encadenan, trampas) y
                             DESPUÉS cada problema en su tarjeta de gol.

   «Tapar» esconde el cuerpo de las tarjetas para recitar antes de mirar.
   Es solo una clase en el DOM: no se guarda nada.
   ============================================================ */

import { md, mdInline, tipografiar } from '../math.js';
import { GRUPOS, GOLES, HERRAMIENTAS, PARENTESCOS, METODO, grupo, herramienta } from '../../content/memoria.js';
import { EJERCICIOS } from '../../content/ejercicios.js';
import { PROBLEMAS } from '../../content/simulacros.js';
import { SECCIONES } from '../../content/index.js';
import { chipsMateria } from './bloques.js';
import { noEncontrado, resaltar, titular } from './comun.js';
import { item, anclaGol, hrefGol, compactoDe } from './items.js';
import * as ui from '../sonido/interfaz.js';

const TEMAS_H = SECCIONES.map(s => s.num);

function chipGol(ref) {
  const it = item(ref);
  if (!it) return '';
  return `<a class="chip me-chip" href="${hrefGol(ref)}" title="${it.etiqueta}">${mdInline(it.sigla)}</a>`;
}

function h2(num, id, txt) {
  return `<h2 class="h-seccion me-h2" id="${id}"><span class="h-seccion-num">${num}</span>${txt}</h2>`;
}

/* ============================================================ el panorama */

function metodoHTML() {
  return `<section class="me-sec" aria-labelledby="me-metodo">
    ${h2('I', 'me-metodo', 'Cómo usar esta sección')}
    <ol class="me-metodo">${METODO.map((m, i) => `<li class="me-metodo-paso">
      <span class="me-metodo-n">${i + 1}</span>
      <div><div class="me-metodo-tit">${mdInline(m.titulo)}</div><div class="me-metodo-txt">${md(m.md)}</div></div>
    </li>`).join('')}</ol>
  </section>`;
}

function tarjetaGrupoHTML(g) {
  return `<a class="me-gtarjeta" href="#/memoria/${g.id}">
    <span class="me-gletra">${g.id}</span>
    <span class="me-gtarjeta-txt">
      <span class="etq">${g.items.length} problemas · ${g.formulas.length} fórmulas</span>
      <span class="me-gnombre">${g.nombre}</span>
      <span class="me-gtit">${mdInline(g.titulo)}</span>
      <span class="me-gsiglas">${g.items.map(r => mdInline(item(r).sigla).replace(/ /g, '&nbsp;')).join(' · ')}</span>
    </span>
  </a>`;
}

function mapaHTML() {
  const cols = HERRAMIENTAS;
  const bandas = TEMAS_H.map(t => ({ t, n: cols.filter(h => h.tema === t).length })).filter(b => b.n);
  const fila = (ref) => {
    const it = item(ref);
    const usa = new Set((GOLES[ref] || {}).h || []);
    return `<tr>
      <th class="me-mapa-fila" scope="row"><a href="${hrefGol(ref)}"><span class="me-mapa-sigla">${mdInline(it.sigla)}</span><span class="me-mapa-tit">${mdInline(it.titulo)}</span></a></th>
      ${cols.map(h => usa.has(h.id)
        ? `<td class="me-mapa-c si" title="${h.nombre}"><span class="me-punto"></span></td>`
        : '<td class="me-mapa-c"></td>').join('')}
    </tr>`;
  };
  return `<section class="me-sec" aria-labelledby="me-mapa">
    ${h2('III', 'me-mapa', 'El mapa de relaciones')}
    <p class="me-bajada">Cada fila es un problema y cada columna, una herramienta, por capítulo. Los de la misma jugada comparten sus puntos; una fila con puntos en las columnas de otra jugada es un puente entre las dos.</p>
    <div class="me-mapa-wrap">
      <table class="me-mapa">
        <thead>
          <tr><th class="me-mapa-esq" rowspan="2" scope="col">Problema</th>
            ${bandas.map(b => `<th class="me-mapa-tema" colspan="${b.n}" scope="colgroup">§${b.t}</th>`).join('')}</tr>
          <tr>${cols.map(h => `<th class="me-mapa-h" scope="col" title="${h.nombre}"><span>${h.corto}</span></th>`).join('')}</tr>
        </thead>
        <tbody>
          ${GRUPOS.map(g => `
          <tr class="me-mapa-grupo"><th colspan="${cols.length + 1}" scope="rowgroup"><a href="#/memoria/${g.id}"><span class="me-letra">${g.id}</span>${g.nombre}</a></th></tr>
          ${g.items.map(fila).join('')}`).join('')}
        </tbody>
      </table>
    </div>
    <ul class="me-leyenda">${cols.map(h => `<li class="me-leyenda-item">
      <span class="me-leyenda-c">${h.corto}</span><span class="me-leyenda-n">${h.nombre}</span>${chipsMateria([h.ref])}
    </li>`).join('')}</ul>
  </section>`;
}

function parentescosHTML() {
  return `<section class="me-sec" aria-labelledby="me-paren">
    ${h2('IV', 'me-paren', 'Parentescos')}
    <p class="me-bajada">Para no aprender nada suelto: cada pareja es la misma jugada en dos problemas. Lo nuevo de uno es solo lo que lo distingue de su primo.</p>
    <ul class="me-paren-lista">${PARENTESCOS.map(p => `<li class="me-paren">
      <div class="me-paren-chips">${p.items.map(chipGol).join('<span class="me-paren-sep" aria-hidden="true">~</span>')}</div>
      <div class="me-paren-txt">${md(p.md)}</div>
    </li>`).join('')}</ul>
  </section>`;
}

function hojaHTML() {
  return `<section class="me-sec" aria-labelledby="me-hoja">
    ${h2('V', 'me-hoja', 'La hoja de fórmulas')}
    <p class="me-bajada">Todas las fórmulas de las siete jugadas. Es la hoja para copiar a mano.</p>
    <div class="me-hoja">${GRUPOS.map(g => `<div class="me-hoja-grupo">
      <a class="me-hoja-cab" href="#/memoria/${g.id}"><span class="me-letra">${g.id}</span>${g.nombre}</a>
      <ul class="me-hoja-lista">${g.formulas.map(f => `<li class="me-hoja-item">
        <span class="me-hoja-nombre">${mdInline(f.nombre)}</span>
        <div class="me-hoja-tex">${md(f.tex)}</div>
      </li>`).join('')}</ul>
    </div>`).join('')}</div>
  </section>`;
}

export function vistaMemoria(host) {
  titular('Memoria', 'Memoria · las jugadas');
  const n = GRUPOS.reduce((s, g) => s + g.items.length, 0);
  host.innerHTML = `
  <div class="pagina memoria">
    <header class="cab-pagina">
      <span class="etq sobre">${EJERCICIOS.length} ejercicios y ${PROBLEMAS.length} problemas de simulacro · ${GRUPOS.length} jugadas · nota de estudio</span>
      <h1 class="titulo-display">Memoria</h1>
      <p class="bajada">Los ${n} problemas de la página agrupados por jugada. Cada jugada trae lo que hay que tener —el mantra, cómo reconocerla, las fórmulas y cómo se encadenan— y después cada problema en una tarjeta con lo mínimo para meter el gol.</p>
    </header>

    ${metodoHTML()}

    <section class="me-sec" aria-labelledby="me-grupos">
      ${h2('II', 'me-grupos', `Las ${GRUPOS.length} jugadas`)}
      <div class="me-gtarjetas">${GRUPOS.map(tarjetaGrupoHTML).join('')}</div>
    </section>

    ${mapaHTML()}
    ${parentescosHTML()}
    ${hojaHTML()}
  </div>`;
  tipografiar([host]);
}

/* ============================================================ una jugada */

function formulaHTML(f) {
  return `<li class="me-formula">
    <div class="me-formula-cab"><span class="me-formula-nombre">${mdInline(f.nombre)}</span>${f.ref ? chipsMateria([f.ref]) : ''}</div>
    <div class="me-formula-tex">${md(f.tex)}</div>
    <div class="me-formula-cuando"><span class="etq">Cuándo</span> ${mdInline(f.cuando)}</div>
  </li>`;
}

function compactoGolHTML(ref) {
  const t = compactoDe(ref);
  if (!t) return '';
  return `<div class="compacto">
    <div class="compacto-cab"><span class="compacto-etq">Desarrollo compacto</span><span class="compacto-sub">así se escribe en la prueba · nota de estudio</span></div>
    <div class="compacto-cuerpo">${md(t)}</div>
  </div>`;
}

function golHTML(ref) {
  const it = item(ref);
  const go = GOLES[ref];
  return `<article class="gol" id="gol-${anclaGol(ref)}">
    <header class="gol-cab">
      <a class="gol-sigla" href="${it.href}" title="Enunciado completo y solución">${mdInline(it.sigla)}</a>
      <div class="gol-cab-txt">
        <h3 class="gol-tit">${mdInline(it.titulo)}</h3>
        <span class="etq gol-meta">${it.origen}${it.puntos ? ` · ${it.puntos} pts` : ''}</span>
      </div>
      <button class="btn gol-destapar" type="button" aria-expanded="false">Destapar</button>
    </header>
    <p class="gol-tapa">Recita qué tener, la jugada y el gol. Después, destapa.</p>
    <div class="gol-cuerpo">
      <div class="gol-fila"><span class="etq gol-etq">Tener</span><ul class="gol-lista">${go.tener.map(x => `<li>${mdInline(x)}</li>`).join('')}</ul></div>
      <div class="gol-fila"><span class="etq gol-etq">Jugada</span><ol class="gol-pasos">${go.jugada.map(x => `<li>${mdInline(x)}</li>`).join('')}</ol></div>
      <div class="gol-gol"><span class="etq gol-etq">Gol</span>${md(go.gol)}</div>
      <div class="gol-ojo"><span class="etq gol-etq">Ojo</span><div class="gol-ojo-txt">${mdInline(go.ojo)}</div></div>
      ${compactoGolHTML(ref)}
    </div>
    <footer class="gol-pie">
      <span class="gol-hs">${(go.h || []).map(id => herramienta(id)).filter(Boolean).map(h => `<span class="gol-h" title="${h.nombre}">${h.corto}</span>`).join('')}</span>
      <a class="gol-ir" href="${it.href}">Enunciado y solución →</a>
    </footer>
  </article>`;
}

function cajaHTML(etq, cuerpo, extra = '') {
  const clases = extra ? 'me-caja ' + extra : 'me-caja';
  return `<div class="${clases}"><div class="etq me-caja-etq">${etq}</div>${cuerpo}</div>`;
}

const vinetas = xs => `<ul class="me-lista">${xs.map(x => `<li>${mdInline(x)}</li>`).join('')}</ul>`;

export function vistaGrupo(host, id, ancla) {
  const g = grupo(id);
  if (!g) {
    return noEncontrado(host, {
      que: 'Esa jugada no existe',
      sub: `La memoria tiene ${GRUPOS.length} jugadas, de la ${GRUPOS[0].id} a la ${GRUPOS[GRUPOS.length - 1].id}.`,
      volver: '#/memoria', volverTxt: 'Ver las jugadas'
    });
  }
  titular(`Jugada ${g.id} · ${g.nombre}`, `Memoria · jugada ${g.id}: ${g.nombre}`);
  const i = GRUPOS.indexOf(g);
  const prev = GRUPOS[i - 1], sig = GRUPOS[i + 1];

  host.innerHTML = `
  <div class="pagina-media me-grupo">
    <header class="me-cab">
      <span class="me-cab-letra">${g.id}</span>
      <div class="me-cab-txt">
        <a class="etq sobre cab-miga" href="#/memoria">Memoria · jugada ${g.id} de ${GRUPOS.length} · ${g.items.length} problemas</a>
        <h1 class="me-cab-nombre">${g.nombre}</h1>
        <p class="me-cab-tit">${mdInline(g.titulo)}</p>
      </div>
    </header>

    <nav class="me-gnav" aria-label="Las jugadas">${GRUPOS.map(x =>
      `<a class="me-gnav-a${x.id === g.id ? ' activa' : ''}" href="#/memoria/${x.id}"><b>${x.id}</b> ${x.nombre}</a>`).join('')}</nav>

    <section class="me-sec">
      <div class="me-mantra"><span class="etq">Mantra</span><div class="me-mantra-txt">${mdInline(g.mantra)}</div></div>
      <div class="me-dos">
        ${cajaHTML('Cómo reconocerla', vinetas(g.detector))}
        ${cajaHTML('La imagen', `<div class="me-caja-txt">${md(g.imagen)}</div>`)}
      </div>
      ${cajaHTML('El esqueleto de la solución', `<ol class="me-esqueleto">${g.esqueleto.map(x => `<li>${mdInline(x)}</li>`).join('')}</ol>`)}
    </section>

    <section class="me-sec">
      <h2 class="h-seccion"><span class="h-seccion-num">∫</span>Las fórmulas que conviene tener anotadas</h2>
      <ol class="me-formulas">${g.formulas.map(formulaHTML).join('')}</ol>
      ${cajaHTML('Cómo se encadenan', `<div class="me-caja-txt">${md(g.cadena)}</div>`, 'me-cadena')}
      <div class="me-dos">
        ${cajaHTML('Trampas', vinetas(g.trampas), 'me-trampas')}
        ${cajaHTML('Parentesco', `<div class="me-caja-txt">${md(g.parentesco)}</div>`)}
      </div>
    </section>

    <section class="me-sec me-goles">
      <div class="me-goles-cab">
        <h2 class="h-seccion"><span class="h-seccion-num">§</span>El gol de cada problema</h2>
        <button class="btn me-tapar" type="button" aria-pressed="false">Tapar</button>
      </div>
      <p class="me-bajada">Lo mínimo para sacar cada problema solo: qué tener, la jugada y la línea que lo resuelve. Con <b>Tapar</b> quedan solo los títulos, para recitar antes de mirar.</p>
      <div class="me-goles-lista">${g.items.map(golHTML).join('')}</div>
    </section>

    <nav class="cap-nav" aria-label="Jugada anterior y siguiente">
      ${prev ? `<a class="cap-nav-a" href="#/memoria/${prev.id}"><span class="etq">← Jugada ${prev.id}</span><span class="cap-nav-tit">${prev.nombre}</span></a>`
        : `<a class="cap-nav-a" href="#/memoria"><span class="etq">← Memoria</span><span class="cap-nav-tit">El mapa y las jugadas</span></a>`}
      ${sig ? `<a class="cap-nav-a sig" href="#/memoria/${sig.id}"><span class="etq">Jugada ${sig.id} →</span><span class="cap-nav-tit">${sig.nombre}</span></a>`
        : `<a class="cap-nav-a sig" href="#/memoria"><span class="etq">Fin de las jugadas →</span><span class="cap-nav-tit">Volver al mapa</span></a>`}
    </nav>
  </div>`;

  const goles = host.querySelector('.me-goles');
  const tapar = host.querySelector('.me-tapar');
  const botones = () => host.querySelectorAll('.gol-destapar');
  if (goles && tapar) tapar.addEventListener('click', () => {
    const tapado = goles.classList.toggle('tapado');
    tapar.setAttribute('aria-pressed', String(tapado));
    ui.tapar(tapado);
    tapar.textContent = tapado ? 'Destapar todo' : 'Tapar';
    host.querySelectorAll('.gol').forEach(c => c.classList.remove('destapada'));
    botones().forEach(b => { b.setAttribute('aria-expanded', 'false'); b.textContent = 'Destapar'; });
  });
  botones().forEach(b => b.addEventListener('click', () => {
    const tarjeta = b.closest('.gol');
    if (!tarjeta) return;
    const abierta = tarjeta.classList.toggle('destapada');
    b.setAttribute('aria-expanded', String(abierta));
    ui.tapar(!abierta);
    b.textContent = abierta ? 'Tapar' : 'Destapar';
  }));

  tipografiar([host]).then(() => { if (ancla) resaltar(host, `gol-${ancla}`); });
}
