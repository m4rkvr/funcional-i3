/* ============================================================
   content/enunciados.js — los 43 enunciados, una sola vez

   Traducidos de interr_3/contenido_I3.tex (\SetR{ID}{campo}{…}), que es
   la fuente que comparten el apunte mejorado y los dos formularios en
   LaTeX. Aquí los leen la materia, el formulario, las tarjetas flotantes
   y el Anki: el mismo texto en todas partes, como \GetR allá.

   Numeración = la del apunte del profesor. Los campos son los de los
   formularios del usuario: `hip`, `tes`, `sim` (el enunciado en símbolos,
   listo para copiar), `ojo` (la hipótesis que el apunte omite: errata
   corregida) y `def` en las dos cajas de definiciones. `ref` es la
   referencia a Conway (página del libro; en el PDF, +14).
   ============================================================ */

const r = String.raw;

export const ENUNCIADOS = [
  {
    id: 'def-dual',
    clave: 'D3.1',
    kind: 'definicion',
    rotulo: 'Definiciones §3.1',
    num: null,
    nombre: 'Dual, bidual, reflexivo',
    ref: 'Conway III.5',
    def: r`**Dual** $X^*=\LC(X,\R)$, $\nmd{x^*}=\sup_{\nm x\le1}|x^*(x)|=\sup_{\nm x\le1}x^*(x)=\sup_{x\ne0}\frac{|x^*(x)|}{\nm x}$, $|x^*(x)|\le\nmd{x^*}\nm x$.

**Dual algebraico** $X'\supseteq X^*$ (todos los lineales); $X'=X^*$ sii $\dim X<\infty$ [Ej 3.1.1].

**Bidual** $X^{**}=(X^*)^*$; $\delta_x(x^*)=x^*(x)$, $J:X\to X^{**}$, $J(x)=\delta_x$, lineal con $\nmdd{\delta_x}\le\nm x$ (es $=$: Cor 3.3).

**Reflexivo**: $J(X)=X^{**}$ con la $J$ *canónica* (no basta otra biyección isométrica: espacio de James). Reflexivo $\imp$ Banach.

**$X\iso Y$**: existe $\Psi:X\to Y$ lineal, biyectiva e isométrica. Reflexividad, separabilidad y completitud pasan por $\iso$.`
  },
  {
    id: 'teo-3.1',
    clave: 'T3.1',
    kind: 'teorema',
    rotulo: 'Teorema 3.1',
    num: '3.1',
    nombre: 'El dual es Banach',
    ref: 'Conway III.5.4',
    hip: r`$X$ normado (no necesariamente completo).`,
    tes: r`El dual $(X^*,\nmd\cdot)$ es un espacio de Banach.`,
    sim: r`$X$ normado $\imp$ $X^*=\LC(X,\R)$ completo (Teo 2.2 con $Y=\R$ completo).`
  },
  {
    id: 'teo-3.2',
    clave: 'T3.2',
    kind: 'teorema',
    rotulo: 'Teorema 3.2',
    num: '3.2',
    nombre: 'Hahn–Banach analítico',
    ref: 'Conway III.6.2',
    hip: r`$E$ e.v. real; $f:E\to\R$ convexa; $E_0\subseteq E$ subespacio; $\ell_0:E_0\to\R$ lineal con $\ell_0\le f$ en $E_0$.`,
    tes: r`$\ell_0$ se extiende a un funcional lineal en todo $E$ que sigue dominado por $f$. (No hay normas ni continuidad: álgebra $+$ Zorn.)`,
    sim: r`$\ell_0\le f|_{E_0}$ $\imp$ $\exists\,\ell:E\to\R$ lineal: $\ell|_{E_0}=\ell_0$, $\ell(x)\le f(x)\ \forall x\in E$.`
  },
  {
    id: 'cor-3.1',
    clave: 'C3.1',
    kind: 'corolario',
    rotulo: 'Corolario 3.1',
    num: '3.1',
    nombre: 'Extensión con igual norma',
    ref: 'Conway III.6.5',
    hip: r`$X$ normado; $Y\subseteq X$ subespacio (cualquiera); $\ell_0\in Y^*$.`,
    tes: r`$\ell_0$ tiene una extensión continua a todo $X$ con la misma norma.`,
    sim: r`$\ell_0\in\LC(Y,\R)\imp\exists\,\ell\in X^*$: $\ell|_Y=\ell_0$, $\nmd\ell=\nm{\ell_0}_{Y^*}$.`
  },
  {
    id: 'cor-3.2',
    clave: 'C3.2',
    kind: 'corolario',
    rotulo: 'Corolario 3.2',
    num: '3.2',
    nombre: r`Funcional normante; $X^*$ separa puntos`,
    ref: 'Conway III.6.7',
    hip: r`$X$ normado, $X\ne\{0\}$.`,
    tes: r`(a) Cada $x_0$ tiene un funcional de norma $1$ que alcanza $\nm{x_0}$. (b) Dos puntos distintos se distinguen con algún $x^*$.`,
    sim: r`(a) $\forall x_0\ \exists x^*\in X^*$: $\nmd{x^*}=1$, $x^*(x_0)=\nm{x_0}$. \
(b) $x^*(x)=x^*(y)\ \forall x^*\in X^*\imp x=y$.`
  },
  {
    id: 'cor-3.3',
    clave: 'C3.3',
    kind: 'corolario',
    rotulo: 'Corolario 3.3',
    num: '3.3',
    nombre: r`$J$ es una isometría`,
    ref: 'Conway III.6.7',
    hip: r`$X$ normado.`,
    tes: r`La norma de $x$ se calcula con funcionales de norma $\le1$ y el sup se *alcanza*; por eso $J$ es isometría lineal y $X\iso J(X)\subseteq X^{**}$.`,
    sim: r`$\nm x=\max_{\nmd{x^*}\le1}|x^*(x)|=\nmdd{\delta_x}$ $\forall x$. (Dual: $\nmd{x^*}=\sup_{\nm x\le1}|x^*(x)|$ puede *no* alcanzarse.)`
  },
  {
    id: 'cor-3.4',
    clave: 'C3.4',
    kind: 'corolario',
    rotulo: 'Corolario 3.4',
    num: '3.4',
    nombre: 'Funcional que anula un subespacio cerrado',
    ref: 'Conway III.6.8 · A10.1',
    hip: r`$X$ normado; $Y\subseteq X$ subespacio **cerrado**; $x_0\notin Y$, $d=\dist(x_0,Y)>0$.`,
    tes: r`Hay $x^*\in X^*$ que vale $1$ en $x_0$ y se anula en $Y$, y se puede tomar con norma $1/d$. Normalizado: $T=d\,x^*$ cumple $\nm T=1$, $T|_Y=0$, $T(x_0)=d$.`,
    sim: r`$Y=\Adh Y$, $x_0\notin Y\imp\exists x^*\in X^*$: $x^*|_Y=0$, $x^*(x_0)=1$, $\nmd{x^*}=1/\dist(x_0,Y)$.`
  },
  {
    id: 'cor-3.5',
    clave: 'C3.5',
    kind: 'corolario',
    rotulo: 'Corolario 3.5',
    num: '3.5',
    nombre: 'Criterio de densidad',
    ref: 'Conway III.6.14',
    hip: r`$Y\subseteq X$ subespacio tal que todo $x^*\in X^*$ que se anula en $Y$ es nulo.`,
    tes: r`$Y$ es denso en $X$. (Recíproco: si $Y$ es denso, $x^*|_Y=0\imp x^*=0$ por continuidad.)`,
    sim: r`$\ann Y=\{0\}\sii\Adh Y=X$, donde $\ann Y=\{x^*\in X^*:x^*|_Y=0\}$.`
  },
  {
    id: 'cor-3.6',
    clave: 'C3.6',
    kind: 'corolario',
    rotulo: 'Corolario 3.6',
    num: '3.6',
    nombre: r`Continuidad $\sii$ núcleo cerrado`,
    ref: 'Conway III.5.2–5.3',
    hip: r`$X$ normado; $\ell:X\to\R$ lineal.`,
    tes: r`$\ell$ es continua sii $\Ker\ell$ es cerrado. Si $\ell\ne0$, todo hiperplano $\{\ell=\alpha\}$ es cerrado (si $\ell\in X^*$) o denso (si $\ell\notin X^*$).`,
    sim: r`$\ell\in X^*\sii\Ker\ell=\Adh\Ker\ell$; $\ell\notin X^*\sii\Adh\Ker\ell=X$.`
  },
  {
    id: 'lema-minkowski',
    clave: 'LM',
    kind: 'lema',
    rotulo: 'Lema',
    num: null,
    nombre: 'Funcional de Minkowski',
    ref: 'prueba del Teo 3.3',
    hip: r`$C$ convexo con $B(0,r)\subseteq C$; $p(x)=\inf\{t>0:x\in tC\}$.`,
    tes: r`$p$ es finita, sublineal y Lipschitz, y describe $C$ por niveles.`,
    sim: r`(i) $0\le p(x)\le\nm x/r$; (ii) $p(\lambda x)=\lambda p(x)$ ($\lambda\ge0$), $p(x+y)\le p(x)+p(y)$; (iii) $\{p<1\}\subseteq C\subseteq\{p\le1\}$, y $C=\{p<1\}$ si $C$ es abierto; (iv) $|p(x)-p(y)|\le\nm{x-y}/r$.`
  },
  {
    id: 'teo-3.3',
    clave: 'T3.3',
    kind: 'teorema',
    rotulo: 'Teorema 3.3',
    num: '3.3',
    nombre: 'Hahn–Banach geométrico',
    ref: 'Conway IV.3.3, IV.3.7',
    hip: r`$X$ normado; $C\subseteq X$ convexo con $\Int C\ne\emptyset$; $x_0\notin C$.`,
    tes: r`Un hiperplano cerrado deja a $C$ de un lado y a $x_0$ del otro: hay $x^*\ne0$ con $x^*\le x^*(x_0)$ sobre $C$, con desigualdad estricta si $C$ es abierto.`,
    sim: r`$C$ convexo, $\Int C\ne\emptyset$, $x_0\notin C\imp\exists x^*\in X^*\setminus\{0\}$: $x^*(x)\le x^*(x_0)$ $\forall x\in C$ ($<$ si $C$ abierto).`
  },
  {
    id: 'cor-3.7',
    clave: 'C3.7',
    kind: 'corolario',
    rotulo: 'Corolario 3.7',
    num: '3.7',
    nombre: 'Separación de convexos',
    ref: 'Conway IV.3.7',
    hip: r`$C_1,C_2$ convexos disjuntos; $\Int C_1\ne\emptyset$.`,
    tes: r`Un hiperplano cerrado $\{x^*=\alpha\}$ los separa; la desigualdad es estricta en $\Int C_1$ (en todo $C_1$ si $C_1$ es abierto).`,
    sim: r`$\exists x^*\ne0,\ \alpha$: $x^*(x_1)\le\alpha\le x^*(x_2)$ $\forall x_1\in C_1,\ x_2\in C_2$, y $x^*(x_1)<\alpha$ si $x_1\in\Int C_1$.`,
    ojo: r`El apunte pone «$<$» en todo $C_1$: falla si $C_1$ no es abierto ($C_1=\{a\le0\}$, $C_2=\{a>0\}$ en $\R^2$).`
  },
  {
    id: 'cor-3.8',
    clave: 'C3.8',
    kind: 'corolario',
    rotulo: 'Corolario 3.8',
    num: '3.8',
    nombre: 'Punto vs. convexo cerrado',
    ref: 'Conway IV.3.10',
    hip: r`$C\ne\emptyset$ convexo cerrado; $x_0\notin C$.`,
    tes: r`$x_0$ se separa estrictamente de $C$ por un hiperplano cerrado.`,
    sim: r`$\exists x^*\in X^*\setminus\{0\},\ \alpha$: $x^*(x_0)<\alpha\le x^*(x)$ $\forall x\in C$.`
  },
  {
    id: 'cor-3.9',
    clave: 'C3.9',
    kind: 'corolario',
    rotulo: 'Corolario 3.9',
    num: '3.9',
    nombre: 'Separación estricta',
    ref: 'Conway IV.3.9',
    hip: r`$C_1,C_2$ convexos **cerrados** disjuntos, uno de ellos compacto.`,
    tes: r`Se separan estrictamente: cabe una banda abierta entre ellos.`,
    sim: r`$\exists x^*\in X^*,\ \alpha<\beta$: $x^*(x_1)\le\alpha<\beta\le x^*(x_2)$ $\forall x_1\in C_1,\ x_2\in C_2$.`,
    ojo: r`El apunte omite «cerrados»: $\{0\}$ y $B(x,1)$ con $\nm x=1$ son convexos disjuntos y no se separan estrictamente.`
  },
  {
    id: 'prop-a10.2',
    clave: 'A10.2',
    kind: 'proposicion',
    rotulo: 'Proposición (A10.2)',
    num: 'A10.2',
    nombre: 'Convexos cerrados por semiespacios',
    ref: 'Ayudantía 10 P2 · Conway IV.3.11',
    hip: r`$X$ normado; $C\subseteq X$ no vacío.`,
    tes: r`$C$ es convexo y cerrado sii es intersección de semiespacios cerrados.`,
    sim: r`$C=\Adh C$ convexo $\sii C=\bigcap_{i\in I}\{x:T_i(x)\le\alpha_i\}$, $T_i\in X^*$, $\alpha_i\in\R$.`
  },
  {
    id: 'def-3.1',
    clave: 'D3.3',
    kind: 'definicion',
    rotulo: 'Definición 3.1',
    num: '3.1',
    nombre: r`Topologías débil y débil*`,
    ref: 'Conway V.1',
    def: r`**Débil** $\sxd$: la menos fina que hace continuos todos los $x^*\in X^*$. **Débil*** $\sdx$ (en $X^*$): la menos fina que hace continuas las $\delta_x$, $x\in X$.

$\sxd\subseteq\mathcal T_{\nm\cdot}$; $\sdx\subseteq\sdd\subseteq\mathcal T_{\nmd\cdot}$ (iguales sii $X$ reflexivo). Cerrado débil $\imp$ cerrado; abierto débil $\imp$ abierto.

**Vecindades básicas:** $\{x:|x_i^*(x-x_0)|<\eps,\ i=1..d\}$ y $\{x^*:|(x^*-x_0^*)(x_i)|<\eps,\ i=1..d\}$.

**Redes:** $x_\alpha\wto x\sii x^*(x_\alpha)\to x^*(x)\ \forall x^*\in X^*$; $x^*_\alpha\wsto x^*\sii x^*_\alpha(x)\to x^*(x)\ \forall x\in X$ (puntual).

$A$ débil cerrado $\sii$ contiene el límite de toda *red* débil convergente de $A$ (las sucesiones no bastan). En $\dim X<\infty$: débil $=$ fuerte.`
  },
  {
    id: 'prop-3.1',
    clave: 'P3.1',
    kind: 'proposicion',
    rotulo: 'Proposición 3.1',
    num: '3.1',
    nombre: 'Son Hausdorff',
    ref: 'Conway V.1',
    hip: r`$X$ normado.`,
    tes: r`$\sxd$ y $\sdx$ son Hausdorff: los límites débiles y débil* son únicos.`,
    sim: r`$x\ne y\imp\exists x^*,\alpha$: $x^*(x)<\alpha<x^*(y)$; $x^*\ne y^*\imp\exists x_0,\alpha$: $x^*(x_0)<\alpha<y^*(x_0)$.`
  },
  {
    id: 'prop-3.2',
    clave: 'P3.2',
    kind: 'proposicion',
    rotulo: 'Proposición 3.2',
    num: '3.2',
    nombre: r`Mazur: convexo cerrado $\imp$ débil cerrado`,
    ref: 'Conway V.1.4–1.5',
    hip: r`$X$ normado.`,
    tes: r`(a) Todo convexo cerrado en norma es débil cerrado (para convexos: cerrado $\sii$ débil cerrado). (b) $\Bs$ es débil* cerrada.`,
    sim: r`(a) $C$ convexo $\imp\Adh C=\Adh^{\sxd}C$. (b) $\Bs=\bigcap_{\nm x\le1}\{x^*:|x^*(x)|\le1\}$ es $\sdx$-cerrada.`,
    ojo: r`(b) no vale para cualquier convexo cerrado de $X^*$: Ej 3.3.5.`
  },
  {
    id: 'prop-3.3',
    clave: 'P3.3',
    kind: 'proposicion',
    rotulo: 'Proposición 3.3',
    num: '3.3',
    nombre: 'Abiertos débiles no acotados',
    ref: 'Conway V.1',
    hip: r`$X$ normado de dimensión infinita.`,
    tes: r`Todo abierto débil (débil*) no vacío contiene una recta, luego no es acotado. La bola abierta no es abierta débil y la adherencia débil de la esfera es la bola cerrada.`,
    sim: r`$\emptyset\ne U\in\sxd\imp\exists x_0,\ z\ne0$: $x_0+\R z\subseteq U$, con $z\in\bigcap_{i\le d}\Ker x_i^*\ne\{0\}$. $\Adh^{\sxd}\{\nm x=1\}=B$; ídem débil* en $X^*$.`
  },
  {
    id: 'prop-3.4',
    clave: 'P3.4',
    kind: 'proposicion',
    rotulo: 'Proposiciones 3.4–3.5',
    num: '3.4–3.5',
    nombre: 'Álgebra de límites débiles',
    ref: '= Ej 3.3.7',
    hip: r`Redes en $X$ (débil) o en $X^*$ (débil*); $t_\alpha\to t$ en $\R$.`,
    tes: r`Fuerte implica débil (débil*), y la suma y el producto por escalar pasan al límite: $(X,\sxd)$ y $(X^*,\sdx)$ son e.v. topológicos.`,
    sim: r`$x_\alpha\to x\imp x_\alpha\wto x$; $x_\alpha\wto x$, $y_\alpha\wto y\imp x_\alpha+y_\alpha\wto x+y$, $t_\alpha x_\alpha\wto tx$. Ídem con $\wsto$.`
  },
  {
    id: 'prop-3.6',
    clave: 'P3.6',
    kind: 'proposicion',
    rotulo: 'Proposición 3.6',
    num: '3.6',
    nombre: 'Sucesiones débilmente convergentes',
    ref: 'Conway III.14.3 · Ej 3.3.8',
    hip: r`$X$ normado; $x_n\wto x$ (**sucesión**).`,
    tes: r`(a) $(x_n)$ es acotada y la norma es s.c.i. débil. (b) Se pasa al límite en $x_n^*(x_n)$ si $x_n^*\to x^*$ en norma.`,
    sim: r`(a) $\sup_n\nm{x_n}<\infty$, $\nm x\le\liminf_n\nm{x_n}$. (b) $x_n^*\to x^*$ fuerte $\imp x_n^*(x_n)\to x^*(x)$.`
  },
  {
    id: 'prop-3.7',
    clave: 'P3.7',
    kind: 'proposicion',
    rotulo: 'Proposición 3.7',
    num: '3.7',
    nombre: r`Sucesiones débil* convergentes`,
    ref: 'Conway III.14.4',
    hip: r`$X$ **Banach**; $x_n^*\wsto x^*$ (sucesión).`,
    tes: r`(a) $(x_n^*)$ es acotada y $\nmd\cdot$ es s.c.i. débil*. (b) Se pasa al límite en $x_n^*(x_n)$ si $x_n\to x$ en norma.`,
    sim: r`(a) $\sup_n\nmd{x_n^*}<\infty$, $\nmd{x^*}\le\liminf_n\nmd{x^*_n}$. (b) $x_n\to x$ fuerte $\imp x_n^*(x_n)\to x^*(x)$.`,
    ojo: r`Sin completitud fallan (a) y (b): en $\coo\subseteq\ell^2$, $x_n^*=n\,e_n^*\wsto0$ con $\nmd{x_n^*}=n$, y $x_n=e_n/n\to0$ da $x_n^*(x_n)=1$.`
  },
  {
    id: 'lema-3.1',
    clave: 'L3.1',
    kind: 'lema',
    rotulo: 'Lema 3.1',
    num: '3.1',
    nombre: 'Núcleos y combinaciones lineales',
    ref: 'prueba del Teo 3.4',
    hip: r`$E$ e.v.; $\ell,\ell_1,\dots,\ell_d:E\to\R$ lineales con $\bigcap_{i=1}^d\Ker\ell_i\subseteq\Ker\ell$.`,
    tes: r`$\ell$ es combinación lineal de $\ell_1,\dots,\ell_d$.`,
    sim: r`$\bigcap_i\Ker\ell_i\subseteq\Ker\ell\imp\exists\alpha\in\R^d$: $\ell=\sum_{i=1}^d\alpha_i\ell_i$.`
  },
  {
    id: 'teo-3.4',
    clave: 'T3.4',
    kind: 'teorema',
    rotulo: 'Teorema 3.4',
    num: '3.4',
    nombre: r`Funcionales débil y débil* continuos`,
    ref: 'Conway V.1.2–1.3',
    hip: r`(a) $\ell:X\to\R$ lineal y débil continua. (b) $\ell:X^*\to\R$ lineal y débil* continua.`,
    tes: r`(a) $\ell\in X^*$: la topología débil no crea funcionales nuevos. (b) $\ell$ es una evaluación $\delta_x$: el dual de $(X^*,\sdx)$ es $X$.`,
    sim: r`(a) $(X,\sxd)^*=X^*$. (b) $(X^*,\sdx)^*=J(X)$: $\ell=\delta_x$, $x=\sum_i\alpha_ix_i$.`
  },
  {
    id: 'teo-3.5',
    clave: 'T3.5',
    kind: 'teorema',
    rotulo: 'Teorema 3.5',
    num: '3.5',
    nombre: 'Banach–Alaoglu',
    ref: 'Conway V.3.1',
    hip: r`$X$ normado.`,
    tes: r`La bola unitaria cerrada del dual es compacta para la topología débil*.`,
    sim: r`$\Bs=\{x^*\in X^*:\nmd{x^*}\le1\}$ es $\sdx$-compacta.`
  },
  {
    id: 'cor-3.10',
    clave: 'C3.10',
    kind: 'corolario',
    rotulo: 'Corolario 3.10',
    num: '3.10',
    nombre: r`Compactos débil*`,
    ref: 'Conway V.3 · Ej 3.3.9',
    hip: r`$K\subseteq X^*$.`,
    tes: r`Acotado y débil* cerrado $\imp$ débil* compacto; el recíproco vale si $X$ es Banach.`,
    sim: r`$K$ acotado y $\sdx$-cerrado $\imp$ $\sdx$-compacto; $X$ Banach: $K$ $\sdx$-compacto $\imp$ acotado y $\sdx$-cerrado.`
  },
  {
    id: 'prop-3.8',
    clave: 'P3.8',
    kind: 'proposicion',
    rotulo: 'Proposición 3.8',
    num: '3.8',
    nombre: r`Metrizabilidad de $\Bs$`,
    ref: 'Conway V.5.1',
    hip: r`$X$ separable.`,
    tes: r`La topología débil* en $\Bs$ es metrizable. Con Alaoglu: toda sucesión acotada de $X^*$ tiene una subsucesión débil* convergente.`,
    sim: r`$\{x_n\}$ denso en $B$: $d(x^*,y^*)=\sum_n2^{-n}|(x^*-y^*)(x_n)|$ metriza $(\Bs,\sdx)$. $\sup_n\nmd{x_n^*}<\infty\imp\exists\,x_{n_k}^*\wsto x^*$.`
  },
  {
    id: 'teo-3.6',
    clave: 'T3.6',
    kind: 'teorema',
    rotulo: 'Teoremas 3.6–3.7',
    num: '3.6–3.7',
    nombre: 'Eberlein–Šmulian y James (sin dem.)',
    ref: 'Conway V.13',
    hip: r`$X$ Banach; $A\subseteq X$ (para James: $A$ convexo cerrado).`,
    tes: r`(E–Š) Compacidad débil $=$ compacidad débil secuencial. (James) $A$ es débil compacto sii todo $x^*$ alcanza su máximo en $A$; con $A=B$: $X$ reflexivo sii todo $x^*$ alcanza su norma.`,
    sim: r`(E–Š) $\Adh^{\sigma}A$ débil compacta $\sii$ toda $(a_n)\subseteq A$ tiene subsucesión débil convergente. (James) $X$ reflexivo $\sii\forall x^*\ \exists x\in B$: $x^*(x)=\nmd{x^*}$.`
  },
  {
    id: 'lema-3.2',
    clave: 'L3.2',
    kind: 'lema',
    rotulo: 'Lema 3.2',
    num: '3.2',
    nombre: 'Helly',
    ref: 'prueba de Goldstine',
    hip: r`$x_1^*,\dots,x_d^*\in X^*$; $C=\{(x_1^*(x),\dots,x_d^*(x)):\nm x\le1\}\subseteq\R^d$; $\alpha\in\R^d$ con $\sum_i\alpha_iz_i\le\nmd{\sum_iz_ix_i^*}$ $\forall z\in\R^d$.`,
    tes: r`$\alpha$ se aproxima tanto como se quiera por imágenes de puntos de la bola.`,
    sim: r`$\alpha\in\Adh C$: $\forall\eps>0\ \exists x\in B$: $|x_i^*(x)-\alpha_i|<\eps$, $i=1..d$.`
  },
  {
    id: 'lema-3.3',
    clave: 'L3.3',
    kind: 'lema',
    rotulo: 'Lema 3.3',
    num: '3.3',
    nombre: 'Goldstine',
    ref: 'Conway V.4.1',
    hip: r`$X$ normado.`,
    tes: r`La imagen de la bola es densa débil* en la bola del bidual.`,
    sim: r`$\Adh^{\sigma(X^{**},X^*)}J(B)=\Bss$.`
  },
  {
    id: 'teo-3.8',
    clave: 'T3.8',
    kind: 'teorema',
    rotulo: 'Teorema 3.8',
    num: '3.8',
    nombre: 'Kakutani',
    ref: 'Conway V.4.2',
    hip: r`$X$ Banach.`,
    tes: r`$X$ es reflexivo sii su bola unitaria cerrada es compacta débil.`,
    sim: r`$J(X)=X^{**}\sii B$ es $\sxd$-compacta.`
  },
  {
    id: 'cor-3.11',
    clave: 'C3.11',
    kind: 'corolario',
    rotulo: 'Corolario 3.11',
    num: '3.11',
    nombre: 'Compactos débiles en un reflexivo',
    ref: 'Conway V.4.2',
    hip: r`$X$ reflexivo; $K\subseteq X$.`,
    tes: r`$K$ es débil compacto sii es acotado y débil cerrado (si $K$ es convexo: sii acotado y cerrado).`,
    sim: r`$K$ $\sxd$-compacto $\sii$ $K$ acotado y $\sxd$-cerrado.`
  },
  {
    id: 'cor-3.12',
    clave: 'C3.12',
    kind: 'corolario',
    rotulo: 'Corolario 3.12',
    num: '3.12',
    nombre: 'Subespacios cerrados de reflexivos',
    ref: 'Conway V.4.3',
    hip: r`$X$ reflexivo; $X_0\subseteq X$ subespacio cerrado.`,
    tes: r`$X_0$ es reflexivo.`,
    sim: r`$X$ reflexivo, $X_0=\Adh X_0\imp J_{X_0}(X_0)=X_0^{**}$.`
  },
  {
    id: 'lema-3.4',
    clave: 'L3.4',
    kind: 'lema',
    rotulo: 'Lema 3.4',
    num: '3.4',
    nombre: r`Diámetro de la adherencia débil*`,
    ref: '',
    hip: r`$A\subseteq X^{**}$ acotado; $\bar A^*$ su adherencia para $\sigma(X^{**},X^*)$.`,
    tes: r`Tomar adherencia débil* no aumenta el diámetro.`,
    sim: r`$\diam\bar A^*=\diam A$.`
  },
  {
    id: 'teo-3.9',
    clave: 'T3.9',
    kind: 'teorema',
    rotulo: 'Teorema 3.9',
    num: '3.9',
    nombre: 'Milman–Pettis',
    ref: '',
    hip: r`$X$ Banach uniformemente convexo: $\forall\eps>0\ \exists\delta>0$: $x,y\in B$, $\nm{x-y}>\eps\imp\nm{\frac{x+y}2}\le1-\delta$.`,
    tes: r`$X$ es reflexivo. Ej.: $\ell^p$, $L^p$ ($1<p<\infty$) y todo Hilbert ($\delta=1-\sqrt{1-\eps^2/4}$).`,
    sim: r`$X$ uniformemente convexo $\imp J(X)=X^{**}$.`
  },
  {
    id: 'prop-3.9',
    clave: 'P3.9',
    kind: 'proposicion',
    rotulo: 'Proposición 3.9',
    num: '3.9',
    nombre: r`Débil $+$ normas $\imp$ fuerte`,
    ref: '',
    hip: r`$X$ uniformemente convexo; $x_n\wto x$ y $\nm{x_n}\to\nm x$.`,
    tes: r`$x_n\to x$ en norma.`,
    sim: r`$x_n\wto x$, $\nm{x_n}\to\nm x\imp\nm{x_n-x}\to0$.`,
    ojo: r`Sin convexidad uniforme falla: en $\cz$, $e_1+e_n\wto e_1$, todas de norma $1$, y $\nm{(e_1+e_n)-e_1}=1$.`
  },
  {
    id: 'prop-3.10',
    clave: 'P3.10',
    kind: 'proposicion',
    rotulo: 'Proposición 3.10',
    num: '3.10',
    nombre: r`$X$ reflexivo $\sii X^*$ reflexivo`,
    ref: 'Conway V.4.2',
    hip: r`$X$ Banach.`,
    tes: r`$X$ es reflexivo sii $X^*$ es reflexivo.`,
    sim: r`$J_X(X)=X^{**}\sii J_{X^*}(X^*)=X^{***}$.`
  },
  {
    id: 'teo-3.10',
    clave: 'T3.10',
    kind: 'teorema',
    rotulo: 'Teorema 3.10',
    num: '3.10',
    nombre: 'Mazur–Ulam',
    ref: '',
    hip: r`$T:X\to Y$ isometría biyectiva entre normados.`,
    tes: r`$T$ es afín; si además $T(0)=0$, es lineal.`,
    sim: r`$\nm{Tx-Ty}=\nm{x-y}$, $T$ biyectiva $\imp T(\frac{a+b}2)=\frac{Ta+Tb}2\ \forall a,b\imp T-T(0)$ lineal.`
  },
  {
    id: 'teo-3.11',
    clave: 'T3.11',
    kind: 'teorema',
    rotulo: 'Teorema 3.11',
    num: '3.11',
    nombre: r`Dual de $(\R^d,\nm\cdot_p)$`,
    ref: 'Ej 3.3.1',
    hip: r`$p\in[1,\infty]$, $\frac1p+\frac1q=1$.`,
    tes: r`Todo funcional es $x\mapsto\langle c,x\rangle$, y su norma dual es $\nm c_q$.`,
    sim: r`$(\R^d,\nm\cdot_p)^*\iso(\R^d,\nm\cdot_q)$: $\sup_{\nm x_p\le1}\langle c,x\rangle=\nm c_q$, alcanzado en $x_i=\sgn(c_i)|c_i|^{q-1}/\nm c_q^{q-1}$ ($1<p<\infty$); $p=1$: en $\pm e_i$; $p=\infty$: en $\sgn(c)$.`
  },
  {
    id: 'teo-3.12',
    clave: 'T3.12',
    kind: 'teorema',
    rotulo: 'Teorema 3.12',
    num: '3.12',
    nombre: r`Dual de $\ell^p$, $1\le p<\infty$`,
    ref: 'Conway III.5.9–5.10',
    hip: r`$p\in[1,\infty)$, $\frac1p+\frac1q=1$.`,
    tes: r`$y\mapsto L_y$, $L_y(x)=\sum_iy_ix_i$, es un isomorfismo isométrico de $\ell^q$ sobre $(\ell^p)^*$.`,
    sim: r`$(\ell^p)^*\iso\ell^q$: $\nmd{L_y}=\nm y_q$, $y_i=x^*(e_i)$. $p=1$: $(\ell^1)^*\iso\ell^\infty$. $p=\infty$: **no**, $(\ell^\infty)^*\supsetneq\ell^1$.`
  },
  {
    id: 'teo-3.13',
    clave: 'T3.13',
    kind: 'teorema',
    rotulo: 'Teorema 3.13',
    num: '3.13',
    nombre: r`Dual de $c_0$`,
    ref: 'Conway III.5.8',
    hip: r`$\cz$ (sucesiones $\to0$) con $\nm\cdot_\infty$.`,
    tes: r`$(\cz)^*\iso\ell^1$ vía $L_y(x)=\sum_iy_ix_i$.`,
    sim: r`$\nmd{L_y}=\nm y_1$; $x^*\in\cz^*\imp y=(x^*(e_i))_i\in\ell^1$ y $x^*=L_y$.`
  },
  {
    id: 'teo-3.14',
    clave: 'T3.14',
    kind: 'teorema',
    rotulo: 'Teorema 3.14',
    num: '3.14',
    nombre: r`Dual de $\ell^\infty$`,
    ref: '',
    hip: r`$\Mc(\N)$: medidas finitamente aditivas acotadas en $\mathcal P(\N)$ con $\nm\mu_{TV}$.`,
    tes: r`$(\ell^\infty)^*\iso\Mc(\N)$ vía $x^*(x)=\int x\,d\mu$, $\mu(A)=x^*(\uno_A)$. Contiene a $\ell^1$ (las $\sigma$-aditivas) y a los límites de Banach (que no lo son).`,
    sim: r`$x^*\mapsto\mu$, $\mu(A)=x^*(\uno_A)$, $\nmd{x^*}=\nm\mu_{TV}$.`
  },
  {
    id: 'teo-3.15',
    clave: 'T3.15',
    kind: 'teorema',
    rotulo: 'Teoremas 3.15–3.17',
    num: '3.15–3.17',
    nombre: 'Riesz (sin dem.)',
    ref: 'Conway App. B, C',
    hip: r`$1\le p<\infty$ ($\mu$ $\sigma$-finita si $p=1$); $X$ localmente compacto.`,
    tes: r`$(L^p)^*\iso L^q$ vía $g\mapsto(f\mapsto\int fg\,d\mu)$; $(C_0(X))^*\iso M(X)$, medidas de Borel regulares con signo y $\nm\cdot_{TV}$. En particular $C[a,b]^*\iso M[a,b]$.`,
    sim: r`$\nmd{\ell_g}=\nm g_q$; $\ell_\mu(f)=\int f\,d\mu$, $\nmd{\ell_\mu}=|\mu|(X)$; bola de $L^q$ ($1<q\le\infty$) $\sigma(L^q,L^p)$-compacta.`
  }
];

const POR_ID = new Map(ENUNCIADOS.map(e => [e.id, e]));

/** El enunciado de un id del sitio ('cor-3.4'), o null. */
export function enunciado(id) {
  return POR_ID.get(id) || null;
}
