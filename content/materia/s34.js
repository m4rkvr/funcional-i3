/* ============================================================
   content/materia/s34.js — §3.4 · Espacios reflexivos

   Del apunte mejorado (interr_3/apunte/a34.tex), en el orden del
   apunte. Los resultados con número traen SOLO su id: el enunciado vive en
   content/enunciados.js y se junta en content/index.js. Las demostraciones
   son pasos { md, por }: `por` es la justificación que va a la derecha,
   entre corchetes, como en los formularios.
   ============================================================ */

const r = String.raw;

export default {
  id: 's34',
  num: '3.4',
  romano: 'IV',
  vineta: 'espejo',
  paginas: 'pp. 20–23',
  titulo: 'Espacios reflexivos',
  corto: 'Reflexivos',
  bajada: r`Helly, Goldstine y Kakutani; convexidad uniforme y Milman–Pettis; qué espacios no son reflexivos y por qué.`,
  partes: [
    {
      id: '3-4',
      num: '3.4',
      titulo: 'Espacios reflexivos',
      resumen: r`Helly, Goldstine y Kakutani; convexidad uniforme y Milman–Pettis; qué espacios no son reflexivos y por qué.`,
      bloques: [
        {
          t: 'p',
          md: r`Recordar: $X$ es reflexivo si la isometría canónica $J:X\to X^{**}$ es sobreyectiva. Como $J$ es isometría, $J(B)\subseteq\Bss$, y *$X$ es reflexivo sii $J(B)=\Bss$*. En general la inclusión es estricta, pero $J(B)$ siempre es débil* denso en $\Bss$ (Goldstine). Eso es lo que permite caracterizar la reflexividad por compacidad (Kakutani).`
        },
        {
          t: 'thm',
          id: 'lema-3.2',
          idea: r`si $\alpha\notin\Adh C$, separar $\alpha$ del convexo cerrado $\Adh C\subseteq\R^d$ (Cor. 3.8 en $\R^d$) y tomar sup sobre la bola: la hipótesis queda violada.`,
          demo: [
            {
              md: r`$C$ es la imagen de la bola convexa por la aplicación lineal $x\mapsto(x_i^*(x))_i$, luego es convexo, y $\Adh C$ es convexo cerrado en $\R^d$.`,
              por: 'imagen lineal de convexo'
            },
            {
              md: r`Si $\alpha\notin\Adh C$, el Cor. 3.8 en $\R^d$ da $z\in\R^d$ y $\gamma$ con $\sum_iz_iy_i\le\gamma<\sum_iz_i\alpha_i$ para todo $y\in\Adh C$.`,
              por: 'Cor 3.8'
            },
            {
              md: r`Con $y=(x_i^*(x))_i$ y $\nm x\le1$: $(\sum_iz_ix_i^*)(x)\le\gamma$. Tomando sup en $x\in B$ (simétrica): $\nmd{\sum_iz_ix_i^*}\le\gamma<\sum_iz_i\alpha_i$, contra la hipótesis.`,
              por: r`def. de $\nmd\cdot$`
            }
          ]
        },
        {
          t: 'thm',
          id: 'lema-3.3',
          demo: [
            {
              md: r`$J(B)\subseteq\Bss$ (Cor. 3.3) y $\Bss$ es débil* cerrada (Prop. 3.2(b) aplicada al espacio $X^*$). Luego $\Adh^{w*}J(B)\subseteq\Bss$.`,
              por: 'Prop 3.2(b)'
            },
            {
              md: r`Sean $x^{**}\in\Bss$ y una vecindad básica $V=\{y^{**}:|y^{**}(x_i^*)-x^{**}(x_i^*)|<\eps,\ i=1..d\}$. Se pone $\alpha_i=x^{**}(x_i^*)$.`,
              por: r`base de $\sigma(X^{**},X^*)$`
            },
            {
              md: r`Para $z\in\R^d$: $\sum_i\alpha_iz_i=x^{**}(\sum_iz_ix_i^*)\le\nmdd{x^{**}}\nmd{\sum_iz_ix_i^*}\le\nmd{\sum_iz_ix_i^*}$. Es la hipótesis de Helly.`,
              por: r`$\nmdd{x^{**}}\le1$`
            },
            {
              md: r`Helly da $x\in B$ con $|x_i^*(x)-\alpha_i|<\eps$, es decir $|\delta_x(x_i^*)-x^{**}(x_i^*)|<\eps$: $\delta_x\in V\cap J(B)$.`,
              por: 'Lema 3.2'
            }
          ],
          obs: [
            r`El apunte escribe $\alpha_i=x^{**}(x_i)$, que es una errata: debe ser $x^{**}(x_i^*)$, porque $x^{**}$ actúa sobre $X^*$.`
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.8',
          origen: 'reordenada',
          demo: [
            {
              md: r`**($\imp$)** $J$ es biyectiva y $B=J^{-1}(\Bss)$. Por Alaoglu (aplicado a $X^*$), $\Bss$ es compacta para $\sigma(X^{**},X^*)$. Basta ver que $J^{-1}:(X^{**},\sigma(X^{**},X^*))\to(X,\sxd)$ es continua, porque la imagen continua de un compacto es compacta.`,
              por: 'Teo 3.5'
            },
            {
              md: r`Si $x^{**}_\alpha\wsto x^{**}$, con $x_\alpha=J^{-1}x^{**}_\alpha$ y $x=J^{-1}x^{**}$: para cada $x^*$, $x^*(x_\alpha)=x^{**}_\alpha(x^*)\to x^{**}(x^*)=x^*(x)$, es decir $x_\alpha\wto x$.`,
              por: r`def. $\wsto$, $\wto$`
            },
            {
              md: r`**($\pmi$)** $J:(X,\sxd)\to(X^{**},\sigma(X^{**},X^*))$ es continua por el mismo cálculo: $x_\alpha\wto x\imp\delta_{x_\alpha}(x^*)=x^*(x_\alpha)\to x^*(x)$.`,
              por: 'def.'
            },
            {
              md: r`Si $B$ es débil compacta, $J(B)$ es débil* compacto, luego débil* cerrado (Hausdorff). Por Goldstine, $J(B)=\Adh^{w*}J(B)=\Bss$, y $X$ es reflexivo.`,
              por: 'Lema 3.3'
            }
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.11',
          origen: 'nuestra',
          demo: [
            {
              md: r`($\imp$, vale en cualquier normado) Un débil compacto es débil cerrado (Hausdorff). Además cada $x^*(K)$ es compacto en $\R$, así que $K$ es débilmente acotado, y por el PCU sobre el Banach $X^*$ (como en la Prop. 3.6) $K$ es acotado.`,
              por: 'PCU'
            },
            {
              md: r`($\pmi$) Si $K\subseteq rB$, $rB$ es débil compacta (Kakutani y $x\mapsto rx$ homeomorfismo débil). $K$ es un débil cerrado dentro de un débil compacto, luego débil compacto.`,
              por: 'Teo 3.8'
            },
            { md: r`Si $K$ es convexo, débil cerrado $\sii$ cerrado (Prop. 3.2(a)).`, por: 'Mazur' }
          ]
        },
        {
          t: 'thm',
          id: 'cor-3.12',
          demo: [
            {
              md: r`$B_0=X_0\cap B$. Sea $(x_\alpha)$ una red en $B_0$. Como $B$ es débil compacta, hay una subred $y_\beta\wto y\in B$ (débil en $X$). $X_0$ es convexo cerrado, luego débil cerrado, así que $y\in X_0$ e $y\in B_0$.`,
              por: 'Kakutani; Prop 3.2'
            },
            {
              md: r`Esa convergencia es también en $\sigma(X_0,X_0^*)$: si $x_0^*\in X_0^*$, el Cor. 3.1 lo extiende a $x^*\in X^*$, y $x_0^*(y_\beta)=x^*(y_\beta)\to x^*(y)=x_0^*(y)$.`,
              por: 'Cor 3.1'
            },
            {
              md: r`Así $B_0$ es $\sigma(X_0,X_0^*)$-compacta, y $X_0$, que es Banach por ser cerrado en un Banach, es reflexivo por Kakutani.`,
              por: 'Teo 3.8'
            }
          ],
          obs: [
            r`**Uso típico (contrarrecíproco):** si un Banach $X$ contiene un subespacio cerrado isométrico a un no reflexivo, $X$ no es reflexivo. Por ejemplo, $C[0,1]$ contiene una copia isométrica de $\cz$ (funciones «carpa» $h_n$ con soportes disjuntos que se acumulan en $0$; $a\mapsto\sum_na_nh_n$), luego no es reflexivo.`
          ]
        },
        {
          t: 'thm',
          id: 'lema-3.4',
          demo: [
            { md: r`$\diam A\le\diam\bar A^*$ porque $A\subseteq\bar A^*$.`, por: 'inclusión' },
            {
              md: r`Sea $\kappa=\diam A$, de modo que $A-A\subseteq\kappa\Bss$. Si $x^{**},y^{**}\in\bar A^*$, hay redes $x^{**}_\alpha\wsto x^{**}$ e $y^{**}_\alpha\wsto y^{**}$ en $A$, que se pueden indexar con el mismo conjunto dirigido (producto). Entonces $x^{**}_\alpha-y^{**}_\alpha\wsto x^{**}-y^{**}$ (Prop. 3.5).`,
              por: 'redes'
            },
            {
              md: r`$\kappa\Bss$ es débil* cerrada (Prop. 3.2(b)), así que $x^{**}-y^{**}\in\kappa\Bss$, es decir $\nmdd{x^{**}-y^{**}}\le\kappa$.`,
              por: 'Prop 3.2(b)'
            }
          ]
        },
        { t: 'h', txt: 'Convexidad uniforme y Milman–Pettis' },
        {
          t: 'p',
          md: r`$X$ es **uniformemente convexo** si para cada $\eps>0$ hay $\delta>0$ tal que $x,y\in B$ y $\nm{x-y}>\eps$ implican $\nm{\frac{x+y}2}\le1-\delta$. Geométricamente: los puntos medios de cuerdas largas quedan lejos de la esfera. Es una propiedad de la *norma*, no de la topología.`
        },
        {
          t: 'extra',
          id: 'h9',
          rotulo: 'H9',
          nombre: r`Hilbert es uniformemente convexo; $\ell^1,\ell^\infty,\cz,C[0,1]$ no`,
          fuente: 'ley del paralelogramo',
          hip: r`$H$ con producto interno ($\nm x^2=\langle x,x\rangle$), por ejemplo $\ell^2$ o $L^2$.`,
          tes: r`$H$ es uniformemente convexo con $\delta(\eps)=1-\sqrt{1-\eps^2/4}$. Las normas $\nm\cdot_1$ y $\nm\cdot_\infty$ no lo son.`,
          sim: r`$x,y\in B$, $\nm{x-y}>\eps\imp\nm{\frac{x+y}2}^2=\frac{\nm x^2+\nm y^2}2-\nm{\frac{x-y}2}^2<1-\frac{\eps^2}4$.`,
          demo: [
            {
              md: r`Ley del paralelogramo: $\nm{x+y}^2+\nm{x-y}^2=2\nm x^2+2\nm y^2$. Dividiendo por $4$ y usando $\nm x,\nm y\le1$ y $\nm{x-y}>\eps$ sale la desigualdad del Símb.; se toma raíz.`,
              por: 'paralelogramo'
            },
            {
              md: r`$\ell^1$: $x=e_1$, $y=e_2$ tienen $\nm{x-y}_1=2$ y $\nm{\frac{x+y}2}_1=1$. $\ell^\infty$ y $\cz$: $x=e_1+e_2$, $y=e_1-e_2$ tienen $\nm{x-y}_\infty=2$ y $\nm{\frac{x+y}2}_\infty=1$. En $C[0,1]$ se hace lo mismo con funciones que valen $1$ en un punto común.`,
              por: 'contraejemplo'
            }
          ],
          obs: [
            r`$\ell^p$ y $L^p$ con $1<p<\infty$ son uniformemente convexos (desigualdades de Clarkson); el apunte lo da como ejemplo sin prueba.`
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.9',
          origen: 'reordenada',
          idea: r`por Goldstine, $x^{**}$ se aproxima débil* por $J(B)$. La convexidad uniforme hace que los puntos de $J(B)$ «cerca» de $x^{**}$ en una dirección normante estén todos a distancia $\le\eps$ entre sí, y el Lema 3.4 transfiere ese diámetro pequeño a la adherencia débil*. Así $x^{**}$ está en la adherencia *en norma* de $J(B)$, que es cerrada.`,
          demo: [
            {
              md: r`Sea $x^{**}\in\Bss$; por homogeneidad basta el caso $\nmdd{x^{**}}=1$ (si es $0$, $x^{**}=\delta_0$). Sean $\eps>0$ y $\delta$ el de la convexidad uniforme.`,
              por: 'reducción'
            },
            {
              md: r`Hay $x^*\in\Bs$ con $x^{**}(x^*)>1-\delta$, y $V=\{y^{**}:y^{**}(x^*)>1-\delta\}$ es un abierto débil* que contiene a $x^{**}$.`,
              por: r`def. de $\nmdd\cdot$`
            },
            {
              md: r`Si $\delta_x,\delta_y\in V\cap J(B)$: $\nm{\frac{x+y}2}\ge x^*(\frac{x+y}2)>1-\delta$, luego $\nm{x-y}\le\eps$ (contrarrecíproco de la convexidad uniforme). Así $\diam(V\cap J(B))\le\eps$, porque $J$ es isometría.`,
              por: 'convexidad uniforme'
            },
            {
              md: r`Por Goldstine, $x^{**}\in\Adh^{w*}J(B)$. Como $V$ es abierto, $x^{**}\in V\cap\Adh^{w*}J(B)\subseteq\Adh^{w*}(V\cap J(B))$ (en todo espacio topológico, $A\cap\Adh B\subseteq\Adh(A\cap B)$ si $A$ es abierto).`,
              por: 'Lema 3.3'
            },
            {
              md: r`El Lema 3.4 da $\diam\Adh^{w*}(V\cap J(B))\le\eps$. Como $V\cap J(B)\ne\emptyset$, $\dist(x^{**},J(B))\le\eps$.`,
              por: 'Lema 3.4'
            },
            {
              md: r`Con $\eps\to0$, $x^{**}$ está en la adherencia en norma de $J(B)$. Como $X$ es Banach, $J(B)$ es completo y por lo tanto cerrado. Luego $x^{**}\in J(B)$.`,
              por: 'completitud'
            }
          ]
        },
        { t: 'fig', fig: 'unif-convexo', id: 'fig-uconv', corto: 'Convexidad uniforme',
          titulo: r`El módulo de convexidad $\delta(\eps)$ de las bolas de $\ell^p$`,
          uso: r`Mueve $p$ y $\eps$; **Reproducir** lleva $p$ de $2$ a $\infty$.`,
          md: r`$\delta(\eps)$ es cuánto queda dentro de la bola, como mínimo, el punto medio de dos puntos de la esfera a distancia $\ge\eps$. En el disco ($p=2$) es $1-\sqrt{1-\eps^2/4}$ (el paralelogramo, [[h9|H9]]); con $1<p<\infty$ es positivo; con $p=1$ o $p=\infty$ es $0$: hay caras planas. Positivo para todo $\eps$ es **uniformemente convexo**, y eso da reflexivo ([[teo-3.9|Teo 3.9]], Milman–Pettis).` },
        {
          t: 'thm',
          id: 'prop-3.9',
          demo: [
            {
              md: r`Si $x=0$ es trivial. Si no, para $n$ grande $x_n\ne0$, y con $y_n=x_n/\nm{x_n}$, $y=x/\nm x$ se tiene $y_n\wto y$ (Prop. 3.4: escalares que convergen por redes débilmente convergentes).`,
              por: 'Prop 3.4'
            },
            {
              md: r`$\frac{y_n+y}2\wto y$, y por la Prop. 3.6(a), $1=\nm y\le\liminf\nm{\frac{y_n+y}2}\le1$.`,
              por: 's.c.i.'
            },
            {
              md: r`Si $\nm{y_n-y}\not\to0$, hay $\eps>0$ y una subsucesión con $\nm{y_{n_k}-y}>\eps$, y la convexidad uniforme da $\nm{\frac{y_{n_k}+y}2}\le1-\delta$, que contradice el paso 2. Luego $y_n\to y$ y $x_n=\nm{x_n}y_n\to\nm x\,y=x$.`,
              por: 'convexidad uniforme'
            }
          ]
        },
        {
          t: 'thm',
          id: 'prop-3.10',
          demo: [
            {
              md: r`**($\imp$)** Si $X$ es reflexivo, $X^{**}=J(X)$, así que los funcionales sobre $X^*$ que definen $\sigma(X^*,X^{**})$ son las evaluaciones $\delta_x$, y $\sigma(X^*,X^{**})=\sigma(X^*,X)$. Por Alaoglu, $\Bs$ es compacta para esa topología, y por Kakutani (para el Banach $X^*$), $X^*$ es reflexivo.`,
              por: 'Teo 3.5, 3.8'
            },
            {
              md: r`**($\pmi$)** $J(X)$ es completo ($X$ Banach, $J$ isometría), luego cerrado en $X^{**}$. Si $J(X)\ne X^{**}$, el Cor. 3.4 da $\xi\in X^{***}$ no nulo con $\xi|_{J(X)}=0$.`,
              por: 'Cor 3.4'
            },
            {
              md: r`Como $X^*$ es reflexivo, $\xi=\delta_{x^*}$ para algún $x^*\in X^*$, con $x^*\ne0$. Para todo $x$: $0=\xi(J(x))=J(x)(x^*)=x^*(x)$, así que $x^*=0$: contradicción.`,
              por: r`reflexividad de $X^*$`
            }
          ]
        },
        { t: 'h', txt: 'Extras: consecuencias de la reflexividad (H6–H8)' },
        {
          t: 'extra',
          id: 'h6',
          rotulo: 'H6',
          nombre: 'Subsucesiones débiles en reflexivos',
          fuente: 'Conway V.4 · Eberlein–Šmulian',
          hip: r`$X$ reflexivo; $(x_n)$ acotada, $\nm{x_n}\le M$.`,
          tes: r`$(x_n)$ tiene una subsucesión débilmente convergente.`,
          sim: r`$X$ reflexivo, $\sup\nm{x_n}<\infty\imp\exists\,x_{n_k}\wto x$, con $\nm x\le\liminf\nm{x_{n_k}}$.`,
          idea: r`reducirse al subespacio separable $Y=\Adh\spn\{x_n\}$ y usar que la bola de $Y^{**}=(Y^*)^*$ es débil* compacta *y metrizable* porque $Y^*$ es separable.`,
          demo: [
            {
              md: r`$Y=\Adh\spn\{x_n\}$ es separable (combinaciones racionales), cerrado y por lo tanto reflexivo.`,
              por: 'Cor 3.12'
            },
            {
              md: r`$Y^{**}=J_Y(Y)$ es separable, y entonces $Y^*$ es separable (A9.1 aplicado al espacio $Y^*$).`,
              por: 'A9.1'
            },
            {
              md: r`Por Alaoglu y la Prop. 3.8 aplicadas al Banach separable $Y^*$, la bola $M\,B_{Y^{**}}$ es débil* compacta y metrizable. Por eso $(J_Yx_n)$ tiene una subsucesión $J_Yx_{n_k}\wsto\xi=J_Yy$ (reflexividad de $Y$), es decir $y^*(x_{n_k})\to y^*(y)$ para todo $y^*\in Y^*$.`,
              por: 'Prop 3.8'
            },
            {
              md: r`Si $x^*\in X^*$, $x^*|_Y\in Y^*$, así que $x^*(x_{n_k})\to x^*(y)$: $x_{n_k}\wto y$ en $X$.`,
              por: 'restricción'
            }
          ],
          obs: [
            r`En un no reflexivo puede fallar: $(e_n)$ en $\ell^1$ y $(t^n)$ en $C[0,1]$ son acotadas sin subsucesión débil convergente (H4). Ese es un modo rápido de probar que *no* son reflexivos.`
          ]
        },
        {
          t: 'extra',
          id: 'h7',
          rotulo: 'H7',
          nombre: 'En un reflexivo todo funcional alcanza su norma',
          fuente: 'Kakutani · James',
          hip: r`$X$ reflexivo; $x^*\in X^*$.`,
          tes: r`$\nmd{x^*}=\max_{x\in B}x^*(x)$: el sup se alcanza. (James: si esto vale para todo $x^*$ y $X$ es Banach, entonces $X$ es reflexivo.)`,
          sim: r`$\exists\,x_0\in B$: $x^*(x_0)=\nmd{x^*}$. Contrarrecíproco: si algún $x^*$ no alcanza su norma, $X$ no es reflexivo.`,
          demo: [
            {
              md: r`$B$ es débil compacta (Kakutani) y $x^*$ es débil continuo, luego alcanza su máximo en $B$, que es $\nmd{x^*}$.`,
              por: 'Teo 3.8; Weierstrass'
            }
          ],
          obs: [
            r`Funcionales que no alcanzan su norma: en $\cz$, $f(x)=\sum_{i\ge1}2^{-i}x_i$ ($\nmd f=1$; para lograr $1$ habría que tener $x_i=1$ para todo $i$, que no está en $\cz$). En $C[0,1]$, $\int_0^{1/2}x-\int_{1/2}^1x$. En $L^1[0,1]$, $f\mapsto\int_0^1t\,f(t)\,dt$ ($\nmd\cdot=\nm t_\infty=1$, y $|\int tf|<\int|f|$ si $f\ne0$). En $\ell^1$, $L_y$ con $y_i=1-\frac1i$.`
          ]
        },
        {
          t: 'extra',
          id: 'h8',
          rotulo: 'H8',
          nombre: 'Espacios no reflexivos y por qué',
          fuente: 'resumen',
          hip: 'Los espacios clásicos.',
          tes: r`Reflexivos: dimensión finita, Hilbert, $\ell^p$ y $L^p$ con $1<p<\infty$. No reflexivos: $\cz$, $\ell^1$, $\ell^\infty$, $C[0,1]$, $L^1[0,1]$, $L^\infty$.`,
          sim: r`Herramientas: (1) H7 (James); (2) H6/H4 (sucesión acotada sin subsucesión débil); (3) $X$ separable con $X^*$ no separable; (4) Prop. 3.10; (5) Cor. 3.12 (subespacio no reflexivo).`,
          demo: [
            {
              md: r`$\cz$: $f=(2^{-i})\in\ell^1=\cz^*$ no alcanza su norma (H7). Otra vía: si $\cz$ fuera reflexivo, $\cz\iso\cz^{**}\iso(\ell^1)^*\iso\ell^\infty$, pero $\cz$ es separable y $\ell^\infty$ no.`,
              por: 'H7; separabilidad'
            },
            {
              md: r`$\ell^1$: $\ell^1\iso\cz^*$, así que si $\ell^1$ fuera reflexivo, $\cz$ también (Prop. 3.10, $\pmi$). También: $(e_n)$ no tiene subsucesión débil convergente (H4).`,
              por: 'Prop 3.10'
            },
            { md: r`$\ell^\infty\iso(\ell^1)^*$: si fuera reflexivo, $\ell^1$ lo sería (Prop. 3.10).`, por: 'Prop 3.10' },
            {
              md: r`$C[0,1]$: $(t^n)$ (H4), el funcional del H1(b) o la copia de $\cz$ (Cor. 3.12). $L^1[0,1]$: H7 con $\int tf$. $L^\infty$: es el dual de $L^1$ (Prop. 3.10).`,
              por: 'H4, H7'
            }
          ]
        },
        { t: 'h', txt: 'Ejercicios de la §3.4: minimización' },
        { t: 'p', md: 'Los ejercicios 3.4.3–5 repiten los 3.3.7–9 (ya resueltos).' },
        { t: 'ejercicio', ej: 'ej-3.4.2' },
        { t: 'ejercicio', ej: 'ej-3.4.1' }
      ]
    }
  ]
};
