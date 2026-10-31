/* ============================================================
   content/guia.js — lo de la guía que no es ni ejercicio ni simulacro

   De interr_3/guia/g1_profe.tex (Parte I: qué puede preguntar el profe)
   y g6_final.tex (Parte V: test relámpago, demostraciones que hay que
   saber sin formulario y checklist). El ítem 24 del test relámpago traía
   dos afirmaciones con respuestas distintas: aquí son el 24 y el 25.
   ============================================================ */

const r = String.raw;

export const EVIDENCIA = [
  {
    que: r`**I2 2026-2, P1**: $T\in\LC(X,Y)$ sobre, con la propiedad de subsucesiones de un compacto. (a) $\bB_Y(0,r)\subseteq T(B_X)$; (b) $\bB_Y(0,r)$ secuencialmente compacta; (c) $\dim Y<\infty$.`,
    leccion: r`**Teoría guiada**: dos teoremas grandes (aplicación abierta $+$ Riesz) encadenados en 3 pasos que van de lo fácil a la conclusión.`
  },
  {
    que: r`**I2 2026-2, P2**: $T_nx=\sum_{k=1}^n(-1)^kx(\frac kn)$ en $C[0,1]$. (a) $\nm{T_n}$; (b) $\exists x$ con $\sup|T_nx|=\infty$.`,
    leccion: r`**Cálculo concreto**: norma de un funcional (cota $+$ extremal poligonal) y luego un teorema grande (PCU) por contradicción.`
  },
  {
    que: r`**I2 2026-2, P3**: $T$ lineal, $F_m=\{|Tx|\le m\}$; $X=\bigcup F_m$; Baire; si $F_m$ es cerrado, $T$ es continuo.`,
    leccion: r`**Estructural**: conjuntos definidos por el funcional, Baire, continuidad de funcionales. Es el germen del Cor 3.6.`
  },
  {
    que: r`**I1 2026-2** (pauta): P1 Hausdorff $\sii$ límites únicos (teorema del programa); P2 Tikhonov $\to$ lógica $\to$ *scheduling*; P3 $C(\R^d)$ metrizable.`,
    leccion: r`Pide **demostrar teoremas del programa** y tiene un problema **aplicado/modelamiento** (el profe es de optimización).`
  },
  {
    que: r`**I2 2026-1** (otro semestre): Ej 1 «$F$ denso $\sii$ $f|_F=0\imp f=0$» (Hahn–Banach).`,
    leccion: r`Una consecuencia directa de HB es pregunta de prueba: hoy es el **Cor 3.5**.`
  },
  {
    que: r`**Ayudantías 9–10**: $X^*$ sep. $\imp X$ sep.; $(\ell^1)^*\iso\ell^\infty$, $(\ell^\infty)^*\ncong\ell^1$; límites de Banach; distancia dual; convexos $=\bigcap$ semiespacios.`,
    leccion: r`Lo que el ayudante preparó para la I3. Ojo: lo hecho en ayudantía suele volver *con una vuelta* (otra sucesión, otro espacio, otra parte (c)).`
  }
];

export const ARQUETIPOS = [
  {
    id: 'P1',
    nombre: 'Teoría guiada',
    md: r`Se demuestra un teorema del apunte (o uno que el apunte deja como «Ejercicio») en tres escalones. Candidatos: Teo 3.13 ($\cz^*\iso\ell^1$), Prop 3.6–3.7, Cor 3.10–3.12, Prop 3.10, Helly $\to$ Goldstine $\to$ Kakutani, Minkowski $\to$ HB geométrico, A9.1 $\to$ H6, Milman–Pettis.`,
    cajas: r`[[caja:teo-3.13|T 3.13]], [[caja:prop-3.6|P 3.6]], [[caja:prop-3.10|P 3.10]], [[caja:lema-3.3|Goldstine]], [[caja:teo-3.3|T 3.3]], [[caja:h6|H6]]`
  },
  {
    id: 'P2',
    nombre: 'Cálculo concreto',
    md: r`Calcular $\nmd{x^*}$ (cota $+$ extremal), decidir si se alcanza y usar un teorema grande: PCU/Banach–Steinhaus, James/Kakutani o dualidad. Candidatos: variantes del Ej 3.1.4 ($\int\rho_nx$ con $\rho_n$ que oscila o se concentra), distancias a hiperplanos (H1), $e_n$ y $t^n$ (H4), $\delta_t$, sumas $\sum a_kx(t_k)$.`,
    cajas: r`[[caja:teo-3.1|T 3.1 (receta)]], [[caja:h1|H1]], [[caja:h4|H4]], [[caja:h7|H7]]`
  },
  {
    id: 'P3',
    nombre: 'Estructural o aplicado',
    md: r`Conjuntos y topología débil (adherencia débil, convexos cerrados, Mazur), continuidad de funcionales y operadores (Cor 3.6, H3), o un problema **aplicado** de optimización: existencia de mínimos, mejor aproximación, Farkas o separación, límites de Banach.`,
    cajas: r`[[caja:prop-3.2|P 3.2]], [[caja:prop-3.3|P 3.3]], [[caja:h2|H2]], [[caja:ejs-3.4|Minimización]], [[caja:prop-a10.2|Farkas]]`
  }
];

export const RANKING = [
  {
    nivel: 'Muy probable',
    items: [
      r`Demostrar algo que el apunte deja como «Ejercicio»: Teo 3.13 ($\cz^*\iso\ell^1$), Prop 3.4–3.7, recíproca del Cor 3.10, Cor 3.11, Teo 3.11, Ej 3.3.5/3.3.6/3.3.10.`,
      r`Una norma dual concreta $+$ un teorema (PCU, criterio de B–S, H7), al estilo de la P2 de la I2.`,
      'Una consecuencia de HB en tres pasos: Cor 3.4–3.6, H1, A9.1.'
    ]
  },
  {
    nivel: 'Probable',
    items: [
      r`Aplicado de optimización: Ej 3.4.2 (mínimo), mejor aproximación, Farkas, límites de Banach con otra sublineal.`,
      r`Hechos de topología débil: esfera, Mazur, $e_n$, $t^n$, Schur.`,
      r`Reflexividad: Prop 3.10, Cor 3.12, «$X$ no es reflexivo porque…».`
    ]
  },
  {
    nivel: 'Posible',
    items: [
      r`Helly/Goldstine/Kakutani guiado; Milman–Pettis y Prop 3.9; Alaoglu con Tikhonov; Lema 3.1 y Teo 3.4; Mazur–Ulam; $(\ell^\infty)^*\iso\Mc(\N)$.`
    ]
  }
];

export const TRAMPAS = [
  r`**Sucesiones vs. redes.** La topología débil *no* se describe con sucesiones. Para «débil cerrado» o «débil compacto» en general hay que usar redes, o un teorema: Mazur (convexos), Kakutani, Eberlein–Šmulian.`,
  r`**$\nm{x_n}=1$ y $x_n\wto x$ no da $\nm x=1$**: solo $\nm x\le\liminf\nm{x_n}$. La esfera no es débil cerrada.`,
  r`**Completitud**: la Prop 3.7 (acotación de $x^*_n\wsto x^*$) y la recíproca del Cor 3.10 necesitan $X$ *Banach* (PCU en $X$). La Prop 3.6 no lo necesita (PCU en $X^*$).`,
  r`**Cor 3.4 necesita $Y$ cerrado.** Si no lo es, se aplica a $\Adh Y$.`,
  r`**Separación estricta** (Cor 3.9): los dos convexos cerrados y uno compacto. El apunte omite «cerrados».`,
  r`**Reflexividad** exige la $J$ *canónica*. Para «$\ell^p$ es reflexivo» no basta $(\ell^p)^{**}\iso\ell^p$: hay que ver que la identificación es $J$.`,
  r`**Débil* vs. débil en $X^*$**: $e_n\wsto0$ en $\ell^1=\cz^*$ pero no débil. Mazur vale para la débil, no para la débil* (Ej 3.3.5).`,
  r`**Ej 3.4.1 del apunte es falso**: en un dual no basta continuidad fuerte para tener mínimo; hace falta s.c.i. débil* (o reflexividad).`,
  r`**Normas duales**: el extremal «signo del núcleo» casi nunca es admisible (no es continuo, no está en $\cz$). Hay que aproximarlo y escribir el $\eps$.`,
  r`**Escalares reales**: en el curso todo es sobre $\R$; no hace falta la versión compleja de HB.`
];

export const RELAMPAGO = [
  { n: 1, md: r`Si $X$ es normado (no Banach), $X^*$ es Banach.`, v: 'V', por: r`Teo 3.1: $\R$ es completo` },
  {
    n: 2,
    md: r`En un normado de dimensión infinita todo funcional lineal es continuo.`,
    v: 'F',
    por: 'Ej 3.1.1: base de Hamel'
  },
  {
    n: 3,
    md: r`Si $\ell\ne0$ es lineal y $\Ker\ell$ es denso, entonces $\ell$ es discontinuo.`,
    v: 'V',
    por: r`si fuera continuo, $\Ker\ell$ sería cerrado y denso, es decir $X$, y $\ell=0$; Cor 3.6`
  },
  {
    n: 4,
    md: 'La extensión de Hahn–Banach con igual norma es única.',
    v: 'F',
    por: r`$(\R^2,\nm\cdot_1)$: $a+cb$, $|c|\le1$`
  },
  {
    n: 5,
    md: r`$\nm x=\max_{\nmd{x^*}\le1}x^*(x)$ y $\nmd{x^*}=\max_{\nm x\le1}x^*(x)$.`,
    v: 'F',
    por: r`la primera es un máximo (Cor 3.3); la segunda es solo un sup ($\sum2^{-i}x_i$ en $\cz$, H7).`
  },
  {
    n: 6,
    md: r`Si $Y$ es un subespacio (no necesariamente cerrado) y $x_0\notin\Adh Y$, hay $x^*$ nulo en $Y$ con $x^*(x_0)=1$.`,
    v: 'V',
    por: r`Cor 3.4 aplicado a $\Adh Y$, que es cerrado`
  },
  {
    n: 7,
    md: r`Dos convexos disjuntos de un normado siempre se separan por un hiperplano cerrado.`,
    v: 'F',
    por: r`hace falta interior no vacío (Cor 3.7) o cerrado $+$ compacto (Cor 3.9). Ejemplo: $C_1=\coo$, denso en $\ell^2$, y $C_2=\{x_0\}$ con $x_0\notin\coo$. Un $x^*$ acotado superiormente en el subespacio $\coo$ es nulo en $\coo$, luego $x^*=0$.`
  },
  {
    n: 8,
    md: r`En dimensión infinita, la bola unitaria abierta es débilmente abierta.`,
    v: 'F',
    por: 'P 3.3: los abiertos débiles no vacíos contienen rectas'
  },
  {
    n: 9,
    md: r`Si $x_n\wto x$, entonces $\nm{x_n}\to\nm x$.`,
    v: 'F',
    por: r`$e_n\wto0$ en $\ell^2$; solo $\nm x\le\liminf\nm{x_n}$`
  },
  { n: 10, md: r`Todo convexo cerrado de $X$ es débilmente cerrado.`, v: 'V', por: 'Mazur, P 3.2(a)' },
  {
    n: 11,
    md: r`Todo convexo cerrado de $X^*$ es débil* cerrado.`,
    v: 'F',
    por: r`Ej 3.3.5: la bola de $\cz$ dentro de $\ell^\infty$`
  },
  {
    n: 12,
    md: r`Si $x_n^*\wsto x^*$ (con $X$ solo normado), $(x_n^*)$ es acotada.`,
    v: 'F',
    por: r`$\coo$ con $\nm\cdot_2$ y $x_n^*=n\,e_n^*$; sí es verdad si $X$ es Banach, P 3.7`
  },
  {
    n: 13,
    md: r`Si $x_n\wto x$ (con $X$ solo normado), $(x_n)$ es acotada.`,
    v: 'V',
    por: r`P 3.6: PCU en el Banach $X^*$`
  },
  { n: 14, md: r`$\Bs$ es débil* compacta para todo normado $X$.`, v: 'V', por: 'Banach–Alaoglu' },
  {
    n: 15,
    md: r`$B$ es débilmente compacta para todo Banach $X$.`,
    v: 'F',
    por: r`Kakutani: sii $X$ es reflexivo; falla en $\cz$, $\ell^1$, $C[0,1]$`
  },
  {
    n: 16,
    md: r`Si $X$ es separable, toda sucesión acotada de $X^*$ tiene una subsucesión débil* convergente.`,
    v: 'V',
    por: r`P 3.8 $+$ Alaoglu`
  },
  {
    n: 17,
    md: r`Si $X$ es separable, $X^*$ es separable.`,
    v: 'F',
    por: r`$\ell^1$ es separable y $(\ell^1)^*=\ell^\infty$ no). El recíproco es verdadero (A9.1`
  },
  {
    n: 18,
    md: r`Si $X$ es isométricamente isomorfo a $X^{**}$, $X$ es reflexivo.`,
    v: 'F',
    por: r`el espacio de James: hace falta que la $J$ *canónica* sea sobre`
  },
  { n: 19, md: 'Todo subespacio cerrado de un reflexivo es reflexivo.', v: 'V', por: 'Cor 3.12' },
  {
    n: 20,
    md: r`En $\ell^1$ la topología débil coincide con la de la norma.`,
    v: 'F',
    por: r`dimensión infinita: los abiertos débiles no son acotados), aunque las *sucesiones* débiles convergen en norma (Schur`
  },
  {
    n: 21,
    md: r`En $\ell^1$ toda sucesión débilmente convergente converge en norma.`,
    v: 'V',
    por: 'Schur, Ej 3.3.10'
  },
  {
    n: 22,
    md: r`En un dual $X^*$, una $f$ convexa, fuertemente continua y con un subnivel no vacío y acotado alcanza su mínimo.`,
    v: 'F',
    por: r`Ej 3.4.1, errata: contraejemplo en $\cz^*\iso\ell^1$; hace falta s.c.i. débil*`
  },
  {
    n: 23,
    md: 'Todo espacio de Hilbert es reflexivo.',
    v: 'V',
    por: r`paralelogramo $\imp$ uniformemente convexo $\imp$ Milman–Pettis`
  },
  {
    n: 24,
    md: r`$e_n\wto0$ en $\cz$.`,
    v: 'V',
    por: r`$\cz^*\iso\ell^1$: para $y\in\ell^1$, $\langle y,e_n\rangle=y_n\to0$ (H4).`
  },
  {
    n: 25,
    md: r`$t^n$ converge débilmente en $C[0,1]$.`,
    v: 'F',
    por: r`evaluando con $\delta_t$, el límite débil tendría que ser el límite puntual $\uno_{\{1\}}$, que no es continuo (H4).`
  },
  {
    n: 26,
    md: r`Para $M$ cerrado, $\dist(x_0,M)$ siempre se alcanza en algún punto de $M$.`,
    v: 'F',
    por: r`$\Ker\big(\int_0^{1/2}-\int_{1/2}^1\big)$ en $C[0,1]$ (H1). La versión dual ($\max$ sobre $\ann M\cap\Bs$) sí se alcanza siempre.`
  }
];

export const DEMOSTRACIONES = [
  r`**HB, un paso** (Lema 3.2.A): $c\in[\sup\frac{\ell(x')-f(x'-se)}s,\inf\frac{f(x+te)-\ell(x)}t]$, no vacío por $\frac{tx'+sx}{s+t}=\frac t{s+t}(x'-se)+\frac s{s+t}(x+te)$.`,
  r`**Cor 3.4**: $\ell_0(y+tx_0)=t$ en $Y\oplus\R x_0$, $\nm{y+tx_0}\ge|t|d$, extender.`,
  r`**Cor 3.6**: $\ell(x_0)=1$; $x^*$ del Cor 3.4; $\ell(x)x_0-x\in\Ker\ell\imp\ell=x^*$.`,
  r`**Minkowski $\to$ HB geométrico**: $p(x)\le\nm x/r$, sublineal, $C=\{p<1\}$; $\ell_0(tx_0)=tp(x_0)$, extender bajo $p$.`,
  r`**A9.1**: $x_n^*(x_n)\ge\frac12\nmd{x_n^*}$; $x^*\perp M$ de norma $1$ y la desigualdad con $\frac13$.`,
  r`**P 3.6(a)**: $\delta_{x_n}$ puntualmente acotadas en el Banach $X^*$, PCU, $\nmdd{\delta_x}=\nm x$; s.c.i. con un normante.`,
  r`**Alaoglu**: $\Phi(x^*)=(x^*(x))_x$ en $\prod[-\nm x,\nm x]$; la imagen es cerrada por las relaciones de linealidad.`,
  r`**Goldstine vía Helly**: $\alpha_i=x^{**}(x_i^*)$ cumple $\langle\alpha,z\rangle\le\nmd{\sum z_ix_i^*}$; Helly separando en $\R^d$.`,
  r`**Kakutani**: ($\imp$) $J^{-1}$ débil*–débil continua y Alaoglu; ($\pmi$) $J(B)$ compacto, luego cerrado, y denso.`,
  r`**Teo 3.13** ($\cz^*\iso\ell^1$): extremal $\sum_{i\le n}\sgn(y_i)e_i$; $\sup_{i>n}|x_i|\to0$.`,
  r`**Ej 3.4.2** (mínimo en un reflexivo): subnivel débil compacto (Kakutani $+$ Mazur), $f$ s.c.i. débil, PIF o subsucesión débil.`,
  r`**H1(b)** ($\dist$ a $\Ker f$): $|f(x_0)|\le\nmd f\nm{x_0-y}$; $y=x_0-\frac{f(x_0)}{f(z)}z$ con $z$ casi normante.`
];

export const CHECKLIST = [
  r`¿Escribí las hipótesis del teorema que uso, verificadas con los datos (cerrado, convexo, Banach, separable, reflexivo)?`,
  r`¿Dónde usé la completitud? ¿En $X$ o en $X^*$? (P 3.6 vs. P 3.7.)`,
  r`¿Débil o débil*? ¿Probé contra todos los $x^*\in X^*$ o contra todos los $x\in X$?`,
  r`¿Argumenté con *sucesiones* algo que exige *redes* (adherencia o compacidad débil)?`,
  r`En una norma dual: ¿están las dos mitades, cota y extremal *admisible* con su $\eps$?`,
  '¿Cité cada paso con su rótulo (Cor 3.4, P 3.2, Kakutani…)?',
  r`¿Respondí la pregunta final de la parte (c), la de «concluya» o «¿converge?»?`
];
