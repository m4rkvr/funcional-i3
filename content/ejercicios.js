/* ============================================================
   content/ejercicios.js — los ejercicios del §3, una ficha cada uno

   Juntan dos fuentes que en LaTeX estaban separadas:
     · el apunte mejorado (los Ej 3.k.n del profesor y las ayudantías 9–10,
       con su solución completa paso a paso y sus observaciones);
     · la guía (Parte II): el mismo ejercicio «como se resuelve en la
       prueba»: Señal, qué caja abrir, Idea, la solución corta con el
       rótulo de cada paso, Ojo y Conexión. Va en `guia`.
   E1–E10 de la guía son ejercicios del apunte (E1 = Ej 3.1.2…): aquí son
   UNA ficha con las dos capas. E11–E13 solo están en la guía.
   ============================================================ */

const r = String.raw;

export const EJERCICIOS = [
  {
    id: 'ej-3.1.1',
    usa: ['def-dual', 'cor-3.6'],
    rotulo: 'Ej 3.1.1',
    titulo: 'Funcional lineal discontinuo',
    fuente: 'apunte §3.1',
    seccion: '3.1',
    md: r`En todo normado $X$ de dimensión infinita existe un funcional lineal discontinuo. Tome una base de Hamel $\{e_i:i\in I\}$, escalares $\{\alpha_i\}$, y $\ell(x)=\sum_i\alpha_iy_i$ si $x=\sum_iy_ie_i$. Pruebe que $\ell$ es lineal, y discontinuo si $\sup_i\alpha_i/\nm{e_i}=\infty$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`Cada $x$ tiene coordenadas únicas $(y_i)$, casi todas nulas, así que la suma es finita y $\ell$ está bien definido. Es lineal porque las coordenadas de $\alpha x+\beta x'$ son $\alpha y_i+\beta y'_i$.`,
            por: 'base de Hamel'
          },
          {
            md: r`Para $x=e_i/\nm{e_i}$ (norma $1$) se tiene $\ell(x)=\alpha_i/\nm{e_i}$. Si el supremo es infinito, $\ell$ no está acotado en la esfera unitaria, luego no es continuo.`,
            por: 'Teo 2.1'
          },
          {
            md: r`Elección concreta: $I$ es infinito, así que se puede tomar una sucesión $i_1,i_2,\dots$ de índices distintos y poner $\alpha_{i_n}=n\nm{e_{i_n}}$, y $\alpha_i=0$ para los demás. Entonces $\ell(e_{i_n}/\nm{e_{i_n}})=n\to\infty$.`,
            por: 'construcción'
          }
        ]
      }
    ],
    obs: [
      r`En dimensión finita todo lineal es continuo (Teo 2.10), así que $X'=X^*$ sii $\dim X<\infty$. La construcción usa el axioma de elección (base de Hamel): no se puede «escribir» un funcional discontinuo en un Banach concreto.`
    ],
    guia: {
      e: 'E4',
      min: '5 min',
      titulo: 'Funcional lineal discontinuo',
      fuente: 'apunte §3.1 Ej 1',
      abro: '[[caja:teo-3.1|Teo 3.1]], consecuencia «Ej 3.1.1».',
      idea: r`base de Hamel $\{e_i\}$ y coeficientes que crezcan más rápido que $\nm{e_i}$.`,
      pasos: [
        {
          md: r`Base de Hamel $\{e_i\}_{i\in I}$, $I$ infinito; índices distintos $i_1,i_2,\dots$; $\ell(\sum_iy_ie_i)=\sum_n n\nm{e_{i_n}}y_{i_n}$ (suma finita). Es lineal.`,
          por: 'coordenadas únicas'
        },
        {
          md: r`$\ell(e_{i_n}/\nm{e_{i_n}})=n$ en la esfera unitaria: no acotado, luego discontinuo.`,
          por: 'Teo 2.1'
        }
      ]
    }
  },
  {
    id: 'ej-3.1.2',
    usa: ['teo-3.1', 'cor-3.6'],
    rotulo: 'Ej 3.1.2',
    titulo: r`Evaluación en $0$: depende de la norma`,
    fuente: 'apunte §3.1',
    seccion: '3.1',
    md: r`$\delta_0(f)=f(0)$ en $C([0,1],\R)$. Pruebe que es lineal, continua para $\nm\cdot_\infty$ y discontinua para $\nm f_{L^1}=\int_0^1|f|$, y calcule las normas duales.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          { md: r`Es lineal: $(\alpha f+\beta g)(0)=\alpha f(0)+\beta g(0)$.` },
          {
            md: r`Con $\nm\cdot_\infty$: $|\delta_0(f)|=|f(0)|\le\nm f_\infty$, y $f\equiv1$ da igualdad. Luego $\nmd{\delta_0}=1$.`,
            por: r`cota $+$ extremal`
          },
          {
            md: r`Con $\nm\cdot_{L^1}$: $f_n(t)=\max\{0,1-nt\}$ cumple $\nm{f_n}_{L^1}=\frac1{2n}\to0$ y $\delta_0(f_n)=1\not\to0$, así que $\delta_0$ es discontinua en $0$.`,
            por: 'Teo 2.1'
          },
          {
            md: r`Equivalente: $\delta_0(f_n)/\nm{f_n}_{L^1}=2n\to\infty$, es decir $\nmd{\delta_0}=+\infty$. Por el Cor. 3.6, $\Ker\delta_0=\{f:f(0)=0\}$ es *denso* en $(C[0,1],\nm\cdot_{L^1})$.`
          }
        ]
      }
    ],
    guia: {
      e: 'E1',
      min: '6 min',
      titulo: r`$\delta_0$ cambia según la norma`,
      fuente: 'apunte §3.1 Ej 2',
      senal: r`«continua para una norma y no para otra» $+$ «calcule la norma dual». Arquetipo P2.`,
      abro: r`[[caja:teo-3.1|Teo 3.1]]: consecuencias 1 (receta), 2 (tabla de normas) y «Ej 3.1.2». Con [[caja:cor-3.6|Cor 3.6]] se dice algo más.`,
      idea: r`la norma dual son dos mitades: cota y extremal. Para la discontinuidad, picos de altura $1$ y área chica.`,
      ojo: r`«calcule la norma» en el caso discontinuo: la respuesta es que no es acotada, y hay que *exhibir* la sucesión.`,
      conexion: r`por el Cor 3.6, $\Ker\delta_0=\{f(0)=0\}$ es *denso* en $(C[0,1],\nm\cdot_{L^1})$.`,
      mira: ['teo-3.1'],
      pasos: [
        { md: r`Lineal: $(\alpha f+\beta g)(0)=\alpha f(0)+\beta g(0)$.` },
        {
          md: r`$\nm\cdot_\infty$: $|\delta_0f|\le\nm f_\infty$ (cota) y $f\equiv1$ da igualdad (extremal). Luego $\nmd{\delta_0}=1$.`,
          por: 'Teo 3.1, cons. 1'
        },
        {
          md: r`$\nm\cdot_{L^1}$: $f_n(t)=(1-nt)^+$ cumple $\nm{f_n}_{L^1}=\frac1{2n}\to0$ y $\delta_0f_n=1\not\to0$. $\delta_0$ no es continua en $0$: «$\nmd{\delta_0}=+\infty$».`,
          por: 'Teo 2.1'
        }
      ]
    }
  },
  {
    id: 'ej-3.1.3',
    usa: ['teo-3.1', 'cor-3.3'],
    rotulo: 'Ej 3.1.3',
    titulo: r`Integración contra $\rho\in L^1$`,
    fuente: 'apunte §3.1',
    seccion: '3.1',
    md: r`Para $\rho\in L^1[0,1]$ sea $\ell_\rho(x)=\int_0^1x(t)\rho(t)\,dt$ en $(C[0,1],\nm\cdot_\infty)$. Pruebe que $\ell_\rho\in X^*$ y que $\nmd{\ell_\rho}=\nm\rho_{L^1}$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`Lineal por linealidad de la integral, y $|\ell_\rho(x)|\le\int|x||\rho|\le\nm x_\infty\nm\rho_{L^1}$. Luego $\ell_\rho\in X^*$ y $\nmd{\ell_\rho}\le\nm\rho_{L^1}$.`,
            por: 'cota'
          },
          {
            md: r`*Caso $\rho$ continua.* Sea $x_\eps=\rho/(|\rho|+\eps)$, continua con $\nm{x_\eps}_\infty\le1$. Como $\frac{\rho^2}{|\rho|+\eps}=|\rho|-\frac{\eps|\rho|}{|\rho|+\eps}\ge|\rho|-\eps$, se obtiene $\ell_\rho(x_\eps)\ge\nm\rho_{L^1}-\eps$.`,
            por: 'extremal aproximado'
          },
          {
            md: r`*Caso general.* Se toma $\rho_c$ continua con $\nm{\rho-\rho_c}_{L^1}\le\eps$ y $x_\eps=\rho_c/(|\rho_c|+\eps)$. Usando $\rho=\rho_c+(\rho-\rho_c)$:

$$\ell_\rho(x_\eps)\ \ge\ \int\frac{\rho_c^2}{|\rho_c|+\eps}-\int|\rho-\rho_c|\ \ge\ \nm{\rho_c}_{L^1}-2\eps\ \ge\ \nm\rho_{L^1}-3\eps.$$`,
            por: r`$C[0,1]$ denso en $L^1$`
          },
          { md: r`Con $\eps\to0$, $\nmd{\ell_\rho}\ge\nm\rho_{L^1}$, y con el paso 1 vale la igualdad.` }
        ]
      }
    ],
    obs: [
      r`El «signo» $\sgn\rho$ daría la igualdad exacta, pero no es continuo. Por eso la norma puede *no alcanzarse*: con $\rho=\uno_{[0,1/2]}-\uno_{(1/2,1]}$, $\nmd{\ell_\rho}=1$ y ningún $x$ continuo con $\nm x_\infty\le1$ logra $\ell_\rho(x)=1$ (H7: $C[0,1]$ no es reflexivo).`
    ],
    guia: {
      e: 'E3',
      min: '8 min',
      titulo: r`Norma de $\ell_\rho(x)=\int_0^1x\rho$, $\rho\in L^1$`,
      fuente: 'apunte §3.1 Ej 3',
      senal: 'funcional integral con peso; «pruebe que la norma es…».',
      abro: '[[caja:teo-3.1|Teo 3.1]], consecuencia «Ej 3.1.3».',
      idea: r`el extremal $\sgn\rho$ no es continuo: se usa $\rho_c/(|\rho_c|+\eps)$ con $\rho_c$ continua cerca de $\rho$.`,
      conexion: r`para $\rho=\uno_{[0,\frac12]}-\uno_{(\frac12,1]}$ la norma *no se alcanza*: es la semilla de H1 y H7 ($C[0,1]$ no es reflexivo).`,
      pasos: [
        { md: r`Cota: $|\ell_\rho(x)|\le\nm x_\infty\nm\rho_1$.`, por: 'integral' },
        {
          md: r`$\rho_c$ continua con $\nm{\rho-\rho_c}_1\le\eps$, $x_\eps=\frac{\rho_c}{|\rho_c|+\eps}$ ($\nm{x_\eps}_\infty\le1$): $\ell_\rho(x_\eps)\ge\int\frac{\rho_c^2}{|\rho_c|+\eps}-\nm{\rho-\rho_c}_1\ge(\nm{\rho_c}_1-\eps)-\eps\ge\nm\rho_1-3\eps$.`,
          por: r`$\frac{s^2}{|s|+\eps}\ge|s|-\eps$`
        },
        { md: r`Con $\eps\to0$, $\nmd{\ell_\rho}=\nm\rho_1$.` }
      ]
    }
  },
  {
    id: 'ej-3.1.4',
    usa: ['teo-3.1', 'def-3.1', 'prop-3.7'],
    rotulo: 'Ej 3.1.4',
    titulo: r`$x_n^*(x)=\int_0^1\sin(n\pi t)x(t)\,dt$`,
    fuente: 'apunte §3.1 · patrón P2 de la I2',
    seccion: '3.1',
    md: r`En $X=(C[0,1],\nm\cdot_\infty)$, pruebe que $x_n^*(p)\to0$ para todo polinomio $p$, que $x_n^*(x)\to0$ para todo $x\in X$, y que sin embargo $\nmd{x_n^*}=2/\pi$ para todo $n$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`**Norma.** Por el Ej. 3.1.3 con $\rho_n(t)=\sin(n\pi t)$, que es continua: $\nmd{x_n^*}=\int_0^1|\sin(n\pi t)|\,dt=n\int_0^{1/n}\sin(n\pi t)\,dt=n\cdot\frac2{n\pi}=\frac2\pi$.`,
            por: 'Ej 3.1.3'
          },
          {
            md: r`**Polinomios.** Integrando por partes,

$$x_n^*(p)=\frac{p(0)-\cos(n\pi)p(1)}{n\pi}+\frac1{n\pi}\int_0^1\cos(n\pi t)p'(t)\,dt,$$

de donde $|x_n^*(p)|\le\frac{2\nm p_\infty+\nm{p'}_\infty}{n\pi}\to0$.`,
            por: 'partes'
          },
          {
            md: r`**Todo $x$.** Dado $\eps>0$, por Weierstrass hay un polinomio $p$ con $\nm{x-p}_\infty<\eps$. Entonces

$$|x_n^*(x)|\le|x_n^*(x-p)|+|x_n^*(p)|\le\tfrac2\pi\eps+|x_n^*(p)|,$$

y $\limsup_n|x_n^*(x)|\le\frac2\pi\eps$. Como $\eps$ es arbitrario, $x_n^*(x)\to0$.`,
            por: r`densidad $+$ cota uniforme`
          },
          {
            md: r`**Conclusión.** $x_n^*\wsto0$ en $X^*$ (convergencia puntual), pero $\nmd{x_n^*-0}=2/\pi\not\to0$: la convergencia débil* no implica la convergencia en norma.`,
            por: 'Def 3.1'
          }
        ]
      }
    ],
    obs: [
      r`El paso 3 es el «criterio de Banach–Steinhaus»: una sucesión *acotada* en norma que converge en un denso converge en todo el espacio. Es el lema de Riemann–Lebesgue en $C[0,1]$. Comparar con la I2 (P2): allí la norma explotaba ($\nm{T_n}=n$) y la conclusión era la contraria, vía PCU.`
    ],
    guia: {
      e: 'E2',
      min: '10 min',
      titulo: r`$\int_0^1\sin(n\pi t)x(t)\,dt$`,
      fuente: 'apunte §3.1 Ej 4',
      hot: true,
      senal: r`funcionales integrales con un núcleo que oscila; «converge puntualmente pero no en norma». Es el **patrón P2** del profe.`,
      abro: r`[[caja:teo-3.1|Teo 3.1]], consecuencias «Ej 3.1.3» (norma de $\ell_\rho$) y «Ej 3.1.4» (este mismo).`,
      idea: r`norma con $\rho_n=\sin(n\pi t)$ (continua: el extremal es $\rho/(|\rho|+\eps)$); límite en un denso $+$ cota uniforme.`,
      ojo: r`en el paso 3 la *cota uniforme* $\nmd{x_n^*}\le\frac2\pi$ es indispensable: con normas que explotan (I2, $\nm{T_n}=n$) la conclusión se da vuelta (PCU).`,
      pasos: [
        {
          md: r`$\nmd{x_n^*}=\nm{\rho_n}_{L^1}=\int_0^1|\sin n\pi t|\,dt=n\int_0^{1/n}\sin(n\pi t)\,dt=\frac2\pi$.`,
          por: 'Ej 3.1.3'
        },
        {
          md: r`Partes: $x_n^*(p)=\frac{p(0)-\cos(n\pi)p(1)}{n\pi}+\frac1{n\pi}\int_0^1\cos(n\pi t)p'(t)\,dt$, y $|x_n^*(p)|\le\frac{2\nm p_\infty+\nm{p'}_\infty}{n\pi}\to0$.`,
          por: 'partes'
        },
        {
          md: r`$x\in X$ y $\eps>0$: Weierstrass da $p$ con $\nm{x-p}_\infty<\eps$, y $|x_n^*(x)|\le\frac2\pi\eps+|x_n^*(p)|$; $\limsup_n|x_n^*(x)|\le\frac2\pi\eps$.`,
          por: r`densidad $+$ cota uniforme`
        },
        { md: r`Así $x_n^*\wsto0$ (débil* $=$ puntual), pero $\nmd{x_n^*-0}=\frac2\pi\not\to0$.`, por: 'Def 3.1' }
      ]
    },
    hot: true
  },
  {
    id: 'ej-3.2.1',
    usa: ['cor-3.4', 'teo-3.2', 'teo-3.12'],
    rotulo: 'Ej 3.2.1',
    titulo: 'Límites de Banach',
    fuente: 'apunte §3.2 · Ayudantía 9 P3 · Conway III.7.1',
    seccion: '3.2',
    md: r`Existe $L\in(\ell^\infty)^*$ con $\nmd L=1$ tal que para todo $x\in\ell^\infty$: (a) si $x$ converge, $L(x)=\lim x_n$; (b) si $x_k\ge0\ \forall k$, $L(x)\ge0$; (c) $L(x)=L(x_k,x_{k+1},\dots)$ para todo $k$. *Indicación:* $F=\Adh\{x-Sx\}$ con $S$ el shift izquierdo, y $e=(1,1,\dots)$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`$F$ es un subespacio cerrado ($x\mapsto x-Sx$ es lineal, luego su imagen es subespacio y su adherencia también).`,
            por: 'subespacio'
          },
          {
            md: r`$\dist(e,F)\ge1$: para $x\in\ell^\infty$ sea $y=e-(x-Sx)$, es decir $y_k=1-x_k+x_{k+1}$. Sumando, $\sum_{k=0}^{n-1}y_k=n-x_0+x_n\ge n-2\nm x_\infty$, luego $\sup_ky_k\ge1-\frac{2\nm x_\infty}n$ para todo $n$, y $\nm{e-(x-Sx)}_\infty\ge1$. Por densidad, $\dist(e,F)\ge1$, y es $=1$ porque $0\in F$.`,
            por: 'suma telescópica'
          },
          {
            md: r`El Cor. 3.4 normalizado da $L\in(\ell^\infty)^*$ con $\nmd L=1$, $L|_F=0$ y $L(e)=\dist(e,F)=1$.`,
            por: 'Cor 3.4'
          },
          {
            md: r`(c) $x-Sx\in F$, luego $L(x)=L(Sx)$, e iterando $L(x)=L(S^kx)=L(x_k,x_{k+1},\dots)$.`,
            por: r`$L|_F=0$`
          },
          {
            md: r`(b) Si $x\ge0$ y $x\ne0$, sea $t=\nm x_\infty$. Como $0\le1-x_k/t\le1$, $\nm{e-x/t}_\infty\le1$, y entonces $1-L(x)/t=L(e-x/t)\le1$, es decir $L(x)\ge0$.`,
            por: r`$\nmd L=1$`
          },
          {
            md: r`(a) Si $z\in\cz$: $|L(z)|=|L(S^kz)|\le\sup_{j\ge k}|z_j|\to0$, así que $L|_{\cz}=0$. Si $x_n\to a$, entonces $x-ae\in\cz$ y $L(x)=a\,L(e)=a$.`,
            por: '(c)'
          }
        ]
      }
    ],
    obs: [
      r`$L$ **no** es de la forma $L_y(x)=\sum y_ix_i$ con $y\in\ell^1$: $L(e_i)=0$ para todo $i$ obligaría a $y=0$, pero $L(e)=1$. Así la inyección canónica $\ell^1\hookrightarrow(\ell^\infty)^*$ no es sobreyectiva y, como $(\ell^\infty)^*=(\ell^1)^{**}$, $\ell^1$ no es reflexivo (H8). Otra versión: el Teo 3.2 con $f(x)=\limsup_nx_n$ (sublineal) da $\liminf x_n\le L(x)\le\limsup x_n$.`
    ],
    alias: 'A9.3',
    guia: {
      e: 'E7',
      min: '12 min',
      titulo: 'Límites de Banach (A9.3)',
      fuente: 'Ayudantía 9 P3 · apunte §3.2',
      abro: r`[[caja:ej-3.2.1|Ej 3.2.1]] (está completo como consecuencia) y [[caja:cor-3.4|Cor 3.4]].`,
      idea: r`con $\dist(e,F)\ge1$, el Cor 3.4 normalizado da $L$ con $L|_F=0$ y $L(e)=1$; todo lo demás sale de $L|_F=0$ y $\nmd L=1$.`,
      ojo: r`$L$ no es de la forma $\sum y_ix_i$ con $y\in\ell^1$: $L(e_i)=0$ pero $L(e)=1$. Por eso $\ell^1$ no es reflexivo.`,
      mira: ['ej-3.2.1'],
      pasos: [
        {
          md: r`$\sum_{k=0}^{n-1}(1-x_k+x_{k+1})=n-x_0+x_n\ge n-2\nm x_\infty$, así que $\sup_k(1-x_k+x_{k+1})\ge1-\frac{2\nm x}n\to1$: $\dist(e,F)\ge1$.`,
          por: 'telescópica'
        },
        {
          md: r`Cor 3.4: $L|_F=0$, $L(e)=1$, $\nmd L=1$. Como $x-Sx\in F$, $L=L\circ S=L\circ S^k$.`,
          por: 'Cor 3.4'
        },
        { md: r`$x\ge0$, $t=\nm x$: $0\le1-x_k/t\le1$, $|L(e-x/t)|\le1$, luego $L(x)\ge0$.`, por: r`$\nmd L=1$` },
        {
          md: r`$z\in\cz$: $|L(z)|=|L(S^kz)|\le\sup_{j\ge k}|z_j|\to0$. Si $x\to a$, $x-ae\in\cz$ y $L(x)=a$.`,
          por: 'paso 2'
        }
      ]
    }
  },
  {
    id: 'a9-1',
    usa: ['cor-3.4', 'cor-3.5'],
    rotulo: 'A9.1',
    titulo: r`$X^*$ separable $\imp$ $X$ separable`,
    fuente: 'Ayudantía 9 P1 · Conway V.5',
    seccion: '3.2',
    md: r`Demuestre que si $X^*$ es separable, entonces $X$ es separable.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`Sea $\{x_n^*\}$ denso en $X^*$, con $x_n^*\ne0$ (si $X\ne\{0\}$ se descartan los nulos sin perder densidad en $X^*\setminus\{0\}$). Para cada $n$ se elige $x_n\in B$ con $x_n^*(x_n)\ge\frac12\nmd{x_n^*}$.`,
            por: r`def. de $\nmd\cdot$`
          },
          {
            md: r`Sea $M=\Adh\spn\{x_n\}$. Si $M\ne X$, el Cor. 3.4 (normalizado) da $x^*$ con $\nmd{x^*}=1$ y $x^*|_M=0$.`,
            por: 'Cor 3.4'
          },
          {
            md: r`Por densidad hay $n$ con $\nmd{x^*-x_n^*}<\frac13$, de modo que $\nmd{x_n^*}>\frac23$. Pero

$$\tfrac12\nmd{x_n^*}\le x_n^*(x_n)=(x_n^*-x^*)(x_n)+\underbrace{x^*(x_n)}_{=0}\le\nmd{x_n^*-x^*}<\tfrac13,$$

es decir $\nmd{x_n^*}<\frac23$: contradicción. Luego $M=X$.`,
            por: 'densidad'
          },
          {
            md: r`Las combinaciones racionales de los $x_n$ forman un conjunto numerable denso en $\spn\{x_n\}$, y por lo tanto en $X$.`,
            por: r`$\Q$ denso en $\R$`
          }
        ]
      }
    ],
    obs: [
      r`El recíproco es falso: $\ell^1$ es separable y $(\ell^1)^*\iso\ell^\infty$ no lo es. Consecuencias: (i) $(\ell^\infty)^*\ncong\ell^1$ (A9.2, §3.5); (ii) si $X$ es reflexivo y separable, $X^*$ es separable, porque $X^{**}=J(X)$ es separable y se aplica A9.1 a $X^*$.`
    ],
    guia: {
      e: 'E8',
      min: '12 min',
      titulo: r`$X^*$ separable $\imp X$ separable; $(\ell^\infty)^*\ncong\ell^1$ (A9.1–A9.2)`,
      fuente: 'Ayudantía 9 P1–P2',
      abro: '[[caja:a9-1|A9.1]] y [[caja:a9-2|A9.2]].',
      mira: ['a9-1'],
      pasos: [
        {
          md: r`(a) $\{x_n^*\}$ denso, $x_n\in B$ con $x_n^*(x_n)\ge\frac12\nmd{x_n^*}$. Si $M=\Adh\spn\{x_n\}\ne X$, el Cor 3.4 da $x^*\perp M$ con $\nmd{x^*}=1$; con $\nmd{x^*-x_n^*}<\frac13$: $\frac13<\frac12\nmd{x_n^*}\le(x_n^*-x^*)(x_n)<\frac13$. Absurdo; $\spn_\Q\{x_n\}$ es denso.`,
          por: 'Cor 3.4'
        },
        {
          md: r`(b) $\nmd{L_y}=\nm y_\infty$ ($L_y(e_i)=y_i$); sobre: $y_i=x^*(e_i)$ y $\coo$ es denso en $\ell^1$.`,
          por: r`T 3.12 con $p=1$`
        },
        {
          md: r`(c) Los $\uno_A$, $A\subseteq\N$, son no numerables y están a distancia $1$: $\ell^\infty$ no es separable. Si $(\ell^\infty)^*\iso\ell^1$, sería separable y por (a) también $\ell^\infty$.`,
          por: 'A9.1'
        }
      ]
    }
  },
  {
    id: 'a10-1',
    usa: ['cor-3.4', 'h1a'],
    rotulo: 'A10.1',
    titulo: 'Distancia dual (A10.1)',
    fuente: 'Ayudantía 10 P1',
    seccion: '3.2',
    md: r`$M\subsetneq X$ subespacio cerrado, $x_0\notin M$, $d=\dist(x_0,M)$. (a) $d>0$. (b) Existe $T\in X^*$ con $\nm T=1$, $T|_M=0$ y $T(x_0)=d$. (c) $\dist(x_0,M)=\sup\{T(x_0):\nm T\le1,\ T|_M=0\}$.`,
    guia: {
      e: 'E5',
      min: '10 min',
      titulo: 'Distancia dual (A10.1)',
      fuente: 'Ayudantía 10 P1',
      senal: r`«existe un funcional que se anula en $M$ y…»; «caracterización dual».`,
      abro: r`[[caja:cor-3.4|Cor 3.4]] (la versión normalizada está en la Tesis) y [[caja:h1|H1]](a).`,
      idea: r`definir $T$ en $M\oplus\R x_0$ por $T(m+tx_0)=td$ y extender con el Cor 3.1.`,
      mira: ['h1'],
      pasos: [
        { md: r`(a) Si $d=0$ habría $m_k\to x_0$ con $m_k\in M$ cerrado, y $x_0\in M$.`, por: 'cerrado' },
        {
          md: r`(b) $T_0(m+tx_0)=td$: $|T_0(m+tx_0)|=|t|d\le|t|\nm{x_0+m/t}=\nm{m+tx_0}$, luego $\nm{T_0}\le1$; con $m_k$ minimizante, $T_0(x_0-m_k)=d$ y $\nm{x_0-m_k}\to d$, luego $\nm{T_0}=1$. Se extiende.`,
          por: 'Cor 3.1'
        },
        {
          md: r`(c) $\le$: si $\nm T\le1$ y $T|_M=0$, $T(x_0)=T(x_0-m)\le\nm{x_0-m}$ para todo $m$. $\ge$: el $T$ de (b) alcanza. Es un *máximo*.`,
          por: '(b)'
        }
      ]
    }
  },
  {
    id: 'a10-2',
    usa: ['prop-a10.2', 'cor-3.8'],
    rotulo: 'A10.2',
    titulo: r`Convexos cerrados $=$ intersección de semiespacios (A10.2)`,
    fuente: 'Ayudantía 10 P2',
    seccion: '3.2',
    md: r`$C\ne\emptyset$ en $X$ normado. Pruebe: $C$ es cerrado y convexo $\sii$ $C=\bigcap_{i\in I}\{x:T_i(x)\le\alpha_i\}$ para ciertos $T_i\in X^*$, $\alpha_i\in\R$.`,
    guia: {
      e: 'E6',
      min: '8 min',
      titulo: r`Convexos cerrados $=$ intersección de semiespacios (A10.2)`,
      fuente: 'Ayudantía 10 P2',
      abro: r`[[caja:prop-a10.2|A10.2]] y [[caja:cor-3.8|Cor 3.8]] (punto vs. convexo cerrado).`,
      conexion: r`es la llave de Mazur (Prop 3.2): cada semiespacio es *débil* cerrado.`,
      mira: ['cor-3.8'],
      pasos: [
        {
          md: r`($\pmi$) Cada $\{T_i\le\alpha_i\}=T_i^{-1}((-\infty,\alpha_i])$ es cerrado y convexo; la intersección también.`,
          por: 'continuidad, linealidad'
        },
        {
          md: r`($\imp$) Para $x_0\notin C$, el Cor 3.8 con $T=-x^*$ da $T(x_0)>\alpha\ge T(x)$ $\forall x\in C$. Entonces $C=\bigcap_{x_0\notin C}\{T_{x_0}\le\alpha_{x_0}\}$.`,
          por: 'Cor 3.8'
        }
      ]
    }
  },
  {
    id: 'ej-3.3.5',
    usa: ['def-3.1', 'prop-3.2'],
    rotulo: 'Ej 3.3.5',
    titulo: r`La bola de $\cz$ no es débil* cerrada en $\ell^\infty$`,
    fuente: 'apunte §3.3',
    seccion: '3.3',
    md: r`Pruebe que $C=\{x\in\cz:\nm x_\infty\le1\}$ es cerrado (fuerte) en $\ell^\infty$ pero no débil* cerrado, con $\ell^\infty=(\ell^1)^*$. Indicación: $x_n=(1,\dots,1,0,0,\dots)\wsto(1,1,\dots)$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`$C=\cz\cap B_{\ell^\infty}$: $\cz$ es cerrado en $\ell^\infty$ (límite uniforme de sucesiones nulas es nula) y la bola es cerrada.`,
            por: 'intersección de cerrados'
          },
          {
            md: r`$x_n=\sum_{i\le n}e_i\in C$. Para $y\in\ell^1$: $\langle x_n,y\rangle=\sum_{i\le n}y_i\to\sum_iy_i=\langle\uno,y\rangle$. Luego $x_n\wsto\uno=(1,1,\dots)$.`,
            por: r`def. $\wsto$`
          },
          { md: r`$\uno\notin\cz$, así que $\uno\notin C$, y $C$ no es débil* cerrado.`, por: 'límite fuera' }
        ]
      }
    ],
    obs: [
      r`$C$ es *convexo* y cerrado: Mazur (Prop. 3.2(a)) no vale para la débil*. Lo que sí es débil* cerrado es la bola dual completa (Prop. 3.2(b)).`
    ],
    guia: {
      e: 'E9',
      min: '6 min',
      titulo: r`La bola de $\cz$ no es débil* cerrada en $\ell^\infty$`,
      fuente: 'apunte §3.3 Ej 5',
      abro: r`[[caja:ejs-3.3|Ej 3.3.5]] y [[caja:prop-3.2|P 3.2(b)]] (contraste).`,
      ojo: r`$C$ es convexo cerrado: Mazur vale para la débil, no para la débil*. Lo que sí es débil* cerrado es la bola dual completa (P 3.2(b)).`,
      mira: ['ejs-3.3'],
      pasos: [
        { md: r`$\cz$ es cerrado en $\ell^\infty$ y la bola cerrada también: $C$ es cerrado.`, por: 'intersección' },
        {
          md: r`$x_n=\sum_{i\le n}e_i\in C$; para $y\in\ell^1$, $\langle x_n,y\rangle=\sum_{i\le n}y_i\to\langle\uno,y\rangle$: $x_n\wsto\uno\notin C$.`,
          por: r`débil* $=$ puntual`
        }
      ]
    }
  },
  {
    id: 'ej-3.3.6',
    usa: ['def-dual', 'teo-3.12'],
    rotulo: 'Ej 3.3.6',
    titulo: 'Dual de un producto',
    fuente: 'apunte §3.3',
    seccion: '3.3',
    md: r`Con $\nm{(x,y)}=\nm x_X+\nm y_Y$ en $X\times Y$, pruebe que $(X\times Y)^*\iso X^*\times Y^*$ con la norma $\max\{\nmd{x^*},\nmd{y^*}\}$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`Para $(x^*,y^*)$ se define $\Phi(x,y)=x^*(x)+y^*(y)$. Entonces $|\Phi(x,y)|\le\nmd{x^*}\nm x+\nmd{y^*}\nm y\le\max\{\nmd{x^*},\nmd{y^*}\}(\nm x+\nm y)$.`,
            por: 'cota'
          },
          {
            md: r`Restringiendo a $(x,0)$, $\nmd\Phi\ge\nmd{x^*}$, y a $(0,y)$, $\nmd\Phi\ge\nmd{y^*}$. Luego $\nmd\Phi=\max\{\nmd{x^*},\nmd{y^*}\}$.`,
            por: 'extremal'
          },
          {
            md: r`Sobreyectiva: dado $\varphi\in(X\times Y)^*$, $x^*(x)=\varphi(x,0)$ e $y^*(y)=\varphi(0,y)$ son lineales continuos y $\varphi(x,y)=x^*(x)+y^*(y)$. La aplicación $(x^*,y^*)\mapsto\Phi$ es lineal, biyectiva e isométrica.`,
            por: 'linealidad'
          }
        ]
      }
    ],
    obs: [
      r`En general, el dual de $\nm\cdot_p$ en el producto es $\nm\cdot_q$ de las normas duales (Teo 3.11 aplicado a $(\nm x,\nm y)$). Consecuencia: $X\times Y$ es reflexivo sii $X$ e $Y$ lo son.`
    ],
    guia: {
      e: 'E10',
      min: '8 min',
      titulo: 'Dual del producto',
      fuente: 'apunte §3.3 Ej 6',
      abro: r`[[caja:ejs-3.3|Ej 3.3.6]]; la receta de normas de [[caja:teo-3.1|Teo 3.1]].`,
      pasos: [
        { md: r`$\Phi(x,y)=x^*(x)+y^*(y)$: $|\Phi(x,y)|\le\max\{\nmd{x^*},\nmd{y^*}\}(\nm x+\nm y)$.`, por: 'cota' },
        { md: r`En $(x,0)$ y $(0,y)$: $\nmd\Phi\ge\nmd{x^*}$ y $\nmd\Phi\ge\nmd{y^*}$.`, por: 'extremal' },
        {
          md: r`Sobre: $\varphi\in(X\times Y)^*$ da $x^*=\varphi(\cdot,0)$, $y^*=\varphi(0,\cdot)$ y $\varphi(x,y)=x^*(x)+y^*(y)$.`,
          por: 'linealidad'
        }
      ]
    }
  },
  {
    id: 'ej-3.3.10',
    usa: ['def-3.1', 'teo-3.12', 'h4'],
    rotulo: 'Ej 3.3.10',
    titulo: r`Schur: en $\ell^1$ débil $\imp$ fuerte (sucesiones)`,
    fuente: 'apunte §3.3 · Conway V.5.2',
    seccion: '3.3',
    md: r`Pruebe que toda sucesión débilmente convergente en $\ell^1$ converge en norma.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`Restando el límite, basta ver que $x^{(n)}\wto0\imp\nm{x^{(n)}}_1\to0$. Por contradicción, pasando a una subsucesión, $\nm{x^{(n)}}_1\ge5\eps>0$ para todo $n$. Como $e_i^*\in\ell^\infty$, cada coordenada cumple $x^{(n)}_i\to0$.`,
            por: 'coordenadas'
          },
          {
            md: r`**Joroba deslizante.** Se construyen $n_1<n_2<\dots$ y $0=N_0<N_1<\dots$ con

$$\textstyle\sum_{i\le N_{k-1}}|x^{(n_k)}_i|<\eps\qquad\text{y}\qquad\sum_{i>N_k}|x^{(n_k)}_i|<\eps.$$

Dado $N_{k-1}$, se elige $n_k$ grande (finitas coordenadas tienden a $0$) y luego $N_k$ grande (cola de una serie convergente).`,
            por: 'inducción'
          },
          {
            md: r`Sea $y\in\ell^\infty$ con $y_i=\sgn(x^{(n_k)}_i)$ si $N_{k-1}<i\le N_k$. Entonces $\nm y_\infty\le1$ y

$$L_y(x^{(n_k)})\ \ge\ \underbrace{\textstyle\sum_{N_{k-1}<i\le N_k}|x^{(n_k)}_i|}_{\ge5\eps-2\eps}-\underbrace{\textstyle\sum_{i\notin(N_{k-1},N_k]}|x^{(n_k)}_i|}_{<2\eps}\ \ge\ \eps.$$`,
            por: 'bloques'
          },
          {
            md: r`Pero $x^{(n_k)}\wto0$ obliga a $L_y(x^{(n_k)})\to0$: contradicción.`,
            por: r`$\ell^\infty=(\ell^1)^*$`
          }
        ]
      }
    ],
    obs: [
      r`Schur muestra que «débil $=$ fuerte para sucesiones» no implica que las topologías coincidan: en $\ell^1$ (dimensión infinita) los abiertos débiles son no acotados (Prop. 3.3), luego $\sxd\ne\mathcal T_{\nm\cdot}$. Las sucesiones no describen la topología débil.`
    ]
  },
  {
    id: 'e11',
    usa: ['cor-3.12', 'teo-3.13', 'h8'],
    rotulo: 'E11',
    titulo: r`Subespacios cerrados de reflexivos; $C[0,1]$ no es reflexivo`,
    fuente: 'Cor 3.12 · Conway V.4.3',
    seccion: '3.4',
    md: r`(a) Si $X$ es reflexivo y $X_0\subseteq X$ es un subespacio cerrado, $X_0$ es reflexivo. (b) Construya en $C[0,1]$ un subespacio cerrado isométrico a $\cz$ y concluya que $C[0,1]$ no es reflexivo.`,
    guia: {
      e: 'E11',
      min: '10 min',
      titulo: r`Subespacios cerrados de reflexivos; $C[0,1]$ no es reflexivo`,
      fuente: 'Cor 3.12 · Conway V.4.3',
      abro: r`[[caja:cor-3.12|Cor 3.12]], [[caja:teo-3.8|Kakutani]], [[caja:h8|H8]].`,
      mira: ['cor-3.12'],
      pasos: [
        {
          md: r`(a) Una red en $B_0=X_0\cap B$ tiene una subred $y_\beta\wto y\in B$ (Kakutani). $X_0$ es convexo cerrado, luego débil cerrado, y $y\in B_0$. Si $x_0^*\in X_0^*$, se extiende a $x^*\in X^*$ (Cor 3.1) y $x_0^*(y_\beta)\to x_0^*(y)$. Así $B_0$ es $\sigma(X_0,X_0^*)$-compacta y $X_0$ es reflexivo.`,
          por: 'Kakutani; P 3.2; Cor 3.1'
        },
        {
          md: r`(b) $h_n$: carpas de altura $1$ con soportes disjuntos en $(\frac1{n+1},\frac1n)$; $T(a)=\sum_na_nh_n$. Para $a\in\cz$ es continua (en $0$ porque $a_n\to0$) y $\nm{Ta}_\infty=\sup|a_n|$: isometría lineal, luego $T(\cz)$ es cerrado.`,
          por: 'isometría'
        },
        {
          md: r`Si $C[0,1]$ fuera reflexivo, $T(\cz)\iso\cz$ lo sería por (a), pero $\cz$ no es reflexivo (H7: $\sum2^{-i}x_i$ no alcanza su norma).`,
          por: 'Cor 3.12; H7'
        }
      ]
    }
  },
  {
    id: 'e12',
    usa: ['teo-3.9', 'h9'],
    rotulo: 'E12',
    titulo: r`$\ell^2$ es reflexivo vía convexidad uniforme`,
    fuente: 'Teo 3.9 · H9',
    seccion: '3.4',
    md: r`(a) Pruebe que todo espacio de Hilbert es uniformemente convexo. (b) Concluya que es reflexivo. (c) Si $x_n\wto x$ y $\nm{x_n}\to\nm x$ en $\ell^2$, ¿converge en norma?`,
    guia: {
      e: 'E12',
      min: '8 min',
      titulo: r`$\ell^2$ es reflexivo vía convexidad uniforme`,
      fuente: 'Teo 3.9 · H9',
      abro: r`[[caja:h9|H9]], [[caja:teo-3.9|Milman–Pettis]], [[caja:prop-3.9|P 3.9]].`,
      mira: ['h9'],
      pasos: [
        {
          md: r`(a) Paralelogramo: $x,y\in B$, $\nm{x-y}>\eps\imp\nm{\frac{x+y}2}^2=\frac{\nm x^2+\nm y^2}2-\nm{\frac{x-y}2}^2<1-\frac{\eps^2}4$, así que vale $\delta(\eps)=1-\sqrt{1-\eps^2/4}$.`,
          por: 'paralelogramo'
        },
        { md: '(b) Milman–Pettis.', por: 'Teo 3.9' },
        {
          md: r`(c) Sí, por la Prop 3.9. Directo en Hilbert: $\nm{x_n-x}^2=\nm{x_n}^2-2\langle x_n,x\rangle+\nm x^2\to\nm x^2-2\nm x^2+\nm x^2=0$.`,
          por: 'P 3.9'
        }
      ]
    }
  },
  {
    id: 'ej-3.4.2',
    usa: ['cor-3.11', 'prop-3.2', 'teo-3.8'],
    rotulo: 'Ej 3.4.2',
    titulo: 'Existencia de mínimo en un reflexivo',
    fuente: 'apunte §3.4 · Conway V.4.6',
    seccion: '3.4',
    md: r`Sea $X$ reflexivo y $f:X\to\R$ convexa y continua (fuerte). Si algún conjunto de nivel $\{x:f(x)\le\lambda\}$ es no vacío y acotado, entonces $\min_Xf$ es finito y se alcanza.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`$K=\{f\le\lambda\}$ es convexo ($f$ convexa), cerrado ($f$ continua), no vacío y acotado. Por el Cor. 3.11 es débil compacto.`,
            por: 'Cor 3.11'
          },
          {
            md: r`$f$ es s.c.i. débil: cada $\{f\le t\}$ es convexo cerrado, luego débil cerrado (Prop. 3.2(a)).`,
            por: 'Mazur'
          },
          {
            md: r`Sea $m=\inf_Kf\in[-\infty,\lambda]$. Para $t>m$ los $K_t=\{x\in K:f(x)\le t\}$ son débil cerrados, no vacíos y decrecientes, así que tienen la PIF dentro del débil compacto $K$, y $\bigcap_{t>m}K_t\ne\emptyset$. Un $\bar x$ en la intersección cumple $f(\bar x)\le t$ para todo $t>m$. Así $m=f(\bar x)>-\infty$ y el mínimo se alcanza.`,
            por: 'compacidad (PIF)'
          },
          { md: r`Fuera de $K$, $f>\lambda\ge f(\bar x)$, luego $\bar x$ minimiza en todo $X$.`, por: r`def. de $K$` }
        ]
      }
    ],
    obs: [
      r`**Aplicación (mejor aproximación, Conway V.4.6).** Si $X$ es reflexivo y $C\ne\emptyset$ es convexo cerrado, para cada $x_0$ existe $\bar x\in C$ con $\nm{x_0-\bar x}=\dist(x_0,C)$. Basta tomar $f(x)=\nm{x-x_0}$ restringida a $C$, o $f+\iota_C$; $\{x\in C:\nm{x-x_0}\le\dist+1\}$ es convexo, cerrado y acotado. En $C[0,1]$ falla (H1(b)): hay hiperplanos cerrados sin punto más cercano.`
    ]
  },
  {
    id: 'ej-3.4.1',
    usa: ['teo-3.5', 'cor-3.10'],
    rotulo: 'Ej 3.4.1',
    titulo: r`Mínimo en un dual: **falso tal como está**`,
    fuente: 'apunte §3.4 · errata',
    seccion: '3.4',
    md: r`El apunte pide: «si $f:X^*\to\R$ es convexa, continua para la topología fuerte, y algún $\{f\le\lambda\}$ es no vacío y acotado, entonces $\min f$ se alcanza». Esto es **falso** sin reflexividad. La versión correcta pide que $f$ sea **s.c.i. débil***: $\{f\le t\}$ débil* cerrado para todo $t$.`,
    soluciones: [
      {
        titulo: 'Contraejemplo',
        pasos: [
          {
            md: r`$X=\cz$, $X^*\iso\ell^1$ (Teo 3.13), $a=(1-\frac1n)_{n\ge1}\in\ell^\infty$. Se define $f(y)=\nm y_1+2\,|1-\langle a,y\rangle|$, convexa y continua en norma ($\langle a,\cdot\rangle\in(\ell^1)^*$).`,
            por: 'construcción'
          },
          { md: r`$\{f\le2\}\ni0$ es no vacío y acotado, porque $f(y)\ge\nm y_1$.`, por: 'cota' },
          {
            md: r`$\inf f\le1$: para $n\ge2$, $y^{(n)}=e_n/(1-\frac1n)$ cumple $\langle a,y^{(n)}\rangle=1$ y $f(y^{(n)})=\frac1{1-1/n}\to1$.`,
            por: 'sucesión minimizante'
          },
          {
            md: r`$f>1$ en todo punto: sea $s=\langle a,y\rangle$. Como $a_n<1$, $|s|<\nm y_1$ si $y\ne0$, y entonces $f(y)>|s|+2|1-s|\ge1$. Si $y=0$, $f=2$. Así el ínfimo $1$ *no* se alcanza.`,
            por: r`$a_n<1$`
          },
          {
            md: r`La razón: $\langle a,\cdot\rangle$ es continuo en norma pero no débil* continuo ($a\notin\cz$), y $\{f\le t\}$ no es débil* cerrado. La sucesión minimizante cumple $y^{(n)}\wsto0$ y $f(0)=2$: se pierde la semicontinuidad.`,
            por: 'Teo 3.4(b)'
          }
        ]
      },
      {
        titulo: 'Versión correcta y su prueba',
        pasos: [
          {
            md: r`Sea $f:X^*\to\R$ s.c.i. débil* con $K=\{f\le\lambda\}$ no vacío y acotado. Ejemplos: $\nmd\cdot$, $x^*\mapsto\sup_i(x^*(x_i)-c_i)$, y sus sumas con $g(x^*(x_1),\dots,x^*(x_d))$, $g$ continua.`,
            por: 'hipótesis'
          },
          {
            md: r`$K$ es acotado y débil* cerrado, luego débil* compacto (Cor. 3.10). La PIF como en Ej. 3.4.2 da el mínimo. No hace falta convexidad.`,
            por: 'Alaoglu'
          }
        ]
      }
    ],
    obs: [
      r`**Dualidad de la distancia** (Cominetti: optimización). En $X$ cualquiera, $\dist(x_0,Y)=\max\{T(x_0):T\in\ann Y\cap\Bs\}$ (H1(a)): el problema *dual* siempre tiene solución, porque es maximizar un débil* continuo sobre el débil* compacto $\ann Y\cap\Bs$. El primal (punto más cercano) puede no tenerla (H1(b)).`
    ]
  },
  {
    id: 'a9-2',
    usa: ['teo-3.12', 'teo-3.14'],
    rotulo: 'A9.2',
    titulo: r`$(\ell^1)^*\iso\ell^\infty$ pero $(\ell^\infty)^*\ncong\ell^1$`,
    fuente: 'Ayudantía 9 P2 · Conway III.5.9',
    seccion: '3.5',
    md: r`Muestre que $(\ell^1)^*\iso\ell^\infty$ y que $(\ell^\infty)^*$ no es isomorfo a $\ell^1$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          {
            md: r`Para $y\in\ell^\infty$, $|L_y(x)|\le\sum|y_i||x_i|\le\nm y_\infty\nm x_1$, y $|L_y(e_i)|=|y_i|$ con $\nm{e_i}_1=1$. Luego $\nmd{L_y}=\sup_i|y_i|=\nm y_\infty$.`,
            por: r`cota $+$ extremal`
          },
          {
            md: r`Dado $x^*\in(\ell^1)^*$, $y_i=x^*(e_i)$ cumple $|y_i|\le\nmd{x^*}$, así que $y\in\ell^\infty$. Por densidad de $\coo$ en $\ell^1$, $x^*=L_y$.`,
            por: 'densidad'
          },
          {
            md: r`$\ell^\infty$ no es separable: los $\uno_A$ ($A\subseteq\N$) son una familia no numerable con $\nm{\uno_A-\uno_B}_\infty=1$ si $A\ne B$, y las bolas $B(\uno_A,\frac12)$ son disjuntas.`,
            por: r`$2^\N$ no numerable`
          },
          {
            md: r`Si $(\ell^\infty)^*$ fuera isomorfo (aunque no sea isométricamente) a $\ell^1$, sería separable, y por A9.1 $\ell^\infty$ también. Contradicción.`,
            por: 'A9.1'
          }
        ]
      }
    ],
    obs: [
      r`Segunda prueba de que la inyección canónica $\ell^1\to(\ell^\infty)^*$ no es sobre: un límite de Banach $L$ (Ej. 3.2.1) se anula en cada $e_i$ pero $L(\uno)=1$. Por eso $\ell^1$ no es reflexivo.`
    ],
    alias: 'Ej 3.3.3'
  },
  {
    id: 'e13',
    usa: ['teo-3.11', 'cor-3.1'],
    rotulo: 'E13',
    titulo: r`Duales de $(\R^2,\nm\cdot_p)$ y extensiones`,
    fuente: 'Teo 3.11 · Cor 3.1',
    seccion: '3.5',
    md: r`Sea $f(x)=x_1+2x_2$. Calcule $\nmd f$ en $(\R^2,\nm\cdot_p)$ para $p=1,2,\infty$ y un vector donde se alcanza. ¿Es única la extensión con igual norma de $\ell_0(t,0)=t$ desde $\R\times\{0\}$ a $(\R^2,\nm\cdot_1)$? ¿Y a $(\R^2,\nm\cdot_2)$?`,
    guia: {
      e: 'E13',
      min: '8 min',
      titulo: r`Duales de $(\R^2,\nm\cdot_p)$ y extensiones`,
      fuente: 'Teo 3.11 · Cor 3.1',
      abro: r`[[caja:teo-3.11|Teo 3.11]] y [[caja:cor-3.1|Cor 3.1]], consecuencia «No unicidad».`,
      conexion: r`la unicidad de la extensión tiene que ver con que la norma dual sea estrictamente convexa (como en Hilbert).`,
      mira: ['teo-3.11'],
      pasos: [
        {
          md: r`$c=(1,2)$, $\nmd f=\nm c_q$. $p=1$: $\nm c_\infty=2$, en $x=e_2$. $p=2$: $\sqrt5$, en $x=c/\sqrt5$. $p=\infty$: $\nm c_1=3$, en $x=(1,1)$.`,
          por: 'Teo 3.11'
        },
        {
          md: r`Extensiones de $\ell_0$: $(a,b)\mapsto a+\gamma b$. En $\nm\cdot_1$ la norma es $\max\{1,|\gamma|\}=1$ para todo $|\gamma|\le1$: infinitas. En $\nm\cdot_2$ es $\sqrt{1+\gamma^2}=1$ solo si $\gamma=0$: única.`,
          por: 'Cor 3.1'
        }
      ]
    }
  },
  {
    id: 'a8-2',
    usa: ['prop-3.6', 'cor-3.3', 'teo-3.1'],
    rotulo: 'A8.2',
    titulo: r`Acotación sin completitud: el PCU se usa en el dual`,
    fuente: 'Ayudantía 8 P2 · resuelto aquí',
    seccion: '3.3',
    nuevo: true,
    md: r`Considere el espacio $\coo\subseteq\ell^2(\N)$ de las sucesiones nulas a partir de cierto momento, con $\nm\cdot_2$. Sea $(x^{(k)})_k\subseteq\coo$ y $x\in\coo$ tales que, para todo $T\in\LC(\coo,\R)$, $Tx^{(k)}\to Tx$. Muestre que $\sup_k\nm{x^{(k)}}_2<\infty$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          { md: r`$X=(\coo,\nm\cdot_2)$ no es completo, pero su dual $X^*=\LC(X,\R)$ **sí** es Banach.`, por: 'Teo 3.1' },
          { md: r`Para cada $k$, $\delta_{x^{(k)}}=J(x^{(k)})\in X^{**}=\LC(X^*,\R)$, y para cada $T\in X^*$ la sucesión $\delta_{x^{(k)}}(T)=Tx^{(k)}$ converge (a $Tx$), luego es acotada: $\sup_k|\delta_{x^{(k)}}(T)|<\infty$.`, por: 'hipótesis' },
          { md: r`El principio de acotamiento uniforme en el **Banach** $X^*$, aplicado a la familia $\{\delta_{x^{(k)}}\}\subseteq\LC(X^*,\R)$, da $\sup_k\nmdd{\delta_{x^{(k)}}}<\infty$.`, por: 'PCU (I2)' },
          { md: r`Como $J$ es isometría, $\nmdd{\delta_{x^{(k)}}}=\nm{x^{(k)}}_2$, y entonces $\sup_k\nm{x^{(k)}}_2<\infty$.`, por: 'Cor 3.3' }
        ]
      }
    ],
    obs: [
      r`Es la [[prop-3.6|Prop 3.6]](a) en un espacio que no es Banach: la completitud que hace falta es la de $X^*$, que siempre se tiene. Contrasta con la Ayudantía 8 P1: el PCU **falla** para operadores definidos en $\coo$, porque ahí se aplica en $\coo$ mismo; y con la [[prop-3.7|Prop 3.7]], que para sucesiones débil* sí necesita $X$ Banach.`
    ]
  },
  {
    id: 'i1-2026-1-ej3',
    usa: ['teo-3.13'],
    rotulo: 'I1 2026-1 · Ej 3',
    titulo: r`$c_0$ es cerrado en $\ell^\infty$ y su dual es $\ell^1$`,
    fuente: 'Interrogación 1, primer semestre 2026 · desarrollo nuestro',
    seccion: 'pasadas',
    md: r`Se considera el espacio $\ell^\infty(\N)$ y para cada $n\in\N$ se define $e_n:=(\delta_{nm})_{m\in\N}$.

- **(a)** Mostrar que $\cz(\N):=\{(a_n)_{n\in\N}:\lim_na_n=0\}$ es un subespacio cerrado de $\ell^\infty(\N)$.
- **(b)** Sea $u\in\cz(\N)^*$. Mostrar que la serie $\sum_n|u(e_n)|$ es convergente y que $\nm u=\sum_n|u(e_n)|$.
- **(c)** Si $x=(x_n)\in\cz(\N)$ y $u\in\cz(\N)^*$, mostrar que la serie $\sum_nx_nu(e_n)$ converge y que $u(x)=\sum_nx_nu(e_n)$.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          { md: r`**(a)** $\cz$ es un subespacio (límite de una suma y de un múltiplo). Es cerrado: si $x^{(k)}\in\cz$ y $\nm{x^{(k)}-x}_\infty\to0$, dado $\eps>0$ se toma $k$ con $\nm{x-x^{(k)}}_\infty<\eps/2$ y luego $N$ con $|x^{(k)}_n|<\eps/2$ para $n\ge N$; entonces $|x_n|<\eps$ para $n\ge N$, es decir $x\in\cz$.`, por: 'convergencia uniforme' },
          { md: r`**(c)** Sea $y_n=u(e_n)$. Primero, $\sum_nx_ny_n$ converge absolutamente si $y\in\ell^1$ (se ve en (b)); y en todo caso las truncadas $x_{[N]}=\sum_{n\le N}x_ne_n$ cumplen $\nm{x-x_{[N]}}_\infty=\sup_{n>N}|x_n|\to0$, porque $x\in\cz$. Por continuidad y linealidad de $u$: $u(x)=\lim_Nu(x_{[N]})=\lim_N\sum_{n\le N}x_ny_n=\sum_nx_ny_n$.`, por: r`continuidad; $\coo$ denso en $\cz$` },
          { md: r`**(b)** Con $x^{(N)}=\sum_{n\le N}\sgn(y_n)e_n\in\cz$, que tiene $\nm{x^{(N)}}_\infty\le1$: $\sum_{n\le N}|y_n|=u(x^{(N)})\le\nm u$ para todo $N$, así que la serie converge y $\sum_n|y_n|\le\nm u$.`, por: 'extremal truncado' },
          { md: r`Al revés, por (c), $|u(x)|=|\sum_nx_ny_n|\le\nm x_\infty\sum_n|y_n|$, luego $\nm u\le\sum_n|y_n|$. Las dos desigualdades dan $\nm u=\sum_n|u(e_n)|$.`, por: r`Hölder $\ell^\infty$–$\ell^1$` }
        ]
      }
    ],
    obs: [
      r`Es exactamente el [[teo-3.13|Teo 3.13]] ($\cz^*\iso\ell^1$) con su receta de tres pasos: cota, extremal **truncado** (el $\sgn(y)$ entero no está en $\cz$) y sobreyectividad por densidad. La pauta oficial lo hace sobre $\mathbb C$; con escalares reales basta $\sgn$.`
    ]
  },
  {
    id: 'i2-2026-1-ej1',
    usa: ['cor-3.5', 'cor-3.4', 'teo-3.3'],
    rotulo: 'I2 2026-1 · Ej 1',
    titulo: r`Criterio de densidad por funcionales`,
    fuente: 'Interrogación 2, primer semestre 2026 · desarrollo nuestro',
    seccion: 'pasadas',
    md: r`Sea $X$ un espacio de Banach. Demuestre que un subespacio $F\subseteq X$ es denso en $X$ si y solamente si todo funcional $f\in X^*$ que se anula en $F$ es idénticamente nulo.`,
    soluciones: [
      {
        titulo: 'Solución',
        pasos: [
          { md: r`**($\imp$)** Si $F$ es denso y $f\in X^*$ se anula en $F$, para $x\in X$ se toma $x_n\in F$ con $x_n\to x$; por continuidad, $f(x)=\lim f(x_n)=0$.`, por: 'continuidad' },
          { md: r`**($\pmi$)** Por contrarrecíproco: si $F$ no es denso, $\Adh F$ es un subespacio **cerrado** distinto de $X$ y hay $x_0\notin\Adh F$.`, por: 'adherencia de un subespacio' },
          { md: r`El Cor 3.4 da $f\in X^*$ con $f|_{\Adh F}=0$ y $f(x_0)=1$: un funcional que se anula en $F$ y no es nulo.`, por: 'Cor 3.4' }
        ]
      }
    ],
    obs: [
      r`Es el [[cor-3.5|Cor 3.5]] tal cual: una consecuencia directa de Hahn–Banach fue pregunta de interrogación. La pauta oficial lo hace también con el Hahn–Banach geométrico (la bola $B_r(x_0)$, abierta y convexa, disjunta de $F$): ver [[teo-3.3|Teo 3.3]]. La completitud de $X$ no se usa.`
    ]
  }
];

/** El ejercicio de id `id` ('ej-3.2.1', 'a9-1', 'e12'), o null. */
export function ejercicio(id) {
  return EJERCICIOS.find(e => e.id === id) || null;
}
