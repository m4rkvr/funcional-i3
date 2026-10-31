/* ============================================================
   content/simulacros.js — los seis simulacros de la guía, con su pauta

   De interr_3/guia/g3_simulacros.tex (los enunciados) y g4–g5 (las
   pautas). Formato de la I2 del profesor: tres problemas de 6 puntos
   —P1 teoría guiada, P2 cálculo concreto, P3 estructural o aplicado—,
   cada uno con partes (a), (b), (c) y sus puntos. 2 horas.

   Material: los simulacros 1–3 se hacen con el formulario de ESTUDIO y
   los 4–6 SOLO con el legal, como dice el calendario (la cabecera del
   LaTeX decía «legal» en los seis).

   La pauta: la Idea (qué caja abrir), los pasos de cada parte con su
   [justificación], los errores típicos y el puntaje sugerido.
   ============================================================ */

const r = String.raw;

export const SIMULACROS = [
  {
    id: 'sim-1',
    n: 1,
    tema: '§3.1–3.2',
    material: 'estudio',
    minutos: 120,
    problemas: ['sim-1-p1', 'sim-1-p2', 'sim-1-p3']
  },
  {
    id: 'sim-2',
    n: 2,
    tema: '§3.3',
    material: 'estudio',
    minutos: 120,
    problemas: ['sim-2-p1', 'sim-2-p2', 'sim-2-p3']
  },
  {
    id: 'sim-3',
    n: 3,
    tema: '§3.2 geométrico y §3.4',
    material: 'estudio',
    minutos: 120,
    problemas: ['sim-3-p1', 'sim-3-p2', 'sim-3-p3']
  },
  {
    id: 'sim-4',
    n: 4,
    tema: '§3.4',
    material: 'legal',
    minutos: 120,
    problemas: ['sim-4-p1', 'sim-4-p2', 'sim-4-p3']
  },
  {
    id: 'sim-5',
    n: 5,
    tema: '§3.2 y §3.5',
    material: 'legal',
    minutos: 120,
    problemas: ['sim-5-p1', 'sim-5-p2', 'sim-5-p3']
  },
  {
    id: 'sim-6',
    n: 6,
    tema: 'Repaso final del §3',
    material: 'legal',
    minutos: 120,
    problemas: ['sim-6-p1', 'sim-6-p2', 'sim-6-p3']
  }
];

export const PROBLEMAS = [
  {
    id: 'sim-1-p1',
    sim: 'sim-1',
    n: 1,
    arquetipo: 'P1',
    usa: ['teo-3.13', 'teo-3.12', 'h7'],
    titulo: r`Dual de $\cz$`,
    tiempo: '≈ 40 min',
    md: r`Sea $\cz$ el espacio de sucesiones reales que convergen a $0$, con la norma $\nm x_\infty=\sup_i|x_i|$.`,
    partes: [
      {
        et: 'a',
        md: r`Pruebe que para cada $y\in\ell^1$ el funcional $L_y(x)=\sum_{i\ge1}y_ix_i$ pertenece a $\cz^*$ y que $\nmd{L_y}=\nm y_1$.`,
        pts: 2
      },
      {
        et: 'b',
        md: r`Sea $x^*\in\cz^*$ y defina $y_i=x^*(e_i)$. Demuestre que $y\in\ell^1$, que $\nm y_1\le\nmd{x^*}$ y que $x^*=L_y$.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Considere $f(x)=\sum_{i\ge1}2^{-i}x_i$. Calcule $\nmd f$ y pruebe que no existe $x\in\cz$ con $\nm x_\infty\le1$ y $f(x)=\nmd f$. Concluya que $\cz$ no es reflexivo.`,
        pts: 1.5
      }
    ],
    pauta: {
      idea: r`receta de representación de duales (cota, extremal truncado y sobreyectividad por densidad). Abre [[caja:teo-3.13|Teo 3.13]], [[caja:teo-3.12|T 3.12 · tres pasos]] y, para (c), [[caja:h7|H7]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Para $x\in\cz$: $\sum_i|y_ix_i|\le\nm x_\infty\sum_i|y_i|$, así que la serie converge absolutamente, $L_y$ es lineal y $|L_y(x)|\le\nm y_1\nm x_\infty$: $L_y\in\cz^*$ con $\nmd{L_y}\le\nm y_1$.`,
              por: 'cota'
            },
            {
              md: r`Extremal: $x^{(n)}=\sum_{i\le n}\sgn(y_i)e_i\in\cz$, $\nm{x^{(n)}}_\infty\le1$, y $L_y(x^{(n)})=\sum_{i\le n}|y_i|\to\nm y_1$. Luego $\nmd{L_y}=\nm y_1$.`,
              por: 'extremal truncado'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`Con el mismo $x^{(n)}$ (definido con $y_i=x^*(e_i)$): $\sum_{i\le n}|y_i|=x^*(x^{(n)})\le\nmd{x^*}$ para todo $n$, así que $y\in\ell^1$ y $\nm y_1\le\nmd{x^*}$.`,
              por: 'linealidad'
            },
            {
              md: r`Si $x\in\cz$, $\nm{x-\sum_{i\le n}x_ie_i}_\infty=\sup_{i>n}|x_i|\to0$ porque $x_i\to0$. Por continuidad, $x^*(x)=\lim_n\sum_{i\le n}x_iy_i=L_y(x)$.`,
              por: r`densidad de $\coo$ en $\cz$`
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$f=L_y$ con $y_i=2^{-i}$, así que $\nmd f=\sum_{i\ge1}2^{-i}=1$ por (a). Si $\nm x_\infty\le1$ y $f(x)=1$, entonces $\sum_i2^{-i}(1-x_i)=0$ con términos $\ge0$, luego $x_i=1$ para todo $i$ y $x\notin\cz$. No se alcanza.`,
              por: 'términos no negativos'
            },
            {
              md: r`Si $\cz$ fuera reflexivo, su bola sería débil compacta (Kakutani) y $f$, débil continua, alcanzaría su máximo en ella, que es $\nmd f$. Contradicción: $\cz$ no es reflexivo.`,
              por: 'Teo 3.8; H7'
            }
          ]
        }
      ],
      errores: r`usar $\sgn(y)$ como extremal sin truncar (no está en $\cz$); concluir $x^*=L_y$ sin el argumento de densidad (en $\ell^\infty$ falla); en (c), afirmar «no reflexivo» sin citar Kakutani/James.`,
      puntaje: r`(a) 1 cota $+$ 1 extremal; (b) 1 por $y\in\ell^1$ y 1,5 por $x^*=L_y$; (c) 0,5 $+$ 0,5 $+$ 0,5.`
    }
  },
  {
    id: 'sim-1-p2',
    sim: 'sim-1',
    n: 2,
    arquetipo: 'P2',
    usa: ['teo-3.1', 'def-3.1'],
    titulo: r`Una sucesión que se concentra en $t=1$`,
    tiempo: '≈ 40 min',
    md: r`Considere $X=(C([0,1],\R),\nm\cdot_\infty)$ y, para $n\ge1$, $\psi_n(x)=\int_0^1n\,t^{n-1}x(t)\,dt$.`,
    partes: [
      { et: 'a', md: r`Pruebe que $\psi_n\in X^*$ y determine $\nmd{\psi_n}$.`, pts: 1.5 },
      { et: 'b', md: r`Demuestre que $\psi_n(x)\to x(1)$ para todo $x\in X$.`, pts: 2 },
      {
        et: 'c',
        md: r`Concluya que $\psi_n\wsto\delta_1$ en $X^*$, y pruebe que $\nmd{\psi_n-\delta_1}=2$ para todo $n$. ¿Converge $(\psi_n)$ en norma en $X^*$?`,
        pts: 2.5
      }
    ],
    pauta: {
      idea: r`$\psi_n=\ell_{\rho_n}$ con $\rho_n=nt^{n-1}\ge0$, $\int\rho_n=1$: una «aproximación de la identidad» en $t=1$. Abre [[caja:teo-3.1|Teo 3.1 · Ej 3.1.3–3.1.4]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$|\psi_n(x)|\le\nm x_\infty\int_0^1nt^{n-1}\,dt=\nm x_\infty$, y $x\equiv1$ da $\psi_n(1)=1$. Luego $\nmd{\psi_n}=1$ (se alcanza).`,
              por: r`cota $+$ extremal`
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`Como $\int\rho_n=1$, $\psi_n(x)-x(1)=\int_0^1\rho_n(t)(x(t)-x(1))\,dt$. Dado $\eps>0$, la continuidad en $1$ da $\delta$ con $|x(t)-x(1)|<\eps$ en $[1-\delta,1]$. Entonces

$$|\psi_n(x)-x(1)|\le\eps\int_{1-\delta}^1\rho_n+2\nm x_\infty\int_0^{1-\delta}\rho_n\le\eps+2\nm x_\infty(1-\delta)^n\xrightarrow[n\to\infty]{}\eps.$$

Así $\limsup|\psi_n(x)-x(1)|\le\eps$ para todo $\eps$.`,
              por: r`continuidad en $1$`
            },
            {
              md: r`(Alternativa: $\psi_n(t^k)=\frac n{n+k}\to1$; luego para polinomios, y por densidad con $\nmd{\psi_n}=1$ para todo $x$.)`
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            { md: r`(b) dice $\psi_n(x)\to\delta_1(x)$ para todo $x$, es decir $\psi_n\wsto\delta_1$.`, por: 'Def 3.1' },
            {
              md: r`Por un lado $\nmd{\psi_n-\delta_1}\le\nmd{\psi_n}+\nmd{\delta_1}=2$. Por otro, sea $x_k$ igual a $1$ en $[0,1-\frac1k]$ y lineal de $1$ a $-1$ en $[1-\frac1k,1]$: $\nm{x_k}_\infty=1$ y, con $a=(1-\frac1k)^n=\int_0^{1-1/k}\rho_n$,

$$(\psi_n-\delta_1)(x_k)=\int\rho_nx_k+1\ge a-(1-a)+1=2a\xrightarrow[k\to\infty]{}2.$$

Luego $\nmd{\psi_n-\delta_1}=2$.`,
              por: r`cota $+$ extremal`
            },
            {
              md: r`Si $\psi_n\to\varphi$ en norma, también $\psi_n\wsto\varphi$, y por unicidad del límite débil* (Hausdorff) $\varphi=\delta_1$, lo que contradice $\nmd{\psi_n-\delta_1}=2$. No converge en norma.`,
              por: 'P 3.1; P 3.5'
            }
          ]
        }
      ],
      errores: r`escribir $\nmd{\psi_n-\delta_1}=\nmd{\psi_n}-\nmd{\delta_1}=0$; no usar la continuidad en $t=1$; deducir convergencia en norma de la puntual.`,
      puntaje: r`(a) 1,5; (b) 2 (1 por la descomposición $+$ 1 por la estimación); (c) 0,5 débil* $+$ 1,5 norma $+$ 0,5 conclusión.`
    }
  },
  {
    id: 'sim-1-p3',
    sim: 'sim-1',
    n: 3,
    arquetipo: 'P3',
    usa: ['cor-3.6', 'h1b'],
    titulo: 'Hiperplanos y distancias',
    tiempo: '≈ 40 min',
    md: r`Sea $X$ un espacio normado y $f:X\to\R$ lineal, no nulo.`,
    partes: [
      { et: 'a', md: r`Pruebe que $\Ker f$ es cerrado o es denso en $X$.`, pts: 1.5 },
      {
        et: 'b',
        md: r`Suponga $f\in X^*$. Demuestre que $\dist(x_0,\Ker f)=|f(x_0)|/\nmd f$ para todo $x_0\in X$.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`En $X=C[0,1]$ con $\nm\cdot_\infty$, sea $f(x)=\int_0^{1/2}x(t)\,dt-\int_{1/2}^1x(t)\,dt$. Calcule $\nmd f$, pruebe que no se alcanza en la bola unitaria y concluya que ningún $x_0$ con $f(x_0)=1$ tiene un punto más cercano en $\Ker f$.`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`codimensión 1 (Cor 3.6) y distancia a un hiperplano (H1(b)). Abre [[caja:cor-3.6|Cor 3.6]] y [[caja:h1|H1]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Se toma $x_0$ con $f(x_0)=1$; entonces $X=\Ker f\oplus\R x_0$, pues $x=(x-f(x)x_0)+f(x)x_0$. Todo subespacio $M\supseteq\Ker f$ es $\Ker f$ o $X$: si $z\in M$ con $f(z)\ne0$, entonces $x_0=\frac z{f(z)}+(x_0-\frac z{f(z)})\in M$. $\Adh\Ker f$ es un subespacio que contiene $\Ker f$, luego es $\Ker f$ (cerrado) o $X$ (denso).`,
              por: 'codim 1'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            { md: r`($\ge$) Si $y\in\Ker f$: $|f(x_0)|=|f(x_0-y)|\le\nmd f\nm{x_0-y}$.`, por: 'acotación' },
            {
              md: r`($\le$) Si $f(x_0)=0$ es trivial. Si no, dado $\eps\in(0,\nmd f)$, se toma $\nm z=1$ con $f(z)>\nmd f-\eps$ y $y=x_0-\frac{f(x_0)}{f(z)}z\in\Ker f$: $\nm{x_0-y}=\frac{|f(x_0)|}{f(z)}<\frac{|f(x_0)|}{\nmd f-\eps}$.`,
              por: 'casi normante'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$f=\ell_\rho$ con $\rho=\uno_{[0,1/2]}-\uno_{(1/2,1]}$: $|f(x)|\le\nm x_\infty$, y $x_k$ (igual a $1$ hasta $\frac12-\frac1k$, a $-1$ desde $\frac12+\frac1k$, lineal entre medio) da $f(x_k)=1-\frac1k\to1$. Luego $\nmd f=1$.`,
              por: 'Ej 3.1.3'
            },
            {
              md: r`Si $\nm x_\infty\le1$ y $f(x)=1$, entonces $\int_0^{1/2}(1-x)+\int_{1/2}^1(1+x)=0$ con integrandos continuos $\ge0$: $x=1$ en $[0,\frac12]$ y $x=-1$ en $[\frac12,1]$, imposible en $t=\frac12$. No se alcanza.`,
              por: 'continuidad'
            },
            {
              md: r`Por (b), $\dist(x_0,\Ker f)=1$. Si $y\in\Ker f$ la realizara, $z=x_0-y$ tendría $\nm z=1$ y $f(z)=f(x_0)=1=\nmd f$, contradicción.`,
              por: 'H1(b)'
            }
          ]
        }
      ],
      errores: r`no exhibir el $y$ del paso ($\le$) en (b); olvidar la continuidad en $\frac12$; en (a), afirmar «cerrado o denso» sin el argumento de codimensión 1.`,
      puntaje: r`(a) 1,5; (b) 1 $+$ 1,5; (c) 0,5 norma $+$ 0,5 no alcanzada $+$ 1 conclusión.`
    }
  },
  {
    id: 'sim-2-p1',
    sim: 'sim-2',
    n: 1,
    arquetipo: 'P1',
    usa: ['prop-3.6', 'prop-3.7'],
    titulo: r`Acotación de sucesiones débiles y débil*`,
    tiempo: '≈ 40 min',
    md: r`Sea $X$ un espacio normado.`,
    partes: [
      {
        et: 'a',
        md: r`Pruebe que si $x_n\wto x$, entonces $(x_n)$ es acotada y $\nm x\le\liminf_n\nm{x_n}$.`,
        pts: 2
      },
      {
        et: 'b',
        md: r`Suponga que $X$ es Banach y que $x_n^*\wsto x^*$ en $X^*$. Pruebe que $(x_n^*)$ es acotada y que $x_n^*(x_n)\to x^*(x)$ si $x_n\to x$.`,
        pts: 2
      },
      {
        et: 'c',
        md: r`Considere $X=\coo$ (sucesiones finitas) con $\nm\cdot_2$ y $x_n^*(x)=n\,x_n$. Muestre que $x_n^*(x)\to0$ para todo $x\in X$ pero $\nmd{x_n^*}=n$, y encuentre $x_n\to0$ con $x_n^*(x_n)\not\to0$. ¿Contradice esto (b)?`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`PCU en el Banach correcto: $X^*$ (siempre Banach) para (a); $X$ para (b). Abre [[caja:prop-3.6|P 3.6]], [[caja:prop-3.7|P 3.7]] (con su Ojo).`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$\delta_{x_n}\in X^{**}=\LC(X^*,\R)$ y, para cada $x^*$, $(\delta_{x_n}(x^*))=(x^*(x_n))$ converge, luego es acotada. Como $X^*$ es Banach (Teo 3.1), el PCU da $\sup_n\nmdd{\delta_{x_n}}<\infty$, y $\nmdd{\delta_{x_n}}=\nm{x_n}$.`,
              por: 'PCU; Cor 3.3'
            },
            { md: r`Con $x^*$ normante de $x$: $\nm x=x^*(x)=\lim x^*(x_n)\le\liminf\nm{x_n}$.`, por: 'Cor 3.2(a)' }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$\sup_n|x_n^*(x)|<\infty$ para cada $x$ y $X$ es Banach: PCU, $M=\sup_n\nmd{x_n^*}<\infty$. Entonces $|x_n^*(x_n)-x^*(x)|\le M\nm{x_n-x}+|x_n^*(x)-x^*(x)|\to0$.`,
              por: 'PCU'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`Si $x\in\coo$, $x_n=0$ para $n$ grande, luego $x_n^*(x)=n\,x_n\to0$. $|x_n^*(x)|=n|x_n|\le n\nm x_2$ con igualdad en $e_n$: $\nmd{x_n^*}=n$. Con $x_n=e_n/n\to0$ ($\nm{x_n}_2=\frac1n$): $x_n^*(x_n)=1$.`,
              por: 'cálculo'
            },
            {
              md: r`No contradice (b): $\coo$ no es completo, y sin Banach el PCU (y la Prop 3.7) falla.`,
              por: 'P 3.7, Ojo'
            }
          ]
        }
      ],
      errores: r`aplicar el PCU a $(x_n^*)$ sin que $X$ sea Banach; en (a), usar el PCU en $X$ (no hace falta que $X$ sea completo).`,
      puntaje: r`(a) 1 $+$ 1; (b) 1 $+$ 1; (c) 1,5 $+$ 0,5.`
    }
  },
  {
    id: 'sim-2-p2',
    sim: 'sim-2',
    n: 2,
    arquetipo: 'P2',
    usa: ['h4', 'teo-3.12', 'h6'],
    titulo: 'Convergencia débil en espacios clásicos',
    tiempo: '≈ 40 min',
    partes: [
      {
        et: 'a',
        md: r`Sea $1<p<\infty$. Pruebe que $e_n\wto0$ en $\ell^p$ y que $(e_n)$ no converge en norma.`,
        pts: 2
      },
      { et: 'b', md: r`Pruebe que ninguna subsucesión de $(e_n)$ converge débilmente en $\ell^1$.`, pts: 2 },
      {
        et: 'c',
        md: r`En $X=C[0,1]$ sea $x_n(t)=t^n$. Pruebe que $(x_n)$ es acotada y que no tiene subsucesiones débilmente convergentes. Usando que en un espacio reflexivo toda sucesión acotada posee una subsucesión débilmente convergente, concluya que $C[0,1]$ y $\ell^1$ no son reflexivos.`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`representar el dual (§3.5) y probar contra él (H4). Abre [[caja:h4|H4]], [[caja:teo-3.12|T 3.12]] y, para (c), [[caja:h6|H6]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Todo $x^*\in(\ell^p)^*$ es $L_y$ con $y\in\ell^q$ (Teo 3.12), y $L_y(e_n)=y_n\to0$ porque $q<\infty$. Así $e_n\wto0$. Si $e_n\to z$ en norma, también $e_n\wto z$ y $z=0$, pero $\nm{e_n}=1$.`,
              por: 'Teo 3.12; P 3.1'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`Si $e_{n_k}\wto x$ en $\ell^1$: los funcionales coordenada ($e_i\in\ell^\infty$) dan $x_i=\lim_ke_{n_k}(i)=0$, así que $x=0$. Pero $y=(1,1,\dots)\in\ell^\infty$ da $L_y(e_{n_k})=1\not\to0$. Contradicción.`,
              por: r`$(\ell^1)^*\iso\ell^\infty$`
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$\nm{t^n}_\infty=1$. Si $x_{n_k}\wto x$, como $\delta_t\in X^*$, $x(t)=\lim t^{n_k}$, que vale $0$ si $t<1$ y $1$ si $t=1$: $x$ no es continua. Contradicción.`,
              por: r`$\delta_t\in X^*$`
            },
            {
              md: r`Si $C[0,1]$ (o $\ell^1$) fuera reflexivo, la sucesión acotada $(t^n)$ (o $(e_n)$) tendría una subsucesión débil convergente (H6). No la tiene: no son reflexivos.`,
              por: 'H6'
            }
          ]
        }
      ],
      errores: r`en (b), probar solo que $(e_n)$ no converge débilmente (hay que excluir *toda* subsucesión); en (c), no justificar que $\delta_t\in X^*$.`,
      puntaje: r`(a) 1,5 $+$ 0,5; (b) 2; (c) 1,5 $+$ 0,5.`
    }
  },
  {
    id: 'sim-2-p3',
    sim: 'sim-2',
    n: 3,
    arquetipo: 'P3',
    usa: ['prop-3.3', 'prop-3.2', 'h2'],
    titulo: 'La esfera y la topología débil',
    tiempo: '≈ 40 min',
    md: r`Sea $X$ un normado de dimensión infinita, $S=\{x:\nm x=1\}$ y $B=\{x:\nm x\le1\}$.`,
    partes: [
      {
        et: 'a',
        md: r`Pruebe que todo abierto débil no vacío de $X$ contiene una recta $\{x_0+tz:t\in\R\}$ con $z\ne0$.`,
        pts: 2
      },
      {
        et: 'b',
        md: r`Deduzca que la adherencia débil de $S$ es $B$. ¿Es $S$ débilmente cerrada? ¿Es la bola abierta débilmente abierta?`,
        pts: 2
      },
      {
        et: 'c',
        md: r`Sea $x_n\wto x$. Pruebe que para cada $n$ existe $y_n\in\conv\{x_k:k\ge n\}$ con $\nm{y_n-x}<1/n$. Encuentre tales $y_n$ explícitamente para $x_n=e_n$ en $\ell^2$.`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`las vecindades débiles solo controlan *finitos* funcionales (Prop 3.3), y Mazur. Abre [[caja:prop-3.3|P 3.3]], [[caja:prop-3.2|P 3.2]] y [[caja:h2|H2]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Un abierto débil no vacío $U$ contiene $V=\{x:|x_i^*(x-x_0)|<\eps,\ i\le d\}$. $\Phi(x)=(x_1^*(x),\dots,x_d^*(x))\in\R^d$ es lineal; si $\Ker\Phi=\{0\}$, $\Phi$ sería inyectiva y $\dim X\le d$. Hay entonces $z\in\Ker\Phi\setminus\{0\}$, y $x_0+tz\in V$ para todo $t$.`,
              por: 'álgebra lineal'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            { md: r`($\subseteq$) $B$ es convexo cerrado, luego débil cerrado, y contiene a $S$.`, por: 'P 3.2(a)' },
            {
              md: r`($\supseteq$) Sea $\nm{x_0}<1$ y $V$ una vecindad débil de $x_0$, que contiene $x_0+\R z$. $g(t)=\nm{x_0+tz}$ es continua, $g(0)<1$ y $g(t)\to\infty$, así que $g(t_0)=1$ para algún $t_0$ y $V\cap S\ne\emptyset$.`,
              por: 'valor intermedio'
            },
            {
              md: r`$S$ no es débil cerrada ($\Adh^{\sigma}S=B\ne S$). La bola abierta no es abierta débil: un abierto débil que contiene a $0$ contiene una recta y no cabe en la bola.`,
              por: '(a)'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$C_n=\Adh\conv\{x_k:k\ge n\}$ es convexo cerrado, luego débil cerrado, y contiene a $x_k$ para $k\ge n$; como $x_k\wto x$, $x\in C_n$, y hay $y_n\in\conv\{x_k:k\ge n\}$ con $\nm{y_n-x}<\frac1n$.`,
              por: 'P 3.2; H2'
            },
            {
              md: r`En $\ell^2$ ($x=0$): $y_n=\frac1N(e_n+\dots+e_{n+N-1})$ tiene $\nm{y_n}_2=\frac1{\sqrt N}$; basta $N>n^2$.`,
              por: 'cálculo'
            }
          ]
        }
      ],
      errores: r`argumentar con sucesiones que $x_0\in\Adh^\sigma S$ (la adherencia débil no es secuencial); olvidar que la bola es débil cerrada por Mazur.`,
      puntaje: r`(a) 2; (b) 0,75 $+$ 0,75 $+$ 0,5; (c) 1,5 $+$ 0,5.`
    }
  },
  {
    id: 'sim-3-p1',
    sim: 'sim-3',
    n: 1,
    arquetipo: 'P1',
    usa: ['lema-minkowski', 'teo-3.3', 'teo-3.2'],
    titulo: 'Del funcional de Minkowski a la separación',
    tiempo: '≈ 40 min',
    md: r`Sea $X$ normado y $C\subseteq X$ convexo y abierto con $0\in C$. Defina $p(x)=\inf\{t>0:x\in tC\}$.`,
    partes: [
      {
        et: 'a',
        md: r`Pruebe que existe $r>0$ con $0\le p(x)\le\nm x/r$, que $p(\lambda x)=\lambda p(x)$ para $\lambda\ge0$, que $p(x+y)\le p(x)+p(y)$ y que $C=\{x:p(x)<1\}$.`,
        pts: 2.5
      },
      {
        et: 'b',
        md: r`Sea $x_0\notin C$. Usando el Teorema de Hahn–Banach analítico, demuestre que existe $x^*\in X^*$ con $x^*(x)<x^*(x_0)$ para todo $x\in C$.`,
        pts: 2
      },
      {
        et: 'c',
        md: r`Concluya que si $K\subseteq X$ es convexo, cerrado y $x_0\notin K$, existen $x^*\in X^*$ y $\alpha\in\R$ con $x^*(x_0)<\alpha\le x^*(x)$ para todo $x\in K$.`,
        pts: 1.5
      }
    ],
    pauta: {
      idea: r`es la demostración del Teo 3.3. Abre [[caja:lema-minkowski|Lema de Minkowski]], [[caja:teo-3.3|Teo 3.3]] y [[caja:teo-3.2|Teo 3.2]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$C$ es abierto con $0\in C$, así que $B(0,r)\subseteq C$ para algún $r$. Si $t>\nm x/r$, $x/t\in B(0,r)\subseteq C$: $p(x)\le\nm x/r$.`,
              por: 'bola'
            },
            {
              md: r`Homogeneidad: $x\in tC\sii\lambda x\in\lambda tC$. Como $0\in C$ y $C$ es convexo, $sC\subseteq tC$ si $s<t$, y $p(x)<s\imp x\in sC$. Si $x\in sC$ e $y\in tC$: $x+y=(s+t)\big(\frac s{s+t}c_1+\frac t{s+t}c_2\big)\in(s+t)C$, y $p(x+y)\le p(x)+p(y)$.`,
              por: 'convexidad'
            },
            {
              md: r`$p(x)<1\imp x\in C$; y si $x\in C$ (abierto), $(1+\eps)x\in C$ y $p(x)\le\frac1{1+\eps}<1$. Así $C=\{p<1\}$.`,
              por: 'abierto'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$p(x_0)\ge1$ (si no, $x_0\in C$). En $\R x_0$, $\ell_0(tx_0)=tp(x_0)$ cumple $\ell_0\le p$ (igualdad si $t\ge0$; si $t<0$, $\ell_0\le0\le p$). $p$ es sublineal, luego convexa, y el Teo 3.2 da $\ell$ lineal con $\ell\le p$ en $X$.`,
              por: 'Teo 3.2'
            },
            {
              md: r`$\ell(x)\le\nm x/r$ y $-\ell(x)=\ell(-x)\le\nm x/r$: $\ell\in X^*$. Para $x\in C$: $\ell(x)\le p(x)<1\le p(x_0)=\ell(x_0)$.`,
              por: '(a)'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$K$ cerrado da $B(x_0,\eps)\cap K=\emptyset$. $D=B(x_0,\eps)-K$ es convexo, abierto (unión de trasladados de una bola) y $0\notin D$. Con $d_0\in D$, se aplica (b) a $C=D-d_0\ni0$ y al punto $-d_0\notin C$: hay $x^*$ con $x^*(d)<0$ para todo $d\in D$, es decir $x^*(b)<x^*(k)$ para $b\in B(x_0,\eps)$, $k\in K$.`,
              por: '(b)'
            },
            {
              md: r`Así $x^*\ne0$ y $\alpha=\inf_Kx^*\ge\sup_{B(x_0,\eps)}x^*=x^*(x_0)+\eps\nmd{x^*}>x^*(x_0)$.`,
              por: 'sup en la bola'
            }
          ]
        }
      ],
      errores: r`no trasladar para tener $0\in C$; no probar que $\ell$ es continuo; en (c), pedir separación estricta sin la bola.`,
      puntaje: r`(a) 1 $+$ 1 $+$ 0,5; (b) 1 $+$ 1; (c) 1,5.`
    }
  },
  {
    id: 'sim-3-p2',
    sim: 'sim-3',
    n: 2,
    arquetipo: 'P2',
    usa: ['cor-3.8', 'prop-a10.2'],
    titulo: 'Lema de Farkas',
    tiempo: '≈ 35 min',
    md: r`Sean $a_1,\dots,a_n\in\R^m$, $b\in\R^m$ y $K=\{\sum_{j=1}^n\lambda_ja_j:\lambda_j\ge0\}$.`,
    partes: [
      {
        et: 'a',
        md: r`Pruebe que $K$ es un cono convexo. Si $x^*$ y $\alpha$ cumplen $x^*(b)<\alpha\le x^*(k)$ para todo $k\in K$, pruebe que $\alpha\le0$ y que $x^*(k)\ge0$ para todo $k\in K$.`,
        pts: 2
      },
      {
        et: 'b',
        md: r`Suponiendo que $K$ es cerrado, demuestre que *exactamente una* de las siguientes alternativas tiene solución: (I) existe $\lambda\in\R^n$, $\lambda\ge0$, con $\sum_j\lambda_ja_j=b$; (II) existe $y\in\R^m$ con $\langle a_j,y\rangle\ge0$ para todo $j$ y $\langle b,y\rangle<0$.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Para $a_1=(1,0)$, $a_2=(1,1)$ y $b=(1,-1)$, decida cuál alternativa se cumple y exhiba la solución.`,
        pts: 1.5
      }
    ],
    pauta: {
      idea: r`separación de un punto y un convexo cerrado (Cor 3.8) aplicada a un *cono*. Abre [[caja:cor-3.8|Cor 3.8]] y [[caja:prop-a10.2|A10.2 · Farkas]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Sumas y múltiplos positivos de combinaciones con $\lambda\ge0$ siguen siéndolo: $K$ es un cono convexo. Como $0\in K$, $\alpha\le x^*(0)=0$. Si $x^*(k)<0$ para algún $k\in K$, entonces $tk\in K$ y $x^*(tk)\to-\infty<\alpha$, contradicción.`,
              por: 'cono'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`*No ambas*: si $b=\sum\lambda_ja_j$ con $\lambda\ge0$ e $y$ cumple (II), entonces $\langle b,y\rangle=\sum\lambda_j\langle a_j,y\rangle\ge0$, contra $\langle b,y\rangle<0$.`,
              por: 'cálculo'
            },
            {
              md: r`*Al menos una*: si (I) falla, $b\notin K$, que es convexo cerrado. El Cor 3.8 en $\R^m$ da $y$ ($x^*=\langle y,\cdot\rangle$) con $\langle y,b\rangle<\alpha\le\langle y,k\rangle$ para todo $k\in K$. Por (a), $\langle y,a_j\rangle\ge0$ y $\langle y,b\rangle<\alpha\le0$: vale (II).`,
              por: 'Cor 3.8; (a)'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$K=\{(\lambda_1+\lambda_2,\lambda_2):\lambda\ge0\}=\{(u,v):0\le v\le u\}$, y $b=(1,-1)\notin K$: vale (II). Por ejemplo $y=(0,1)$: $\langle a_1,y\rangle=0$, $\langle a_2,y\rangle=1$, $\langle b,y\rangle=-1<0$.`,
              por: '(b)'
            }
          ]
        }
      ],
      errores: r`olvidar (a) (sin ella no se obtiene $\langle y,a_j\rangle\ge0$); olvidar «no ambas».`,
      puntaje: r`(a) 1 $+$ 1; (b) 1 $+$ 1,5; (c) 1,5.`
    }
  },
  {
    id: 'sim-3-p3',
    sim: 'sim-3',
    n: 3,
    arquetipo: 'P3',
    usa: ['prop-3.2', 'cor-3.11'],
    titulo: 'Existencia de mínimos',
    tiempo: '≈ 40 min',
    md: r`Sea $X$ un espacio de Banach reflexivo.`,
    partes: [
      {
        et: 'a',
        md: r`Sea $f:X\to\R$ convexa y continua. Pruebe que cada conjunto $\{x:f(x)\le\lambda\}$ es débilmente cerrado y deduzca que si $x_n\wto x$ entonces $f(x)\le\liminf_nf(x_n)$.`,
        pts: 2
      },
      {
        et: 'b',
        md: r`Suponga además que $\{f\le\lambda\}$ es no vacío y acotado para algún $\lambda$. Demuestre que $f$ alcanza su mínimo en $X$.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Sea $C\subseteq X$ convexo, cerrado y no vacío, y $x_0\in X$. Concluya que existe $\bar x\in C$ con $\nm{x_0-\bar x}=\dist(x_0,C)$. Muestre con un ejemplo que esto falla en $C[0,1]$.`,
        pts: 1.5
      }
    ],
    pauta: {
      idea: r`Mazur (subniveles débil cerrados) $+$ Kakutani (acotado, cerrado y convexo $\imp$ débil compacto). Abre [[caja:ejs-3.4|Minimización · Ej 3.4.2]], [[caja:prop-3.2|P 3.2]] y [[caja:cor-3.11|Cor 3.11]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$\{f\le\lambda\}$ es convexo ($f$ convexa) y cerrado ($f$ continua), luego débil cerrado.`,
              por: 'P 3.2(a)'
            },
            {
              md: r`Si $x_n\wto x$ y $t>\liminf f(x_n)$, hay una subsucesión en $\{f\le t\}$ que converge débilmente a $x$; ese conjunto es débil cerrado, así que $f(x)\le t$. Luego $f(x)\le\liminf f(x_n)$.`,
              por: 'débil cerrado'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$K=\{f\le\lambda\}$ es no vacío, convexo, cerrado y acotado, luego débil compacto. Sea $m=\inf_Kf$ y $x_n\in K$ con $f(x_n)\to m$. Por H6 hay $x_{n_k}\wto\bar x$, con $\bar x\in K$ por ser débil cerrado, y por (a) $f(\bar x)\le\lim f(x_{n_k})=m$. Así $m=f(\bar x)>-\infty$. Fuera de $K$, $f>\lambda\ge m$: $\bar x$ es mínimo global.`,
              por: 'Cor 3.11; H6; (a)'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$d=\dist(x_0,C)$, $K=C\cap\{\nm{x-x_0}\le d+1\}$: no vacío, convexo, cerrado y acotado. $g(x)=\nm{x-x_0}$ es convexa y continua; el argumento de (b) en $K$ da $\bar x\in K$ con $g(\bar x)=\min_Kg=d$.`,
              por: '(b)'
            },
            {
              md: r`En $C[0,1]$: $C=\Ker f$ con $f=\int_0^{1/2}-\int_{1/2}^1$ y $f(x_0)=1$ no tiene punto más cercano (S1 P3).`,
              por: 'H1(b)'
            }
          ]
        }
      ],
      errores: r`suponer que los cerrados acotados son compactos (en norma no lo son en dimensión infinita); olvidar la semicontinuidad débil; en (c), aplicar (b) a una $f$ que vale $+\infty$ fuera de $C$.`,
      puntaje: r`(a) 1 $+$ 1; (b) 2,5; (c) 1 $+$ 0,5.`
    }
  },
  {
    id: 'sim-4-p1',
    sim: 'sim-4',
    n: 1,
    arquetipo: 'P1',
    usa: ['prop-3.10', 'cor-3.12', 'h8'],
    titulo: r`Reflexividad de $X$ y $X^*$`,
    tiempo: '≈ 40 min',
    md: r`Sea $X$ un espacio de Banach.`,
    partes: [
      { et: 'a', md: r`Pruebe que si $X$ es reflexivo, entonces $X^*$ es reflexivo.`, pts: 2 },
      { et: 'b', md: r`Pruebe que si $X^*$ es reflexivo, entonces $X$ es reflexivo.`, pts: 2 },
      {
        et: 'c',
        md: r`Usando que $\cz$ no es reflexivo, deduzca que $\ell^1$ y $\ell^\infty$ no lo son. Pruebe además que $C[0,1]$ contiene un subespacio cerrado isométrico a $\cz$ y concluya que $C[0,1]$ no es reflexivo.`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`Prop 3.10, más la reflexividad que se transmite por $\iso$ y por subespacios cerrados. Abre [[caja:prop-3.10|P 3.10]], [[caja:cor-3.12|Cor 3.12]] y [[caja:h8|H8]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$X$ reflexivo: $X^{**}=J(X)$, así que los funcionales que definen $\sigma(X^*,X^{**})$ son las $\delta_x$ y $\sigma(X^*,X^{**})=\sigma(X^*,X)$. Por Alaoglu, $\Bs$ es compacta para esa topología, es decir, débil compacta en el Banach $X^*$; por Kakutani, $X^*$ es reflexivo.`,
              por: 'Teo 3.5; Teo 3.8'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$X$ Banach implica $J(X)$ completo, luego cerrado en $X^{**}$. Si $J(X)\ne X^{**}$, el Cor 3.4 da $\xi\in X^{***}\setminus\{0\}$ con $\xi|_{J(X)}=0$. Como $X^*$ es reflexivo, $\xi=\delta_{x^*}$ con $x^*\in X^*\setminus\{0\}$. Para todo $x$: $0=\xi(J(x))=J(x)(x^*)=x^*(x)$, luego $x^*=0$. Contradicción.`,
              por: 'Cor 3.4'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$\ell^1\iso\cz^*$ (Teo 3.13). Si $\ell^1$ fuera reflexivo, $\cz^*$ también, y por (b) $\cz$ lo sería. $\ell^\infty\iso(\ell^1)^*$: si fuera reflexivo, por (b) lo sería $\ell^1$.`,
              por: r`(b); la reflexividad pasa por $\iso$`
            },
            {
              md: r`Carpas $h_n$ con soportes disjuntos en $(\frac1{n+1},\frac1n)$ y altura $1$; $T(a)=\sum a_nh_n$ es continua para $a\in\cz$ (en $0$ porque $a_n\to0$) y $\nm{Ta}_\infty=\nm a_\infty$. $T(\cz)$ es cerrado (imagen isométrica de un Banach). Si $C[0,1]$ fuera reflexivo, $T(\cz)\iso\cz$ lo sería (Cor 3.12).`,
              por: 'Cor 3.12'
            }
          ]
        }
      ],
      errores: r`en (a), usar $\sigma(X^*,X^{**})=\sigma(X^*,X)$ sin la reflexividad; en (b), olvidar que $J(X)$ es cerrado porque $X$ es Banach.`,
      puntaje: r`(a) 2; (b) 2; (c) 1 $+$ 1.`
    }
  },
  {
    id: 'sim-4-p2',
    sim: 'sim-4',
    n: 2,
    arquetipo: 'P2',
    usa: ['prop-3.8', 'h6'],
    titulo: 'Separabilidad y subsucesiones débiles',
    tiempo: '≈ 45 min',
    partes: [
      { et: 'a', md: r`Pruebe que si $X^*$ es separable, entonces $X$ es separable.`, pts: 2 },
      { et: 'b', md: r`Deduzca que si $X$ es reflexivo y separable, entonces $X^*$ es separable.`, pts: 1 },
      {
        et: 'c',
        md: r`Sea $X$ reflexivo y $(x_n)\subseteq X$ acotada. Demuestre que $(x_n)$ tiene una subsucesión débilmente convergente. *Indicación:* considere $Y=\Adh\spn\{x_n\}$.`,
        pts: 3
      }
    ],
    pauta: {
      idea: r`reducirse a un subespacio separable; A9.1 y la Prop 3.8 hacen el resto. Abre [[caja:a9-1|A9.1]], [[caja:prop-3.8|P 3.8]] y [[caja:h6|H6]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Como A9.1: $\{x_n^*\}$ denso, $x_n\in B$ con $x_n^*(x_n)\ge\frac12\nmd{x_n^*}$. Si $M=\Adh\spn\{x_n\}\ne X$, el Cor 3.4 da $x^*\perp M$ con $\nmd{x^*}=1$; con $\nmd{x^*-x_n^*}<\frac13$: $\frac13<\frac12\nmd{x_n^*}\le(x_n^*-x^*)(x_n)<\frac13$. Absurdo, y $\spn_\Q\{x_n\}$ es denso.`,
              por: 'Cor 3.4'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$X^{**}=J(X)$ es imagen isométrica de un separable, luego separable. Aplicando (a) al normado $X^*$ (cuyo dual $X^{**}$ es separable), $X^*$ es separable.`,
              por: '(a)'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$Y=\Adh\spn\{x_n\}$ es separable y cerrado en un reflexivo, luego reflexivo (Cor 3.12). Por (b), $Y^*$ es separable.`,
              por: 'Cor 3.12; (b)'
            },
            {
              md: r`La Prop 3.8 para el Banach separable $Y^*$ dice que la bola de $Y^{**}$ es débil* metrizable, y por Alaoglu es compacta, luego secuencialmente compacta. Como $\nm{J_Yx_n}=\nm{x_n}\le M$, hay $J_Yx_{n_k}\wsto\xi\in Y^{**}=J_Y(Y)$, $\xi=J_Yy$, es decir $y^*(x_{n_k})\to y^*(y)$ para todo $y^*\in Y^*$.`,
              por: 'P 3.8; Alaoglu'
            },
            {
              md: r`Si $x^*\in X^*$, $x^*|_Y\in Y^*$, así que $x^*(x_{n_k})\to x^*(y)$: $x_{n_k}\wto y$ en $X$.`,
              por: 'restricción'
            }
          ]
        }
      ],
      errores: r`aplicar la Prop 3.8 a $X^*$ sin separabilidad; olvidar restringir los funcionales de $X^*$ a $Y$.`,
      puntaje: r`(a) 2; (b) 1; (c) 1 $+$ 1,5 $+$ 0,5.`
    }
  },
  {
    id: 'sim-4-p3',
    sim: 'sim-4',
    n: 3,
    arquetipo: 'P3',
    usa: ['h9', 'prop-3.9'],
    titulo: 'Convexidad uniforme',
    tiempo: '≈ 35 min',
    partes: [
      {
        et: 'a',
        md: r`Sea $H$ un espacio de Hilbert. Pruebe que $H$ es uniformemente convexo, encontrando $\delta(\eps)$ explícito.`,
        pts: 2
      },
      {
        et: 'b',
        md: r`Sea $X$ uniformemente convexo, $x_n\wto x$ y $\nm{x_n}\to\nm x$. Demuestre que $x_n\to x$ en norma.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Muestre que (b) falla en $\cz$ con $x_n=e_1+e_n$, y concluya que $\cz$ no es uniformemente convexo.`,
        pts: 1.5
      }
    ],
    pauta: {
      idea: r`paralelogramo (H9) y la prueba de la Prop 3.9. Abre [[caja:h9|H9]], [[caja:prop-3.9|P 3.9]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Paralelogramo: $\nm{\frac{x+y}2}^2=\frac{\nm x^2+\nm y^2}2-\nm{\frac{x-y}2}^2$. Si $x,y\in B$ y $\nm{x-y}>\eps$: $\nm{\frac{x+y}2}^2<1-\frac{\eps^2}4$, y sirve $\delta(\eps)=1-\sqrt{1-\eps^2/4}$.`,
              por: 'paralelogramo'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`Si $x=0$, $\nm{x_n}\to0$ y es inmediato. Si no, para $n$ grande $x_n\ne0$; $y_n=\frac{x_n}{\nm{x_n}}\wto y=\frac x{\nm x}$ (P 3.4). $\frac{y_n+y}2\wto y$ y por la P 3.6, $1=\nm y\le\liminf\nm{\frac{y_n+y}2}\le1$.`,
              por: 'P 3.4; P 3.6'
            },
            {
              md: r`Si $\nm{y_n-y}\not\to0$, hay $\eps$ y una subsucesión con $\nm{y_{n_k}-y}>\eps$, y la convexidad uniforme da $\nm{\frac{y_{n_k}+y}2}\le1-\delta$, que contradice lo anterior. Luego $y_n\to y$ y $x_n=\nm{x_n}y_n\to x$.`,
              por: 'convexidad uniforme'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`En $\cz$, $e_n\wto0$ ($\cz^*\iso\ell^1$: $\sum_iy_i(e_n)_i=y_n\to0$). Así $x_n=e_1+e_n\wto e_1$ con $\nm{x_n}_\infty=1=\nm{e_1}$ ($n\ge2$), pero $\nm{x_n-e_1}=1$. Si $\cz$ fuera uniformemente convexo, (b) daría $x_n\to e_1$.`,
              por: '(b)'
            }
          ]
        }
      ],
      errores: r`olvidar normalizar en (b); en (c), no justificar $e_n\wto0$ en $\cz$ (hay que conocer $\cz^*$).`,
      puntaje: '(a) 2; (b) 2,5; (c) 1,5.'
    }
  },
  {
    id: 'sim-5-p1',
    sim: 'sim-5',
    n: 1,
    arquetipo: 'P1',
    usa: ['teo-3.12', 'teo-3.11'],
    titulo: r`El dual de $\ell^p$ y la inyección canónica`,
    tiempo: '≈ 40 min',
    md: r`Sea $1<p<\infty$ y $q$ su exponente conjugado.`,
    partes: [
      {
        et: 'a',
        md: r`Pruebe que para $y\in\ell^q$, $L_y(x)=\sum_iy_ix_i$ define $L_y\in(\ell^p)^*$ con $\nmd{L_y}=\nm y_q$.`,
        pts: 2
      },
      { et: 'b', md: r`Pruebe que toda $x^*\in(\ell^p)^*$ es de la forma $L_y$ con $y\in\ell^q$.`, pts: 2 },
      {
        et: 'c',
        md: r`Concluya que $\ell^p$ es reflexivo, verificando explícitamente que la inyección canónica $J:\ell^p\to(\ell^p)^{**}$ es sobreyectiva.`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`receta de representación $+$ «reflexivo exige la $J$ canónica». Abre [[caja:teo-3.12|T 3.12]] (consecuencia «$\ell^p$ reflexivo vía $J$») y [[caja:teo-3.11|T 3.11]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Hölder: $\sum|y_ix_i|\le\nm y_q\nm x_p$, así que $L_y\in(\ell^p)^*$ con $\nmd{L_y}\le\nm y_q$. Extremal: $x^{(n)}=\sum_{i\le n}\sgn(y_i)|y_i|^{q-1}e_i$; como $(q-1)p=q$, $\nm{x^{(n)}}_p=(\sum_{i\le n}|y_i|^q)^{1/p}$ y $L_y(x^{(n)})=\sum_{i\le n}|y_i|^q$. El cociente es $(\sum_{i\le n}|y_i|^q)^{1/q}\to\nm y_q$.`,
              por: 'Hölder con igualdad'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$y_i=x^*(e_i)$. Con el $x^{(n)}$ de (a) para este $y$: $\sum_{i\le n}|y_i|^q=x^*(x^{(n)})\le\nmd{x^*}(\sum_{i\le n}|y_i|^q)^{1/p}$, de donde $(\sum_{i\le n}|y_i|^q)^{1/q}\le\nmd{x^*}$ e $y\in\ell^q$. Como $\coo$ es denso en $\ell^p$ ($p<\infty$), $x^*=L_y$.`,
              por: 'densidad'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`Sean $\Phi_p:\ell^q\to(\ell^p)^*$ y $\Phi_q:\ell^p\to(\ell^q)^*$, $y\mapsto L_y$, isomorfismos isométricos por (a), (b) (con los papeles de $p,q$ intercambiados). Dado $\xi\in(\ell^p)^{**}$, $\xi\circ\Phi_p\in(\ell^q)^*$, así que existe $x\in\ell^p$ con $\xi(L_y)=\sum_ix_iy_i$ para todo $y$. Y $J(x)(L_y)=L_y(x)=\sum_iy_ix_i$. Como todo elemento de $(\ell^p)^*$ es un $L_y$, $\xi=J(x)$: $J$ es sobre.`,
              por: '(a), (b) dos veces'
            }
          ]
        }
      ],
      errores: r`concluir «reflexivo» de $(\ell^p)^{**}\iso\ell^p$ sin verificar que la identificación es $J$ (el apunte insiste: existen no reflexivos isométricos a su bidual).`,
      puntaje: '(a) 2; (b) 2; (c) 2.'
    }
  },
  {
    id: 'sim-5-p2',
    sim: 'sim-5',
    n: 2,
    arquetipo: 'P2',
    usa: ['teo-3.2'],
    titulo: r`Límites de Banach vía $\limsup$`,
    tiempo: '≈ 40 min',
    md: r`En $\ell^\infty$ considere $p(x)=\limsup_nx_n$ y el subespacio $c$ de sucesiones convergentes.`,
    partes: [
      {
        et: 'a',
        md: r`Pruebe que $p$ es sublineal y que $\ell_0(x)=\lim_nx_n$ satisface $\ell_0\le p$ en $c$.`,
        pts: 1.5
      },
      {
        et: 'b',
        md: r`Demuestre que existe $L\in(\ell^\infty)^*$ que extiende a $\ell_0$, con $\liminf_nx_n\le L(x)\le\limsup_nx_n$ para todo $x$, y que $\nmd L=1$.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Pruebe que $L$ no es de la forma $L_y(x)=\sum_iy_ix_i$ con $y\in\ell^1$, y concluya que $\ell^1$ no es reflexivo.`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`Hahn–Banach analítico con $f=\limsup$ (sublineal, luego convexa). Abre [[caja:teo-3.2|Teo 3.2]] (consecuencia «Sublineal $\limsup$») y [[caja:ej-3.2.1|Ej 3.2.1]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$\limsup(x+y)\le\limsup x+\limsup y$ y $\limsup(tx)=t\limsup x$ para $t\ge0$: $p$ es sublineal. En $c$, $\ell_0(x)=\lim x_n=\limsup x_n$.`,
              por: r`propiedades de $\limsup$`
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`Teo 3.2: $L$ lineal en $\ell^\infty$, $L|_c=\ell_0$, $L\le p$. Entonces $-L(x)=L(-x)\le\limsup(-x_n)=-\liminf x_n$, es decir $L(x)\ge\liminf x_n$. Además $|L(x)|\le\max\{|\limsup x_n|,|\liminf x_n|\}\le\nm x_\infty$ y $L(e)=1$: $\nmd L=1$.`,
              por: 'Teo 3.2'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$e_n\in c$ con límite $0$, así que $L(e_n)=0$. Si $L=L_y$ con $y\in\ell^1$, $y_n=L(e_n)=0$ y $L=0$, contra $L(e)=1$.`,
              por: '(b)'
            },
            {
              md: r`Con $(\ell^1)^*\iso\ell^\infty$ ($u\mapsto L_u$), $J(x)$ para $x\in\ell^1$ corresponde al funcional $u\mapsto L_u(x)=\sum u_ix_i$ sobre $\ell^\infty$. Así $J(\ell^1)$ son exactamente los «$L_x$, $x\in\ell^1$», y $L$ no es de esa forma: $J$ no es sobre y $\ell^1$ no es reflexivo.`,
              por: 'A9.2'
            }
          ]
        }
      ],
      errores: r`no justificar $L\ne L_y$; confundir la inclusión $\ell^1\subseteq(\ell^\infty)^*$ con $J$ sin explicar la identificación.`,
      puntaje: r`(a) 1,5; (b) 1,5 $+$ 1; (c) 1 $+$ 1.`
    }
  },
  {
    id: 'sim-5-p3',
    sim: 'sim-5',
    n: 3,
    arquetipo: 'P3',
    usa: ['h3', 'teo-3.4', 'cor-3.2'],
    titulo: 'Continuidad débil de operadores',
    tiempo: '≈ 40 min',
    md: r`Sean $X,Y$ espacios de Banach y $T:X\to Y$ lineal.`,
    partes: [
      { et: 'a', md: r`Pruebe que si $T$ es continuo, entonces $x_n\wto x$ implica $Tx_n\wto Tx$.`, pts: 1.5 },
      {
        et: 'b',
        md: r`Suponga que $y^*\circ T\in X^*$ para todo $y^*\in Y^*$. Demuestre que $T$ tiene grafo cerrado y concluya que $T$ es continuo.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Deduzca que $T$ es continuo si y solo si es continuo de $(X,\sigma(X,X^*))$ en $(Y,\sigma(Y,Y^*))$.`,
        pts: 2
      }
    ],
    pauta: {
      idea: r`H3: continuo $\sii$ débil–débil continuo (grafo cerrado $+$ $X^*$ separa puntos). Abre [[caja:h3|H3]], [[caja:teo-3.4|Teo 3.4(a)]] y [[caja:cor-3.2|Cor 3.2(b)]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`Para $y^*\in Y^*$, $y^*\circ T\in X^*$ (composición de continuos), y $y^*(Tx_n)=(y^*\circ T)(x_n)\to(y^*\circ T)(x)=y^*(Tx)$.`,
              por: r`def. $\wto$`
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`Si $x_n\to x$ y $Tx_n\to y$: para todo $y^*$, $y^*(y)=\lim y^*(Tx_n)=\lim(y^*\circ T)(x_n)=(y^*\circ T)(x)=y^*(Tx)$, porque $y^*\circ T\in X^*$ es continua. Por el Cor 3.2(b), $y=Tx$: el grafo es cerrado, y como $X,Y$ son Banach, $T$ es continuo.`,
              por: 'Cor 3.2(b); Teo 2.5'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`($\imp$) El mismo cálculo de (a) con redes: $x_\alpha\wto x\imp y^*(Tx_\alpha)\to y^*(Tx)$, es decir $Tx_\alpha\wto Tx$ (la continuidad se caracteriza por redes).`,
              por: 'redes'
            },
            {
              md: r`($\pmi$) Si $T$ es débil–débil continuo, $y^*\circ T:(X,\sxd)\to\R$ es continua y lineal, luego está en $X^*$ (Teo 3.4(a)). Por (b), $T$ es continuo.`,
              por: 'Teo 3.4(a); (b)'
            }
          ]
        }
      ],
      errores: r`usar solo sucesiones para la continuidad débil (la topología débil no es secuencial); olvidar el Teo 3.4(a).`,
      puntaje: r`(a) 1,5; (b) 2,5; (c) 1 $+$ 1.`
    }
  },
  {
    id: 'sim-6-p1',
    sim: 'sim-6',
    n: 1,
    arquetipo: 'P1',
    usa: ['lema-3.2', 'lema-3.3', 'teo-3.8'],
    titulo: 'Helly, Goldstine y Kakutani',
    tiempo: '≈ 45 min',
    md: r`Sea $X$ normado, $B$ su bola unitaria cerrada y $J:X\to X^{**}$ la inyección canónica.`,
    partes: [
      {
        et: 'a',
        md: r`Sean $x_1^*,\dots,x_d^*\in X^*$ y $\alpha\in\R^d$ con $\sum_i\alpha_iz_i\le\nmd{\sum_iz_ix_i^*}$ para todo $z\in\R^d$. Pruebe que para todo $\eps>0$ existe $x\in B$ con $|x_i^*(x)-\alpha_i|<\eps$, $i=1,\dots,d$.`,
        pts: 2
      },
      { et: 'b', md: r`Deduzca que $J(B)$ es denso en $\Bss$ para la topología $\sigma(X^{**},X^*)$.`, pts: 2 },
      { et: 'c', md: r`Suponga $X$ Banach y $B$ débilmente compacta. Concluya que $X$ es reflexivo.`, pts: 2 }
    ],
    pauta: {
      idea: r`exactamente la cadena de la §3.4. Abre [[caja:lema-3.2|Helly]], [[caja:lema-3.3|Goldstine]] y [[caja:teo-3.8|Kakutani]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$C=\{(x_i^*(x))_i:x\in B\}$ es convexo (imagen lineal de un convexo), y $\Adh C$ es convexo cerrado. Si $\alpha\notin\Adh C$, el Cor 3.8 en $\R^d$ da $z$ y $\gamma$ con $\sum z_iy_i\le\gamma<\sum z_i\alpha_i$ en $\Adh C$. Para $x\in B$, $(\sum z_ix_i^*)(x)\le\gamma$, y tomando sup ($B$ simétrica) $\nmd{\sum z_ix_i^*}\le\gamma<\sum z_i\alpha_i$, contra la hipótesis. Luego $\alpha\in\Adh C$.`,
              por: 'Cor 3.8'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$J(B)\subseteq\Bss$ y $\Bss$ es débil* cerrada (P 3.2(b)). Sea $x^{**}\in\Bss$ y $V=\{y^{**}:|y^{**}(x_i^*)-x^{**}(x_i^*)|<\eps,\ i\le d\}$. Con $\alpha_i=x^{**}(x_i^*)$: $\sum\alpha_iz_i=x^{**}(\sum z_ix_i^*)\le\nmd{\sum z_ix_i^*}$, y (a) da $x\in B$ con $\delta_x\in V$.`,
              por: '(a)'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$J:(X,\sxd)\to(X^{**},\sigma(X^{**},X^*))$ es continua ($x_\alpha\wto x\imp x^*(x_\alpha)\to x^*(x)$, es decir $\delta_{x_\alpha}\wsto\delta_x$). Si $B$ es débil compacta, $J(B)$ es débil* compacto, luego débil* cerrado (Hausdorff). Por (b), $J(B)=\Bss$, y $J$ es sobre (por homogeneidad).`,
              por: 'P 3.1; (b)'
            }
          ]
        }
      ],
      errores: r`en (b), escribir $\alpha_i=x^{**}(x_i)$ (errata del apunte); en (c), olvidar que compacto en Hausdorff implica cerrado.`,
      puntaje: '(a) 2; (b) 2; (c) 2.'
    }
  },
  {
    id: 'sim-6-p2',
    sim: 'sim-6',
    n: 2,
    arquetipo: 'P2',
    usa: ['h4', 'teo-3.12', 'def-3.1'],
    titulo: 'Teorema de Schur',
    tiempo: '≈ 40 min',
    md: r`Sea $(x^{(n)})\subseteq\ell^1$ con $x^{(n)}\wto0$.`,
    partes: [
      { et: 'a', md: r`Pruebe que $x^{(n)}_i\to0$ para cada $i$.`, pts: 1 },
      {
        et: 'b',
        md: r`Suponga por contradicción que $\nm{x^{(n)}}_1\ge5\eps$ para todo $n$. Construya $n_1<n_2<\cdots$ y $0=N_0<N_1<\cdots$ con $\sum_{i\le N_{k-1}}|x^{(n_k)}_i|<\eps$ y $\sum_{i>N_k}|x^{(n_k)}_i|<\eps$.`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Defina $y\in\ell^\infty$ adecuado y obtenga una contradicción. Concluya que en $\ell^1$ toda sucesión débilmente convergente converge en norma.`,
        pts: 2.5
      }
    ],
    pauta: {
      idea: r`joroba deslizante: bloques donde cada $x^{(n_k)}$ concentra su masa, y un $y\in\ell^\infty$ que copia el signo en cada bloque. Abre [[caja:ejs-3.3|Ej 3.3.10 · Schur]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$e_i\in\ell^\infty=(\ell^1)^*$ (funcional coordenada): $x^{(n)}_i=L_{e_i}(x^{(n)})\to0$.`,
              por: r`$(\ell^1)^*\iso\ell^\infty$`
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`Dado $N_{k-1}$, como finitas coordenadas tienden a $0$, se elige $n_k>n_{k-1}$ con $\sum_{i\le N_{k-1}}|x^{(n_k)}_i|<\eps$. Como $x^{(n_k)}\in\ell^1$, su cola es pequeña: se elige $N_k>N_{k-1}$ con $\sum_{i>N_k}|x^{(n_k)}_i|<\eps$.`,
              por: 'inducción'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$y_i=\sgn(x^{(n_k)}_i)$ si $N_{k-1}<i\le N_k$ (los bloques recubren $\N$). Entonces $\nm y_\infty\le1$ y

$$L_y(x^{(n_k)})\ge\sum_{N_{k-1}<i\le N_k}|x^{(n_k)}_i|-\sum_{i\notin(N_{k-1},N_k]}|x^{(n_k)}_i|\ge(5\eps-2\eps)-2\eps=\eps,$$

contra $L_y(x^{(n_k)})\to0$.`,
              por: r`$x^{(n)}\wto0$`
            },
            {
              md: r`Conclusión: si $x^{(n)}\wto x$ y $\nm{x^{(n)}-x}\not\to0$, hay $\eps$ y una subsucesión con $\nm{x^{(n)}-x}\ge5\eps$ que sigue convergiendo débilmente a $0$ (tras restar $x$). Eso es imposible por lo anterior.`,
              por: 'subsucesión'
            }
          ]
        }
      ],
      errores: r`elegir $N_k$ antes que $n_k$ (el orden importa); olvidar que la masa fuera del bloque también incluye la cabeza $i\le N_{k-1}$.`,
      puntaje: r`(a) 1; (b) 2,5; (c) 2 $+$ 0,5.`
    }
  },
  {
    id: 'sim-6-p3',
    sim: 'sim-6',
    n: 3,
    arquetipo: 'P3',
    usa: ['cor-3.10'],
    titulo: 'Mínimos en un dual',
    tiempo: '≈ 35 min',
    md: r`Sea $X$ un espacio de Banach.`,
    partes: [
      {
        et: 'a',
        md: r`Sea $f:X^*\to\R$ tal que $\{f\le t\}$ es débil* cerrado para todo $t$, y suponga que $\{f\le\lambda\}$ es no vacío y acotado. Pruebe que $f$ alcanza su mínimo.`,
        pts: 2
      },
      {
        et: 'b',
        md: r`Sea $X=\cz$, identifique $X^*\iso\ell^1$ y sea $f(y)=\nm y_1+2\,|1-\sum_{n\ge1}(1-\frac1n)y_n|$. Pruebe que $f$ es convexa y continua en norma, que $\{f\le2\}$ es no vacío y acotado, y que $\inf f=1$ no se alcanza. ¿Por qué no contradice (a)?`,
        pts: 2.5
      },
      {
        et: 'c',
        md: r`Sea $M\subseteq X$ subespacio cerrado y $x_0\in X$. Pruebe que $\dist(x_0,M)=\max\{x^*(x_0):x^*\in\ann M,\ \nmd{x^*}\le1\}$ y que este máximo siempre se alcanza, aunque el ínfimo que define $\dist(x_0,M)$ pueda no alcanzarse.`,
        pts: 1.5
      }
    ],
    pauta: {
      idea: r`la errata del Ej 3.4.1: en un dual hace falta s.c.i. *débil**. Abre [[caja:ejs-3.4|Minimización (Ej 3.4.1)]], [[caja:cor-3.10|Cor 3.10]] y [[caja:h1|H1]].`,
      partes: [
        {
          et: 'a',
          pasos: [
            {
              md: r`$K=\{f\le\lambda\}$ es acotado y débil* cerrado, luego débil* compacto (Cor 3.10). Para $t>m=\inf_Kf$, los $K_t=K\cap\{f\le t\}$ son débil* cerrados, no vacíos y decrecientes: por la PIF, $\bigcap_tK_t\ne\emptyset$, y un punto de la intersección realiza el mínimo ($m>-\infty$ porque $f$ es real).`,
              por: 'Cor 3.10; PIF'
            }
          ]
        },
        {
          et: 'b',
          pasos: [
            {
              md: r`$f$ es convexa (norma $+$ valor absoluto de una afín) y continua, porque $|\sum(1-\frac1n)y_n|\le\nm y_1$. $f(0)=2$ y $f(y)\ge\nm y_1$: $\{f\le2\}$ es no vacío y acotado.`,
              por: 'cálculo'
            },
            {
              md: r`$y^{(n)}=e_n/(1-\frac1n)$ ($n\ge2$) da $f(y^{(n)})=\frac1{1-1/n}\to1$. Si $y\ne0$ y $s=\sum(1-\frac1n)y_n$: $|s|<\nm y_1$, luego $f(y)>|s|+2|1-s|\ge1$; y $f(0)=2$. El ínfimo $1$ no se alcanza.`,
              por: r`$1-\frac1n<1$`
            },
            {
              md: r`No contradice (a): $y^{(n)}\wsto0$ en $\sigma(\ell^1,\cz)$ (para $x\in\cz$, $\frac{x_n}{1-1/n}\to0$), $f(y^{(n)})\to1$ y $f(0)=2$. Así $\{f\le1{,}5\}$ no es débil* cerrado: $f$ no es s.c.i. débil*.`,
              por: 'Teo 3.4(b)'
            }
          ]
        },
        {
          et: 'c',
          pasos: [
            {
              md: r`$A=\ann M\cap\Bs=\bigcap_{m\in M}\Ker\delta_m\cap\Bs$ es débil* cerrado y acotado, luego débil* compacto, y $x^*\mapsto x^*(x_0)=\delta_{x_0}(x^*)$ es débil* continua: alcanza su máximo en $A$. El valor es $\dist(x_0,M)$ por H1(a). El ínfimo primal puede no alcanzarse: S1 P3(c).`,
              por: 'Cor 3.10; H1'
            }
          ]
        }
      ],
      errores: r`pensar que «convexa y continua» basta en un dual; olvidar que $\ann M$ es débil* cerrado (intersección de núcleos de evaluaciones).`,
      puntaje: r`(a) 2; (b) 0,5 $+$ 1 $+$ 1; (c) 1,5.`
    }
  }
];

export function simulacro(id) {
  return SIMULACROS.find(s => s.id === id) || null;
}

export function problema(id) {
  return PROBLEMAS.find(p => p.id === id) || null;
}
