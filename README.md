# Funcional · I3 — Dualidad

Página de estudio para la **Interrogación 3** de Análisis Funcional
(MAT2854/255I, prof. Roberto Cominetti, 2026-2), que es **solo el §3
Dualidad** del apunte del profesor y se rinde el **martes 10 de noviembre de
2026**. Trae la materia completa en cinco capítulos (los **43 enunciados**
del §3, **50 demostraciones** plegadas, los extras H1–H9 y el Lema 3.2.A),
con **11 visualizaciones interactivas**; el **formulario legal** de seis
planas, que se puede tapar para recitar; **20 ejercicios** con su desarrollo
y su versión compacta; **6 simulacros** con cronómetro y pauta; una sección
de **memoria** que junta los 38 ejercicios y problemas por jugada; un
**Anki**; el **pronóstico** de la prueba; un **test relámpago** de 26
verdadero o falso; la **fe de erratas** del apunte y el **plan** día a día.
Y **sonido**: un ambiente espacial de fondo y un efecto para cada cosa que
se toca, sintetizados en el momento, sin un solo archivo de audio.

**En línea:** <https://funcional-i3.pages.dev>. El código vive en un repo
privado, `m4rkvr/funcional-i3`; cómo se publicó y cómo comprobarlo:
`DESPLIEGUE.md`.

Hermana de `integracion-i3` (en violeta) e `integracion-i2` (en naranja): la
misma arquitectura (HTML + CSS + módulos ES, router por hash, contenido como
datos, nada se guarda) y la misma piel de **póster de ciencia ficción retro**
—fondo casi negro con estrellas y grano, Space Grotesk, Space Mono y
Righteous—, esta vez en **verde**. Una sola versión (aquí no hay Duna),
pero con el motor de sonido de Duna (`js/sonido/`).

```
./start.sh                        # sirve en 127.0.0.1:8793 y abre el navegador (NO_ABRIR=1 para no abrirlo)
bash pruebas/probar.sh            # las cinco suites (la del navegador tarda ~2 min)
bash build.sh                     # deja en dist/ exactamente lo que se publica
# con start.sh corriendo:
#   http://127.0.0.1:8793/pruebas/galeria.html            todas las figuras sueltas
#   http://127.0.0.1:8793/pruebas/galeria.html?f=extension&w=390
```

Hace falta servirla por HTTP: con `file://` los módulos ES fallan por CORS.

## Qué hay

| Pantalla | Hash | |
|---|---|---|
| Portada | `#/` | La portadilla: cuenta regresiva, «Hoy, según el plan» y las puertas |
| Materia | `#/materia` | Los capítulos I–V (= §3.1–§3.5), la notación y el **mapa de dependencias** (23 resultados, 26 flechas; al pasar sobre uno se iluminan sus flechas) |
| Un capítulo | `#/materia/3-2` | El lector, con notas al margen; `#/materia/3-2/teo-3.2` baja a un resultado y `#/materia/3-2/fig-extension` a una figura |
| Un resultado | `#/ref/cor-3.4` | Redirige a su capítulo, esté donde esté |
| Formulario | `#/formulario`, `#/formulario/cor-3.4` | El legal de seis planas: cajas, consecuencias, «Solo ★», «Tapar», el buscador **Si piden → usa** y el método de 5 pasos |
| Ejercicios | `#/ejercicios`, `#/ejercicios/ej-3.1.4` | Por sección, con la capa guiada, el desarrollo y el compacto plegados |
| Simulacros | `#/simulacros`, `#/simulacros/sim-3`, `#/simulacros/sim-3-p2` | Tapas de cuadernillo; **modo prueba** con reloj de 2 h |
| Memoria | `#/memoria`, `#/memoria/B`, `#/memoria/B/ej-ej-3.2.1` | Método, las 7 jugadas, los goles, el mapa ejercicio × herramienta |
| Anki | `#/anki`, `#/anki/teoremas`, `#/anki/ejercicios` | Teoremas (rótulo → qué dice) y enunciados (→ de dónde es) |
| Pronóstico | `#/pronostico` | Qué va a preguntar: evidencia, 3 arquetipos, ranking, 10 trampas |
| Relámpago | `#/relampago` | 26 V/F con reloj de 20 min, 12 demostraciones de memoria, checklist |
| Erratas | `#/erratas` | Fe de erratas del apunte: «Dice / Debe decir» |
| Plan | `#/plan` | Almanaque del vie 30-oct al mar 10-nov (la prueba), con hoy marcado |
| Biblioteca | `#/biblioteca` | Los 4 PDF de `interr_3/`: el apunte mejorado, los dos formularios y la guía con los simulacros |

Una ruta que no existe cae en la portada (es la primera registrada). La tecla
`i` abre el índice (salvo en el Anki, que usa el teclado); Escape lo cierra.

## Cómo está hecho

- **Sin build, sin dependencias, sin backend.** HTML + CSS + módulos ES.
  MathJax 3.2.2 (`tex-svg`) y las fuentes van dentro de `vendor/`: nada se
  pide a un CDN.
- **Nada se guarda.** Ni cuentas, ni `localStorage`, ni cookies: lo único
  que sobrevive a una recarga es el hash. Por eso el reloj de un simulacro
  vive en la dirección (`?t0=<epoch>`; «Entregar» lo cambia por `?fin=<s>`),
  y el tema elegido con ☾/☼ dura hasta recargar. `probar_modulos.py` lo
  vigila.
- **El contenido son datos**, en `content/`: `enunciados.js` (los 43
  enunciados, fuente única que leen la materia y el formulario, como `\SetR`
  y `\GetR` en el LaTeX), `materia/s31…s35.js`, `formulario.js`,
  `ejercicios.js`, `simulacros.js`, `guia.js` (pronóstico, relámpago,
  demostraciones, checklist), `memoria.js`, `erratas.js`, `plan.js`,
  `intro.js` (notación y mapa) y `curso.js`. Markdown mínimo con
  `$…$`/`$$…$$`; `[[cor-3.4|texto]]` enlaza a un resultado,
  `[[ej:ej-3.1.4|texto]]` a un ejercicio, `[[sim:sim-3-p2|texto]]` a un
  problema y `[[caja:h1|texto]]` a una caja del formulario (con su plana y
  columna); una línea que termina en `␣\` se parte ahí.
- **De dónde sale.** Todo se escribió primero en LaTeX en `../interr_3/`
  (apunte mejorado, formularios, guía, simulacros y pautas). Se convirtió
  **una vez** con `herramientas/tex2js.py` (lector de macros con conteo de
  llaves y una tabla de colisiones por archivo: `\Extra`, `\Idea`, `\Sol`,
  `Dem` significan cosas distintas en el apunte, el formulario y la guía) y
  se curó a mano. Desde entonces **los `.js` son la fuente**: si algo se
  corrige, se corrige ahí.
- `js/router.js`, `js/views/comun.js`, `js/viz/motor.js` y `js/viz/util.js`
  son **copias** de los de `integracion-i3`. `js/math.js` también, con los
  enlaces nuevos, el `<span class="nw">` que pega una fórmula a su
  puntuación y `ajustarAnchas()` (más abajo), documentados en su cabecera.
- Las macros de `notacion_I3.tex` (`\nm`, `\nmd`, `\dual`, `\wto`, `\wsto`,
  `\Adh`, `\spn`, `\iso`…) están en el bloque de MathJax de `index.html`, y
  la prueba de contenido usa la misma lista.

### Lo que es del profesor y lo que no

La convención de las otras páginas: **lo del profesor va en crema; lo
nuestro, en azul**, con su rótulo («Nota de estudio»). El
enunciado y el número de cada resultado son del apunte; la ficha
Hip. / Tesis / Símb. es una reformulación nuestra; cada demostración dice si
es **del apunte**, **reordenada** o **nuestra** (el apunte la deja como
ejercicio). Los extras H1–H9, las ideas, las observaciones, las figuras, los
desarrollos y los compactos van en azul. Conway se cita con su número. Las
erratas del apunte van en rosa, en formato «Dice / Debe decir». Nada del
profesor ni de Conway va como archivo: los PDF de la biblioteca son los
nuestros.

### La piel: el póster, en verde

La de `integracion-i3`, con su regla: **el adorno vive en los bordes**
(fondo, cabeceras, portada) **y nunca dentro de la columna de lectura**.

- **Paleta** (`css/tokens.css`): fondo `#0B0F0D` con un resplandor verde y
  estrellas tenues, grano encima; texto crema `#ECF1EA`; **verde** `#4CD69B`
  para títulos, rótulos y enlaces; menta `#9BF0C6` para lo que se mueve en
  una figura; **azul** `#8CC8EA` para lo nuestro y **rosa** `#FF8FAE` para
  lo que falla. Todo color de texto pasa 4,5:1. Oscuro siempre, como las
  otras dos; ☼ fija `html[data-tema="dia"]`, una versión clara con la misma
  tinta sobre papel, hasta recargar.
- **Tipografía**: **Space Grotesk** para el texto (17 px, interlínea 1,62,
  con la «a» de `ss01`, como en integración), **Space Mono** en mayúsculas
  con tracking ancho para las etiquetas del póster (TEOREMA · HIP. · TESIS,
  pestañas, botones, chips) y **Righteous** para los titulares. Los
  números romanos van en Space Mono negrita: en Righteous la I es un palo
  y se lee «|». Sin cursivas (Space Grotesk no las trae): solo `em` y las
  variables de las figuras. Space Grotesk y Space Mono van recortadas con
  `fontTools` desde las completas de `github.com/google/fonts` —con
  flechas y ≤ ≥ ∞ √ ∑ ∫ ⟨⟩ ℓ, que el recorte de integración no traía—;
  Righteous va completa, porque su nombre es reservado y la licencia no
  deja usarlo en una versión modificada. Todo con su `OFL.txt`. Lo que
  ninguna trae (el griego minúsculo, ‖, ∈, ⇒…) sale de la fuente del
  sistema; las fórmulas las pinta MathJax.
- **Piezas**: las definiciones en un **panel verde macizo** con texto
  oscuro; los resultados en cajas elevadas con filete fino, y los teoremas
  además con las **esquinas en «L»** del póster; los extras H1–H9 en azul.
  Botones y chips rectos, con filete verde, que se llenan al pasar. La
  cabecera es una barra de pestañas; la columna de lectura mide 42 rem y la
  **columna de margen** aparece desde 1100 px (debajo, las notas pasan bajo
  su bloque). El emblema (cuadrado ℓ^∞, círculo ℓ², rombo ℓ¹ y una recta
  soporte) es el favicon, la marca de la cabecera y, en la portada, se
  dibuja a trazo sobre un planeta difuso; cada capítulo tiene su viñeta
  (`js/views/ornamentos.js`, SVG puro).
- **Movimiento** discreto (fundido al cambiar de vista, el trazo del
  emblema y las viñetas), apagado con `prefers-reduced-motion`.

### En el teléfono

MathJax 3 no parte líneas, así que una fórmula en línea más ancha que su
columna se saldría de la página. `ajustarAnchas()` (en `math.js`) mide cada
una contra la caja que la contiene —subiendo por los padres inline, como el
`<span class="nw">`, cuyo `clientWidth` es 0— y a esas, y solo a esas, las
pasa a bloque con desplazamiento propio; se vuelve a medir al cambiar el
ancho. Las de display ya lo traen. Dos trampas más, que la prueba del
navegador caza: la copia MathML oculta de cada fórmula contaba en el ancho
de la página (va con `max-width: 100%`), y una grilla de una columna
implícita crece con la fórmula más ancha (van con `minmax(0, 1fr)` y las
`auto-fill` con `minmax(min(Xrem, 100%), 1fr)`).

La cabecera se aligera por tramos para caber siempre (la prueba del
navegador la mide de 1440 a 360 px): bajo 1360 px se va la línea corrida;
bajo 1280, el nombre del botón de sonido (quedan sus barras); entre 961 y
1180, el nombre de la marca (queda el emblema); bajo 960, las pestañas
(queda el Índice); en el teléfono la marca dice «Funcional».

### El sonido (`js/sonido/`)

El motor es el de la versión Duna de `integracion-i3` (`motor.js`,
`ambiente.js`, `interfaz.js`, `medir.js`), con la misma regla: **cero
archivos**. Todo son osciladores, ruido, filtros y envolventes de Web Audio,
por dos buses (ambiente e interfaz), una reverb de impulso sintético y un
limitador al final.

- **Cuándo suena.** El navegador no deja sonar nada antes de un gesto: el
  primer toque, clic o tecla despierta el audio y arranca el ambiente, que
  aparece en unos 8 s (como en Duna, encendido al entrar). El botón de la
  cabecera, o la tecla **S**, pasa por tres estados: **Sonido** (ambiente y
  efectos) → **Efectos** (sin ambiente) → **Silencio**. Sus cuatro barras
  son el espectro real de la salida, de grave a agudo; con el ratón encima
  sale el volumen. Con la pestaña oculta el audio se suspende. Nada se
  guarda: al recargar vuelve a «Sonido» y al 70 %.
- **Una sola escala: Re dórico.** El ambiente y cada efecto salen de
  `escala.js`, así que un clic nunca desafina contra el acorde que esté
  sonando. El dórico es el único modo que es **su propio espejo** (T S T T T
  S T se lee igual al revés): reflejar una melodía en torno a un Re da otra
  del mismo modo, como un espacio reflexivo es su bidual. Eso es `dual()`, y
  de ahí salen las parejas: cerrar es el dual de abrir, pausa el de
  reproducir, entregar el de comenzar, y **mal el de bien**: el espejo de una
  tríada mayor (Sol Si Re) es una menor (La Fa Re).
- **El ambiente**, una estación a la deriva: un colchón de sintetizador lento
  (Rem9 → Fa maj7 → Do add9 → Sol/Re, 24 s cada acorde y 8 s de fundido, el
  Mi4 en los cuatro), estrellas de campana FM que pasean por la pentatónica
  menor de Re con eco, un ping de sonar cada minuto más o menos y ruido rosa
  que deriva muy despacio. Leyendo 25 s en la misma página baja un poco;
  al navegar vuelve.
- **Los efectos**, con timbre de sintetizador de los setenta (una FM breve,
  8 ms de ataque) y un clic que es sobre todo tecla:
  - **navegar**: aire que cruza hacia donde se va, con la nota de la sección;
  - **abrir y cerrar** un desplegable, el índice o una pauta;
  - **pasar el ratón** por pestañas, puertas, índice o mapa: una nota por
    puerta, que sube lista abajo;
  - **Anki**: voltear, bien, mal, barajar, y un logro al terminar la ronda;
  - **relámpago**: bien o mal al responder;
  - **simulacros**: comenzar, entregar, un aviso a los 10 minutos y la
    alarma al vencer, que es lo más fuerte de la página;
  - **tapar y destapar**, cada casilla del checklist (la última, un logro),
    el tema claro u oscuro, y una tecla suave al escribir en «Si piden»;
  - **las figuras**: cada deslizador recorre dos octavas del modo, cada
    opción tiene su nota, agarrar y soltar un punto suenan, y una animación
    que el lector pone en marcha sube por la escala con su avance (el
    autoplay, que llega sin que nadie lo pida, va callado);
  - **la portada**: una nota por cada trazo del emblema.

  Ninguna ráfaga amontona más de 12 sonidos en medio segundo.
- **Medido, no oído.** `medir.js` renderiza sin altavoces
  (`OfflineAudioContext`) y la prueba del navegador lo exige en cada corrida.
  Al 70 %, el ambiente queda en **−33,5 dBFS RMS** (el de Duna, −31), nada
  recorta y el pico del guion es −14 dBFS. Lo que importa de un efecto es
  cuánto sobresale del ambiente en lo que reproduce un parlante de portátil:
  se mide por bandas de octava de 250 Hz a 8 kHz, en ventanas de 50 ms. Van
  de **+4 dB** (el tic de un deslizador) a **+28 dB** (la alarma); un clic,
  +19. La primera versión tenía el 63 % de la energía del ambiente bajo
  100 Hz, donde un portátil no llega, y un clic que era casi todo golpe
  grave: inaudible.

## La materia

Cinco capítulos, I–V = §3.1–§3.5 del apunte: **I** el espacio dual de un
espacio normado (Def 3.1, Teo 3.1, el bidual, la receta de normas duales y
su tabla), **II** Hahn–Banach y sus consecuencias (Lema 3.2.A, Teo 3.2, Cor
3.1–3.9, Lema de Minkowski, Teo 3.3), **III** topologías débiles (Def 3.3,
Prop 3.1–3.8, Teo 3.4–3.6, Banach–Alaoglu), **IV** espacios reflexivos (Lema
3.2–3.4, Goldstine, Teo 3.8–3.9, Milman–Pettis, Prop 3.9–3.10) y **V** la
representación de algunos duales (Teo 3.10–3.15 y la tabla resumen). Los
ejercicios del apunte van en su lugar, con enlace a su desarrollo.

Cada resultado es una caja con su rótulo en mono verde, el nombre al lado y
la fuente en gris; la ficha Hip. / Tesis / Símb. con los rótulos colgados
(como en los formularios); «Ojo» en rosa; y la demostración en un
`<details>` con pasos numerados y la justificación entre corchetes a la
derecha. Con un puntero fino, pasar sobre una referencia muestra su
enunciado en una tarjeta flotante.

## Las visualizaciones (`js/viz/`)

Cada figura es una «Nota de estudio · Visualización», va justo después del
resultado que ilustra y se monta cuando está a una pantalla de distancia
(`montarFiguras`, con IntersectionObserver). Las que tienen animación se
reproducen solas una vez al verlas enteras y se detienen si se toca un
control o salen de pantalla.

| Módulo | Figura (`id`) | Qué enseña |
|---|---|---|
| `normas.js` | `bolas-duales` | $B_p$, $B_q$ y el punto normante de $c$: $\|c\|_q=\max_{B_p}\langle c,x\rangle$ (Teo 3.11, Cor 3.2) |
| | `extension` | Las extensiones de igual norma son una cara de la bola dual: únicas en $\ell^2$, un segmento en $\ell^1$ (Y un eje) y en $\ell^\infty$ (Y la diagonal); el intervalo del Lema 3.2.A |
| | `distancia-dual` | $\operatorname{dist}(x_0,Y)$ como mínimo primal y como máximo dual (Cor 3.4, H1) |
| | `unif-convexo` | El módulo de convexidad $\delta(\varepsilon)$ de $B_p$: exacto en $p=2$, nulo en $p=1,\infty$ (H9, Teo 3.9) |
| `convexos.js` | `minkowski` | El funcional de Minkowski de un convexo, sus niveles y la cota $\|x\|/r$ |
| | `separacion` | Punto y convexo, dos convexos (banda del ancho de la distancia) y dónde falla (Cor 3.7–3.9) |
| `sucesiones.js` | `nucleos` | $\int_0^1\sin(n\pi t)x\to0$ con norma $2/\pi$; $\int_0^1nt^{n-1}x\to x(1)$ con $\|\psi_n-\delta_1\|_*=2$ (Ej 3.1.4) |
| | `tn` | $t^n$: acotada y con límite puntual discontinuo, así que ninguna subsucesión converge débil (H4) |
| | `mazur` | $e_n$ en $\ell^2$, $\ell^1$ y $c_0$, y las normas de sus promedios: $1/\sqrt N$, $1$, $1/N$ (Prop 3.2) |
| | `no-alcanza` | Funcionales que no alcanzan su norma: $\sum2^{-i}x_i$ en $c_0$ y $\int_0^{1/2}-\int_{1/2}^1$ en $C[0,1]$ (Teo 3.13) |
| `vecindad.js` | `vecindad-debil` | En $\mathbb R^3$, la vecindad débil de $k$ funcionales: losa, tubo, caja; contiene un subespacio de dimensión $3-k$ (Prop 3.3) |

**Cómo están hechas.** `viz/motor.js` es el pegamento (controles,
reproducir, arrastrar, tamaño); cada figura aporta `inicial()`, `controles`
y un `dibujar(estado, {w, h})` **puro** que devuelve una cadena SVG y las
lecturas. Se dibuja en píxeles, así que el texto no se encoge en el móvil.
Los modelos (la norma dual, las extensiones, la galga, el separador, los
núcleos, el poliedro de la vecindad…) son funciones puras exportadas, y la
prueba de figuras los coteja con el apunte. Uno con trampa: el ínfimo del
Lema 3.2.A, $\inf_\mu(\|\mu u+e\|-\mu\|u\|)$, no se alcanza en ningún $\mu$
finito (es la derivada direccional de la norma, el límite $\mu\to\infty$),
así que se calcula exacto en vez de buscarlo.

**Un color, un papel** (`css/figuras.css`): crema = el objeto que se
estudia; verde = lo que se calcula; menta = lo que el lector mueve; azul =
bolas y conjuntos; rosa = lo que falla.

**Añadir una figura**: el módulo con su objeto, registrarlo en
`viz/figuras.js`, el bloque `{ t: 'fig', fig, id, corto, titulo, uso, md }`
en `content/materia/` y correr las pruebas (la de contenido exige que cada
figura registrada se use una vez; la de figuras la ejercita entera). La
galería las muestra sueltas, a un ancho y en los estados que se quiera:
`galeria.html?f=nucleos&w=390&e=[{"n":12},{"nucleo":"concentra"}]`.

## Formulario, ejercicios y simulacros

**Formulario** (`content/formulario.js`): el legal de seis planas en 57
grupos —52 cajas con 62 consecuencias, cada una con su «[de qué]», y 19
marcadas ★—, con la plana y la columna de cada caja (los enlaces
`[[caja:…]]` las muestran). «Solo ★» deja los centrales; «Tapar» deja el
rótulo y las hipótesis para recitar la tesis (un clic destapa una caja).
Además, **Si piden → usa** (12 filas, con buscador) y el método de 5 pasos.

**Ejercicios** (`content/ejercicios.js`): 20 —cuatro por sección de la 3.1
a la 3.4, dos de la 3.5 y dos de pruebas pasadas (I1 2026-1 Ej 3, I2 2026-1
Ej 1)—. Los 13 de la guía (E1–E13) traen la capa guiada (Señal, Abro, Idea,
Ojo, Conexión, minutos). El desarrollo y el **compacto** —cómo se escribe en
la prueba, armado desde los pasos (`js/views/items.js`)— van plegados:
primero se intenta, después se mira.

**Simulacros** (`content/simulacros.js`): 6 pruebas de 3 problemas de 6
puntos, con puntos por parte y pauta (idea, partes, errores típicos, puntaje
sugerido). Del 1 al 3 con el formulario de estudio; del 4 al 6, solo con el
legal. «Comenzar (2 h)» pone `?t0=` en el hash: el reloj sobrevive a una
recarga y las pautas no se pintan hasta «Entregar», que destapa la pauta con
una autocorrección por partes y la nota estimada (escala 1–7 al 60 %).

## Memoria, Anki y lo demás

- **Memoria** (`content/memoria.js`): los 38 ejercicios y problemas en **7
  jugadas** —A Normar, B Representar, C Extender y anular, D Separar,
  E Débil y fuerte, F Acotar y compactar, G Reflexividad—, cada uno en una
  sola. Cada jugada trae mantra, señal, esqueleto,
  las fórmulas que conviene tener anotadas (con «cuándo»), cómo se
  encadenan, trampas y una **tarjeta de gol** por ejercicio (qué tener, la
  jugada, la línea que lo resuelve, el ojo y el compacto). Además el método,
  el mapa ejercicio × herramienta (15 herramientas) y 10 parentescos.
  «Tapar» es una clase en el DOM: no se guarda nada.
- **Anki** (`js/views/anki.js`): fichas de catálogo que giran. Tres mazos:
  todo, teoremas (rótulo → hipótesis y tesis) y enunciados (→ de dónde es y
  su jugada). «La sabía» la saca; «Otra vez» la devuelve tres cartas más
  atrás. Teclas: espacio da vuelta, ← otra vez, → la sabía. La ronda vive en
  el módulo mientras la pestaña está abierta; al recargar se baraja de cero.
- **Pronóstico** y **relámpago** (`content/guia.js`): la Parte I de la guía
  (evidencia, arquetipos, ranking, trampas) y 26 V/F con su porqué y su
  referencia, las 12 demostraciones que hay que saber sin formulario y el
  checklist de 7 antes de entregar.
- **Erratas** (`content/erratas.js`): E1–E4 de fondo, T1–T5 tipográficas y
  las diferencias menores. **Plan** (`content/plan.js`): un día por fila,
  con qué hacer si te atrasas. **Biblioteca**: los 4 PDF con su miniatura.

## Pruebas

`bash pruebas/probar.sh` corre cinco suites (en Linux; el motor es `node`):

- **probar_modulos.py** — estática: nada guarda estado, todo import existe,
  no hay `${` en los textos ni `\` en una cadena entre comillas (fuera de
  `String.raw` JavaScript se come la barra), toda clase que pinta el JS tiene
  CSS, todo lo enlazado desde `index.html` y los CSS existe, y con
  `import * as X` todo `X.algo` es un export de verdad (un `ui.voltaer()` no
  sonaría, sin avisar). (El motor solo entiende `export const/function/class`
  y `export default`: nada de `export { … }`.)
- **probar_contenido.py** — carga `content/` con `pruebas/motor.py` y exige
  el **canon** del §3 (Def 3.1, Teo 3.1–3.17, Cor 3.1–3.12, Prop 3.1–3.10 y
  Lema 3.1–3.4: 44 resultados) una vez y en orden; que todo `[[…]]`,
  `usa` y `ref` resuelva; que cada figura registrada se use una vez; que
  cada ejercicio y problema tenga su desarrollo y su gol, en **una** jugada;
  que los puntos sumen 6 por problema y 18 por simulacro; que cada caja
  apunte a un enunciado; los 26 V/F con respuesta y referencia; `$` y llaves
  cerradas, y **todo comando de TeX en una lista revisada** (uno nuevo hace
  fallar la prueba hasta que alguien lo mire).
- **probar_figuras.py** — las 11 figuras en dos capas: (1) **1392 dibujos**
  (estado inicial, cada extremo de cada control, cada opción y combinaciones
  al azar, a 320/390/640/900 px, más arrastres al azar): no revientan, no
  escriben `NaN`/`undefined`, el SVG cierra y toda clase existe en
  `figuras.css`; (2) **las matemáticas**: norma dual = máximo muestreado y
  punto normante en la esfera; extensiones únicas en $\ell^2$ y un segmento
  donde corresponde; el intervalo del Lema 3.2.A = la cara de la bola dual,
  cota de todos los $\mu$ y alcanzado en el límite; distancia primal = dual;
  $\delta(\varepsilon)$ entre el exacto y un paso del muestreo en $\ell^2$, $0$ en
  $\ell^1$ y $\ell^\infty$; galga homogénea, subaditiva, $1$ en el borde y
  $\le\|x\|/r$; la banda de separación del ancho de la distancia (contra
  fuerza bruta); $\int|\sin n\pi t|=2/\pi$, $\int\sin n\pi t$ y $\int nt^{n-1}t^k$
  contra sus fórmulas, el testigo de $\|\psi_n-\delta_1\|_*$ cerca de 2;
  Mazur exacto; $1-2^{-N}$ y $f(x_k)=1-1/k$; la vecindad débil contiene su
  núcleo, de dimensión $3-k$.
- **probar_sonido.py** — el sonido contra un `AudioContext` de mentira que
  apunta el grafo (de `probar_duna_sonido.py`): nada existe antes del primer
  gesto; buses, reverb y limitador en su sitio; el ambiente y cada uno de los
  30 efectos por su bus y contados; toda fuente con su stop; ninguna
  automatización inválida ni ganancia de señal > 1; el límite de voces; el
  silencio y el volumen; el dórico como su propio espejo y cada pareja como
  motivo y dual; **ninguna frecuencia fuera de Re dórico** (y las estrellas
  en su pentatónica); 9 acordes en 200 s, en el orden del colchón; medir no
  toca el sonido real; los tres estados del botón; y el aire de navegar
  cruza hacia donde se va.
- **navegador.cjs** — Chromium de verdad (Playwright 1.49.1 de la caché de
  npx): las 33 rutas sin errores de consola, sin `mjx-merror`, sin `$`
  sueltos ni `undefined`/`NaN`; **todo enlace interno** (≈280) lleva a algo
  que existe, con su ancla —cada página se carga una vez y ahí se buscan
  todas sus anclas; los `#/ref/` se resuelven con el mismo `REFS` del
  router—; las 11 figuras se montan al acercarse; las fuentes cargan; el
  reloj de un simulacro sobrevive a recargar y no deja ver pautas; el frente
  del Anki no delata la respuesta; el buscador de «Si piden» filtra; el
  relámpago corrige; la cabecera cabe de 1440 a 360 px; el **sonido**: nada
  antes del primer gesto, el primero despierta audio y ambiente, el botón y
  la tecla S pasan por sus tres estados, usar la página de verdad (pestañas,
  Anki, índice, tema, relámpago, un desplegable, una figura) hace sonar lo
  que debe, y los niveles medidos caen en su sitio (nada recorta, ambiente
  entre −38 y −29 dBFS, cada efecto ≥ +3 dB sobre él y la alarma lo que más);
  y a **390 px**, con todo lo plegado abierto, ninguna pantalla desborda.
  `--rapido` se salta esto último.

`pruebas/motor.py` ordena los módulos solo, siguiendo los imports: no hay
una lista a mano que actualizar.

## Publicar

`git push` a `main` y Cloudflare Pages vuelve a publicar solo (`bash
build.sh` → `dist/`, sin `pruebas/` ni `herramientas/`). El detalle, y cómo
comparar lo publicado con `dist/` archivo por archivo, en `DESPLIEGUE.md`.
