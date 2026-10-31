/* ============================================================
   content/materia/s33.js — §3.3 · Topologías débiles

   Del apunte mejorado (interr_3/apunte/a33.tex), en el orden del
   apunte. Los resultados con número traen SOLO su id: el enunciado vive en
   content/enunciados.js y se junta en content/index.js. Las demostraciones
   son pasos { md, por }: `por` es la justificación que va a la derecha,
   entre corchetes, como en los formularios.
   ============================================================ */

const r = String.raw;

export default {
  id: 's33',
  num: '3.3',
  romano: 'III',
  vineta: 'ondas',
  paginas: 'pp. 16–20',
  titulo: 'Topologías débiles',
  corto: 'Topologías débiles',
  bajada: r`La débil y la débil*, Mazur, las sucesiones, Banach–Alaoglu y la metrizabilidad de la bola dual.`,
  partes: [
    {
      id: '3-3',
      num: '3.3',
      titulo: 'Topologías débiles',
      resumen: r`La débil y la débil*, Mazur, las sucesiones, Banach–Alaoglu y la metrizabilidad de la bola dual.`,
      bloques: [
        {
          t: 'p',
          md: r`**Motivación.** Por el Teorema de Riesz (2.11), la bola cerrada de un normado de dimensión infinita *no* es compacta en norma: la topología de la norma tiene demasiados abiertos. Si se debilita la topología (menos abiertos), hay más compactos, a costa de perder funciones continuas. La topología débil conserva justo lo necesario: los funcionales de $X^*$. La débil* conserva las evaluaciones. Con ellas la bola dual se vuelve compacta (Alaoglu) y, en los reflexivos, también la bola de $X$ (Kakutani).`
        },
        {
          t: 'def',
          id: 'def-3.1',
          obs: [
            r`**Topología inducida por funciones** (Tema 2): la topología menos fina que hace continuas las $\{f_i\}_{i\in I}$ tiene por base las intersecciones *finitas* $\bigcap_{k=1}^df_{i_k}^{-1}(U_k)$. De ahí que las vecindades básicas dependan solo de *finitos* funcionales: esa es la clave de la Prop. 3.3.`
          ]
        },
        {
          t: 'thm',
          id: 'prop-3.1',
          demo: [
            {
              md: r`Si $x\ne y$, el Cor. 3.2(b) da $x^*$ con $x^*(x)<x^*(y)$. Con $\alpha$ intermedio, $\{x^*<\alpha\}$ y $\{x^*>\alpha\}$ son abiertos débiles disjuntos que separan $x$ e $y$.`,
              por: 'Cor 3.2(b)'
            },
            {
              md: r`Si $x^*\ne y^*$, hay $x_0$ con $x^*(x_0)\ne y^*(x_0)$, digamos $x^*(x_0)<y^*(x_0)$. Entonces $\{z^*:z^*(x_0)<\alpha\}$ y $\{z^*:z^*(x_0)>\alpha\}$ son abiertos débil* disjuntos ($\delta_{x_0}$ es débil* continua).`,
              por: r`def. $\sdx$`
            }
          ]
        },
        {
          t: 'thm',
          id: 'prop-3.2',
          demo: [
            {
              md: r`(a) Por A10.2, un convexo cerrado $C$ es intersección de semiespacios $\{x:T(x)\le\alpha\}$ con $T\in X^*$. Cada uno es $T^{-1}((-\infty,\alpha])$, cerrado débil porque $T$ es débil continuo. Luego $C$ es débil cerrado.`,
              por: 'A10.2'
            },
            {
              md: r`La otra inclusión es general: todo débil cerrado es cerrado en norma, porque $\sxd\subseteq\mathcal T_{\nm\cdot}$. Así, para convexos, cerrado $\sii$ débil cerrado y $\Adh C=\Adh^{\sxd}C$ (la adherencia de un convexo es convexa).`,
              por: 'inclusión de topologías'
            },
            {
              md: r`(b) $\Bs=\{x^*:|x^*(x)|\le1\ \forall\nm x\le1\}=\bigcap_{\nm x\le1}\delta_x^{-1}([-1,1])$ es intersección de cerrados débil*.`,
              por: r`$\delta_x$ débil* continua`
            }
          ],
          obs: [
            r`(a) se usa constantemente así: si $x_n\wto x$ y $x_n\in C$ convexo cerrado, entonces $x\in C$. Por ejemplo, si $\nm{x_n}\le1$ y $x_n\wto x$, entonces $\nm x\le1$.`
          ]
        },
        { t: 'fig', fig: 'mazur', id: 'fig-mazur', corto: 'Mazur',
          titulo: r`$e_n$ y sus promedios en $\ell^2$, $\ell^1$ y $c_0$`,
          uso: r`**Reproducir** promedia más vectores; cambia el espacio.`,
          md: r`En $\ell^2$ y en $c_0$, $e_n\wto0$ aunque $\nm{e_n}=1$; Mazur ([[prop-3.2|Prop 3.2]] y [[h2|H2]]) dice que entonces hay combinaciones convexas que convergen **en norma**: los promedios de $N$ vectores tienen norma $1/\sqrt N$ en $\ell^2$ y $1/N$ en $c_0$. En $\ell^1$ no: $e_n$ ni siquiera converge débil (contra $(1,1,\dots)\in\ell^\infty$ da siempre $1$) y los promedios tienen norma $1$.` },
        {
          t: 'thm',
          id: 'prop-3.3',
          demo: [
            {
              md: r`Un abierto débil no vacío contiene una vecindad básica $V=\{x:|x_i^*(x-x_0)|<\eps,\ i=1..d\}$.`,
              por: r`base de $\sxd$`
            },
            {
              md: r`$N=\bigcap_{i=1}^d\Ker x_i^*$ es el núcleo de $x\mapsto(x_1^*(x),\dots,x_d^*(x))\in\R^d$, luego $\dim(X/N)\le d$. Como $\dim X=\infty$, existe $z\in N\setminus\{0\}$.`,
              por: 'álgebra lineal'
            },
            {
              md: r`Para todo $t\in\R$, $x_i^*(x_0+tz-x_0)=t\,x_i^*(z)=0$, luego $x_0+\R z\subseteq V$: el abierto contiene una recta y no es acotado.`,
              por: r`$z\in N$`
            },
            {
              md: r`**Esfera.** $B$ es convexo cerrado, luego débil cerrado (Prop. 3.2), y contiene a $S=\{\nm x=1\}$; así $\Adh^{\sigma}S\subseteq B$. Si $\nm{x_0}<1$ y $V$ es una vecindad débil de $x_0$, $g(t)=\nm{x_0+tz}$ es continua con $g(0)<1$ y $g(t)\to\infty$, así que $g(t_0)=1$ para algún $t_0$, y $x_0+t_0z\in V\cap S$. Luego $B\subseteq\Adh^{\sigma}S$.`,
              por: 'valor intermedio'
            },
            {
              md: r`**Débil*.** En $X^*$ la base es $\{x^*:|(x^*-x_0^*)(x_i)|<\eps\}$. $F=\spn\{x_1,\dots,x_d\}$ es de dimensión finita, luego cerrado y $\ne X$. El Cor. 3.4 da $z^*\ne0$ con $z^*(x_i)=0$ para todo $i$, y $x_0^*+\R z^*$ está en la vecindad.`,
              por: 'Cor 3.4'
            }
          ],
          obs: [
            r`**Error frecuente**: «$x_n\wto x$ y $\nm{x_n}=1$ implican $\nm x=1$» es *falso*: en $\ell^2$, $e_n\wto0$. Solo vale $\nm x\le\liminf\nm{x_n}$ (Prop. 3.6). La esfera no es débil cerrada.`
          ]
        },
        { t: 'fig', fig: 'vecindad-debil', id: 'fig-vecindad', corto: 'Vecindades',
          titulo: r`Una vecindad débil la deciden $k$ funcionales: contiene un subespacio`,
          uso: r`Cambia $k$ y $\eps$; arrastra para girar.`,
          md: r`$V=\{x:|f_i(x)|<\eps,\ i\le k\}$ contiene entero el subespacio $\bigcap_i\Ker f_i$: un plano con $k=1$, una recta con $k=2$. En $\R^3$, con $k=3$ queda una caja acotada; en dimensión infinita eso nunca pasa: $k$ funcionales no alcanzan a cerrar todas las direcciones y siempre queda una recta dentro ([[prop-3.3|Prop 3.3]]). Por eso los abiertos débiles no son acotados y la esfera es débilmente densa en la bola.` },
        {
          t: 'thm',
          id: 'prop-3.4',
          origen: 'nuestra',
          demo: [
            {
              md: r`Fuerte $\imp$ débil: $|x^*(x_\alpha)-x^*(x)|\le\nmd{x^*}\nm{x_\alpha-x}\to0$. Fuerte $\imp$ débil*: $|x^*_\alpha(x)-x^*(x)|\le\nmd{x^*_\alpha-x^*}\nm x\to0$.`,
              por: 'continuidad'
            },
            {
              md: r`Suma: $x^*(x_\alpha+y_\alpha)=x^*(x_\alpha)+x^*(y_\alpha)\to x^*(x)+x^*(y)$.`,
              por: r`límite en $\R$`
            },
            {
              md: r`Producto: $x^*(t_\alpha x_\alpha)=t_\alpha x^*(x_\alpha)\to t\,x^*(x)$, producto de redes convergentes en $\R$. El caso débil* es idéntico cambiando $x^*(\cdot)$ por evaluación en $x$.`,
              por: r`límite en $\R$`
            }
          ]
        },
        {
          t: 'thm',
          id: 'prop-3.6',
          idea: r`ver $x_n$ como el funcional $\delta_{x_n}$ sobre el *Banach* $X^*$ y aplicar el PCU (Teo 2.7), sin necesidad de que $X$ sea completo.`,
          demo: [
            {
              md: r`Para cada $x^*$, $(\delta_{x_n}(x^*))=(x^*(x_n))$ converge y por lo tanto es acotada. Como $X^*$ es Banach (Teo 3.1), el PCU da $\sup_n\nmdd{\delta_{x_n}}<\infty$, y $\nmdd{\delta_{x_n}}=\nm{x_n}$.`,
              por: 'PCU; Cor 3.3'
            },
            {
              md: r`Sea $x^*$ normante de $x$ (Cor. 3.2(a)): $\nm x=x^*(x)=\lim x^*(x_n)\le\liminf\nm{x_n}$.`,
              por: r`$\nmd{x^*}=1$`
            },
            {
              md: r`(b) $|x_n^*(x_n)-x^*(x)|\le\nmd{x_n^*-x^*}\nm{x_n}+|x^*(x_n)-x^*(x)|\le M\nmd{x_n^*-x^*}+|x^*(x_n-x)|\to0$, con $M=\sup\nm{x_n}$.`,
              por: '(a)'
            }
          ],
          obs: [
            r`Para *redes* (a) falla: una red débil convergente puede no ser acotada (en dimensión infinita $0\in\Adh^\sigma\{\sqrt n\,e_n\}$ en $\ell^2$, aunque ninguna sucesión de ese conjunto converja débilmente a $0$).`
          ]
        },
        {
          t: 'thm',
          id: 'prop-3.7',
          origen: 'nuestra',
          demo: [
            {
              md: r`(a) Para cada $x$, $(x_n^*(x))$ converge y es acotada. Como $X$ es Banach, el PCU aplicado a $\{x_n^*\}\subseteq\LC(X,\R)$ da $M=\sup_n\nmd{x_n^*}<\infty$.`,
              por: 'PCU'
            },
            {
              md: r`$|x^*(x)|=\lim|x_n^*(x)|\le\liminf\nmd{x_n^*}\nm x$; tomando sup en $\nm x\le1$, $\nmd{x^*}\le\liminf\nmd{x_n^*}$.`,
              por: 'límite'
            },
            {
              md: r`(b) $|x_n^*(x_n)-x^*(x)|\le|x_n^*(x_n-x)|+|x_n^*(x)-x^*(x)|\le M\nm{x_n-x}+|x_n^*(x)-x^*(x)|\to0$. Se usa $M<\infty$, que viene de (a).`,
              por: '(a)'
            }
          ],
          obs: [
            r`**Contraejemplo sin completitud** (ver el Ojo): en $X=\coo$ con $\nm\cdot_2$, $x_n^*(x)=n\,x_n$ cumple $x_n^*(x)\to0$ para todo $x\in\coo$ (eventualmente nulo), pero $\nmd{x_n^*}=n$. Con $x_n=e_n/n\to0$ se obtiene $x_n^*(x_n)=1\not\to0$. Es la Ayudantía 8 P1 vista en el dual.`
          ]
        },
        {
          t: 'thm',
          id: 'lema-3.1',
          demo: [
            {
              md: r`$T(x)=(\ell_1(x),\dots,\ell_d(x),\ell(x))\in\R^{d+1}$ es lineal y su imagen $F=T(E)$ es un subespacio de $\R^{d+1}$, cerrado por tener dimensión finita.`,
              por: 'Cor 2.2'
            },
            {
              md: r`$(0,\dots,0,1)\notin F$: si $T(x)=(0,\dots,0,1)$, entonces $x\in\bigcap\Ker\ell_i\subseteq\Ker\ell$ y $\ell(x)=0\ne1$.`,
              por: 'hipótesis'
            },
            {
              md: r`El Cor. 3.4 en $\R^{d+1}$ da $g(y)=\sum_{i=1}^{d+1}\beta_iy_i$ con $g|_F=0$ y $g(0,\dots,0,1)=\beta_{d+1}=1$. Entonces $\sum_{i\le d}\beta_i\ell_i(x)+\ell(x)=0$ para todo $x$, y $\ell=\sum_i\alpha_i\ell_i$ con $\alpha_i=-\beta_i$.`,
              por: 'Cor 3.4'
            }
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.4',
          demo: [
            {
              md: r`(a) Si $\ell$ es débil continua, es continua en norma porque $\sxd\subseteq\mathcal T_{\nm\cdot}$ (preimagen de abierto es abierto débil, luego abierto). Así $\ell\in X^*$.`,
              por: 'inclusión'
            },
            {
              md: r`(b) $\{x^*:|\ell(x^*)|<1\}$ es una vecindad débil* de $0$, así que contiene $V=\{x^*:|x^*(x_i)|<\eps,\ i=1..d\}$ para ciertos $x_1,\dots,x_d$ y $\eps>0$.`,
              por: r`base de $\sdx$`
            },
            {
              md: r`$\bigcap_i\Ker\delta_{x_i}\subseteq\Ker\ell$: si $x^*(x_i)=0$ para todo $i$, entonces $tx^*\in V$ para todo $t\in\R$, luego $|t\,\ell(x^*)|<1$ para todo $t$ y $\ell(x^*)=0$.`,
              por: 'escalamiento'
            },
            {
              md: r`El Lema 3.1 da $\ell=\sum_i\alpha_i\delta_{x_i}=\delta_x$ con $x=\sum_i\alpha_ix_i$, porque $\sum_i\alpha_ix^*(x_i)=x^*(\sum_i\alpha_ix_i)$.`,
              por: 'Lema 3.1'
            }
          ],
          obs: [
            r`Consecuencia útil: si $X$ no es reflexivo, hay $\xi\in X^{**}\setminus J(X)$ que es débil continuo y *no* débil* continuo en $X^*$, así que $\sdx\subsetneq\sdd$. Si $X$ es reflexivo, ambas coinciden (Prop. 3.10).`
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.5',
          idea: r`$\Bs$ se identifica con un subconjunto *cerrado* del producto compacto $\prod_{x}[-\nm x,\nm x]$ (Tikhonov), y la topología débil* es justamente la topología producto (convergencia puntual).`,
          demo: [
            { md: r`$Y=\prod_{x\in X}[-\nm x,\nm x]$ es compacto con la topología producto.`, por: 'Tikhonov' },
            {
              md: r`$\Phi:\Bs\to Y$, $\Phi(x^*)=(x^*(x))_{x\in X}$, está bien definida ($|x^*(x)|\le\nm x$) y es inyectiva. Es un homeomorfismo de $(\Bs,\sdx)$ sobre $\Phi(\Bs)$, porque en ambos lados la convergencia es la puntual: $x^*_\alpha\wsto x^*\sii x^*_\alpha(x)\to x^*(x)\ \forall x\sii\Phi(x^*_\alpha)\to\Phi(x^*)$ coordenada a coordenada.`,
              por: r`topología producto $=$ puntual`
            },
            {
              md: r`$\Phi(\Bs)=\{\omega\in Y:\omega_{x+y}=\omega_x+\omega_y,\ \omega_{tx}=t\omega_x\ \forall x,y,t\}$. ($\subseteq$) por linealidad. ($\supseteq$) Si $\omega$ cumple esas relaciones, $\ell(x)=\omega_x$ es lineal con $|\ell(x)|\le\nm x$, así que $\ell\in\Bs$ y $\omega=\Phi(\ell)$.`,
              por: 'linealidad'
            },
            {
              md: r`Cada condición involucra finitas coordenadas, que son proyecciones continuas: $\{\omega:\omega_{x+y}-\omega_x-\omega_y=0\}$ es cerrado. Así $\Phi(\Bs)$ es un cerrado del compacto $Y$, luego compacto, y $\Bs\cong\Phi(\Bs)$ es débil* compacto.`,
              por: 'cerrado en compacto'
            }
          ],
          conway: [r`V.3.1 (con $D_x=\{|\alpha|\le1\}$ indexado por la bola).`]
        },
        {
          t: 'thm',
          id: 'cor-3.10',
          origen: 'nuestra',
          demo: [
            {
              md: r`($\imp$) Si $K\subseteq r\Bs$, como $x^*\mapsto rx^*$ es un homeomorfismo débil*, $r\Bs$ es débil* compacto. $K$ es un cerrado dentro de un compacto, luego compacto.`,
              por: 'Alaoglu'
            },
            {
              md: r`($\pmi$, $X$ Banach) Un compacto en un Hausdorff es cerrado (Prop. 3.1). Para cada $x$, $\delta_x(K)$ es compacto en $\R$, así que $\sup_{x^*\in K}|x^*(x)|<\infty$. El PCU en el Banach $X$ da $\sup_{x^*\in K}\nmd{x^*}<\infty$.`,
              por: 'PCU'
            }
          ]
        },
        {
          t: 'thm',
          id: 'prop-3.8',
          demo: [
            {
              md: r`$X$ separable implica $B$ separable: se toma $\{x_n\}$ denso en $B$. $H=[-1,1]^\N$ es compacto y metrizable con $\rho(s,t)=\sum_n2^{-n}|s_n-t_n|$.`,
              por: 'cubo de Hilbert'
            },
            {
              md: r`$\Phi(x^*)=(x^*(x_n))_n$ es continua de $(\Bs,\sdx)$ en $H$ (cada coordenada es $\delta_{x_n}$) e inyectiva: si $x^*(x_n)=y^*(x_n)$ para todo $n$, por densidad y continuidad $x^*=y^*$ en $B$, luego en $X$.`,
              por: 'densidad'
            },
            {
              md: r`Una biyección continua de un compacto (Alaoglu) en un Hausdorff es un homeomorfismo sobre su imagen. Por lo tanto $(\Bs,\sdx)$ es metrizable, con la métrica $d(x^*,y^*)=\sum_n2^{-n}|(x^*-y^*)(x_n)|$.`,
              por: r`compacto $\to$ Hausdorff`
            },
            {
              md: r`**Consecuencia**: un compacto metrizable es secuencialmente compacto, así que si $\sup_n\nmd{x_n^*}\le r$ hay una subsucesión $x^*_{n_k}\wsto x^*$ (aplicado a $r\Bs$).`,
              por: 'compacto métrico'
            }
          ],
          obs: [
            r`**Prueba directa por diagonal**, útil en prueba: $(x_n^*(x_1))_n$ es acotada, luego tiene una subsucesión convergente; dentro de ella se extrae otra que hace converger $x_n^*(x_2)$, etc. La diagonal converge en cada $x_k$, y por densidad y acotación uniforme (criterio de Banach–Steinhaus) converge en todo $x$, hacia un $x^*$ con $\nmd{x^*}\le r$.`
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.6',
          obs: [
            r`El apunte los enuncia sin demostración; en una prueba se pueden *citar*. Usos típicos: (1) en un reflexivo, toda sucesión acotada tiene una subsucesión débil convergente (Kakutani $+$ E–Š, o la prueba directa H6); (2) $X$ no es reflexivo si algún $x^*$ *no* alcanza su norma (James), y esa es la dirección fácil (H7): en un reflexivo todo funcional la alcanza.`
          ]
        },
        { t: 'h', txt: 'Extras usados en ejercicios (H2–H5)' },
        {
          t: 'extra',
          id: 'h2',
          rotulo: 'H2',
          nombre: 'Lema de Mazur (combinaciones convexas)',
          fuente: 'Conway V.1.4 · consecuencia de Prop 3.2',
          hip: r`$X$ normado; $x_n\wto x$.`,
          tes: r`Hay combinaciones convexas de las colas que convergen *en norma* a $x$.`,
          sim: r`$x\in\Adh\conv\{x_k:k\ge n\}\ \forall n$; $\exists\,y_n\in\conv\{x_k:k\ge n\}$ con $\nm{y_n-x}\to0$.`,
          demo: [
            {
              md: r`$C_n=\Adh\conv\{x_k:k\ge n\}$ es convexo cerrado, luego débil cerrado (Prop. 3.2). Como $x_k\in C_n$ para $k\ge n$ y $x_k\wto x$, se tiene $x\in C_n$.`,
              por: 'Prop 3.2'
            },
            {
              md: r`Por definición de adherencia (en norma) se elige $y_n\in\conv\{x_k:k\ge n\}$ con $\nm{y_n-x}<1/n$.`,
              por: 'adherencia'
            }
          ],
          obs: [
            r`Ejemplo: en $\ell^2$, $e_n\wto0$ y $y_n=\frac1n(e_1+\dots+e_n)$ cumple $\nm{y_n}_2=1/\sqrt n\to0$.`
          ]
        },
        {
          t: 'extra',
          id: 'h3',
          rotulo: 'H3',
          nombre: 'Continuidad débil–débil de operadores',
          fuente: 'Conway VI.1.1',
          hip: r`$X,Y$ normados; $T:X\to Y$ lineal.`,
          tes: r`Si $T$ es continuo, también lo es de $(X,\sxd)$ en $(Y,\sigma(Y,Y^*))$. Recíproco: si $X,Y$ son Banach y $y^*\circ T\in X^*$ para todo $y^*\in Y^*$ (por ejemplo, si $T$ es débil–débil continuo), entonces $T\in\LC(X,Y)$.`,
          sim: r`$T\in\LC(X,Y)$, $x_\alpha\wto x\imp Tx_\alpha\wto Tx$. $X,Y$ Banach: $y^*\circ T\in X^*\ \forall y^*\imp T\in\LC(X,Y)$.`,
          demo: [
            {
              md: r`Para $y^*\in Y^*$, $y^*\circ T\in X^*$, así que $y^*(Tx_\alpha)=(y^*\circ T)(x_\alpha)\to(y^*\circ T)(x)=y^*(Tx)$.`,
              por: r`def. de $\wto$`
            },
            {
              md: r`Recíproco, por grafo cerrado: si $x_n\to x$ y $Tx_n\to y$, entonces $y^*(y)=\lim y^*(Tx_n)=\lim(y^*\circ T)(x_n)=y^*(Tx)$ para todo $y^*$, y $y=Tx$ por el Cor. 3.2(b). El Teo 2.5 da $T$ continuo. Si $T$ es débil–débil continuo, $y^*\circ T$ es lineal y débil continuo, luego está en $X^*$ por el Teo 3.4(a).`,
              por: 'Teo 2.5; Cor 3.2(b)'
            }
          ]
        },
        {
          t: 'extra',
          id: 'h4',
          rotulo: 'H4',
          nombre: 'Convergencia débil en espacios concretos',
          fuente: 'Conway III.14.7, V.4.5',
          hip: 'Los espacios clásicos con sus normas.',
          tes: r`Para sucesiones *acotadas*: débil $=$ coordenada a coordenada en $\ell^p$ ($1<p<\infty$) y $\cz$; débil* en $\ell^\infty=(\ell^1)^*$ $=$ coordenada a coordenada; en $C[a,b]$, débil $=$ puntual; en $\ell^1$, débil $=$ fuerte (Schur).`,
          sim: r`$e_n\wto0$ en $\ell^p$ ($1<p<\infty$) y en $\cz$, con $\nm{e_n}=1$; $(e_n)$ no tiene subsucesión débil convergente en $\ell^1$; $t^n$ no tiene subsucesión débil convergente en $C[0,1]$.`,
          demo: [
            {
              md: r`$\ell^p$, $1<p<\infty$: todo $x^*$ es $L_y$ con $y\in\ell^q$ (Teo 3.12), y $L_y(e_n)=y_n\to0$ porque $q<\infty$. En $\cz$: $y\in\ell^1$ (Teo 3.13). Como $\nm{e_n}=1$, no convergen en norma.`,
              por: 'Teo 3.12, 3.13'
            },
            {
              md: r`$\ell^1$: si $e_{n_k}\wto x$, evaluando en las coordenadas ($e_i^*\in\ell^\infty$) se obtiene $x=0$. Pero $y=(1,1,\dots)\in\ell^\infty$ da $L_y(e_{n_k})=1\not\to0$.`,
              por: r`$(\ell^1)^*=\ell^\infty$`
            },
            {
              md: r`$C[0,1]$: si $t^{n_k}\wto x$, con $\delta_t\in X^*$ resulta $x(t)=\lim t^{n_k}$, que es $0$ si $t<1$ y $1$ si $t=1$. Esa $x$ no es continua: contradicción.`,
              por: r`$\delta_t$ continua`
            },
            {
              md: r`Débil* en $\ell^\infty$: si $\sup_n\nm{x^{(n)}}_\infty\le M$ y $x^{(n)}_i\to x_i$ para cada $i$, entonces $\langle y,x^{(n)}\rangle\to\langle y,x\rangle$ para $y\in\coo$, y por densidad de $\coo$ en $\ell^1$ y acotación uniforme, para todo $y\in\ell^1$. El recíproco viene de la Prop. 3.7(a) y de $e_i\in\ell^1$.`,
              por: 'criterio de B–S'
            }
          ],
          obs: [
            r`En $C[a,b]$ la caracterización «$x_n\wto x\sii$ acotada $+$ puntual» usa $C[a,b]^*\iso M[a,b]$ (Teo 3.17) y convergencia dominada (Conway III.14.7). La dirección fácil, débil $\imp$ puntual (con $\delta_t$), basta casi siempre.`
          ]
        },
        { t: 'fig', fig: 'tn', id: 'fig-tn', corto: r`$t^n$`,
          titulo: r`$t^n$ en $C[0,1]$: acotada y sin subsucesión débil`,
          uso: r`**Reproducir** sube $N$; mueve $t$ para evaluar con $\delta_t$.`,
          md: r`Si una subsucesión $t^{n_k}$ convergiera débil a algún $x\in C[0,1]$, evaluando con $\delta_t\in C[0,1]^*$ sería $x(t)=\lim t^{n_k}$: $0$ para $t<1$ y $1$ en $t=1$, que no es continua. Así $(t^n)$ es acotada sin subsucesiones débilmente convergentes, y $C[0,1]$ no es reflexivo ([[h4|H4]], [[h6|H6]]).` },
        {
          t: 'extra',
          id: 'h5',
          rotulo: 'H5',
          nombre: 'Inmersiones isométricas',
          fuente: 'Conway V.3 · aplicaciones de HB y Alaoglu',
          hip: r`(i) $X$ separable. (ii) $X$ normado cualquiera; $K=(\Bs,\sdx)$.`,
          tes: r`(i) $X$ es isométrico a un subespacio de $\ell^\infty$. (ii) $X$ es isométrico a un subespacio de $C(K)$, con $K$ compacto Hausdorff.`,
          sim: r`(i) $Tx=(x_n^*(x))_n$, con $x_n^*$ normante de $x_n$ y $\{x_n\}$ denso. (ii) $(\Phi x)(x^*)=x^*(x)$, $\nm{\Phi x}_\infty=\nm x$.`,
          demo: [
            {
              md: r`(i) Cor. 3.2(a): $\nmd{x_n^*}=1$ y $x_n^*(x_n)=\nm{x_n}$. Entonces $\nm{Tx}_\infty\le\nm x$. Dado $x$ y $\eps>0$, se elige $\nm{x-x_n}<\eps$ y queda $|x_n^*(x)|\ge x_n^*(x_n)-\nm{x_n-x}\ge\nm{x_n}-\eps\ge\nm x-2\eps$. Luego $\nm{Tx}_\infty=\nm x$.`,
              por: 'Cor 3.2(a)'
            },
            {
              md: r`(ii) $\Phi x=\delta_x|_K$ es débil* continua en $K$, y $K$ es compacto Hausdorff (Alaoglu, Prop. 3.1). Además $\nm{\Phi x}_\infty=\max_{x^*\in\Bs}|x^*(x)|=\nm x$.`,
              por: 'Teo 3.5; Cor 3.3'
            }
          ]
        },
        { t: 'h', txt: 'Ejercicios de la §3.3' },
        {
          t: 'p',
          md: r`Los Ej. 3.3.1–3.3.4 son los Teoremas 3.11, 3.12, A9.2 y 3.13 (demostrados en la §3.5). Los Ej. 3.3.7–3.3.9 son las Prop. 3.4–3.6 y el Cor. 3.10 (demostrados arriba). Quedan:`
        },
        { t: 'ejercicio', ej: 'ej-3.3.5' },
        { t: 'ejercicio', ej: 'ej-3.3.6' },
        { t: 'ejercicio', ej: 'ej-3.3.10' }
      ]
    }
  ]
};
