/* ============================================================
   content/formulario.js — el formulario LEGAL, caja por caja

   De interr_3/formulario_I3_legal.tex: las mismas secciones, en el mismo
   orden, con cada caja (que trae su enunciado de content/enunciados.js por
   `ref`, o el suyo propio si es un extra H) y sus Consecuencias numeradas
   con [de qué se deducen]. `hot` es la ★ de «resultado central».

   `ubic` es la plana (1–6) y la columna (izq/der) donde EMPIEZA la caja en
   el PDF impreso: sale del .aux del LaTeX (zref), como el \Donde de la
   guía. Sirve para los simulacros 4–6, que se hacen con el papel.
   ============================================================ */

const r = String.raw;

export const SECCIONES_F = [
  {
    titulo: '§3.1 · Dual y bidual',
    paginas: 'apunte pp. 13–14',
    grupos: [
      { id: 'def-dual', ubic: { plana: 1, col: 'izq' }, cajas: [{ tipo: 'def', ref: 'def-dual' }] },
      {
        id: 'teo-3.1',
        ubic: { plana: 1, col: 'izq' },
        cajas: [{ tipo: 'res', ref: 'teo-3.1' }],
        cons_de: 'del Teo 3.1 y del Teo 2.1',
        cons: [
          {
            titulo: r`Norma dual: cota $+$ extremal`,
            md: r`$\nmd{x^*}=\kappa$ sii $|x^*(x)|\le\kappa\nm x$ $\forall x$ y hay $\nm{x_k}\le1$ con $x^*(x_k)\to\kappa$; extremal $=$ «signo del núcleo», aproximado si no es admisible.`,
            por: 'Teo 2.1'
          },
          {
            titulo: 'Normas usuales',
            md: r`$\delta_t$ en $C[a,b]$: $1$. $\int_0^1x\rho$ en $C[0,1]$: $\nm\rho_{L^1}$. $\sum y_ix_i$: en $\ell^p$ $\nm y_q$, en $\cz$ $\nm y_1$, en $\ell^1$ $\nm y_\infty$. $\sum_ka_kx(t_k)$ en $C[0,1]$: $\sum|a_k|$ (poligonal $=\sgn a_k$ en $t_k$).`,
            por: 'receta'
          },
          {
            titulo: 'Ej 3.1.1 · funcional discontinuo',
            md: r`$\dim X=\infty$ $\imp$ $\exists\ell$ lineal discontinuo: base de Hamel, $\ell(\sum y_ie_i)=\sum\alpha_iy_i$ con $\alpha_{i_n}=n\nm{e_{i_n}}$, así $\ell(e_{i_n}/\nm{e_{i_n}})=n$. $X'=X^*\sii\dim X<\infty$.`,
            por: 'Hamel; Teo 2.10'
          },
          {
            titulo: r`Ej 3.1.2 · $\delta_0$`,
            md: r`$\nmd{\delta_0}=1$ con $\nm\cdot_\infty$ ($f\equiv1$); discontinua con $\nm\cdot_{L^1}$: $f_n=(1-nt)^+$, $\nm{f_n}_{L^1}=\frac1{2n}$, $\delta_0(f_n)=1$; $\Ker\delta_0$ denso en $(C,\nm\cdot_{L^1})$.`,
            por: 'Cor 3.6'
          },
          {
            titulo: r`Ej 3.1.3 · $\ell_\rho$`,
            md: r`$\rho\in L^1$: $\nmd{\ell_\rho}=\nm\rho_{L^1}$ con $x_\eps=\frac{\rho_c}{|\rho_c|+\eps}$ ($\rho_c$ continua, $\nm{\rho-\rho_c}_1\le\eps$): $\ell_\rho(x_\eps)\ge\nm\rho_1-3\eps$. Puede no alcanzarse: $\rho=\uno_{[0,\frac12]}-\uno_{(\frac12,1]}$.`,
            por: r`densidad de $C$ en $L^1$`
          },
          {
            titulo: r`Ej 3.1.4 · $\int\sin(n\pi t)x$`,
            md: r`$\nmd{x_n^*}=\int_0^1|\sin n\pi t|=\frac2\pi$; $x_n^*(p)=\frac{p(0)-\cos(n\pi)p(1)}{n\pi}+\frac1{n\pi}\int\cos(n\pi t)p'\to0$; por Weierstrass $+$ cota uniforme, $x_n^*(x)\to0$ $\forall x$: $x_n^*\wsto0$ y $\nmd{x_n^*}\not\to0$.`,
            por: 'criterio de B–S',
            hot: true
          },
          {
            titulo: 'Completitud',
            md: r`$X^*$ es Banach aunque $X$ no lo sea: $(\coo,\nm\cdot_2)^*\iso\ell^2$.`,
            por: '§2.1 Ej 16'
          }
        ]
      }
    ]
  },
  {
    titulo: '§3.2 · Hahn–Banach',
    paginas: 'apunte pp. 13–16',
    grupos: [
      {
        id: 'teo-3.2',
        ubic: { plana: 1, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'teo-3.2', hot: true }],
        cons_de: 'de la demostración',
        cons: [
          {
            titulo: 'Un paso (Lema 3.2.A)',
            md: r`$e\notin F$: $\ell(x)+tc\le f(x+te)$ $\forall x,t$ sii $c\in\big[\sup_{x',s>0}\frac{\ell(x')-f(x'-se)}s,\ \inf_{x,t>0}\frac{f(x+te)-\ell(x)}t\big]$, intervalo no vacío por convexidad: $\frac{tx'+sx}{s+t}=\frac t{s+t}(x'-se)+\frac s{s+t}(x+te)$.`,
            por: 'convexidad'
          },
          {
            titulo: 'Zorn',
            md: r`extensiones parciales dominadas, ordenadas por extensión; una maximal está definida en todo $E$.`,
            por: 'Zorn'
          },
          {
            titulo: 'Continuidad',
            md: r`si $f\le C\nm\cdot$ y $\ell\le f$: $|\ell(x)|=\max\{\ell(x),\ell(-x)\}\le C\nm x$.`,
            por: r`$\ell(-x)$`
          },
          {
            titulo: r`Sublineal $f=\limsup$`,
            md: r`en $\ell^\infty$: $\lim$ en $c$ se extiende a $L$ con $\liminf x_n\le L(x)\le\limsup x_n$.`,
            por: 'Teo 3.2'
          }
        ]
      },
      {
        id: 'cor-3.1',
        ubic: { plana: 1, col: 'der' },
        cajas: [{ tipo: 'cor', ref: 'cor-3.1' }],
        cons: [
          {
            titulo: 'No unicidad',
            md: r`en $(\R^2,\nm\cdot_1)$, $\ell_0(t,0)=t$ se extiende a $a+cb$ con $|c|\le1$; en $\nm\cdot_2$ es única ($c=0$).`,
            por: 'Teo 3.11'
          },
          { titulo: 'Desde un denso', md: 'la extensión continua es única (y conserva la norma).', por: 'continuidad' }
        ]
      },
      {
        id: 'cor-3.2',
        ubic: { plana: 1, col: 'der' },
        cajas: [{ tipo: 'cor', ref: 'cor-3.2' }],
        cons: [
          { titulo: r`$X^*\ne\{0\}$`, md: r`si $X\ne\{0\}$; y $x=0\sii x^*(x)=0\ \forall x^*$.`, por: 'Cor 3.2' }
        ]
      },
      {
        id: 'cor-3.3',
        ubic: { plana: 1, col: 'der' },
        cajas: [{ tipo: 'cor', ref: 'cor-3.3' }],
        cons: [
          {
            titulo: 'Asimetría',
            md: r`$\nm x=\max_{\nmd{x^*}\le1}x^*(x)$ siempre se alcanza; $\nmd{x^*}=\sup_{\nm x\le1}x^*(x)$ no siempre (H7).`,
            por: 'Cor 3.2(a)'
          }
        ]
      },
      {
        id: 'cor-3.4',
        ubic: { plana: 2, col: 'izq' },
        cajas: [{ tipo: 'cor', ref: 'cor-3.4', hot: true }],
        cons_de: 'del Cor 3.4 (A10.1)',
        cons: [
          {
            titulo: 'Construcción',
            md: r`en $Y\oplus\R x_0$, $\ell_0(y+tx_0)=t$; $\nm{y+tx_0}=|t|\nm{x_0+\frac yt}\ge|t|d$, luego $\nm{\ell_0}=\frac1d$; se extiende.`,
            por: 'Cor 3.1'
          }
        ]
      },
      {
        id: 'h1',
        ubic: { plana: 2, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h1',
            rotulo: 'H1',
            nombre: 'Distancias por dualidad',
            fuente: 'A10.1 · Conway V.4.7–4.8',
            hip: r`(a) $Y$ subespacio cerrado. (b) $f\in X^*\setminus\{0\}$.`,
            tes: r`(a) La distancia a $Y$ es un *máximo* dual. (b) Distancia a un hiperplano; se alcanza sii $f$ alcanza su norma.`,
            sim: r`(a) $\dist(x_0,Y)=\max\{T(x_0):T\in\ann Y,\ \nm T\le1\}$. (b) $\dist(x_0,\Ker f)=\frac{|f(x_0)|}{\nmd f}$.`,
            hot: true
          }
        ],
        cons: [
          {
            titulo: 'Prueba (a)',
            md: r`$T(x_0)=T(x_0-y)\le\nm{x_0-y}$; el $T$ normalizado del Cor 3.4 alcanza.`,
            por: 'Cor 3.4'
          },
          {
            titulo: 'Prueba (b)',
            md: r`$|f(x_0)|\le\nmd f\nm{x_0-y}$; $\nm z=1$, $f(z)>\nmd f-\eps$, $y=x_0-\frac{f(x_0)}{f(z)}z\in\Ker f$.`,
            por: 'casi normante'
          },
          {
            titulo: 'Sin punto más cercano',
            md: r`en $C[0,1]$, $f=\int_0^{1/2}-\int_{1/2}^1$: $\nmd f=1$ no alcanzada, ningún $x_0\notin\Ker f$ tiene proyección.`,
            por: '(b)'
          }
        ]
      },
      {
        id: 'cor-3.5',
        ubic: { plana: 2, col: 'izq' },
        cajas: [{ tipo: 'cor', ref: 'cor-3.5' }],
        cons: [
          {
            titulo: 'Uso',
            md: r`$\spn\{x_n\}$ es denso sii [$x^*(x_n)=0\ \forall n\imp x^*=0$] (I2 2026-1, Ej 1).`,
            por: 'Cor 3.5'
          }
        ]
      },
      {
        id: 'cor-3.6',
        ubic: { plana: 2, col: 'izq' },
        cajas: [{ tipo: 'cor', ref: 'cor-3.6', hot: true }],
        cons: [
          {
            titulo: 'Prueba',
            md: r`$\ell(x_0)=1$, $x^*$ del Cor 3.4 nulo en $\Ker\ell$ con $x^*(x_0)=1$; $\ell(x)x_0-x\in\Ker\ell\imp\ell=x^*$.`,
            por: 'Cor 3.4'
          },
          {
            titulo: 'Conjuntos de nivel (I2 P3)',
            md: r`$T$ lineal, $F_m=\{|Tx|\le m\}$ cerrado para algún $m$ $\imp$ $T$ continuo.`,
            por: 'Baire / Cor 3.6'
          }
        ]
      },
      {
        id: 'ej-3.2.1',
        ubic: { plana: 2, col: 'izq' },
        titulo: r`Ej 3.2.1 = A9.3 · Límites de Banach`, fuente: 'Conway III.7.1',
        cons_de: r`de Cor 3.4 con $Y=F$, $x_0=e$`,
        cons: [
          { titulo: 'Datos', md: r`$S$ shift izquierdo en $\ell^\infty$, $F=\Adh\{x-Sx\}$, $e=(1,1,\dots)$.` },
          {
            titulo: r`$\dist(e,F)\ge1$`,
            md: r`$\sum_{k<n}(1-x_k+x_{k+1})=n-x_0+x_n\ge n-2\nm x$, luego $\nm{e-(x-Sx)}_\infty\ge1$.`,
            por: 'telescópica'
          },
          { titulo: 'Existencia', md: r`$L\in(\ell^\infty)^*$, $\nmd L=1$, $L|_F=0$, $L(e)=1$.`, por: 'Cor 3.4' },
          {
            titulo: 'Propiedades',
            md: r`$L(x)=L(S^kx)$; $x\ge0\imp L(x)\ge0$ (pues $\nm{e-x/\nm x}\le1$); $L|_{\cz}=0$ y $L(x)=\lim x_n$ si $x\in c$.`,
            por: r`$L|_F=0$`
          },
          {
            titulo: r`$L\notin\ell^1$`,
            md: r`$L(e_i)=0$ $\forall i$ pero $L(e)=1$: $\ell^1\to(\ell^\infty)^*$ no es sobre.`,
            por: 'Teo 3.14'
          }
        ]
      },
      {
        id: 'a9-1',
        ubic: { plana: 2, col: 'der' },
        titulo: r`A9.1 · $X^*$ separable $\imp$ $X$ separable`, fuente: 'Ayudantía 9 P1',
        cons_de: 'de Cor 3.4',
        cons: [
          {
            titulo: 'Construcción',
            md: r`$\{x_n^*\}$ denso, $x_n\in B$ con $x_n^*(x_n)\ge\frac12\nmd{x_n^*}$; si $M=\Adh\spn\{x_n\}\ne X$, $x^*\perp M$ con $\nmd{x^*}=1$ y $\nmd{x^*-x_n^*}<\frac13$ dan $\frac13<\frac12\nmd{x_n^*}\le(x_n^*-x^*)(x_n)<\frac13$.`,
            por: 'Cor 3.4'
          },
          {
            titulo: 'Recíproco falso',
            md: r`$\ell^1$ separable, $(\ell^1)^*=\ell^\infty$ no. Reflexivo $+$ separable $\imp$ $X^*$ separable.`,
            por: r`A9.1 en $X^*$`
          }
        ]
      },
      { titulo: 'Versión geométrica · separación' },
      {
        id: 'lema-minkowski',
        ubic: { plana: 2, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'lema-minkowski' }],
        cons: [
          {
            titulo: 'Claves',
            md: r`$0\in C$ convexo $\imp$ $sC\subseteq tC$ ($s<t$), luego $p(x)<t\imp x\in tC$; $x\in sC$, $y\in tC\imp x+y\in(s+t)C$.`,
            por: 'convexidad'
          }
        ]
      },
      {
        id: 'teo-3.3',
        ubic: { plana: 2, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'teo-3.3', hot: true }],
        cons_de: 'de la demostración',
        cons: [
          {
            titulo: 'Receta',
            md: r`trasladar a $0\in\Int C$; $\ell_0(tx_0)=tp(x_0)\le p(tx_0)$; Teo 3.2: $\ell\le p\le\nm\cdot/r$; en $C$: $\ell\le p\le1\le p(x_0)=\ell(x_0)$.`,
            por: 'Teo 3.2; Minkowski'
          }
        ]
      },
      { id: 'cor-3.7', ubic: { plana: 2, col: 'der' }, cajas: [{ tipo: 'cor', ref: 'cor-3.7' }] },
      { id: 'cor-3.8', ubic: { plana: 2, col: 'der' }, cajas: [{ tipo: 'cor', ref: 'cor-3.8', hot: true }] },
      { id: 'cor-3.9', ubic: { plana: 2, col: 'der' }, cajas: [{ tipo: 'cor', ref: 'cor-3.9' }] },
      {
        id: 'prop-a10.2',
        ubic: { plana: 3, col: 'izq' },
        cajas: [{ tipo: 'res', ref: 'prop-a10.2' }],
        cons: [
          {
            titulo: 'Envoltura',
            md: r`$\Adh\conv A=\bigcap\{\text{semiespacios cerrados}\supseteq A\}$.`,
            por: 'Cor 3.8'
          },
          {
            titulo: 'Farkas',
            md: r`$A\in\R^{m\times n}$, $K=\{Ax:x\ge0\}$ (cerrado): $b\notin K$ $\imp$ $\exists y$: $A^Ty\ge0$, $\langle b,y\rangle<0$.`,
            por: 'Cor 3.8 a un cono'
          }
        ]
      }
    ]
  },
  {
    titulo: '§3.3 · Topologías débiles',
    paginas: 'apunte pp. 16–20',
    grupos: [
      { id: 'def-3.1', ubic: { plana: 3, col: 'izq' }, cajas: [{ tipo: 'def', ref: 'def-3.1' }] },
      { id: 'prop-3.1', ubic: { plana: 3, col: 'izq' }, cajas: [{ tipo: 'res', ref: 'prop-3.1' }] },
      {
        id: 'prop-3.2',
        ubic: { plana: 3, col: 'izq' },
        cajas: [{ tipo: 'res', ref: 'prop-3.2', hot: true }],
        cons: [
          {
            titulo: 'Límites en convexos',
            md: r`$x_n\in C$ convexo cerrado, $x_n\wto x\imp x\in C$; en particular $\nm{x_n}\le r\imp\nm x\le r$.`,
            por: 'P 3.2(a)'
          },
          {
            titulo: 's.c.i. débil',
            md: r`$f$ convexa y continua $\imp$ $\{f\le t\}$ débil cerrado: $f(x)\le\liminf f(x_n)$ si $x_n\wto x$.`,
            por: 'P 3.2(a)'
          }
        ]
      },
      {
        id: 'h2',
        ubic: { plana: 3, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h2',
            rotulo: 'H2',
            nombre: 'Lema de Mazur',
            fuente: 'Conway V.1.4',
            hip: r`$x_n\wto x$.`,
            tes: r`Combinaciones convexas de las colas convergen *en norma* a $x$.`,
            sim: r`$x\in\Adh\conv\{x_k:k\ge n\}$; $\exists y_n\in\conv\{x_k\}_{k\ge n}$, $\nm{y_n-x}\to0$. Ej.: $\frac1n\sum_{k\le n}e_k\to0$ en $\ell^2$ (norma $\frac1{\sqrt n}$).`,
            hot: true
          }
        ]
      },
      {
        id: 'prop-3.3',
        ubic: { plana: 3, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'prop-3.3' }],
        cons: [
          {
            titulo: 'Ojo',
            md: r`$x_n\wto x$ con $\nm{x_n}=1$ no da $\nm x=1$ ($e_n\wto0$ en $\ell^2$); la bola abierta no es abierta débil; en $\dim\infty$, $\sxd\ne\mathcal T_{\nm\cdot}$ (incluso en $\ell^1$).`,
            por: 'P 3.3'
          }
        ]
      },
      { id: 'prop-3.4', ubic: { plana: 3, col: 'der' }, cajas: [{ tipo: 'res', ref: 'prop-3.4' }] },
      {
        id: 'prop-3.6',
        ubic: { plana: 3, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'prop-3.6', hot: true }],
        cons: [
          {
            titulo: 'Clave',
            md: r`$\delta_{x_n}$ son funcionales sobre el Banach $X^*$: PCU; $\nm x=x^*(x)=\lim x^*(x_n)$ con $x^*$ normante.`,
            por: 'PCU; Cor 3.3'
          },
          { titulo: r`Débil compacto $\imp$ acotado`, md: '(en cualquier normado).', por: r`PCU en $X^*$` }
        ]
      },
      { id: 'prop-3.7', ubic: { plana: 3, col: 'der' }, cajas: [{ tipo: 'res', ref: 'prop-3.7' }] },
      { id: 'lema-3.1', ubic: { plana: 3, col: 'der' }, cajas: [{ tipo: 'res', ref: 'lema-3.1' }] },
      {
        id: 'teo-3.4',
        ubic: { plana: 3, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'teo-3.4' }],
        cons: [
          {
            titulo: 'No reflexivo',
            md: r`$X$ no reflexivo $\imp$ $\sdx\subsetneq\sdd$ (un $\xi\notin J(X)$ es débil pero no débil* continuo).`,
            por: 'T 3.4(b)'
          }
        ]
      },
      {
        id: 'teo-3.5',
        ubic: { plana: 4, col: 'izq' },
        cajas: [{ tipo: 'res', ref: 'teo-3.5', hot: true }],
        cons_de: 'de la demostración',
        cons: [
          {
            titulo: 'Tikhonov',
            md: r`$\Phi(x^*)=(x^*(x))_x$ identifica $(\Bs,\sdx)$ con un cerrado de $\prod_x[-\nm x,\nm x]$; débil* $=$ convergencia puntual $=$ producto.`,
            por: 'Tikhonov'
          }
        ]
      },
      { id: 'cor-3.10', ubic: { plana: 4, col: 'izq' }, cajas: [{ tipo: 'cor', ref: 'cor-3.10' }] },
      {
        id: 'prop-3.8',
        ubic: { plana: 4, col: 'izq' },
        cajas: [{ tipo: 'res', ref: 'prop-3.8', hot: true }],
        cons: [
          {
            titulo: 'Diagonal',
            md: r`$(x_n^*)$ acotada: subsucesión con $x_n^*(x_1)$ convergente, dentro otra para $x_2$, …; la diagonal converge en un denso y, por acotación, en todo $X$.`,
            por: 'criterio de B–S'
          },
          {
            titulo: r`$\ell^\infty=(\ell^1)^*$`,
            md: r`acotada $+$ coordenada a coordenada $\sii$ débil*.`,
            por: r`densidad de $\coo$`
          }
        ]
      },
      { id: 'teo-3.6', ubic: { plana: 4, col: 'izq' }, cajas: [{ tipo: 'res', ref: 'teo-3.6' }] },
      {
        id: 'h3',
        ubic: { plana: 4, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h3',
            rotulo: 'H3',
            nombre: r`Operadores: continuo $\sii$ débil–débil continuo`,
            fuente: 'Conway VI.1.1',
            hip: r`$X,Y$ Banach; $T:X\to Y$ lineal.`,
            tes: r`$T$ continuo $\imp$ débil–débil continuo; si $y^*\circ T\in X^*\ \forall y^*$, $T$ es continuo.`,
            sim: r`$x_\alpha\wto x\imp Tx_\alpha\wto Tx$ ($y^*\circ T\in X^*$); recíproco: grafo cerrado ($y^*(y)=y^*(Tx)\ \forall y^*\imp y=Tx$).`
          }
        ]
      },
      {
        id: 'h4',
        ubic: { plana: 4, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h4',
            rotulo: 'H4',
            nombre: 'Convergencia débil en espacios concretos',
            fuente: 'Conway III.14.7',
            hip: 'Sucesiones acotadas en espacios clásicos.',
            tes: r`Débil $=$ coordenada a coordenada en $\ell^p$ ($1<p<\infty$) y $\cz$; débil* en $\ell^\infty$ también; en $C[a,b]$, débil $=$ puntual; en $\ell^1$ débil $=$ fuerte.`,
            sim: r`$e_n\wto0$ en $\ell^p$, $\cz$ ($L_y(e_n)=y_n\to0$). Sin subsucesión débil: $(e_n)$ en $\ell^1$ ($y=\uno$), $(t^n)$ en $C[0,1]$ (límite puntual $\uno_{\{1\}}$).`,
            hot: true
          }
        ]
      },
      {
        id: 'h5',
        ubic: { plana: 4, col: 'der' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h5',
            rotulo: 'H5',
            nombre: 'Inmersiones isométricas',
            fuente: r`HB $+$ Alaoglu`,
            hip: r`(i) $X$ separable, $\{x_n\}$ denso. (ii) $X$ normado, $K=(\Bs,\sdx)$.`,
            tes: r`(i) $X\hookrightarrow\ell^\infty$ isométricamente. (ii) $X\hookrightarrow C(K)$, $K$ compacto Hausdorff.`,
            sim: r`(i) $Tx=(x_n^*(x))_n$, $x_n^*$ normante de $x_n$: $|x_n^*(x)|\ge\nm x-2\nm{x-x_n}$. (ii) $\Phi x(x^*)=x^*(x)$, $\nm{\Phi x}_\infty=\nm x$.`
          }
        ]
      },
      {
        id: 'ejs-3.3',
        ubic: { plana: 4, col: 'der' },
        titulo: 'Ejercicios de la §3.3 (enunciados con su clave)',
        cons: [
          {
            titulo: r`Ej 3.3.5 · bola de $\cz$`,
            md: r`$C=\{x\in\cz:\nm x_\infty\le1\}$ es cerrado en $\ell^\infty$ pero no débil* cerrado: $\sum_{i\le n}e_i\wsto\uno\notin C$. Mazur no vale en débil*.`,
            por: 'P 3.2'
          },
          {
            titulo: 'Ej 3.3.6 · producto',
            md: r`$(X\times Y,\nm x+\nm y)^*\iso(X^*\times Y^*,\max)$ vía $x^*(x)+y^*(y)$; $X\times Y$ reflexivo sii $X$ e $Y$ lo son.`,
            por: r`cota $+$ extremal`
          },
          {
            titulo: 'Ej 3.3.10 · Schur',
            md: r`en $\ell^1$, $x^{(n)}\wto0\imp\nm{x^{(n)}}_1\to0$: si $\nm{x^{(n)}}\ge5\eps$, bloques $(N_{k-1},N_k]$ con masa fuera $<2\eps$ y $y=\sgn$ por bloques da $L_y(x^{(n_k)})\ge\eps$.`,
            por: 'joroba deslizante'
          }
        ]
      }
    ]
  },
  {
    titulo: '§3.4 · Reflexivos',
    paginas: 'apunte pp. 20–23',
    grupos: [
      {
        id: 'lema-3.2',
        ubic: { plana: 4, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'lema-3.2' }],
        cons: [
          {
            titulo: 'Prueba',
            md: r`si $\alpha\notin\Adh C$, separar en $\R^d$ (Cor 3.8) y tomar sup en $B$.`,
            por: 'Cor 3.8'
          }
        ]
      },
      {
        id: 'lema-3.3',
        ubic: { plana: 4, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'lema-3.3', hot: true }],
        cons: [
          {
            titulo: 'Prueba',
            md: r`$\alpha_i=x^{**}(x_i^*)$ cumple Helly porque $\nmdd{x^{**}}\le1$; Helly da $\delta_x$ en la vecindad.`,
            por: 'Lema 3.2'
          }
        ]
      },
      {
        id: 'teo-3.8',
        ubic: { plana: 4, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'teo-3.8', hot: true }],
        cons: [
          {
            titulo: 'Prueba',
            md: r`($\imp$) $B=J^{-1}(\Bss)$ con $J^{-1}$ débil*$\to$débil continua y Alaoglu; ($\pmi$) $J(B)$ compacto, cerrado y denso (Goldstine).`,
            por: 'T 3.5; L 3.3'
          }
        ]
      },
      { id: 'cor-3.11', ubic: { plana: 4, col: 'der' }, cajas: [{ tipo: 'cor', ref: 'cor-3.11' }] },
      {
        id: 'cor-3.12',
        ubic: { plana: 4, col: 'der' },
        cajas: [{ tipo: 'cor', ref: 'cor-3.12', hot: true }],
        cons: [
          {
            titulo: 'Contrarrecíproco',
            md: r`subespacio cerrado no reflexivo $\imp$ $X$ no reflexivo: $C[0,1]$ contiene $\cz$ (carpas disjuntas $h_n$, $a\mapsto\sum a_nh_n$).`,
            por: 'Cor 3.12'
          }
        ]
      },
      { id: 'lema-3.4', ubic: { plana: 5, col: 'izq' }, cajas: [{ tipo: 'res', ref: 'lema-3.4' }] },
      {
        id: 'h9',
        ubic: { plana: 5, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h9',
            rotulo: 'H9',
            nombre: 'Convexidad uniforme',
            fuente: 'paralelogramo',
            hip: r`$H$ Hilbert ($\nm x^2=\langle x,x\rangle$).`,
            tes: r`Uniformemente convexo, $\delta(\eps)=1-\sqrt{1-\eps^2/4}$. $\ell^p,L^p$ ($1<p<\infty$) también; $\ell^1,\ell^\infty,\cz,C[0,1]$ no.`,
            sim: r`$\nm{\frac{x+y}2}^2=\frac{\nm x^2+\nm y^2}2-\nm{\frac{x-y}2}^2<1-\frac{\eps^2}4$; $\ell^1$: $e_1,e_2$; $\ell^\infty$, $\cz$: $e_1\pm e_2$.`
          }
        ]
      },
      {
        id: 'teo-3.9',
        ubic: { plana: 5, col: 'izq' },
        cajas: [{ tipo: 'res', ref: 'teo-3.9' }],
        cons_de: 'de la demostración',
        cons: [
          {
            titulo: 'Esquema',
            md: r`$V=\{y^{**}(x^*)>1-\delta\}$ con $x^{**}(x^*)>1-\delta$; $\diam(V\cap J(B))\le\eps$; Goldstine $+$ Lema 3.4: $\dist(x^{**},J(B))\le\eps$; $J(B)$ cerrado.`,
            por: 'L 3.3–3.4'
          }
        ]
      },
      { id: 'prop-3.9', ubic: { plana: 5, col: 'izq' }, cajas: [{ tipo: 'res', ref: 'prop-3.9' }] },
      {
        id: 'prop-3.10',
        ubic: { plana: 5, col: 'izq' },
        cajas: [{ tipo: 'res', ref: 'prop-3.10', hot: true }],
        cons: [
          {
            titulo: 'Cadena',
            md: r`$\cz$ no reflexivo $\imp$ $\ell^1\iso\cz^*$ no reflexivo $\imp$ $\ell^\infty\iso(\ell^1)^*$ no reflexivo.`,
            por: 'P 3.10'
          }
        ]
      },
      {
        id: 'h6',
        ubic: { plana: 5, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h6',
            rotulo: 'H6',
            nombre: 'Subsucesiones débiles en reflexivos',
            fuente: 'Eberlein–Šmulian',
            hip: r`$X$ reflexivo; $(x_n)$ acotada.`,
            tes: r`$(x_n)$ tiene una subsucesión débilmente convergente.`,
            sim: r`$Y=\Adh\spn\{x_n\}$ separable y reflexivo $\imp$ $Y^*$ separable (A9.1) $\imp$ bola de $Y^{**}$ débil* metrizable (P 3.8): $J_Yx_{n_k}\wsto J_Yy$, luego $x_{n_k}\wto y$.`,
            hot: true
          }
        ]
      },
      {
        id: 'h7',
        ubic: { plana: 5, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h7',
            rotulo: 'H7',
            nombre: 'Reflexivo: todo funcional alcanza su norma',
            fuente: r`Kakutani $+$ James`,
            hip: r`$X$ reflexivo, $x^*\in X^*$.`,
            tes: r`$\nmd{x^*}=\max_Bx^*$ ($B$ débil compacta). Contrarrecíproco: algún $x^*$ no la alcanza $\imp$ $X$ no reflexivo.`,
            sim: r`No la alcanzan: $\cz$: $\sum2^{-i}x_i$; $C[0,1]$: $\int_0^{\frac12}-\int_{\frac12}^1$; $L^1$: $\int tf$; $\ell^1$: $y_i=1-\frac1i$.`
          }
        ]
      },
      {
        id: 'h8',
        ubic: { plana: 5, col: 'izq' },
        cajas: [
          {
            tipo: 'extra',
            id: 'h8',
            rotulo: 'H8',
            nombre: 'No reflexivos',
            fuente: 'resumen',
            hip: 'Espacios clásicos.',
            tes: r`Reflexivos: $\dim<\infty$, Hilbert, $\ell^p$, $L^p$ ($1<p<\infty$). No: $\cz,\ell^1,\ell^\infty,C[0,1],L^1,L^\infty$.`,
            sim: r`$\cz$: H7, o $\cz$ separable con $\cz^{**}\iso\ell^\infty$ no separable; $\ell^1,\ell^\infty$: P 3.10; $C[0,1]$: $t^n$ (H4), H7, $\cz\subseteq C$.`
          }
        ]
      },
      {
        id: 'ejs-3.4',
        ubic: { plana: 5, col: 'der' },
        titulo: 'Ejercicios de la §3.4 · minimización',
        cons: [
          {
            titulo: 'Ej 3.4.2 · mínimo en reflexivo',
            md: r`$X$ reflexivo, $f$ convexa continua, $\{f\le\lambda\}\ne\emptyset$ acotado $\imp$ $\min f$ se alcanza: $K$ débil compacto (Cor 3.11), $f$ s.c.i. débil (P 3.2), PIF.`,
            por: 'Cor 3.11',
            hot: true
          },
          {
            titulo: 'Mejor aproximación',
            md: r`$X$ reflexivo, $C$ convexo cerrado: $\exists\bar x\in C$, $\nm{x_0-\bar x}=\dist(x_0,C)$. Falla en $C[0,1]$ (H1).`,
            por: 'Ej 3.4.2'
          },
          {
            titulo: 'Ej 3.4.1 · errata',
            md: r`en $X^*$ con $f$ solo fuertemente continua es **falso**: $X=\cz$, $f(y)=\nm y_1+2|1-\sum(1-\frac1n)y_n|>1=\inf f$ ($y^{(n)}=\frac{e_n}{1-1/n}$). Correcto si $f$ es s.c.i. débil*: $K$ débil* compacto.`,
            por: 'Cor 3.10'
          },
          {
            titulo: 'Dual de la distancia',
            md: r`$\max\{T(x_0):T\in\ann Y\cap\Bs\}$ siempre se alcanza (débil* compacto); el primal puede que no.`,
            por: 'H1; Alaoglu'
          }
        ]
      }
    ]
  },
  {
    titulo: '§3.5 · Representación de duales',
    paginas: 'apunte pp. 23–25',
    grupos: [
      {
        id: 'teo-3.10',
        ubic: { plana: 5, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'teo-3.10' }],
        cons: [
          {
            titulo: 'Esquema',
            md: r`$F=RT^{-1}R'T$ fija $a,b$; $H^*=RH^{-1}RH$ duplica $\nm{Hz-z}$; acotado $\imp Fz=z$, es decir $T$ preserva puntos medios.`,
            por: 'isometría'
          }
        ]
      },
      { id: 'teo-3.11', ubic: { plana: 5, col: 'der' }, cajas: [{ tipo: 'res', ref: 'teo-3.11' }] },
      {
        id: 'teo-3.12',
        ubic: { plana: 5, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'teo-3.12', hot: true }],
        cons_de: 'receta de representación',
        cons: [
          {
            titulo: 'Tres pasos',
            md: r`(1) cota (Hölder); (2) extremal $\sgn(y_i)|y_i|^{q-1}$ truncado; (3) sobre: $y_i=x^*(e_i)$ y densidad de $\coo$.`,
            por: 'Teo 3.11'
          },
          {
            titulo: r`$\ell^p$ reflexivo vía $J$`,
            md: r`$\xi\in(\ell^p)^{**}$: $\xi\circ\Phi_p\in(\ell^q)^*$ es $L_x$, $x\in\ell^p$; $\xi(L_y)=\sum x_iy_i=\delta_x(L_y)$.`,
            por: 'T 3.12 dos veces'
          }
        ]
      },
      {
        id: 'a9-2',
        ubic: { plana: 5, col: 'der' },
        titulo: r`A9.2 = Ej 3.3.3 · $(\ell^1)^*\iso\ell^\infty$, $(\ell^\infty)^*\ncong\ell^1$`, fuente: 'Ayudantía 9 P2',
        cons: [
          {
            titulo: 'Isometría',
            md: r`$\nmd{L_y}=\nm y_\infty$ ($L_y(e_i)=y_i$); sobre: $y_i=x^*(e_i)$, $\coo$ denso en $\ell^1$.`,
            por: 'T 3.12'
          },
          {
            titulo: 'No isomorfo',
            md: r`$\{\uno_A\}_{A\subseteq\N}$ no numerable, $\nm{\uno_A-\uno_B}=1$: $\ell^\infty$ no separable; si $(\ell^\infty)^*\iso\ell^1$, $\ell^\infty$ sería separable.`,
            por: 'A9.1'
          }
        ]
      },
      {
        id: 'teo-3.13',
        ubic: { plana: 5, col: 'der' },
        cajas: [{ tipo: 'res', ref: 'teo-3.13', hot: true }],
        cons: [
          {
            titulo: 'Prueba',
            md: r`$x^{(n)}=\sum_{i\le n}\sgn(y_i)e_i\in\cz$: $L_y(x^{(n)})\to\nm y_1$; $\sum_{i\le n}|x^*(e_i)|=x^*(x^{(n)})\le\nmd{x^*}$; $\nm{x-\sum_{i\le n}x_ie_i}_\infty=\sup_{i>n}|x_i|\to0$.`,
            por: r`$x_i\to0$`
          },
          {
            titulo: r`$\cz$ no reflexivo`,
            md: r`$\cz^{**}\iso\ell^\infty\supsetneq\cz$ (separable vs. no); su dual $\ell^1$ sí es separable.`,
            por: 'T 3.12–3.13'
          }
        ]
      },
      { id: 'teo-3.14', ubic: { plana: 6, col: 'izq' }, cajas: [{ tipo: 'res', ref: 'teo-3.14' }] },
      { id: 'teo-3.15', ubic: { plana: 6, col: 'izq' }, cajas: [{ tipo: 'res', ref: 'teo-3.15' }] },
      {
        id: 'tablas',
        ubic: { plana: 6, col: 'izq' },
        titulo: 'Tablas',
        infos: [
          {
            titulo: 'Duales, reflexividad y separabilidad',
            nota: '',
            tabla: {
              cols: [r`$X$`, r`$X^*$ (pareo)`, 'refl.', 'sep.', 'nota'],
              filas: [
                [
                  r`$\ell^p$, $L^p$, $1<p<\infty$`,
                  r`$\ell^q$, $L^q$ ($\sum y_ix_i$, $\int fg$)`,
                  'sí',
                  'sí',
                  'unif. convexos'
                ],
                [r`$\ell^1$`, r`$\ell^\infty$ ($\sum y_ix_i$)`, 'no', 'sí', 'Schur'],
                [r`$\cz$`, r`$\ell^1$ ($\sum y_ix_i$)`, 'no', 'sí', 'dual separable'],
                [r`$\ell^\infty$`, r`$\Mc(\N)\supsetneq\ell^1$ ($\int x\,d\mu$)`, 'no', 'no', 'lím. Banach'],
                [r`$C[a,b]$`, r`$M[a,b]$ ($\int f\,d\mu$)`, 'no', 'sí', r`$t^n$; $\cz\subseteq C$`],
                [r`$L^1$`, r`$L^\infty$ ($\int fg$)`, 'no', 'sí', r`$\int tf$`]
              ]
            }
          },
          {
            titulo: 'Convergencias: qué implica qué',
            nota: '',
            md: r`**Fuerte $\imp$ débil $\imp$ acotada** (sucesiones, P 3.6); **débil* $\imp$ acotada** si $X$ Banach (P 3.7). Débil $\not\imp$ fuerte: $e_n$ en $\ell^2$, salvo en $\ell^1$ (Schur) o con $\nm{x_n}\to\nm x$ en unif. convexo (P 3.9). Débil* $\not\imp$ débil en $X^*$: $e_n\wsto0$ en $\ell^1=\cz^*$ pero $L_\uno(e_n)=1$. En $X^*$ reflexivo: débil $=$ débil*. Límite débil $\in$ $\Adh\conv$ (H2); $\nm x\le\liminf\nm{x_n}$. $x_n\wto x$, $x_n^*\to x^*\imp x_n^*(x_n)\to x^*(x)$; con $x_n\to x$, $x_n^*\wsto x^*$ también ($X$ Banach). Débil y débil* no son metrizables en $\dim\infty$; $\Bs$ (débil*) sí si $X$ es separable.`
          },
          {
            titulo: r`Si piden… $\to$ usa`,
            nota: '',
            tabla: {
              cols: [r`«existe $x^*$ con…» / extender`, 'Cor 3.1, 3.2, 3.4 (Teo 3.2)'],
              filas: [
                [r`«$Y$ es denso»`, r`Cor 3.5: $x^*|_Y=0\imp x^*=0$`],
                [r`«$\ell$ continuo» / hiperplano`, r`Cor 3.6 ($\Ker$ cerrado)`],
                ['separar convexos / punto', 'Teo 3.3, Cor 3.7–3.9, A10.2'],
                [r`calcular $\nmd{x^*}$, $\dist$`, 'Teo 3.1 cons. 1–2, H1'],
                [r`«$x_n\wto x$» en un espacio concreto`, r`representar $X^*$ (§3.5), H4`],
                [r`«$\Adh$ débil», «débil cerrado»`, 'P 3.2 (convexo), P 3.3 (esfera)'],
                [r`acotación de $x_n$ o $x_n^*$`, 'P 3.6, 3.7 (PCU)'],
                [r`compacidad débil*`, 'Alaoglu, Cor 3.10, P 3.8'],
                ['reflexividad / compacidad débil', 'Kakutani, Cor 3.11–3.12, P 3.10, H6–H8'],
                ['«existe mínimo»', 'Ej 3.4.2 (reflexivo), Ej 3.4.1 corregido'],
                ['«no reflexivo»', 'H7, H4/H6, separabilidad, P 3.10, Cor 3.12']
              ]
            }
          },
          {
            titulo: 'Trucos y redacción',
            nota: '',
            md: r`**Signo**: extremal $=\sgn$ del núcleo; si no es continuo, $\frac{\rho}{|\rho|+\eps}$ o poligonal; si no está en $\cz$, truncar. **Hölder**: igualdad en $x_i=\sgn(y_i)|y_i|^{q-1}$. **Densidad $+$ cota uniforme**: basta probar en polinomios o en $\coo$. **Normalizar** con Cor 3.4: $\nm T=1$, $T(x_0)=d$. **Débil*** en $X^*$ $=$ puntual; **débil** $=$ «contra todo $x^*$».

*«Como $Y$ es cerrado y $x_0\notin Y$, por el Cor. 3.4 existe $x^*\in X^*$ con $x^*|_Y=0$, $x^*(x_0)=1$.»* *«$C$ es convexo cerrado, luego débil cerrado (P 3.2); como $x_n\in C$ y $x_n\wto x$, $x\in C$.»* *«$X$ es Banach y $(x_n^*(x))$ converge $\forall x$; por el PCU, $\sup_n\nmd{x_n^*}<\infty$.»*`
          }
        ]
      }
    ]
  }
];

/* «Si piden… → usa»: la tabla de la plana 6, con cada rótulo enlazado a su
   caja (y así a su plana y columna). Es la primera parada del método. */
export const SI_PIDEN = [
  { pide: r`«existe $x^*$ con…» / extender un funcional`,
    usa: r`[[caja:cor-3.1|Cor 3.1]], [[caja:cor-3.2|Cor 3.2]], [[caja:cor-3.4|Cor 3.4]] (todo sale del [[caja:teo-3.2|Teo 3.2]])` },
  { pide: r`«$Y$ es denso»`, usa: r`[[caja:cor-3.5|Cor 3.5]]: $x^*|_Y=0\imp x^*=0$` },
  { pide: r`«$\ell$ es continuo» / un hiperplano`, usa: r`[[caja:cor-3.6|Cor 3.6]] (núcleo cerrado o denso)` },
  { pide: r`separar convexos, o un punto de un convexo`,
    usa: r`[[caja:teo-3.3|Teo 3.3]], [[caja:cor-3.7|Cor 3.7]], [[caja:cor-3.8|Cor 3.8]], [[caja:cor-3.9|Cor 3.9]], [[caja:prop-a10.2|A10.2]]` },
  { pide: r`calcular $\nmd{x^*}$ o una distancia`, usa: r`[[caja:teo-3.1|Teo 3.1]], consecuencias 1–2 (cota + extremal); [[caja:h1|H1]]` },
  { pide: r`«$x_n\wto x$» en un espacio concreto`, usa: r`representar $X^*$ (§3.5: [[caja:teo-3.12|Teo 3.12]], [[caja:teo-3.13|Teo 3.13]]); [[caja:h4|H4]]` },
  { pide: r`«adherencia débil», «débil cerrado»`, usa: r`[[caja:prop-3.2|Prop 3.2]] (convexos), [[caja:prop-3.3|Prop 3.3]] (la esfera)` },
  { pide: r`acotación de $(x_n)$ o de $(x_n^*)$`, usa: r`[[caja:prop-3.6|Prop 3.6]], [[caja:prop-3.7|Prop 3.7]] (PCU)` },
  { pide: r`compacidad débil*`, usa: r`Alaoglu ([[caja:teo-3.5|Teo 3.5]]), [[caja:cor-3.10|Cor 3.10]], [[caja:prop-3.8|Prop 3.8]]` },
  { pide: r`reflexividad o compacidad débil`,
    usa: r`Kakutani ([[caja:teo-3.8|Teo 3.8]]), [[caja:cor-3.11|Cor 3.11]], [[caja:cor-3.12|Cor 3.12]], [[caja:prop-3.10|Prop 3.10]], [[caja:h6|H6]]–[[caja:h8|H8]]` },
  { pide: r`«existe un mínimo»`, usa: r`[[caja:ejs-3.4|Ej 3.4.2]] (en un reflexivo); Ej 3.4.1 corregido (s.c.i. débil*)` },
  { pide: r`«no es reflexivo»`, usa: r`[[caja:h7|H7]], [[caja:h4|H4]] o [[caja:h6|H6]], separabilidad, [[caja:prop-3.10|Prop 3.10]], [[caja:cor-3.12|Cor 3.12]]` }
];

/* El método de la guía (Parte 0): siempre el mismo. */
export const METODO = [
  r`¿Qué me piden **concluir**? Búscalo en «Si piden… → usa».`,
  r`Abre esa **caja**: lee la **Tesis** y el **Símb.**`,
  r`Chequea las **Hip.** una por una y *escríbelas* en la respuesta («$Y$ es cerrado porque…», «$X$ es Banach porque…»).`,
  r`Busca la **Consecuencia** más parecida al enunciado y adáptala a los datos.`,
  r`Cita el **rótulo** («por el Cor 3.4», «por la Prop 3.2»): el profe premia la justificación de cada paso.`
];
