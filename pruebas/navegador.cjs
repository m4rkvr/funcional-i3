/* ============================================================
   pruebas/navegador.cjs — la página entera, en Chromium de verdad

   En integracion-i3 las vistas se probaban contra un DOM de mentira; aquí
   hay un navegador: Playwright (el de la caché de npx) con su Chromium.
   Levanta un servidor en un puerto libre, recorre TODAS las rutas y
   comprueba, en cada una:
     · que no hay errores de consola ni excepciones;
     · que MathJax tipografió todo: ningún mjx-merror y ningún «$» suelto;
     · que no aparece «undefined», «NaN» ni «[object Object]»;
     · que no es la pantalla de «esto no existe» (salvo donde se pide);
   después comprueba que CADA enlace interno que encontró lleva a algo que
   existe (y su ancla, si la tiene); que las 11 figuras se montan al
   acercarse; y, a 390 px de ancho con todo lo plegado abierto, que
   ninguna pantalla desborda.

   Y unas cuantas cosas de comportamiento: las tres fuentes cargan, el
   cronómetro de un simulacro sobrevive a una recarga, el frente del Anki
   no delata la respuesta, el buscador de «Si piden» filtra, y la cabecera
   cabe a cualquier ancho, de 1440 a 360 px.

   Y el SONIDO, que aquí no se puede oír pero sí comprobar: nada existe
   antes del primer gesto; el primer gesto despierta el audio y el
   ambiente; el botón pasa por Sonido → Efectos → Silencio (y la tecla S);
   al usar la página de verdad —clics, Anki, índice, tema, relámpago, un
   desplegable, una figura— suena lo que tiene que sonar (sonados()); y
   los niveles, renderizados sin altavoces con sonido/medir.js: nada
   recorta, el ambiente cae donde debe y cada efecto sobresale de él.

     node pruebas/navegador.cjs            (o bash pruebas/probar.sh)
     node pruebas/navegador.cjs --rapido   (sin el recorrido a 390 px)
   ============================================================ */

const path = require('path');
const fs = require('fs');
const os = require('os');
const net = require('net');
const { spawn } = require('child_process');

const RAIZ = path.resolve(__dirname, '..');
const RAPIDO = process.argv.includes('--rapido');

function cargarPlaywright() {
  try { return require('playwright'); } catch (e) { /* sigue */ }
  const base = path.join(os.homedir(), '.npm/_npx');
  if (fs.existsSync(base)) {
    for (const d of fs.readdirSync(base)) {
      const p = path.join(base, d, 'node_modules/playwright');
      if (fs.existsSync(p)) return require(p);
    }
  }
  return null;
}

function puertoLibre() {
  return new Promise(resolve => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
  });
}

const RUTAS = [
  '#/', '#/materia', '#/materia/3-1', '#/materia/3-2', '#/materia/3-3', '#/materia/3-4', '#/materia/3-5',
  '#/formulario', '#/ejercicios', '#/simulacros',
  '#/simulacros/sim-1', '#/simulacros/sim-2', '#/simulacros/sim-3', '#/simulacros/sim-4', '#/simulacros/sim-5', '#/simulacros/sim-6',
  '#/simulacros/sim-2?fin=4321',
  '#/memoria', '#/memoria/A', '#/memoria/B', '#/memoria/C', '#/memoria/D', '#/memoria/E', '#/memoria/F', '#/memoria/G',
  '#/anki', '#/anki/teoremas', '#/anki/ejercicios',
  '#/pronostico', '#/relampago', '#/erratas', '#/plan', '#/biblioteca'
];

(async () => {
  const pw = cargarPlaywright();
  if (!pw) {
    console.log('navegador: no encuentro Playwright (npx playwright@1.49.1 lo instala en la caché); se salta.');
    process.exit(0);
  }
  const puerto = await puertoLibre();
  const servidor = spawn('python3', ['-m', 'http.server', String(puerto), '--bind', '127.0.0.1'], { cwd: RAIZ, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 700));
  const BASE = `http://127.0.0.1:${puerto}/`;

  const fallos = [];
  const falla = m => fallos.push(m);
  const browser = await pw.chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, timezoneId: 'America/Santiago', locale: 'es-CL' });
  const page = await ctx.newPage();
  let errores = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push('excepción: ' + e.message));

  /* Ir a una ruta y esperar a que MathJax termine. */
  async function ir(ruta) {
    errores = [];
    await page.goto(BASE + ruta, { waitUntil: 'load' });
    await page.waitForFunction(() => !!(window.MathJax && window.MathJax.startup && window.MathJax.typesetPromise), null, { timeout: 15000 });
    await page.evaluate(async () => {
      await window.MathJax.startup.promise;
      for (let i = 0; i < 40; i++) {
        await new Promise(r => setTimeout(r, 120));
        const v = document.getElementById('view');
        if (!v) return;
        const crudo = /\$[^$\s][^$]*\$/.test(v.innerText);
        if (!crudo) return;
      }
    });
    await page.waitForTimeout(150);
  }

  async function revisar(ruta, permitirVacio = false) {
    const r = await page.evaluate(() => {
      const v = document.getElementById('view');
      const txt = v ? v.innerText : '';
      return {
        merr: document.querySelectorAll('mjx-merror').length,
        dolares: (txt.match(/\$[^$\s][^$]{0,40}\$/g) || []).slice(0, 2),
        malos: (txt.match(/undefined|NaN|\[object Object\]/g) || []).slice(0, 3),
        vacio: !!document.querySelector('#view .vacio'),
        enlaces: Array.from(document.querySelectorAll('a[href^="#/"]')).map(a => a.getAttribute('href'))
      };
    });
    if (errores.length) falla(`${ruta}: errores de consola: ${errores.slice(0, 3).join(' | ')}`);
    if (r.merr) falla(`${ruta}: ${r.merr} fórmulas con error de MathJax`);
    if (r.dolares.length) falla(`${ruta}: fórmulas sin tipografiar: ${r.dolares.join(' · ')}`);
    if (r.malos.length) falla(`${ruta}: aparece ${r.malos.join(', ')}`);
    if (r.vacio && !permitirVacio) falla(`${ruta}: muestra «no existe»`);
    return r.enlaces;
  }

  /* 1 · todas las rutas */
  const enlaces = new Set();
  for (const ruta of RUTAS) {
    await ir(ruta);
    (await revisar(ruta)).forEach(h => enlaces.add(h));
  }
  /* una ruta que no existe cae en la portada */
  await ir('#/esto-no-existe');
  const enPortada = await page.evaluate(() => !!document.querySelector('.portada'));
  if (!enPortada) falla('#/esto-no-existe: no cae en la portada');

  /* 2 · cada enlace interno lleva a algo. Las vistas con ancla pintan la
     página entera y bajan al ancla, así que cada página se carga UNA vez,
     entrando por uno de sus enlaces con ancla (así se prueba también esa
     forma de la ruta), y ahí se buscan todas sus anclas. Los #/ref/ se
     resuelven con el mismo REFS que usa el router; de cada capítulo se
     sigue además uno de verdad, para probar la redirección. (Seguir los
     cientos de enlaces uno por uno tardaba más de diez minutos.) */
  const ANCLADA = /^#\/(materia\/[^/]+|memoria\/[^/]+|ejercicios|formulario|pronostico|relampago|erratas|simulacros)\/([^/?]+)$/;
  const grupos = new Map();
  const agrupar = (pagina, h, id) => { if (!grupos.has(pagina)) grupos.set(pagina, []); grupos.get(pagina).push({ h, id }); };
  const sueltos = [];
  const refs = [];
  for (const h of [...enlaces].sort()) {
    if (h.indexOf('#/ref/') === 0) { refs.push(h); continue; }
    const m = ANCLADA.exec(h);
    const sim = m && m[1] === 'simulacros' ? /^(sim-\d)-p\d$/.exec(m[2]) : null;
    if (!m || (m[1] === 'simulacros' && !sim)) { if (!RUTAS.includes(h)) sueltos.push(h); continue; }
    const id = decodeURIComponent(m[2]);
    if (sim) agrupar('#/simulacros/' + sim[1], h, id);
    else agrupar('#/' + m[1], h, m[1].indexOf('memoria/') === 0 ? 'gol-' + id : id);
  }
  await ir('#/materia');
  const partes = await page.evaluate(async ids => {
    const { REFS } = await import('/content/index.js');
    return ids.map(id => { const e = REFS.get(id); return e ? e.parte.id : null; });
  }, refs.map(h => decodeURIComponent(h.slice(6))));
  const unaRef = new Map();
  refs.forEach((h, k) => {
    const id = decodeURIComponent(h.slice(6));
    if (!partes[k]) { falla(`${h}: «${id}» no está en REFS (el router manda a la materia)`); return; }
    agrupar('#/materia/' + partes[k], h, id);
    if (!unaRef.has(partes[k])) unaRef.set(partes[k], h);
  });

  for (const [pagina, lista] of grupos) {
    const entrada = lista.find(x => x.h.indexOf('#/ref/') !== 0) || lista[0];
    await ir(entrada.h);
    await revisar(entrada.h);
    const faltan = await page.evaluate(ids => ids.filter(i => !document.getElementById(i)), lista.map(x => x.id));
    lista.filter(x => faltan.includes(x.id)).forEach(x => falla(`${x.h}: el ancla «${x.id}» no existe en ${pagina}`));
  }
  for (const [parte, h] of unaRef) {
    await ir(h);
    await revisar(h);
    const id = decodeURIComponent(h.slice(6));
    const r = await page.evaluate(i => ({ hash: location.hash, hay: !!document.getElementById(i) }), id);
    if (r.hash.indexOf(`#/materia/${parte}/`) !== 0) falla(`${h}: redirige a ${r.hash} y no a #/materia/${parte}/…`);
    if (!r.hay) falla(`${h}: el resultado no aparece donde lleva la referencia`);
  }
  for (const h of sueltos) {
    await ir(h);
    await revisar(h);
  }

  /* las figuras se montan al acercarse: se recorre cada capítulo y se exige
     que cada hueco termine con su dibujo */
  let figuras = 0;
  for (const parte of ['3-1', '3-2', '3-3', '3-4', '3-5']) {
    await ir('#/materia/' + parte);
    const r = await page.evaluate(async () => {
      const huecos = Array.from(document.querySelectorAll('[data-fig]'));
      const malas = [];
      for (const el of huecos) {
        el.scrollIntoView({ block: 'center' });
        let ok = false;
        for (let k = 0; k < 30 && !ok; k++) {
          await new Promise(r => setTimeout(r, 100));
          const g = el.querySelector('svg.fg-svg [data-dib]');
          ok = !!(g && g.children.length > 3 && !el.querySelector('.fg-espera'));
        }
        if (!ok) malas.push(el.dataset.fig);
      }
      return { n: huecos.length, malas };
    });
    figuras += r.n;
    if (errores.length) falla(`#/materia/${parte}: errores al montar las figuras: ${errores.slice(0, 3).join(' | ')}`);
    r.malas.forEach(f => falla(`#/materia/${parte}: la figura «${f}» no se montó`));
  }
  if (figuras !== 11) falla(`hay ${figuras} figuras en la materia y se esperaban 11`);

  /* 3 · comportamiento */
  await ir('#/');
  const fuentes = await page.evaluate(async () => {
    await document.fonts.ready;
    return ['16px "Space Grotesk"', '600 16px "Space Grotesk"', '12px "Space Mono"', '700 12px "Space Mono"', '40px "Righteous"'].map(f => document.fonts.check(f));
  });
  if (fuentes.includes(false)) falla('las fuentes no cargaron: ' + JSON.stringify(fuentes));

  await ir('#/simulacros/sim-1');
  await page.click('.sim-comenzar');
  await page.waitForSelector('.cronometro');
  const conT0 = page.url();
  if (!/t0=\d+/.test(conT0)) falla('Comenzar no puso t0 en la dirección');
  const pautasEnPrueba = await page.evaluate(() => document.querySelectorAll('details.pauta').length);
  if (pautasEnPrueba) falla('en modo prueba se ven pautas');
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(400);
  if (!(await page.$('.cronometro'))) falla('el cronómetro no sobrevive a recargar');

  await ir('#/anki/ejercicios');
  const frente = await page.evaluate(() => {
    const f = document.querySelector('.anki-frente');
    return f ? f.innerText : '';
  });
  if (/Simulacro|Ej \d|Apunte|A\d+\.\d|E\d+\b|Prueba pasada/.test(frente)) falla('el frente del Anki delata de dónde es: ' + frente.slice(0, 80));

  await ir('#/formulario');
  await page.fill('.si-piden-in', 'denso');
  const visibles = await page.evaluate(() => Array.from(document.querySelectorAll('.si-piden-fila')).filter(f => !f.hidden).length);
  if (visibles < 1 || visibles > 3) falla(`el buscador de «Si piden» con «denso» deja ${visibles} filas`);

  await ir('#/relampago');
  await page.click('#q-1 .rl-b[data-r="V"]');
  await page.waitForTimeout(150);
  const corr = await page.evaluate(() => document.querySelector('#q-1').className);
  if (!/es-bien/.test(corr)) falla('el test relámpago no corrige la 1 (es verdadera): ' + corr);

  /* la cabecera cabe a cualquier ancho (de 861 a 1055 px desbordaba) */
  await ir('#/materia/3-2');
  for (const w of [1440, 1366, 1300, 1280, 1200, 1100, 1024, 960, 900, 800, 700, 600, 480, 420, 390, 360]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(60);
    const r = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, cab: document.getElementById('cabecera').scrollWidth }));
    if (r.doc > w || r.cab > w) falla(`a ${w} px la cabecera no cabe: mide ${Math.max(r.doc, r.cab)} px`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  /* 5 · el sonido */
  const sonido = { medidos: 0, ambiente: null, rango: '' };
  {
    /* `ir` cambia solo el hash (el documento sigue, con el audio que despertaron los clics
       de arriba): para ver lo que pasa antes del primer gesto hace falta recargar. */
    await ir('#/');
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(400);
    const estado = () => page.evaluate(async () => {
      const M = await import('/js/sonido/motor.js'), A = await import('/js/sonido/ambiente.js');
      const b = document.getElementById('sonidoBtn');
      return {
        ctx: M.contexto() ? M.contexto().state : null, vivo: M.vivo(), ambiente: !!A.estadoAmbiente(),
        txt: b.querySelector('.cab-sonido-txt').textContent, mudo: b.classList.contains('mudo'), sin: b.classList.contains('sin-ambiente')
      };
    });
    let e = await estado();
    if (e.ctx !== null) falla('el audio existe antes del primer gesto');
    await page.click('.po-sub');                         // un gesto cualquiera, sin navegar
    await page.waitForTimeout(250);
    e = await estado();
    if (e.ctx !== 'running') falla(`el primer gesto no despierta el audio (${e.ctx})`);
    if (!e.ambiente) falla('el primer gesto no arranca el ambiente');
    if (e.txt !== 'Sonido') falla(`el botón empieza en «${e.txt}» y no en «Sonido»`);
    const esperar = [['Efectos', x => !x.ambiente && x.vivo && x.sin], ['Silencio', x => !x.vivo && x.mudo], ['Sonido', x => x.ambiente && x.vivo && !x.mudo && !x.sin]];
    for (const via of ['clic', 'tecla']) {
      for (const [txt, ok] of esperar) {
        if (via === 'clic') await page.click('#sonidoBtn'); else await page.keyboard.press('s');
        await page.waitForTimeout(120);
        e = await estado();
        if (e.txt !== txt || !ok(e)) falla(`con ${via === 'clic' ? 'el botón' : 'la tecla S'}, «${txt}» no queda bien: ${JSON.stringify(e)}`);
      }
    }

    /* usar la página de verdad, y mirar qué sonó */
    await page.evaluate(async () => (await import('/js/sonido/interfaz.js')).olvidar());
    await page.hover('.cab-nav a[href="#/materia"]');
    await page.hover('.cab-nav a[href="#/formulario"]');
    await page.click('.cab-nav a[href="#/anki"]');
    await page.waitForSelector('.anki-voltear');
    await page.click('.anki-voltear');
    await page.click('.anki-sabia');
    await page.click('.anki-voltear');
    await page.click('.anki-otra');
    await page.click('#botonIndice');
    await page.waitForTimeout(150);
    await page.keyboard.press('Escape');
    await page.click('#botonTema');
    await page.click('#botonTema');
    await page.evaluate(() => { location.hash = '#/relampago'; });
    await page.waitForSelector('#q-2 .rl-b');
    const mala = await page.evaluate(async () => ((await import('/content/guia.js')).RELAMPAGO[1].v === 'V' ? 'F' : 'V'));
    await page.click('#q-1 .rl-b[data-r="V"]');
    await page.click(`#q-2 .rl-b[data-r="${mala}"]`);
    await page.click('.dm-tapar');
    await page.evaluate(() => { location.hash = '#/materia/3-3'; });
    await page.waitForSelector('#view details > summary');
    await page.locator('#view details > summary').first().click();
    const conPlay = await page.evaluate(async () => {
      for (const el of document.querySelectorAll('[data-fig]')) {
        el.scrollIntoView({ block: 'center' });
        for (let k = 0; k < 30 && !el.querySelector('.fg-svg [data-dib] *'); k++) await new Promise(r => setTimeout(r, 100));
        if (el.querySelector('.fg-play') && el.querySelector('.fg-rango')) return el.dataset.fig;
      }
      return null;
    });
    if (!conPlay) falla('no hay en §3.3 una figura con reproducción y deslizador para probar su sonido');
    else {
      const fig = `[data-fig="${conPlay}"]`;
      await page.click(`${fig} .fg-play`);
      await page.waitForTimeout(150);
      await page.click(`${fig} .fg-play`);
      await page.locator(`${fig} .fg-rango`).first().focus();
      await page.keyboard.press('End');
      await page.keyboard.press('Home');
    }
    await page.waitForTimeout(200);
    const reg = await page.evaluate(async () => (await import('/js/sonido/interfaz.js')).sonados());
    for (const n of ['tic', 'clic', 'navegar', 'voltear', 'bien', 'mal', 'abrir', 'cerrar', 'tema', 'tapar', 'reproducir', 'pausa', 'deslizar']) {
      if (!reg[n]) falla(`al usar la página no sonó «${n}» (sonaron: ${Object.keys(reg).join(', ')})`);
    }

    /* los niveles, sin altavoces */
    const med = await page.evaluate(async () => {
      const m = await import('/js/sonido/medir.js');
      const g = await m.medirSonido();
      const c = await m.medirCadaUno(g.bandas);
      return { pico: g.pico, recortes: g.recortes, ambienteRms: g.ambienteRms, c };
    });
    if (med.recortes) falla(`el guion de sonido recorta ${med.recortes} muestras`);
    if (med.pico > -6) falla(`el guion de sonido pica en ${med.pico} dBFS (el limitador empieza en −6)`);
    if (!(med.ambienteRms >= -38 && med.ambienteRms <= -29)) falla(`el ambiente suena a ${med.ambienteRms} dBFS RMS (se espera entre −38 y −29)`);
    const filas = Object.entries(med.c);
    for (const [n, v] of filas) {
      if (v.recortes || v.pico > -10) falla(`«${n}» pica en ${v.pico} dBFS`);
      if (!(v.sobresale >= 3)) falla(`«${n}» no sobresale del ambiente: ${v.sobresale} dB en ${v.banda} Hz`);
    }
    const orden = filas.sort((a, b) => a[1].sobresale - b[1].sobresale);
    if (orden.length && orden[orden.length - 1][0] !== 'alarma') falla(`lo que más se oye es «${orden[orden.length - 1][0]}» y no la alarma`);
    if (med.c.tic && med.c.clic && med.c.tic.sobresale > med.c.clic.sobresale) falla('pasar el ratón suena más que un clic');
    sonido.medidos = filas.length;
    sonido.ambiente = med.ambienteRms;
    sonido.rango = orden.length ? `${orden[0][0]} +${orden[0][1].sobresale} … ${orden[orden.length - 1][0]} +${orden[orden.length - 1][1].sobresale} dB` : '';
    if (errores.length) falla(`el sonido deja errores de consola: ${errores.slice(0, 3).join(' | ')}`);
  }

  /* 4 · nada desborda a 390 px, con todo desplegado */
  if (!RAPIDO) {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const ruta of RUTAS) {
      await ir(ruta);
      const ancho = await page.evaluate(async () => {
        document.querySelectorAll('details').forEach(d => { d.open = true; });
        await new Promise(r => setTimeout(r, 120));
        if (window.MathJax && window.MathJax.typesetPromise) {
          /* lo que estaba plegado ya estaba tipografiado; se re-mide */
        }
        window.dispatchEvent(new Event('resize'));
        await new Promise(r => setTimeout(r, 450));
        return document.documentElement.scrollWidth;
      });
      if (ancho > 390) falla(`${ruta}: a 390 px la página mide ${ancho} px de ancho`);
    }
  }

  await browser.close();
  servidor.kill();
  console.log(`navegador: ${RUTAS.length} rutas, ${enlaces.size} enlaces internos en ${grupos.size + sueltos.length} páginas, ${figuras} figuras${RAPIDO ? '' : ', y a 390 px'}`);
  console.log(`          sonido: ${sonido.medidos} efectos medidos sobre un ambiente de ${sonido.ambiente} dBFS RMS; sobresalen de ${sonido.rango}`);
  fallos.forEach(f => console.log('  FALLO', f));
  console.log(fallos.length ? `${fallos.length} FALLOS` : 'OK');
  process.exit(fallos.length ? 1 : 0);
})().catch(e => { console.error('navegador: ' + (e.stack || e)); process.exit(1); });
