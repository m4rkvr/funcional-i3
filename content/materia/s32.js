/* ============================================================
   content/materia/s32.js — §3.2 · El teorema de Hahn–Banach y sus consecuencias

   Del apunte mejorado (interr_3/apunte/a32.tex), en el orden del
   apunte. Los resultados con número traen SOLO su id: el enunciado vive en
   content/enunciados.js y se junta en content/index.js. Las demostraciones
   son pasos { md, por }: `por` es la justificación que va a la derecha,
   entre corchetes, como en los formularios.
   ============================================================ */

const r = String.raw;

export default {
  id: 's32',
  num: '3.2',
  romano: 'II',
  vineta: 'separacion',
  paginas: 'pp. 13–16',
  titulo: 'El teorema de Hahn–Banach y sus consecuencias',
  corto: 'Hahn–Banach',
  bajada: r`Extender bajo una función convexa y separar convexos: funcionales normantes, distancias, densidad y núcleos cerrados.`,
  partes: [
    {
      id: '3-2',
      num: '3.2',
      titulo: 'El teorema de Hahn–Banach y sus consecuencias',
      resumen: r`Extender bajo una función convexa y separar convexos: funcionales normantes, distancias, densidad y núcleos cerrados.`,
      bloques: [
        {
          t: 'p',
          md: r`Una $f:E\to\R$ es **convexa** si $f(\alpha x+(1-\alpha)y)\le\alpha f(x)+(1-\alpha)f(y)$ para $\alpha\in[0,1]$. Es **sublineal** si además $f(tx)=tf(x)$ para $t\ge0$; toda seminorma, y en particular toda norma, es sublineal. Conway enuncia Hahn–Banach con $f=q$ sublineal (III.6.2). El apunte lo hace con $f$ convexa, que es más general, y la demostración es la misma.`
        },
        { t: 'h', txt: 'Versión analítica' },
        { t: 'p', md: r`El corazón de la demostración es extender en *una* dimensión más; Zorn hace el resto.` },
        {
          t: 'extra',
          id: 'lema-3.2a',
          rotulo: 'Lema 3.2.A',
          nombre: 'Extensión en una dimensión',
          fuente: 'prueba del Teo 3.2 · Conway III.6.9',
          hip: r`$f:E\to\R$ convexa; $F\subseteq E$ subespacio; $\ell:F\to\R$ lineal con $\ell\le f$ en $F$; $e\notin F$.`,
          tes: r`$\ell$ se extiende a $F'=F\oplus\R e$ manteniéndose bajo $f$.`,
          sim: r`$\exists c\in\R$: $\ell'(x+te):=\ell(x)+tc\le f(x+te)$ $\forall x\in F,\ t\in\R$.`,
          idea: r`la condición sobre $c$ es una cota superior (usando $t>0$) y una inferior (usando $t<0$); la convexidad dice que la inferior no supera a la superior.`,
          demo: [
            {
              md: r`Para $t>0$ la condición es $c\le\frac{f(x+te)-\ell(x)}t$, y para $t=-s<0$ es $c\ge\frac{\ell(x')-f(x'-se)}s$. Basta entonces probar que

$$\underline c:=\sup_{x'\in F,\,s>0}\frac{\ell(x')-f(x'-se)}s\ \le\ \bar c:=\inf_{x\in F,\,t>0}\frac{f(x+te)-\ell(x)}t$$

y tomar $c\in[\underline c,\bar c]$; ambos son finitos porque cada conjunto es no vacío y acota al otro. ($t=0$ es la hipótesis.)`,
              por: r`despejar $c$`
            },
            {
              md: r`La desigualdad equivale a $t\,\ell(x')+s\,\ell(x)\le t\,f(x'-se)+s\,f(x+te)$ para todo $x,x'\in F$ y $s,t>0$.`
            },
            {
              md: r`Se escribe $\frac{tx'+sx}{s+t}=\frac t{s+t}(x'-se)+\frac s{s+t}(x+te)$; los términos en $e$ se cancelan. Entonces

$$t\ell(x')+s\ell(x)=(s+t)\,\ell\!\Big(\tfrac{tx'+sx}{s+t}\Big)\le(s+t)\,f\!\Big(\tfrac{tx'+sx}{s+t}\Big)\le t\,f(x'-se)+s\,f(x+te).$$`,
              por: r`$\ell\le f$ en $F$; $f$ convexa`
            }
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.2',
          origen: 'reordenada',
          idea: r`con Zorn se toma una extensión dominada maximal; si no estuviera definida en todo $E$, el Lema 3.2.A la extendería un paso más.`,
          demo: [
            {
              md: r`Sea $\mathcal A$ el conjunto de pares $(F,\ell)$ con $E_0\subseteq F\subseteq E$ subespacio, $\ell:F\to\R$ lineal, $\ell|_{E_0}=\ell_0$ y $\ell\le f$ en $F$. Es no vacío, porque $(E_0,\ell_0)\in\mathcal A$. Se ordena por $(F,\ell)\preceq(F',\ell')$ si $F\subseteq F'$ y $\ell'|_F=\ell$.`,
              por: 'orden parcial'
            },
            {
              md: r`Toda cadena $\{(F_\alpha,\ell_\alpha)\}$ tiene cota superior: $F=\bigcup_\alpha F_\alpha$ es subespacio (dos elementos están en un mismo $F_\alpha$, pues la cadena es totalmente ordenada) y $\ell(x)=\ell_\alpha(x)$ si $x\in F_\alpha$ está bien definido, es lineal y está bajo $f$.`,
              por: 'cadena'
            },
            {
              md: r`Por Zorn existe $(F,\ell)$ maximal. Si $F\ne E$, se toma $e\in E\setminus F$ y el Lema 3.2.A da $(F\oplus\R e,\ell')\in\mathcal A$ estrictamente mayor, lo que es absurdo. Luego $F=E$.`,
              por: r`Zorn $+$ Lema 3.2.A`
            }
          ],
          obs: [
            r`Teo 3.2 no usa topología. La continuidad aparece cuando $f$ es una norma (o $f\le C\nm\cdot$): de $\ell\le f$ sale $|\ell(x)|=\max\{\ell(x),\ell(-x)\}\le C\nm x$.`
          ],
          conway: [
            r`III.6.2 (versión sublineal); III.6.4 (versión con seminorma $|\ell|\le p$, válida también sobre $\mathbb C$).`
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.1',
          demo: [
            {
              md: r`$f(y)=\nm{\ell_0}_{Y^*}\nm y$ es convexa en $X$ (es una seminorma), y $\ell_0(y)\le|\ell_0(y)|\le f(y)$ en $Y$.`,
              por: r`def. de $\nm{\ell_0}$`
            },
            {
              md: r`Teo 3.2 da $\ell$ lineal con $\ell|_Y=\ell_0$ y $\ell(x)\le\nm{\ell_0}\nm x$. Aplicado a $-x$: $|\ell(x)|\le\nm{\ell_0}\nm x$.`,
              por: 'Teo 3.2'
            },
            {
              md: r`Luego $\ell\in X^*$ con $\nmd\ell\le\nm{\ell_0}$; la otra desigualdad es obvia porque $\ell$ extiende a $\ell_0$.`,
              por: 'restricción'
            }
          ],
          obs: [
            r`La extensión puede no ser única: en $(\R^2,\nm\cdot_1)$, $\ell_0(t,0)=t$ tiene las extensiones $(a,b)\mapsto a+cb$ con $|c|\le1$, todas de norma $\max\{1,|c|\}=1$. En $(\R^2,\nm\cdot_2)$, en cambio, la extensión es única (solo $c=0$).`
          ]
        },
        { t: 'fig', fig: 'extension', id: 'fig-extension', corto: 'Extensiones',
          titulo: r`Todas las extensiones de igual norma son una cara de la bola dual`,
          uso: r`Cambia $p$ y el ángulo de la recta $Y$; prueba los atajos.`,
          md: r`Un funcional de norma $1$ en la recta $Y$ se extiende a todo $\R^2$ sin aumentar la norma ([[cor-3.1|Cor 3.1]]). Las extensiones son los $c$ con $\langle c,u\rangle=\nm u_p$ y $\nm c_q\le1$: la cara de la bola dual que expone $u$. Si la norma es **lisa** ($1<p<\infty$) la cara es un punto y la extensión es única; en $\ell^1$ con $Y$ un eje es un segmento —la observación del Cor 3.1: $a+cb$ con $|c|\le1$—, y en $\ell^\infty$ lo es con $Y$ la diagonal (con $Y$ un eje, la bola de $\ell^1$ expone un vértice y la extensión vuelve a ser única). La lectura «intervalo del Lema 3.2.A» es el $[\underline c,\bar c]$ de la demostración: para $\mu>0$, $\nm{\mu u+e}-\mu\nm u$ es un cociente incremental de la norma que decrece con $\mu$, así que $\bar c$ es la derivada direccional de $\nm\cdot_p$ en $u$ hacia $e$ (el ínfimo no se alcanza: es el límite $\mu\to\infty$) y $\underline c$ la de $-e$ cambiada de signo.` },
        {
          t: 'thm',
          id: 'cor-3.2',
          demo: [
            {
              md: r`(a) Si $x_0\ne0$: en $Y=\R x_0$ se define $\ell_0(tx_0)=t\nm{x_0}$, que tiene norma $1$ en $Y$. El Cor. 3.1 la extiende a $x^*$ con $\nmd{x^*}=1$ y $x^*(x_0)=\nm{x_0}$. Si $x_0=0$ sirve cualquier $x^*$ de norma $1$, que existe por el caso anterior.`,
              por: 'Cor 3.1'
            },
            { md: r`(b) Si $x\ne y$, se aplica (a) a $x_0=x-y$: $x^*(x)-x^*(y)=\nm{x-y}\ne0$.`, por: '(a)' }
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.3',
          demo: [
            {
              md: r`Si $\nmd{x^*}\le1$, entonces $|x^*(x)|\le\nm x$, así que $\nmdd{\delta_x}=\sup_{\nmd{x^*}\le1}|x^*(x)|\le\nm x$.`,
              por: r`def. de $\nmd\cdot$`
            },
            {
              md: r`El funcional del Cor. 3.2(a) alcanza el valor $\nm x$, luego el sup es un máximo e igual a $\nm x$. Así $\nmdd{J(x)}=\nm x$, y $J$ es lineal e isométrica.`,
              por: 'Cor 3.2(a)'
            }
          ],
          obs: [
            r`**Asimetría importante.** $\nm x=\max_{\nmd{x^*}\le1}x^*(x)$ siempre se alcanza; en cambio $\nmd{x^*}=\sup_{\nm x\le1}x^*(x)$ puede no alcanzarse (Ej. 3.1.3, H7). Que se alcance para *todo* $x^*$ caracteriza a los reflexivos (Teorema de James).`
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.4',
          idea: r`definir el funcional «a mano» en $Y\oplus\R x_0$ y extenderlo con el Cor. 3.1. Lo único que hay que verificar es que está acotado, y eso lo da la distancia positiva.`,
          demo: [
            { md: r`$d=\dist(x_0,Y)>0$ porque $Y$ es cerrado y $x_0\notin Y$.`, por: 'cerrado' },
            {
              md: r`En $X_0=Y\oplus\R x_0$ se define $\ell_0(y+tx_0)=t$. Está bien definido porque la descomposición es única ($x_0\notin Y$) y es lineal, con $\ell_0(x_0)=1$ y $\ell_0|_Y=0$.`
            },
            {
              md: r`Acotación: si $t\ne0$, $\nm{y+tx_0}=|t|\,\nm{x_0-(-y/t)}\ge|t|\,d$, ya que $-y/t\in Y$. Luego $|\ell_0(y+tx_0)|=|t|\le\nm{y+tx_0}/d$, es decir $\nm{\ell_0}\le1/d$.`,
              por: r`def. de $d$`
            },
            {
              md: r`Es exactamente $1/d$: si $y_k\in Y$ cumple $\nm{x_0-y_k}\to d$, entonces $\ell_0(x_0-y_k)=1$ con $\nm{x_0-y_k}\to d$.`,
              por: 'extremal'
            },
            {
              md: r`El Cor. 3.1 extiende $\ell_0$ a $x^*\in X^*$ con $\nmd{x^*}=1/d$, $x^*(x_0)=1$ y $x^*|_Y=0$. Con $T=d\,x^*$ queda la versión normalizada $\nm T=1$, $T|_Y=0$, $T(x_0)=d$ (A10.1(b)).`,
              por: 'Cor 3.1'
            }
          ]
        },
        {
          t: 'extra',
          id: 'h1a',
          rotulo: 'H1(a)',
          nombre: 'Distancia dual a un subespacio (A10.1(c))',
          fuente: 'Ayudantía 10 P1',
          hip: r`$Y\subseteq X$ subespacio cerrado; $x_0\in X$.`,
          tes: r`La distancia de $x_0$ a $Y$ es un *máximo* sobre funcionales de norma $\le1$ que anulan $Y$. La distancia primal puede no alcanzarse; la dual siempre se alcanza.`,
          sim: r`$\dist(x_0,Y)=\max\{T(x_0):T\in X^*,\ \nm T\le1,\ T|_Y=0\}=\max_{T\in\ann Y\cap\Bs}T(x_0)$.`,
          demo: [
            {
              md: r`($\ge$) Si $\nm T\le1$ y $T|_Y=0$, entonces $T(x_0)=T(x_0-y)\le\nm{x_0-y}$ para todo $y\in Y$. Tomando ínfimo, $T(x_0)\le\dist(x_0,Y)$.`,
              por: r`$T|_Y=0$`
            },
            {
              md: r`($\le$ y máximo) Si $x_0\notin Y$, el $T$ normalizado del Cor. 3.4 da $T(x_0)=d$. Si $x_0\in Y$, ambos lados valen $0$ con $T=0$.`,
              por: 'Cor 3.4'
            }
          ]
        },
        { t: 'fig', fig: 'distancia-dual', id: 'fig-distancia', corto: 'Distancia dual',
          titulo: r`La distancia a una recta: mínimo primal, máximo dual`,
          uso: r`Arrastra $x_0$; cambia $p$ y la recta $Y$.`,
          md: r`La bola de $\ell^p$ centrada en $x_0$, inflada hasta tocar $Y$, tiene radio $\dist(x_0,Y)$: es el mínimo primal. El funcional $T=n/\nm n_q$, con $n\perp Y$, tiene norma $1$, se anula en $Y$ y da $T(x_0)=\dist(x_0,Y)$: es el máximo dual de [[h1a|H1(a)]], que siempre se alcanza. Las dos lecturas coinciden para todo $p$; con $p=1$ o $p=\infty$ el punto más cercano puede no ser único.` },
        {
          t: 'thm',
          id: 'cor-3.5',
          demo: [
            {
              md: r`Si $\Adh Y\ne X$, el subespacio $\Adh Y$ es cerrado y hay $x_0\notin\Adh Y$. El Cor. 3.4 da $x^*\ne0$ con $x^*|_{\Adh Y}=0$, en particular $x^*|_Y=0$: contradice la hipótesis.`,
              por: 'Cor 3.4'
            },
            { md: r`Recíproco: si $Y$ es denso y $x^*|_Y=0$, entonces $x^*=0$ por continuidad.`, por: 'densidad' }
          ],
          obs: [
            r`Es la I2 2026-1, Ej. 1: «$F$ es denso sii todo $f\in X^*$ que se anula en $F$ es nulo». Uso típico: para ver que $\spn\{x_n\}$ es denso basta ver que $x^*(x_n)=0\ \forall n$ implica $x^*=0$, como en A9.1 y en el ejemplo de $\coo$ en $\ell^p$.`
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.6',
          demo: [
            {
              md: r`($\imp$) $\Ker\ell=\ell^{-1}(\{0\})$ es la preimagen de un cerrado por una función continua.`,
              por: 'continuidad'
            },
            {
              md: r`($\pmi$) Si $\ell\equiv0$ no hay nada que probar. Si no, se toma $x_0$ con $\ell(x_0)=1$; entonces $x_0\notin\Ker\ell$, que es cerrado, y el Cor. 3.4 da $x^*\in X^*$ con $x^*(x_0)=1$ y $x^*|_{\Ker\ell}=0$.`,
              por: 'Cor 3.4'
            },
            {
              md: r`Para cada $x$, $\ell(x)x_0-x\in\Ker\ell$, luego $x^*(\ell(x)x_0-x)=0$, es decir $\ell(x)=x^*(x)$. Así $\ell=x^*\in X^*$.`,
              por: 'linealidad'
            },
            {
              md: r`**Cerrado o denso.** Todo subespacio $M\supseteq\Ker\ell$ es $\Ker\ell$ o $X$: si $z\in M$ con $\ell(z)\ne0$, entonces $x_0=\frac z{\ell(z)}+(x_0-\frac z{\ell(z)})\in M$, y $X=\Ker\ell\oplus\R x_0\subseteq M$. Como $\Adh\Ker\ell$ es un subespacio que contiene a $\Ker\ell$, o $\Ker\ell$ es cerrado ($\ell$ continua) o es denso ($\ell$ discontinua). El hiperplano $\{\ell=\alpha\}=\alpha x_0+\Ker\ell$ hereda esa propiedad.`,
              por: 'codimensión 1'
            }
          ]
        },
        {
          t: 'extra',
          id: 'h1b',
          rotulo: 'H1(b)',
          nombre: 'Distancia a un hiperplano cerrado',
          fuente: 'Conway V.4.7',
          hip: r`$f\in X^*\setminus\{0\}$; $x_0\in X$.`,
          tes: r`La distancia de $x_0$ a $\Ker f$ es $|f(x_0)|/\nmd f$, y se alcanza sii $f$ alcanza su norma en $B$.`,
          sim: r`$\dist(x_0,\Ker f)=\dfrac{|f(x_0)|}{\nmd f}$; $\exists\,y\in\Ker f$ con $\nm{x_0-y}=\dist$ $\sii$ $\exists z\in B$: $|f(z)|=\nmd f$ (si $f(x_0)\ne0$).`,
          demo: [
            { md: r`($\ge$) Si $y\in\Ker f$, $|f(x_0)|=|f(x_0-y)|\le\nmd f\nm{x_0-y}$.`, por: 'acotación' },
            {
              md: r`($\le$) Dado $\eps>0$ se toma $z$ con $\nm z=1$ y $f(z)>\nmd f-\eps>0$, y $y=x_0-\frac{f(x_0)}{f(z)}z\in\Ker f$. Entonces $\nm{x_0-y}=\frac{|f(x_0)|}{f(z)}<\frac{|f(x_0)|}{\nmd f-\eps}$.`,
              por: 'def. de sup'
            },
            {
              md: r`(Alcance) Si $f(z)=\nmd f$ con $\nm z=1$, el $y$ del paso 2 realiza la distancia. Recíprocamente, si $y\in\Ker f$ la realiza y $f(x_0)\ne0$, entonces $z=\frac{x_0-y}{\nm{x_0-y}}$ cumple $|f(z)|=\frac{|f(x_0)|}{\dist}=\nmd f$.`,
              por: 'igualdad'
            }
          ],
          obs: [
            r`En $C[0,1]$, $f(x)=\int_0^{1/2}x-\int_{1/2}^1x$ tiene $\nmd f=1$ y no la alcanza (para lograr $1$, $x$ tendría que valer $+1$ en $[0,\frac12)$ y $-1$ en $(\frac12,1]$). Por H1(b), *ningún* $x_0\notin\Ker f$ tiene punto más cercano en $\Ker f$: es el ejemplo V.4.8 de Conway.`
          ]
        },
        { t: 'ejercicio', ej: 'ej-3.2.1' },
        { t: 'ejercicio', ej: 'a9-1' },
        { t: 'h', txt: 'Versión geométrica: separación de convexos' },
        {
          t: 'p',
          md: r`Un **hiperplano** es $H=\{x:\ell(x)=\alpha\}$ con $\ell\ne0$ lineal. Por el Cor. 3.6 es cerrado sii $\ell\in X^*$ (si no, es denso). Separar $C_1$ y $C_2$ es encontrar $x^*\in X^*\setminus\{0\}$ y $\alpha$ con $x^*\le\alpha$ en $C_1$ y $x^*\ge\alpha$ en $C_2$.`
        },
        {
          t: 'thm',
          id: 'lema-minkowski',
          demo: [
            {
              md: r`(i) Si $t>\nm x/r$, entonces $\nm{x/t}<r$, $x/t\in B(0,r)\subseteq C$ y $x\in tC$. Luego $p(x)\le\nm x/r<\infty$.`,
              por: r`$B(0,r)\subseteq C$`
            },
            {
              md: r`Observación: $0\in C$ y $C$ convexo implican $sC\subseteq tC$ si $0<s<t$, porque $sc=t\big(\frac stc+(1-\frac st)0\big)$. Por lo tanto $p(x)<t\imp x\in tC$.`,
              por: 'convexidad'
            },
            {
              md: r`(ii) Homogeneidad: $x\in tC\sii\lambda x\in\lambda tC$. Subaditividad: si $s>p(x)$ y $t>p(y)$, entonces $x=sc_1$, $y=tc_2$ y $x+y=(s+t)\big(\frac s{s+t}c_1+\frac t{s+t}c_2\big)\in(s+t)C$, de donde $p(x+y)\le s+t$.`,
              por: 'paso 2; convexidad'
            },
            {
              md: r`(iii) $p(x)<1\imp x\in C$ por el paso 2, y $x\in C\imp p(x)\le1$. Si $C$ es abierto y $x\in C$, entonces $(1+\eps)x\in C$ para $\eps$ pequeño y $p(x)\le\frac1{1+\eps}<1$.`,
              por: 'def.'
            },
            {
              md: r`(iv) $p(x)\le p(y)+p(x-y)\le p(y)+\nm{x-y}/r$; intercambiando $x$ e $y$ sale la otra desigualdad.`,
              por: '(i), (ii)'
            }
          ]
        },
        { t: 'fig', fig: 'minkowski', id: 'fig-minkowski', corto: 'Minkowski',
          titulo: r`El funcional de Minkowski: cuánto hay que agrandar $C$ para llegar a $x$`,
          uso: r`Arrastra $x$ y cambia el convexo.`,
          md: r`$p(x)$ es el $t$ con $x$ en el borde de $tC$; los contornos punteados son $\{p=\frac12\}$, $\{p=\frac32\}$ y $\{p=2\}$. Se ven las propiedades del lema: $p\le\nm x/r$, con $r$ el radio del círculo gris dentro de $C$; $p$ es homogénea (los niveles son copias de $C$); y $C=\{p<1\}$ si $C$ es abierto. Con este $p$ como función convexa, el [[teo-3.2|Teo 3.2]] da el hiperplano del [[teo-3.3|Teo 3.3]].` },
        {
          t: 'thm',
          id: 'teo-3.3',
          origen: 'reordenada',
          idea: r`Hahn–Banach con la $f$ convexa $=$ funcional de Minkowski $p$ de $C$, partiendo de la recta $\R x_0$.`,
          demo: [
            {
              md: r`Trasladando, se puede suponer $0\in\Int C$: hay $r>0$ con $B(0,r)\subseteq C$. Sea $p$ el funcional de Minkowski de $C$, que es sublineal (Lema). Además $p(x_0)\ge1$, porque si $p(x_0)<1$ entonces $x_0\in C$.`,
              por: 'Lema (iii)'
            },
            {
              md: r`En $X_0=\R x_0$ se define $\ell_0(tx_0)=t\,p(x_0)$. Entonces $\ell_0\le p$: para $t\ge0$ hay igualdad por homogeneidad, y para $t<0$, $\ell_0(tx_0)\le0\le p(tx_0)$.`,
              por: 'Lema (ii)'
            },
            {
              md: r`Teo 3.2 da $\ell$ lineal en $X$ con $\ell\le p$ y $\ell(x_0)=p(x_0)\ge1$. Es continua, porque $\ell(x)\le p(x)\le\nm x/r$ y lo mismo con $-x$. Es no nula, porque $\ell(x_0)\ge1$.`,
              por: 'Teo 3.2; Lema (i)'
            },
            {
              md: r`Para $x\in C$: $\ell(x)\le p(x)\le1\le\ell(x_0)$. Si $C$ es abierto, $p(x)<1$ y la desigualdad es estricta.`,
              por: 'Lema (iii)'
            }
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.7',
          demo: [
            {
              md: r`$C=C_1-C_2=\{x_1-x_2\}$ es convexo, $0\notin C$ (son disjuntos) e $\Int C\supseteq\Int C_1-x_2\ne\emptyset$.`,
              por: 'suma de Minkowski'
            },
            {
              md: r`Teo 3.3 con $x_0=0$ da $x^*\ne0$ con $x^*(x_1-x_2)\le0$, es decir $x^*(x_1)\le x^*(x_2)$. Con $\alpha=\sup_{C_1}x^*$ queda $x^*(x_1)\le\alpha\le x^*(x_2)$.`,
              por: 'Teo 3.3'
            },
            {
              md: r`Estricta en $\Int C_1$: si $B(x_1,\eps)\subseteq C_1$ y $z$ cumple $x^*(z)>0$, entonces $x_1+\frac\eps2\frac z{\nm z}\in C_1$ y $x^*(x_1)<x^*(x_1+\frac\eps2\frac z{\nm z})\le\alpha$.`,
              por: 'abierto'
            }
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.8',
          demo: [
            {
              md: r`Como $C$ es cerrado y $x_0\notin C$, hay $\eps>0$ con $B(x_0,\eps)\cap C=\emptyset$.`,
              por: r`$C^c$ abierto`
            },
            {
              md: r`Cor. 3.7 con $C_1=B(x_0,\eps)$ (abierto y convexo, así que la desigualdad es estricta en todo $C_1$, en particular en su centro) y $C_2=C$ da $x^*(x_0)<\alpha\le x^*(x)$ para todo $x\in C$.`,
              por: 'Cor 3.7'
            }
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.9',
          demo: [
            {
              md: r`Si $C_1$ es compacto y $C_2$ es cerrado, $C=C_2-C_1$ es convexo y *cerrado*: si $x_2^n-x_1^n\to z$, una subsucesión $x_1^{n_k}\to x_1\in C_1$, luego $x_2^{n_k}\to z+x_1\in C_2$ y $z\in C$.`,
              por: 'compacidad'
            },
            {
              md: r`$0\notin C$, y el Cor. 3.8 da $x^*$ con $0=x^*(0)<\gamma\le x^*(x_2-x_1)$ para todos $x_1,x_2$. Se toma $\alpha=\max_{C_1}x^*$ y $\beta=\alpha+\gamma$.`,
              por: 'Cor 3.8'
            }
          ]
        },
        { t: 'fig', fig: 'separacion', id: 'fig-separacion', corto: 'Separación',
          titulo: r`Separar: un punto de un convexo, dos convexos, y dónde falla`,
          uso: r`Elige el caso; arrastra el punto o el convexo $C$.`,
          md: r`Con $K$ convexo cerrado y $x_0\notin K$ ([[cor-3.8|Cor 3.8]]), o con $C$ compacto y $K$ cerrado ([[cor-3.9|Cor 3.9]]), cabe una **banda** entre ellos: su ancho es la distancia. En «dónde falla», $A=\{y\ge1/x\}$ y $B=\{y\le0\}$ son convexos cerrados y disjuntos pero a distancia $0$: los separa $y=0$, sin banda. Por eso el Cor 3.9 pide uno compacto, y por eso importa la errata del apunte, que omite «cerrados».` },
        {
          t: 'thm',
          id: 'prop-a10.2',
          demo: [
            {
              md: r`($\pmi$) Cada $\{T_i\le\alpha_i\}$ es cerrado ($T_i$ continua) y convexo ($T_i$ lineal), y las intersecciones conservan ambas propiedades.`,
              por: 'intersección'
            },
            {
              md: r`($\imp$) Para cada $x_0\notin C$, el Cor. 3.8 (con $-x^*$) da $T_{x_0}\in X^*$ y $\alpha_{x_0}$ con $T_{x_0}\le\alpha_{x_0}$ en $C$ y $T_{x_0}(x_0)>\alpha_{x_0}$. Entonces $C=\bigcap_{x_0\notin C}\{T_{x_0}\le\alpha_{x_0}\}$: $C$ está en cada semiespacio, y cada $x_0\notin C$ queda fuera del suyo.`,
              por: 'Cor 3.8'
            }
          ],
          obs: [
            r`Es la base de la Prop. 3.2(a) (Mazur): cada semiespacio cerrado es *débil* cerrado, así que su intersección también lo es.`
          ]
        }
      ]
    }
  ]
};
