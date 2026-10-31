/* ============================================================
   views/materia.js — el índice de la materia y el lector de capítulos

   Adaptado de integracion-i3/js/views/materia.js. El índice es el de un
   libro: numerales romanos, títulos, páginas del apunte con puntos guía y,
   bajo cada capítulo, sus resultados. Antes, la notación y el MAPA DE
   DEPENDENCIAS del apunte mejorado (el TikZ de a0_intro.tex, rehecho en
   SVG: cada nodo lleva a su resultado; al pasar por encima se encienden
   sus flechas).

   El lector pinta los bloques con views/bloques.js sobre una rejilla de
   dos columnas: el texto y, a la derecha, las notas al margen.
   ============================================================ */

import { md, mdInline, plano, tipografiar } from '../math.js';
import { SECCIONES, PARTES, parte, REFS, etiquetaCorta } from '../../content/index.js';
import { NOTACION, MAPA, CAMBIOS } from '../../content/intro.js';
import { CURSO } from '../../content/curso.js';
import { EJERCICIOS } from '../../content/ejercicios.js';
import { PROBLEMAS } from '../../content/simulacros.js';
import { noEncontrado, resaltar, titular } from './comun.js';
import { bloqueHTML } from './bloques.js';
import { vineta } from './ornamentos.js';
import { montarFiguras } from '../viz/figuras.js';

const CITABLES = new Set(['thm', 'def', 'extra']);
const citables = p => p.bloques.filter(b => CITABLES.has(b.t) && b.id);

/* ------------------------------------------------------------ el mapa de dependencias */

const ESC = 74;               // píxeles por cm del TikZ original
const NW = 132, NH = 44;      // tamaño de un nodo
const MX = 80, MY = 40;       // márgenes

/* Las flechas curvas del TikZ (bend left/right, en grados). */
const CURVAS = { 'PCU>C310': -10, 'C379>Hel': -25, 'T35>Kak': 8, 'P38>H6': 35, 'P32>C3112': 20 };

function aPx(n) {
  return [MX + n.x * ESC, MY + (0.9 - n.y) * ESC];
}

/** Punto donde el segmento centro→(dx,dy) sale de la caja del nodo. */
function borde(cx, cy, dx, dy) {
  const sx = dx === 0 ? Infinity : (NW / 2 + 3) / Math.abs(dx);
  const sy = dy === 0 ? Infinity : (NH / 2 + 3) / Math.abs(dy);
  const s = Math.min(sx, sy);
  return [cx + dx * s, cy + dy * s];
}

function mapaSVG() {
  const nodos = new Map(MAPA.nodos.map(n => [n.id, n]));
  const xs = MAPA.nodos.map(n => aPx(n)[0]), ys = MAPA.nodos.map(n => aPx(n)[1]);
  const W = Math.max(...xs) + NW / 2 + MX - 10, H = Math.max(...ys) + NH / 2 + MY - 10;
  const r = v => Math.round(v * 10) / 10;

  const flechas = MAPA.flechas.map(([a, b]) => {
    const [x1, y1] = aPx(nodos.get(a)), [x2, y2] = aPx(nodos.get(b));
    const bend = CURVAS[a + '>' + b] || 0;
    let cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    if (bend) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
      const k = Math.tan(bend * Math.PI / 180) * L / 2;
      cx += -dy / L * k; cy += dx / L * k;
    }
    const [sx, sy] = borde(x1, y1, cx - x1 || x2 - x1, cy - y1 || y2 - y1);
    const [ex, ey] = borde(x2, y2, cx - x2 || x1 - x2, cy - y2 || y1 - y2);
    const d = bend ? `M${r(sx)} ${r(sy)} Q${r(cx)} ${r(cy)} ${r(ex)} ${r(ey)}` : `M${r(sx)} ${r(sy)} L${r(ex)} ${r(ey)}`;
    return `<path class="mapa-flecha" data-a="${a}" data-b="${b}" d="${d}" marker-end="url(#mapa-punta)"/>`;
  }).join('');

  const cajas = MAPA.nodos.map(n => {
    const [x, y] = aPx(n);
    const [rot, ...resto] = plano(n.txt).split(' · ');
    const nombre = resto.join(' · ');
    const href = !n.ref ? '' : n.ref.indexOf('ej:') === 0 ? `#/ejercicios/${n.ref.slice(3)}` : `#/ref/${n.ref}`;
    const g = `<g class="mapa-nodo tipo-${n.tipo}" data-n="${n.id}" transform="translate(${r(x - NW / 2)} ${r(y - NH / 2)})">
      <rect width="${NW}" height="${NH}" rx="3"/>
      <text class="mapa-rot" x="${NW / 2}" y="${nombre ? 17 : 27}" text-anchor="middle">${rot}</text>
      ${nombre ? `<text class="mapa-nom" x="${NW / 2}" y="33" text-anchor="middle">${nombre.length > 24 ? nombre.slice(0, 23) + '…' : nombre}</text>` : ''}
    </g>`;
    return href ? `<a href="${href}" class="mapa-enlace" aria-label="${plano(n.txt)}">${g}</a>` : g;
  }).join('');

  return `<div class="mapa-wrap">
    <svg class="mapa" viewBox="0 0 ${r(W)} ${r(H)}" role="img" aria-label="Mapa de dependencias del capítulo: qué resultado se usa para demostrar cuál">
      <defs><marker id="mapa-punta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="mapa-punta"/></marker></defs>
      <g class="mapa-flechas">${flechas}</g>
      <g class="mapa-nodos">${cajas}</g>
    </svg>
  </div>
  <p class="mapa-ley"><span class="mapa-ley-c tipo-res"></span> teorema, proposición o lema <span class="mapa-ley-c tipo-cor"></span> corolario <span class="mapa-ley-c tipo-extra"></span> extra o ayudantía <span class="mapa-ley-c tipo-fuera"></span> de otra interrogación</p>`;
}

function encenderMapa(host) {
  const svg = host.querySelector('.mapa');
  if (!svg) return;
  const flechas = Array.from(svg.querySelectorAll('.mapa-flecha'));
  const nodos = Array.from(svg.querySelectorAll('.mapa-nodo'));
  const encender = id => {
    svg.classList.toggle('con-foco', !!id);
    const vecinos = new Set([id]);
    flechas.forEach(f => {
      const toca = id && (f.dataset.a === id || f.dataset.b === id);
      f.classList.toggle('activa', !!toca);
      if (toca) { vecinos.add(f.dataset.a); vecinos.add(f.dataset.b); }
    });
    nodos.forEach(n => n.classList.toggle('activa', !!id && vecinos.has(n.dataset.n)));
  };
  nodos.forEach(n => {
    n.addEventListener('pointerenter', () => encender(n.dataset.n));
    n.addEventListener('pointerleave', () => encender(null));
    n.addEventListener('focusin', () => encender(n.dataset.n));
    n.addEventListener('focusout', () => encender(null));
  });
}

/* ------------------------------------------------------------ el índice */

function capituloIndiceHTML(sec) {
  const p = sec.partes[0];
  const res = citables(p);
  return `<li class="ix-cap">
    <a class="ix-cap-enlace" href="#/materia/${p.id}">
      <span class="ix-romano">${sec.romano}</span>
      <span class="ix-cap-txt">
        <span class="ix-cap-tit">${mdInline(sec.titulo)}</span>
        <span class="ix-cap-bajada">${mdInline(sec.bajada)}</span>
      </span>
      <span class="ix-guia" aria-hidden="true"></span>
      <span class="ix-pag">§${sec.num} · ${sec.paginas}</span>
    </a>
    <div class="ix-cap-refs">${res.map(b =>
      `<a class="chip chip-mini${b.t === 'extra' ? ' chip-estudio' : ''}" href="#/materia/${p.id}/${b.id}">${mdInline(etiquetaCorta(b.id))}</a>`).join('')}${
      p.bloques.filter(b => b.t === 'fig').map(b =>
      `<a class="chip chip-mini chip-fig" href="#/materia/${p.id}/${b.id}" title="Visualización">${mdInline(b.corto || b.titulo)}</a>`).join('')}</div>
  </li>`;
}

export function vistaMateria(host) {
  titular('Materia', 'Materia · el §3 del apunte');
  const nRes = [...REFS.values()].filter(e => e.bloque.t !== 'extra').length;
  const nExt = REFS.size - nRes;
  host.innerHTML = `
  <div class="pagina materia-ix">
    <header class="cab-pagina">
      <span class="etq sobre">Apunte del profesor · §3 · pp. 13–25</span>
      <h1 class="titulo-display">Materia</h1>
      <p class="bajada">${mdInline(CURSO.alcance)} Cinco capítulos con los ${nRes} resultados numerados del apunte —con su caja Hip. / Tesis / Símb. y su demostración— y ${nExt} extras que se usan en las pruebas. Lo que no es del apunte va en <span class="marca-estudio">tinta azul</span>.</p>
    </header>

    <ol class="ix-caps">${SECCIONES.map(capituloIndiceHTML).join('')}</ol>

    <span class="floron" aria-hidden="true">❦</span>

    <section class="ix-bloque" id="mapa">
      <h2 class="h-seccion"><span class="h-seccion-num">§</span>El mapa de dependencias</h2>
      <p class="ix-texto">Las flechas dicen «se usa para demostrar». Arriba, la parte algebraica (Hahn–Banach); al centro, la topológica (Tikhonov → Alaoglu); abajo, la reflexividad, que junta las dos. Pasa por encima de un nodo para ver de qué depende y qué sale de él; un clic te lleva al resultado.</p>
      ${mapaSVG()}
    </section>

    <section class="ix-bloque" id="notacion">
      <h2 class="h-seccion"><span class="h-seccion-num">§</span>Notación</h2>
      <p class="ix-texto">La misma de los formularios y del apunte.</p>
      <dl class="notacion">${NOTACION.map(f => `<div class="notacion-fila"><dt>${mdInline(f.sim)}</dt><dd>${mdInline(f.que)}</dd></div>`).join('')}</dl>
    </section>

    <section class="ix-bloque" id="cambios">
      <h2 class="h-seccion"><span class="h-seccion-num">§</span>Qué cambia respecto al apunte original</h2>
      <div class="ix-texto cambios">${md(CAMBIOS)}</div>
    </section>
  </div>`;

  encenderMapa(host);
  tipografiar([host]);
}

/* ------------------------------------------------------------ el lector */

/** Ejercicios y problemas de simulacro que citan este capítulo o algo de él. */
function citanA(p, lista) {
  const ids = new Set([p.id, ...p.bloques.filter(b => b.id).map(b => b.id)]);
  return lista.filter(e => (e.usa || []).some(u => ids.has(u)));
}

export function vistaParte(host, id, ancla) {
  const p = parte(id);
  if (!p) {
    return noEncontrado(host, {
      que: 'Ese capítulo no existe',
      sub: `La materia tiene ${PARTES.length} capítulos, del §3.1 al §${PARTES[PARTES.length - 1].num}.`,
      volver: '#/materia', volverTxt: 'Ver el índice'
    });
  }
  const i = PARTES.findIndex(x => x.id === id);
  const prev = PARTES[i - 1];
  const sig = PARTES[i + 1];
  const sec = p.seccion;
  const res = citables(p);
  const figs = p.bloques.filter(b => b.t === 'fig');
  const ejs = citanA(p, EJERCICIOS);
  const pps = citanA(p, PROBLEMAS);
  titular(`§${sec.num} ${plano(sec.corto)}`, `${sec.romano} · ${plano(sec.titulo)}`);

  /* El primer párrafo del capítulo lleva capitular. */
  let primero = true;
  const cuerpo = p.bloques.map((b, k) => {
    let h = bloqueHTML(b, k);
    if (primero && b.t === 'p') { h = h.replace('class="parrafo"', 'class="parrafo capitular"'); primero = false; }
    return h;
  }).join('');

  host.innerHTML = `
  <article class="capitulo">
    <header class="cap-cab">
      <div class="cap-vineta">${vineta(sec.vineta)}</div>
      <a class="etq sobre cap-miga" href="#/materia">Capítulo ${sec.romano} · §${sec.num} del apunte · ${sec.paginas}</a>
      <h1 class="cap-titulo">${mdInline(sec.titulo)}</h1>
      <p class="cap-bajada">${mdInline(sec.bajada)}</p>
      ${res.length ? `<nav class="cap-toc" aria-label="En este capítulo">
        ${res.map(b => `<a class="chip chip-mini${b.t === 'extra' ? ' chip-estudio' : ''}" href="#/materia/${p.id}/${b.id}" data-ir="${b.id}">${mdInline(etiquetaCorta(b.id))}</a>`).join('')}
        ${figs.map(b => `<a class="chip chip-mini chip-fig" href="#/materia/${p.id}/${b.id}" data-ir="${b.id}">${mdInline(b.corto || b.titulo)}</a>`).join('')}
      </nav>` : ''}
    </header>

    <div class="cuerpo">${cuerpo}</div>

    ${ejs.length || pps.length ? `<section class="cap-usan">
      <h2 class="h-seccion"><span class="h-seccion-num">❧</span>Dónde se usa este capítulo</h2>
      <div class="cap-usan-lista">
        ${ejs.map(e => `<a class="cap-usan-item" href="#/ejercicios/${e.id}"><span class="cap-usan-rot">${mdInline(e.rotulo)}</span><span class="cap-usan-tit">${mdInline(e.titulo)}</span></a>`).join('')}
        ${pps.map(q => `<a class="cap-usan-item" href="#/simulacros/${q.id}"><span class="cap-usan-rot">S${q.sim.slice(4)} · P${q.n}</span><span class="cap-usan-tit">${mdInline(q.titulo)}</span></a>`).join('')}
      </div>
    </section>` : ''}

    <nav class="cap-nav" aria-label="Capítulo anterior y siguiente">
      ${prev ? `<a class="cap-nav-a" href="#/materia/${prev.id}">
        <span class="etq">← Capítulo ${prev.seccion.romano}</span><span class="cap-nav-tit">${mdInline(prev.seccion.titulo)}</span></a>`
        : `<a class="cap-nav-a" href="#/materia"><span class="etq">← Índice</span><span class="cap-nav-tit">Notación y mapa</span></a>`}
      ${sig ? `<a class="cap-nav-a sig" href="#/materia/${sig.id}">
        <span class="etq">Capítulo ${sig.seccion.romano} →</span><span class="cap-nav-tit">${mdInline(sig.seccion.titulo)}</span></a>`
        : `<a class="cap-nav-a sig" href="#/formulario"><span class="etq">Fin de la materia →</span><span class="cap-nav-tit">Al formulario</span></a>`}
    </nav>
  </article>`;

  montarFiguras(host);

  /* Los chips del índice del capítulo bajan en sitio, sin tocar el hash
     (si lo tocaran, el router repintaría la vista y se perdería el scroll). */
  host.querySelectorAll('[data-ir]').forEach(a => {
    a.addEventListener('click', ev => {
      ev.preventDefault();
      resaltar(host, a.dataset.ir);
    });
  });

  tipografiar([host]).then(() => {
    if (ancla) resaltar(host, ancla);
  });
}
