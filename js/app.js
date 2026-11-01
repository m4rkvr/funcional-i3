/* ============================================================
   app.js — arranque, cabecera corrida, índice y tabla de rutas

   La misma arquitectura que integracion-i3 (ver README): rutas de hash
   —el servidor solo ve index.html—, contenido como datos en content/ y
   una ruta que no empareja cae en LA PRIMERA REGISTRADA, que es la
   portada. Por eso el orden de registro importa.

   Lo nuevo: no hay barra lateral sino una CABECERA (la marca, el capítulo
   en curso, las secciones como pestañas del póster) y un ÍNDICE que se
   abre sobre la página, con puntos guía. Y el tema: oscuro siempre, como
   las otras dos páginas; el botón fija la versión clara hasta recargar.
   El sonido (js/sonido/, de la versión Duna de integracion-i3) se
   engancha aquí: sonido/mando.js pone el botón, el primer gesto y los
   clics; las vistas piden sus sonidos propios a sonido/interfaz.js.

   Nada se guarda: ni almacenamiento del navegador ni cookies. Lo único
   que sobrevive a una recarga es el hash (el cronómetro de los
   simulacros vive ahí, ver views/simulacros.js).
   ============================================================ */

import * as router from './router.js';
import { tipografiar } from './math.js';
import { REFS } from '../content/index.js';
import { emblema, icono } from './views/ornamentos.js';
import { indiceHTML } from './views/indice.js';
import { activarPrevias } from './views/previa.js';
import { instalarSonido, sonarRuta } from './sonido/mando.js';
import * as ui from './sonido/interfaz.js';

import { vistaPortada } from './views/portada.js';
import { vistaMateria, vistaParte } from './views/materia.js';
import { vistaFormulario } from './views/formulario.js';
import { vistaEjercicios } from './views/ejercicios.js';
import { vistaSimulacros, vistaSimulacro } from './views/simulacros.js';
import { vistaMemoria, vistaGrupo } from './views/memoria.js';
import { vistaAnki } from './views/anki.js';
import { vistaPronostico } from './views/pronostico.js';
import { vistaRelampago } from './views/relampago.js';
import { vistaErratas } from './views/erratas.js';
import { vistaPlan } from './views/plan.js';
import { vistaBiblioteca } from './views/biblioteca.js';

const vista = () => document.getElementById('view');

/* ------------------------------------------------------------ tema */

/* Oscuro siempre, como integracion-i2 e integracion-i3; el botón fija la versión clara. */
function temaActual() {
  return document.documentElement.getAttribute('data-tema') || 'noche';
}

function pintarBotonTema() {
  const b = document.getElementById('botonTema');
  if (!b) return;
  const noche = temaActual() === 'noche';
  b.innerHTML = noche ? icono('sol') : icono('luna');
  b.setAttribute('aria-label', noche ? 'Cambiar a la versión clara' : 'Cambiar a la versión oscura');
}

function cambiarTema() {
  document.documentElement.setAttribute('data-tema', temaActual() === 'noche' ? 'dia' : 'noche');
  pintarBotonTema();
  ui.tema(temaActual() === 'dia');
}

/* ------------------------------------------------------------ índice */

/* `sonar = false` cuando lo cierra una navegación: ahí ya suena el cambio de página. */
function abrirIndice(abrir, sonar = true) {
  const ind = document.getElementById('indice');
  const boton = document.getElementById('botonIndice');
  if (!ind || !boton) return;
  const ya = !ind.hidden;
  const quiero = abrir === undefined ? !ya : abrir;
  if (quiero === ya) return;
  if (sonar) { if (quiero) ui.abrir(); else ui.cerrar(); }
  if (quiero) {
    ind.innerHTML = indiceHTML();
    ind.hidden = false;
    tipografiar([ind]);
    const cerrar = ind.querySelector('.indice-cerrar');
    if (cerrar) {
      cerrar.addEventListener('click', () => abrirIndice(false));
      cerrar.focus({ preventScroll: true });
    }
  } else {
    ind.hidden = true;
  }
  boton.setAttribute('aria-expanded', String(quiero));
  document.body.classList.toggle('indice-abierto', quiero);
}

/* ------------------------------------------------------------ marcar dónde se está */

function marcarActiva() {
  const h = location.hash.split('?')[0] || '#/';
  const partes = h.replace(/^#\/?/, '').split('/');
  document.body.classList.toggle('en-portada', h === '#/' || h === '#');
  document.querySelectorAll('[data-pestana]').forEach(a => {
    a.classList.toggle('activa', a.dataset.pestana === partes[0]);
  });
}

/* ------------------------------------------------------------ rutas */

function montar(fn) {
  return (args) => {
    const v = vista();
    abrirIndice(false, false);
    v.innerHTML = '';
    v.classList.remove('entrando');
    marcarActiva();
    window.scrollTo(0, 0);
    try {
      fn(v, args || {});
    } catch (e) {
      console.error(e);
      v.innerHTML = `<div class="vacio"><h1>Algo se rompió</h1>
        <p class="muted">${e.message}</p>
        <pre class="error-pila">${e.stack || ''}</pre></div>`;
    }
    void v.offsetWidth;
    v.classList.add('entrando');
  };
}

/* `/` VA LA PRIMERA: es la red del router. */
router.ruta('/',                          montar(vistaPortada));
router.ruta('/materia',                   montar((v) => vistaMateria(v)));
router.ruta('/materia/:parte',            montar((v, a) => vistaParte(v, a.parte)));
router.ruta('/materia/:parte/:ancla',     montar((v, a) => vistaParte(v, a.parte, a.ancla)));
router.ruta('/formulario',                montar((v, a) => vistaFormulario(v, null, a._params)));
router.ruta('/formulario/:id',            montar((v, a) => vistaFormulario(v, a.id, a._params)));
router.ruta('/ejercicios',                montar((v) => vistaEjercicios(v)));
router.ruta('/ejercicios/:id',            montar((v, a) => vistaEjercicios(v, a.id)));
router.ruta('/simulacros',                montar((v) => vistaSimulacros(v)));
router.ruta('/simulacros/:id',            montar((v, a) => vistaSimulacro(v, a.id, a._params)));
router.ruta('/memoria',                   montar((v) => vistaMemoria(v)));
router.ruta('/memoria/:grupo',            montar((v, a) => vistaGrupo(v, a.grupo)));
router.ruta('/memoria/:grupo/:ancla',     montar((v, a) => vistaGrupo(v, a.grupo, a.ancla)));
router.ruta('/anki',                      montar((v) => vistaAnki(v)));
router.ruta('/anki/:mazo',                montar((v, a) => vistaAnki(v, a.mazo)));
router.ruta('/pronostico',                montar((v) => vistaPronostico(v)));
router.ruta('/pronostico/:ancla',         montar((v, a) => vistaPronostico(v, a.ancla)));
router.ruta('/relampago',                 montar((v, a) => vistaRelampago(v, null, a._params)));
router.ruta('/relampago/:ancla',          montar((v, a) => vistaRelampago(v, a.ancla, a._params)));
router.ruta('/erratas',                   montar((v) => vistaErratas(v)));
router.ruta('/erratas/:ancla',            montar((v, a) => vistaErratas(v, a.ancla)));
router.ruta('/plan',                      montar((v) => vistaPlan(v)));
router.ruta('/biblioteca',                montar((v) => vistaBiblioteca(v)));

/* Un enlace a un resultado, dondequiera que viva. Es lo que usan el
   contenido ([[id]]) y los chips. */
router.ruta('/ref/:id', (a) => {
  const e = REFS.get(a.id);
  if (!e) return router.navegar('/materia', true);
  router.navegar(`/materia/${e.parte.id}/${encodeURIComponent(a.id)}`, true);
});

/* ------------------------------------------------------------ arranque */

function atajos(ev) {
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const t = ev.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
  if (ev.key === 'Escape') abrirIndice(false);
  /* El Anki usa el teclado entero: allí las letras no abren el índice. */
  if (ev.key === 'i' && !document.querySelector('.anki')) abrirIndice();
}

function arrancar() {
  const ce = document.getElementById('cabEmblema');
  if (ce) ce.innerHTML = emblema('cab-emblema');
  const co = document.getElementById('colofonEmblema');
  if (co) co.innerHTML = emblema('colofon-emblema');
  pintarBotonTema();

  const bt = document.getElementById('botonTema');
  if (bt) bt.addEventListener('click', cambiarTema);
  const bi = document.getElementById('botonIndice');
  if (bi) bi.addEventListener('click', () => abrirIndice());
  const ind = document.getElementById('indice');
  if (ind) ind.addEventListener('click', ev => {
    const a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
    if (a) abrirIndice(false, false);
  });
  window.addEventListener('keydown', atajos);
  instalarSonido();

  activarPrevias();
  router.onCambio(r => { marcarActiva(); sonarRuta(r); });
  router.iniciar();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
else arrancar();
